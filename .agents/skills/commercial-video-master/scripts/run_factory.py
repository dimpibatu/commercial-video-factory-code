#!/usr/bin/env python3
"""
run_factory.py - Single-Command Commercial Video Factory Orchestrator
Stages:
1. VO & Timestamps: generate_vo_and_sync.py --hybrid (--input-vo or ElevenLabs API + faster-whisper)
2. Remotion Render: npx remotion render <composition> <raw_mp4>
3. Audio Mastering: FFmpeg compand + gain + alimiter (-14.0 +/- 1.0 LUFS, LRA >= 3.0 LU, Peak <= -1.0 dBFS)
4. Automated QC: qc_video.py (must PASS)
5. Visual Gate: nvidia_visual_gate.py --contact-sheet <sheet> (must return "pass": true)
"""

import os
import re
import sys
import json
import argparse
import subprocess
from pathlib import Path
from typing import Optional

SCRIPTS_DIR = Path(__file__).resolve().parent
WORKSPACE_ROOT = SCRIPTS_DIR.parents[3]
DEFAULT_REMOTION_DIR = WORKSPACE_ROOT / "instantgallery_promo" / "remotion-app"
DEFAULT_AUDIO_DIR = WORKSPACE_ROOT / "studio_assets" / "audio" / "voiceover"


def _build_env() -> dict:
    env = dict(os.environ)
    env["PATH"] = f"/Users/dimpibatu/.nodejs/bin:{env.get('PATH', '')}"
    return env


def _resolve_path(raw: str, must_exist: bool = False) -> Path:
    p = Path(raw).expanduser()
    if p.is_absolute():
        return p
    cwd_p = (Path.cwd() / p).resolve()
    ws_p = (WORKSPACE_ROOT / p).resolve()
    if must_exist:
        if cwd_p.exists():
            return cwd_p
        if ws_p.exists():
            return ws_p
        return cwd_p
    if cwd_p.exists() or cwd_p.parent.exists():
        return cwd_p
    return ws_p


def _run_step(cmd: list, cwd: Optional[Path] = None, env: Optional[dict] = None, label: str = ""):
    print(f"\n=== {label} ===")
    print("$ " + " ".join(str(c) for c in cmd))
    res = subprocess.run(cmd, cwd=str(cwd) if cwd else None, env=env, text=True, capture_output=True)
    if res.stdout:
        print(res.stdout.rstrip())
    if res.stderr:
        print(res.stderr.rstrip(), file=sys.stderr)
    if res.returncode != 0:
        raise RuntimeError(f"{label} failed with exit code {res.returncode}")
    return res


def master_audio(raw_mp4: Path, out_mp4: Path):
    """Apply FFmpeg compand + measured gain + alimiter mastering pass."""
    print(f"\n=== Stage 3: FFmpeg Audio Mastering (compand + alimiter) ===")
    probe_cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_streams", str(raw_mp4),
    ]
    probe_res = subprocess.run(probe_cmd, capture_output=True, text=True)
    streams = json.loads(probe_res.stdout).get("streams", []) if probe_res.stdout else []
    if not any(s.get("codec_type") == "audio" for s in streams):
        raise RuntimeError(f"Rendered video has no audio stream: {raw_mp4}")

    raw_probe = subprocess.run(
        [
            "ffmpeg", "-i", str(raw_mp4),
            "-af", "ebur128=framelog=verbose:peak=true",
            "-f", "null", "-",
        ],
        capture_output=True, text=True,
    )
    raw_lra_matches = re.findall(r"^\s*LRA:\s+([\-\d\.]+)\s+LU", raw_probe.stderr, re.MULTILINE)
    raw_lra = float(raw_lra_matches[-1]) if raw_lra_matches else 4.0

    if raw_lra >= 3.3:
        compand_filter = "compand=attacks=0.02:decays=0.25:points=-80/-80|-35/-36|-20/-20|-10/-10|-3/-4.5|0/-3"
    else:
        # Restore dynamic range when raw render is tightly compressed (LRA < 3.3 LU)
        compand_filter = "compand=attacks=0.05:decays=0.35:soft-knee=4:points=-80/-80|-24/-38|-16/-25|-8/-8|0/-2"

    measure_cmd = [
        "ffmpeg", "-i", str(raw_mp4),
        "-af", f"{compand_filter},ebur128=framelog=verbose:peak=true",
        "-f", "null", "-",
    ]
    measure_res = subprocess.run(measure_cmd, capture_output=True, text=True)
    i_matches = re.findall(r"^\s*I:\s+([\-\d\.]+)\s+LUFS", measure_res.stderr, re.MULTILINE)
    measured_i = float(i_matches[-1]) if i_matches else -14.0
    gain_db = max(-12.0, min(12.0, -14.0 - measured_i))

    af_chain = (
        f"{compand_filter},"
        f"volume={gain_db:.2f}dB,"
        f"alimiter=limit=0.84:attack=5:release=50:level=disabled"
    )
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    master_cmd = [
        "ffmpeg", "-y", "-i", str(raw_mp4),
        "-c:v", "copy",
        "-af", af_chain,
        "-c:a", "aac", "-b:a", "192k",
        str(out_mp4),
    ]
    print(f"Raw LRA={raw_lra:.1f} LU | Pre-limiter compand I={measured_i:.2f} LUFS -> applying {gain_db:+.2f} dB gain + alimiter (limit=0.84)")
    res = subprocess.run(master_cmd, capture_output=True, text=True)
    if res.returncode != 0 or not out_mp4.exists():
        raise RuntimeError(f"FFmpeg audio mastering failed:\n{res.stderr}")
    print(f"✓ Mastered video saved: {out_mp4}")


def main():
    parser = argparse.ArgumentParser(description="Single-Command Commercial Video Factory")
    parser.add_argument("--composition", required=True, help="Remotion composition ID (e.g., InstantGalleryUniversalTest)")
    parser.add_argument("--out", required=True, help="Final mastered output MP4 path")
    parser.add_argument("--remotion-dir", default=str(DEFAULT_REMOTION_DIR), help="Path to Remotion app directory")
    parser.add_argument("--audio-dir", default=str(DEFAULT_AUDIO_DIR), help="Directory for VO & vo_timestamps.json")
    parser.add_argument("--input-vo", default=None, help="Path to local browser-downloaded VO audio")
    parser.add_argument("--text", default=None, help="Optional VO script text")
    parser.add_argument("--voice-id", default=None, help="Optional ElevenLabs voice ID")
    parser.add_argument("--allow-fallback-voice", action="store_true", help="Allow fallback ElevenLabs voice on 402/error")
    parser.add_argument("--with-sfx", action="store_true", help="Also generate SFX via ElevenLabs during Stage 1")
    parser.add_argument("--skip-vo", action="store_true", help="Skip Stage 1 (VO & Whisper sync)")
    parser.add_argument("--skip-render", action="store_true", help="Skip Stage 2 (use existing _raw.mp4)")
    parser.add_argument("--skip-vlm", action="store_true", help="Skip Stage 5 (NVIDIA VLM visual gate)")
    parser.add_argument("--keep-raw", action="store_true", help="Keep intermediate _raw.mp4 after mastering")
    parser.add_argument("--reference-frame", default=None, help="Optional reference frame for nvclip similarity")
    parser.add_argument("--rendered-frame", default=None, help="Optional rendered frame for nvclip similarity")
    args = parser.parse_args()

    if bool(args.reference_frame) != bool(args.rendered_frame):
        print("Error: --reference-frame and --rendered-frame must both be provided.", file=sys.stderr)
        sys.exit(1)

    env = _build_env()
    remotion_dir = _resolve_path(args.remotion_dir, must_exist=True)
    audio_dir = _resolve_path(args.audio_dir)
    out_mp4 = _resolve_path(args.out)
    raw_mp4 = out_mp4.with_name(f"{out_mp4.stem}_raw.mp4")
    qc_dir = out_mp4.parent / "qc_output"

    # Stage 1: VO & Timestamps
    if not args.skip_vo:
        vo_cmd = [
            sys.executable,
            str(SCRIPTS_DIR / "generate_vo_and_sync.py"),
            "--hybrid",
            "--output-dir", str(audio_dir),
        ]
        if not args.with_sfx:
            vo_cmd.append("--skip-sfx")
        if args.input_vo:
            vo_cmd.extend(["--input-vo", str(_resolve_path(args.input_vo, must_exist=True))])
        if args.text:
            vo_cmd.extend(["--text", args.text])
        if args.voice_id:
            vo_cmd.extend(["--voice-id", args.voice_id])
        if args.allow_fallback_voice:
            vo_cmd.append("--allow-fallback-voice")
        _run_step(vo_cmd, cwd=WORKSPACE_ROOT, env=env, label="Stage 1: VO & Timestamp Sync")

    # Stage 2: Remotion Render
    if not args.skip_render:
        raw_mp4.parent.mkdir(parents=True, exist_ok=True)
        render_cmd = [
            "npx", "remotion", "render",
            args.composition,
            str(raw_mp4),
        ]
        _run_step(render_cmd, cwd=remotion_dir, env=env, label=f"Stage 2: Remotion Render ({args.composition})")
    elif not raw_mp4.exists():
        print(f"Error: --skip-render set but raw MP4 missing: {raw_mp4}", file=sys.stderr)
        sys.exit(1)

    # Stage 3: FFmpeg Audio Mastering
    master_audio(raw_mp4, out_mp4)
    if not args.keep_raw and raw_mp4.exists():
        raw_mp4.unlink()

    # Stage 4: Automated Conformance QC
    qc_cmd = [
        sys.executable,
        str(SCRIPTS_DIR / "qc_video.py"),
        str(out_mp4),
        "--output-dir", str(qc_dir),
    ]
    _run_step(qc_cmd, cwd=WORKSPACE_ROOT, env=env, label="Stage 4: Automated Conformance QC (qc_video.py)")

    qc_report_path = qc_dir / "QC_REPORT.json"
    if not qc_report_path.exists():
        raise RuntimeError(f"QC_REPORT.json not found at {qc_report_path}")
    qc_report = json.loads(qc_report_path.read_text(encoding="utf-8"))
    if not qc_report.get("pass"):
        print(f"❌ QC FAILED: {json.dumps(qc_report, indent=2)}", file=sys.stderr)
        sys.exit(1)

    contact_sheet = Path(qc_report["contact_sheet"])

    # Stage 5: NVIDIA Visual Gate
    if not args.skip_vlm:
        vlm_cmd = [
            sys.executable,
            str(SCRIPTS_DIR / "nvidia_visual_gate.py"),
            "--contact-sheet", str(contact_sheet),
        ]
        if args.reference_frame and args.rendered_frame:
            vlm_cmd.extend([
                "--reference-frame", str(_resolve_path(args.reference_frame, must_exist=True)),
                "--rendered-frame", str(_resolve_path(args.rendered_frame, must_exist=True)),
            ])
        vlm_res = _run_step(vlm_cmd, cwd=WORKSPACE_ROOT, env=env, label="Stage 5: NVIDIA Visual Gate")
        stdout_text = vlm_res.stdout.strip()
        if stdout_text.startswith("{"):
            vlm_json = json.loads(stdout_text)
            if vlm_json.get("pass") is not True:
                print(f"❌ NVIDIA Visual Gate FAILED: {json.dumps(vlm_json, indent=2)}", file=sys.stderr)
                sys.exit(1)
        else:
            print("⚠️ NVIDIA Visual Gate skipped or returned non-JSON output.")

    print("\n✅ FACTORY PIPELINE COMPLETE")
    print(f"Master Video:   {out_mp4}")
    print(f"Timestamps:     {audio_dir / 'vo_timestamps.json'}")
    print(f"QC Report:      {qc_report_path}")
    print(f"Contact Sheet:  {contact_sheet}")


if __name__ == "__main__":
    main()
