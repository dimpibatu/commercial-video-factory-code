#!/usr/bin/env python3
"""
nvidia_visual_gate.py - Component 12 NVIDIA Visual Breakdown & Gate Helper
Strictly visual/reasoning QC (Voice/Audio stays 100% on ElevenLabs).
Uses NVIDIA NIM OpenAI-compatible API (https://integrate.api.nvidia.com/v1).
"""

import os
import re
import sys
import json
import math
import base64
import argparse
import subprocess
import urllib.error
import urllib.request
from pathlib import Path

NVIDIA_BASE_URL = os.environ.get("NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1")
VLM_MODEL = os.environ.get("NVIDIA_VLM_MODEL", "nvidia/nemotron-3.5-super-vl-120b-a12b")
FAST_CHAT_MODEL = os.environ.get("NVIDIA_FAST_CHAT_MODEL", "nvidia/nemotron-3.5-bolt-e4b")
CLIP_MODEL = os.environ.get("NVIDIA_CLIP_MODEL", "nvidia/nvclip")
GATE_PATH = Path(__file__).resolve().parent.parent / "references" / "25-point-production-gate.md"


def _load_env_var(name: str, default: str = "") -> str:
    val = os.environ.get(name, "").strip()
    if val:
        return val
    for parent in Path(__file__).resolve().parents:
        env_file = parent / ".env"
        if env_file.exists():
            for line in env_file.read_text(encoding="utf-8").splitlines():
                if line.startswith(f"{name}="):
                    parsed = line.split("=", 1)[1].strip().strip('"').strip("'")
                    if parsed and not parsed.startswith("nvapi-your_"):
                        return parsed
    return default


def _load_api_key() -> str:
    return _load_env_var("NVIDIA_API_KEY", "")


def _extract_json_from_text(content: str) -> dict:
    """Parse JSON from VLM text response (handles markdown code fences and None)."""
    cleaned = (content or "").strip()
    if not cleaned:
        return {"pass": False, "findings": ["Empty VLM response content"]}
    fence_match = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", cleaned, re.DOTALL)
    if fence_match:
        cleaned = fence_match.group(1)
    else:
        brace_match = re.search(r"\{.*\}", cleaned, re.DOTALL)
        if brace_match:
            cleaned = brace_match.group(0)
    try:
        parsed = json.loads(cleaned)
        if isinstance(parsed, dict) and "pass" in parsed:
            return parsed
    except Exception:
        pass
    return {"pass": False, "findings": [f"Unparseable VLM response: {cleaned[:300]}"]}


def audit_contact_sheet(image_path: Path, api_key: str) -> dict:
    """Send 4x4 contact sheet PNG to NVIDIA VLM for visual pacing & readability audit."""
    base_url = _load_env_var("NVIDIA_BASE_URL", NVIDIA_BASE_URL)
    vlm_model = _load_env_var("NVIDIA_VLM_MODEL", VLM_MODEL)
    img_b64 = base64.b64encode(image_path.read_bytes()).decode("utf-8")
    prompt = (
        "Audit this 8px-padded, 8px-margined (#E2E8F0) 4x4 contact sheet of a 9:16 commercial SaaS Reel "
        "(16 chronological cells left-to-right, top-to-bottom, ~1.5s apart; each cell is 270x480 with a 2px slate border, "
        "representing a 4x downscale of a native 1080x1920 frame). "
        "Evaluate against these 4 rules: "
        "(1) Mobile text readability (>=22px at 1080p): account for the 270x480 4x thumbnail downscale; "
        "verify primary headlines, card titles, body copy, and CTAs are crisp and legible. "
        "Secondary badges, status-bar items, and mockup sub-labels naturally appear compact at 270x480 thumbnail scale — "
        "do NOT fail unless main headlines, card body text, or CTAs look genuinely tiny/illegible at 1080p; "
        "(2) Bottom safe-zone clearance (y<1500 at 1080p): the thin horizontal red line at y=375 inside each 270x480 cell "
        "marks the y=1500 bottom safe-zone boundary — fail ONLY if text, cards, or interactive UI cross BELOW that red line; "
        "(3) Static hold detection: fail ONLY if 3 or more consecutive cells appear completely frozen with zero UI state, counter, highlight, or layout progression; "
        "(4) Light-mode theme consistency: consistent bright light canvas with no unexpected dark-mode jumps. "
        "Be concise in reasoning and return ONLY valid JSON with keys: pass (bool), findings (list[str])."
    )
    payload = {
        "model": vlm_model,
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": prompt},
                    {
                        "type": "image_url",
                        "image_url": {"url": f"data:image/png;base64,{img_b64}"},
                    },
                ],
            }
        ],
        "max_tokens": 16384,
        "temperature": 0.1,
    }
    req = urllib.request.Request(
        f"{base_url}/chat/completions",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            raw = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as err:
        err_body = err.read().decode("utf-8", errors="replace")
        return {
            "pass": False,
            "findings": [f"VLM HTTP {err.code}: {err_body[:300]}"],
            "model": vlm_model,
            "error": f"HTTP {err.code}: {err_body}",
        }
    except Exception as err:
        return {
            "pass": False,
            "findings": [f"VLM request failed: {err}"],
            "model": vlm_model,
            "error": str(err),
        }

    choices = raw.get("choices") or []
    msg = choices[0].get("message", {}) if choices else {}
    content = msg.get("content") or msg.get("reasoning_content") or ""
    parsed = _extract_json_from_text(content)
    return {
        "pass": bool(parsed.get("pass", False)),
        "findings": parsed.get("findings", []),
        "model": raw.get("model", vlm_model),
        "usage": raw.get("usage", {}),
    }


def _image_to_clip_data_url(image_path: Path) -> str:
    """Encode image as compact JPEG data URL (<180KB NIM inline limit)."""
    raw_bytes = image_path.read_bytes()
    ext = image_path.suffix.lower().lstrip(".")
    # Base64 adds ~33% overhead; 130KB raw -> ~173KB data URL (<180KB limit)
    if ext in ("jpg", "jpeg", "png") and len(raw_bytes) <= 130_000:
        mime = "jpeg" if ext in ("jpg", "jpeg") else "png"
        return f"data:image/{mime};base64,{base64.b64encode(raw_bytes).decode('utf-8')}"

    for scale_w, qv in ((336, 5), (224, 7), (168, 9)):
        cmd = [
            "ffmpeg", "-y", "-i", str(image_path),
            "-vf", f"scale={scale_w}:-1",
            "-q:v", str(qv),
            "-f", "image2pipe",
            "-vcodec", "mjpeg",
            "-",
        ]
        res = subprocess.run(cmd, capture_output=True)
        if res.returncode == 0 and res.stdout:
            data_url = f"data:image/jpeg;base64,{base64.b64encode(res.stdout).decode('utf-8')}"
            if len(data_url) <= 180_000:
                return data_url

    mime = "jpeg" if ext in ("jpg", "jpeg") else "png"
    return f"data:image/{mime};base64,{base64.b64encode(raw_bytes).decode('utf-8')}"


def _cosine_similarity(vec_a: list, vec_b: list) -> float:
    dot = sum(a * b for a, b in zip(vec_a, vec_b))
    norm_a = math.sqrt(sum(a * a for a in vec_a))
    norm_b = math.sqrt(sum(b * b for b in vec_b))
    if norm_a == 0.0 or norm_b == 0.0:
        return 0.0
    return dot / (norm_a * norm_b)


def compute_nvclip_similarity(reference_frame: Path, rendered_frame: Path, api_key: str) -> dict:
    """Compute cosine similarity between a reference frame and rendered frame via nvidia/nvclip."""
    base_url = _load_env_var("NVIDIA_BASE_URL", NVIDIA_BASE_URL)
    clip_model = _load_env_var("NVIDIA_CLIP_MODEL", CLIP_MODEL)

    ref_url = _image_to_clip_data_url(reference_frame)
    ren_url = _image_to_clip_data_url(rendered_frame)

    payload = {
        "input": [ref_url, ren_url],
        "model": clip_model,
        "encoding_format": "float",
    }
    req = urllib.request.Request(
        f"{base_url}/embeddings",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=90) as resp:
            raw = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as err:
        err_body = err.read().decode("utf-8", errors="replace")
        return {
            "model": clip_model,
            "reference_frame": str(reference_frame),
            "rendered_frame": str(rendered_frame),
            "cosine_similarity": None,
            "error": f"HTTP {err.code}: {err_body}",
        }

    items = sorted(raw.get("data", []), key=lambda x: x.get("index", 0))
    if len(items) < 2:
        raise RuntimeError(f"Unexpected nvclip embeddings response: {raw}")

    sim = _cosine_similarity(items[0]["embedding"], items[1]["embedding"])
    return {
        "model": raw.get("model", clip_model),
        "reference_frame": str(reference_frame),
        "rendered_frame": str(rendered_frame),
        "cosine_similarity": round(sim, 4),
    }


def main():
    parser = argparse.ArgumentParser(description="NVIDIA Visual Gate Helper (Component 12)")
    parser.add_argument("--contact-sheet", help="Path to 4x4 contact sheet PNG")
    parser.add_argument("--reference-frame", help="Path to reference style frame (for nvclip similarity)")
    parser.add_argument("--rendered-frame", help="Path to rendered frame (for nvclip similarity)")
    parser.add_argument("--check-config", action="store_true", help="Verify NVIDIA_API_KEY & gate doc")
    args = parser.parse_args()

    api_key = _load_api_key()
    if args.check_config:
        status = {
            "nvidia_base_url": _load_env_var("NVIDIA_BASE_URL", NVIDIA_BASE_URL),
            "nvidia_api_key_configured": bool(api_key),
            "vlm_model": _load_env_var("NVIDIA_VLM_MODEL", VLM_MODEL),
            "fast_chat_model": _load_env_var("NVIDIA_FAST_CHAT_MODEL", FAST_CHAT_MODEL),
            "clip_model": _load_env_var("NVIDIA_CLIP_MODEL", CLIP_MODEL),
            "gate_doc_exists": GATE_PATH.exists(),
        }
        print(json.dumps(status, indent=2))
        sys.exit(0 if status["gate_doc_exists"] else 1)

    if bool(args.reference_frame) != bool(args.rendered_frame):
        print("Error: --reference-frame and --rendered-frame must both be provided.", file=sys.stderr)
        sys.exit(1)

    if not args.contact_sheet and not args.reference_frame:
        parser.print_help()
        sys.exit(1)

    output = {}

    if args.contact_sheet:
        sheet_path = Path(args.contact_sheet).resolve()
        if not sheet_path.exists():
            print(f"Error: contact sheet not found: {sheet_path}", file=sys.stderr)
            sys.exit(1)
        if not api_key:
            print("Note: NVIDIA_API_KEY not configured; skipping remote VLM audit.")
            sys.exit(0)
        output.update(audit_contact_sheet(sheet_path, api_key))

    if args.reference_frame and args.rendered_frame:
        ref_path = Path(args.reference_frame).resolve()
        ren_path = Path(args.rendered_frame).resolve()
        if not ref_path.exists():
            print(f"Error: reference frame not found: {ref_path}", file=sys.stderr)
            sys.exit(1)
        if not ren_path.exists():
            print(f"Error: rendered frame not found: {ren_path}", file=sys.stderr)
            sys.exit(1)
        if not api_key:
            print("Note: NVIDIA_API_KEY not configured; skipping nvclip similarity.")
            sys.exit(0)
        clip_result = compute_nvclip_similarity(ref_path, ren_path, api_key)
        if output:
            output["nvclip_similarity"] = clip_result
        else:
            output = clip_result

    print(json.dumps(output, indent=2))


if __name__ == "__main__":
    main()
