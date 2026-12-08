#!/usr/bin/env python3
"""
generate_vo_and_sync.py
Generates 1-take continuous voiceover via ElevenLabs with exact character & word timestamps,
and automatically generates synchronized tactile sound effects (SFX) via ElevenLabs text-to-sound-effects.
"""

import os
import sys
import json
import shutil
import base64
import argparse
import subprocess
from pathlib import Path
from typing import Optional

FALLBACK_VOICE_ID = "EXAVITQu4vr4xnSDxMaL"  # Sarah (free-tier safe fallback)
DEFAULT_VOICE_ID = "Be3X8pg7kLN4vyyMC3QN"
WORKSPACE_ROOT = Path(__file__).resolve().parents[4]
DEFAULT_INPUT_VO = WORKSPACE_ROOT / "studio_assets" / "audio" / "voiceover" / "input_vo.mp3"


def _load_dotenv() -> dict:
    """Load key=value pairs from workspace .env without overriding existing process env."""
    loaded = {}
    for parent in Path(__file__).resolve().parents:
        env_file = parent / ".env"
        if env_file.exists():
            for line in env_file.read_text(encoding="utf-8").splitlines():
                stripped = line.strip()
                if not stripped or stripped.startswith("#") or "=" not in stripped:
                    continue
                k, v = stripped.split("=", 1)
                k = k.strip()
                v = v.strip().strip('"').strip("'")
                if k and v and k not in loaded:
                    loaded[k] = v
            break
    return loaded


def _build_env() -> dict:
    dotenv = _load_dotenv()
    env = dict(os.environ)
    for k, v in dotenv.items():
        if not env.get(k):
            env[k] = v
    env["PATH"] = f"/Users/dimpibatu/.nodejs/bin:{env.get('PATH', '')}"
    return env

DEFAULT_SCRIPT = (
    "Sirf Instagram link? Client tumhara kaam dekhne se pehle rate compare karta hai. "
    "Client ko tool ka link nahi, tumhare studio ka address dikhe: arjun.business-online.in. "
    "Portfolio se impress karo, calendar pe dates manage karo, professional quotation bhejo. "
    "Follow-up? System khud sambhalega. "
    "Freelancer ki tarah mat dikho. Enterprise ki tarah operate karo. "
    "Business Online."
)

DEFAULT_SFX = {
    "pop.mp3": "sharp tactile smartphone notification pop",
    "glitch.mp3": "short digital glitch static tape stop",
    "sub_impact.mp3": "cinematic sub bass impact boom drop",
    "keyboard.mp3": "crisp mechanical keyboard fast typing keystrokes",
    "shutter.mp3": "smooth camera photo shutter shimmer click",
    "lock.mp3": "satisfying mechanical lock click sound",
    "swoosh.mp3": "modern fast digital air swoosh transition",
    "chime.mp3": "delicate high tech success confirmation chime",
    "drum_hit.mp3": "deep cinematic trailer drum hit punch",
    "logo_chord.mp3": "warm modern acoustic ambient logo chord reveal"
}

def chars_to_words(chars, start_times, end_times):
    words = []
    cur_word, cur_start, cur_end = [], None, None
    for c, s, e in zip(chars, start_times, end_times):
        if c in " \n\r\t":
            if cur_word:
                words.append({
                    "word": "".join(cur_word),
                    "start": round(cur_start, 3),
                    "end": round(cur_end, 3)
                })
                cur_word, cur_start = [], None
        else:
            if cur_start is None:
                cur_start = s
            cur_end = e
            cur_word.append(c)
    if cur_word:
        words.append({
            "word": "".join(cur_word),
            "start": round(cur_start, 3),
            "end": round(cur_end, 3)
        })
    return words

def generate_voiceover(text: str, voice_id: str, model_id: str, output_dir: Path, env: dict = None):
    output_dir.mkdir(parents=True, exist_ok=True)
    env = env or _build_env()

    api_key = env.get("ELEVENLABS_API_KEY", "").strip()
    if not api_key or api_key.startswith("your_"):
        raise RuntimeError("ELEVENLABS_API_KEY is missing or a placeholder in environment/.env")

    print(f"🎙️ Generating VO using ElevenLabs (Voice: {voice_id}, Model: {model_id})...")
    cmd = [
        "elevenlabs", "text-to-speech", "convert_with_timestamps",
        "--voice-id", voice_id,
        "--model-id", model_id,
        "--text", text,
        "--format", "json"
    ]

    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, env=env)
    if res.returncode != 0:
        raise RuntimeError(f"ElevenLabs TTS failed: {res.stderr or res.stdout}")

    data = json.loads(res.stdout)
    if "audio_base64" not in data:
        raise RuntimeError(f"Unexpected response: {list(data.keys())}")

    audio_bytes = base64.b64decode(data["audio_base64"])
    vo_path = output_dir / "vo_master.mp3"
    vo_path.write_bytes(audio_bytes)
    print(f"✓ Saved VO to {vo_path} ({len(audio_bytes)} bytes)")

    # Process timestamps
    alignment = data.get("alignment", {})
    chars = alignment.get("characters", [])
    starts = alignment.get("character_start_times_seconds", [])
    ends = alignment.get("character_end_times_seconds", [])

    words = chars_to_words(chars, starts, ends)

    total_duration = ends[-1] if ends else 0.0
    ts_data = {
        "text": text,
        "voice_id": voice_id,
        "model_id": model_id,
        "duration_seconds": round(total_duration, 3),
        "word_count": len(words),
        "words": words
    }

    ts_path = output_dir / "vo_timestamps.json"
    ts_path.write_text(json.dumps(ts_data, indent=2), encoding="utf-8")
    print(f"✓ Saved {len(words)} word timestamps to {ts_path} (Duration: {total_duration:.2f}s)")
    return vo_path, ts_path, ts_data


def transcribe_with_whisper(local_vo_path: Path, output_dir: Path, text_hint: str = ""):
    """Transcribe local VO audio with faster-whisper (small) to produce vo_timestamps.json."""
    from faster_whisper import WhisperModel

    local_vo_path = local_vo_path.resolve()
    if not local_vo_path.exists():
        raise FileNotFoundError(f"Local VO file not found: {local_vo_path}")

    output_dir.mkdir(parents=True, exist_ok=True)
    vo_path = output_dir / "vo_master.mp3"
    if local_vo_path != vo_path.resolve():
        if local_vo_path.suffix.lower() == ".mp3":
            shutil.copy2(local_vo_path, vo_path)
            print(f"✓ Copied local VO {local_vo_path.name} -> {vo_path}")
        else:
            conv = subprocess.run(
                [
                    "ffmpeg", "-y", "-i", str(local_vo_path),
                    "-vn", "-codec:a", "libmp3lame", "-q:a", "2",
                    str(vo_path),
                ],
                capture_output=True, text=True,
            )
            if conv.returncode != 0 or not vo_path.exists():
                raise RuntimeError(f"Failed to convert {local_vo_path.name} to MP3:\n{conv.stderr}")
            print(f"✓ Converted local VO {local_vo_path.name} -> {vo_path}")
    else:
        print(f"✓ Using local VO {vo_path}")

    print(f"🧠 Running faster-whisper (small) word-timestamp extraction on {local_vo_path.name}...")
    model = WhisperModel("small", device="cpu", compute_type="int8")
    segments, info = model.transcribe(str(local_vo_path), word_timestamps=True)

    words = []
    for segment in segments:
        if not getattr(segment, "words", None):
            continue
        for w in segment.words:
            token = (w.word or "").strip()
            if not token:
                continue
            words.append({
                "word": token,
                "start": round(float(w.start), 3),
                "end": round(float(w.end), 3),
            })

    total_duration = float(getattr(info, "duration", 0.0) or 0.0)
    if total_duration <= 0.0 and words:
        total_duration = words[-1]["end"]

    transcript = " ".join(w["word"] for w in words) if words else text_hint
    ts_data = {
        "text": transcript,
        "voice_id": "local_input_vo",
        "model_id": "faster-whisper-small",
        "source_file": str(local_vo_path),
        "duration_seconds": round(total_duration, 3),
        "word_count": len(words),
        "words": words,
    }

    ts_path = output_dir / "vo_timestamps.json"
    ts_path.write_text(json.dumps(ts_data, indent=2), encoding="utf-8")
    print(f"✓ Saved {len(words)} Whisper word timestamps to {ts_path} (Duration: {total_duration:.2f}s)")
    return vo_path, ts_path, ts_data


def _resolve_local_vo(input_vo_arg: Optional[str] = None) -> Optional[Path]:
    if input_vo_arg:
        candidate = Path(input_vo_arg).expanduser()
        if not candidate.is_absolute():
            cwd_cand = (Path.cwd() / candidate).resolve()
            candidate = cwd_cand if cwd_cand.exists() else (WORKSPACE_ROOT / candidate).resolve()
        if not candidate.exists():
            raise FileNotFoundError(f"--input-vo not found: {input_vo_arg}")
        return candidate

    for default_cand in (Path.cwd() / "studio_assets/audio/voiceover/input_vo.mp3", DEFAULT_INPUT_VO):
        if default_cand.exists() and default_cand.stat().st_size > 1000:
            return default_cand.resolve()
    return None


def _print_browser_fallback_instructions(voice_id: str, reason: str):
    print("\nBROWSER_FALLBACK_REQUIRED", file=sys.stderr)
    print(
        f"ElevenLabs API failed for voice '{voice_id}': {reason}\n"
        f"Action: Generate & download the VO take via the Brave ElevenLabs Web UI "
        f"(https://elevenlabs.io/app/speech-synthesis/text-to-speech) using voice '{voice_id}',\n"
        f"save it to '{DEFAULT_INPUT_VO}', and re-run with --hybrid (or pass --input-vo <path>).",
        file=sys.stderr,
    )


def generate_sfx(output_dir: Path, sfx_dict: dict = None, env: dict = None):
    sfx_dir = output_dir / "sfx"
    sfx_dir.mkdir(parents=True, exist_ok=True)
    env = env or _build_env()

    items = sfx_dict or DEFAULT_SFX
    print(f"🔊 Generating {len(items)} tactile sound effects...")

    for filename, prompt in items.items():
        dest = sfx_dir / filename
        if dest.exists() and dest.stat().st_size > 1000:
            print(f"  - {filename} already exists, skipping.")
            continue
        print(f"  - Generating {filename} ('{prompt}')...")
        cmd = [
            "elevenlabs", "text-to-sound-effects", "convert",
            "--text", prompt,
            "-o", str(dest)
        ]
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, env=env)
        if res.returncode != 0:
            print(f"    ⚠️ Warning: Failed {filename}: {res.stderr}")
        else:
            print(f"    ✓ {filename} ready.")


def main():
    env = _build_env()
    default_voice = env.get("ELEVENLABS_VOICE_ID", DEFAULT_VOICE_ID) or DEFAULT_VOICE_ID

    parser = argparse.ArgumentParser(description="Generate 1-take VO and sound design for Remotion")
    parser.add_argument("--text", default=DEFAULT_SCRIPT, help="Spoken text")
    parser.add_argument("--voice-id", default=default_voice, help=f"ElevenLabs Voice ID (Default: {default_voice})")
    parser.add_argument("--model-id", default="eleven_multilingual_v2", help="ElevenLabs Model ID")
    parser.add_argument("--output-dir", default="./business_online_promo/audio", help="Output directory")
    parser.add_argument("--skip-sfx", action="store_true", help="Skip SFX generation")
    parser.add_argument("--hybrid", action="store_true", help="Hybrid mode: local input_vo.mp3 (from Brave ElevenLabs Browser UI) -> ElevenLabs API -> BROWSER_FALLBACK_REQUIRED + faster-whisper sync")
    parser.add_argument("--input-vo", default=None, help="Path to local browser-downloaded VO audio (.mp3/.wav)")
    args = parser.parse_args()

    out_dir = Path(args.output_dir).resolve()

    local_vo = None
    if args.hybrid or args.input_vo:
        local_vo = _resolve_local_vo(args.input_vo)

    if local_vo is not None:
        vo_path, ts_path, ts_data = transcribe_with_whisper(local_vo, out_dir, text_hint=args.text)
    elif args.hybrid:
        try:
            vo_path, ts_path, ts_data = generate_voiceover(args.text, args.voice_id, args.model_id, out_dir, env=env)
        except Exception as err:
            _print_browser_fallback_instructions(args.voice_id, str(err))
            sys.exit(2)
    else:
        vo_path, ts_path, ts_data = generate_voiceover(args.text, args.voice_id, args.model_id, out_dir, env=env)

    if not args.skip_sfx:
        generate_sfx(out_dir, env=env)

    print("\n🎉 Audio generation & timestamp sync complete!")
    print(f"VO Master: {vo_path}")
    print(f"Timestamps: {ts_path}")


if __name__ == "__main__":
    main()
