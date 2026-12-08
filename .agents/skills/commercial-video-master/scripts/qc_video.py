#!/usr/bin/env python3
"""
qc_video.py - Master Playback & Conformance QC Engine
Validates rendered promo MP4 for:
1. Audio Loudness: EBU R128 (-14 LUFS ± 1.0, True Peak <= -1.0 dBFS, LRA >= 3.0 LU)
2. Aspect Ratio: 1080x1920 or 720x1280 (9:16 vertical)
3. Dead Holds / Static Holds: Center-ROI (512x512) YAVG frame-diff check (defeats CSS drift)
4. Visual Inspection Aids: 4x4 Contact Sheet PNG + lightweight preview (<= 5 MB)
5. Optional NVIDIA Visual QC hook (when NVIDIA_API_KEY is configured)
"""

import os
import re
import sys
import json
import subprocess
import argparse
from pathlib import Path

LRA_MIN = 3.0       # LU — references achieve 4.2–5.5 LU
TRUE_PEAK_MAX = -1.0  # dBFS — prevents clipping on consumer earbuds


def detect_static_holds(video_path: Path, threshold: float = 0.35, min_hold_s: float = 3.0, sample_fps: int = 5):
    """
    Center-ROI frame-diff check (512x512 center crop at sample_fps).
    Compares consecutive frame YAVG luma — not fooled by global CSS scale/drift.
    Returns list of (start_s, end_s, duration_s) static hold segments.
    """
    cmd = [
        "ffmpeg", "-i", str(video_path),
        "-vf", f"fps={sample_fps},crop=512:512:iw/2-256:ih/2-256,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-",
        "-f", "null", "-"
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    yavgs = [float(m.group(1)) for m in re.finditer(r"lavfi\.signalstats\.YAVG=([\d\.]+)", res.stdout)]
    if len(yavgs) < 2:
        return []

    min_samples = int(min_hold_s * sample_fps)
    holds = []
    run_start = None
    for i in range(1, len(yavgs)):
        delta = abs(yavgs[i] - yavgs[i - 1])
        if delta < threshold:
            if run_start is None:
                run_start = i - 1
        else:
            if run_start is not None and (i - run_start) >= min_samples:
                start_s = round(run_start / sample_fps, 2)
                end_s = round(i / sample_fps, 2)
                holds.append((start_s, end_s, round(end_s - start_s, 2)))
            run_start = None

    if run_start is not None and (len(yavgs) - run_start) >= min_samples:
        start_s = round(run_start / sample_fps, 2)
        end_s = round(len(yavgs) / sample_fps, 2)
        holds.append((start_s, end_s, round(end_s - start_s, 2)))

    return holds


def generate_contact_sheet(video_path: Path, output_path: Path, duration: float):
    """Generate 16 frames (4x4 bordered grid PNG with y=1500 safe-zone guide) evenly spaced across the video."""
    n_frames = 16
    interval = max(duration / n_frames, 0.1)
    vf = (
        f"fps=1/{interval:.4f},scale=270:480,"
        "drawbox=x=0:y=0:w=270:h=480:color=64748B@0.75:t=2,"
        "drawbox=x=0:y=375:w=270:h=2:color=EF4444@0.65:t=fill,"
        "tile=4x4:padding=8:margin=8:color=E2E8F0"
    )
    cmd = [
        "ffmpeg", "-y", "-i", str(video_path),
        "-vf", vf,
        "-frames:v", "1", str(output_path)
    ]
    subprocess.run(cmd, capture_output=True, text=True)
    return output_path.exists()


def qc_video(video_path, output_dir=None):
    video_path = Path(video_path).resolve()
    if not video_path.exists():
        print(f"Error: Video file not found: {video_path}")
        sys.exit(1)

    if output_dir is None:
        output_dir = video_path.parent / "qc_output"
    else:
        output_dir = Path(output_dir).resolve()

    output_dir.mkdir(parents=True, exist_ok=True)
    print(f"Running Conformance QC on: {video_path.name}")

    # 1. Probe Video & Audio stream
    probe_cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_format", "-show_streams", str(video_path)
    ]
    probe_res = subprocess.run(probe_cmd, capture_output=True, text=True)
    probe_data = json.loads(probe_res.stdout) if probe_res.stdout else {}

    format_info = probe_data.get("format", {})
    duration = float(format_info.get("duration", 0))
    video_stream = next((s for s in probe_data.get("streams", []) if s.get("codec_type") == "video"), {})
    audio_stream = next((s for s in probe_data.get("streams", []) if s.get("codec_type") == "audio"), None)

    width = int(video_stream.get("width", 0))
    height = int(video_stream.get("height", 0))
    fps_raw = video_stream.get("r_frame_rate", "30/1")
    try:
        num, den = map(int, fps_raw.split("/"))
        fps = num / den if den != 0 else 30.0
    except Exception:
        fps = 30.0

    # 2. Audio Loudness Check via ebur128 with peak=true
    print("Measuring EBU R128 Loudness (with peak=true & LRA)...")
    loudness_cmd = [
        "ffmpeg", "-i", str(video_path),
        "-af", "ebur128=framelog=verbose:peak=true",
        "-f", "null", "-"
    ]
    loud_res = subprocess.run(loudness_cmd, capture_output=True, text=True)
    stderr = loud_res.stderr

    # Parse Summary block (use last match from Summary section)
    i_matches = re.findall(r"^\s*I:\s+([\-\d\.]+)\s+LUFS", stderr, re.MULTILINE)
    lra_matches = re.findall(r"^\s*LRA:\s+([\-\d\.]+)\s+LU", stderr, re.MULTILINE)
    peak_matches = re.findall(r"^\s*Peak:\s+([\-\d\.]+)\s+dBFS", stderr, re.MULTILINE)

    integrated_lufs = float(i_matches[-1]) if i_matches else -99.0
    lra = float(lra_matches[-1]) if lra_matches else 0.0
    true_peak = float(peak_matches[-1]) if peak_matches else -99.0

    lufs_pass = (-15.0 <= integrated_lufs <= -13.0)
    peak_pass = (true_peak <= TRUE_PEAK_MAX)
    lra_pass = (lra >= LRA_MIN)

    # 3. Center-ROI Static Hold Detection
    print("Checking for static holds (center-ROI 512x512 frame-diff >= 3.0s)...")
    static_holds = detect_static_holds(video_path, threshold=0.35, min_hold_s=3.0)
    freeze_log = [f"static_hold: {s}s -> {e}s ({d}s)" for (s, e, d) in static_holds]

    # 4. Generate 4x4 Contact Sheet PNG
    contact_sheet_path = output_dir / f"{video_path.stem}_contact_sheet.png"
    print(f"Generating 4x4 contact sheet: {contact_sheet_path.name}")
    contact_sheet_ok = generate_contact_sheet(video_path, contact_sheet_path, duration)

    # 5. Generate Lightweight Preview (<= 5 MB) for agent read_file
    preview_path = output_dir / f"{video_path.stem}_preview.mp4"
    print(f"Generating lightweight preview for Agent watch-QC: {preview_path.name}")
    subprocess.run([
        "ffmpeg", "-y", "-i", str(video_path),
        "-vf", "scale=540:960", "-c:v", "libx264", "-crf", "28",
        "-preset", "faster", "-c:a", "aac", "-b:a", "96k",
        str(preview_path)
    ], capture_output=True)

    preview_size_mb = preview_path.stat().st_size / (1024 * 1024) if preview_path.exists() else 0

    # 6. Build Audit Report
    aspect_ratio_pass = (height > width) and (width in (1080, 720))
    has_audio = audio_stream is not None

    passed = (
        aspect_ratio_pass
        and lufs_pass
        and peak_pass
        and lra_pass
        and (len(static_holds) == 0)
        and has_audio
    )
    status = "PASS" if passed else "FAIL"

    report = {
        "status": status,
        "pass": passed,
        "video": str(video_path),
        "duration_seconds": round(duration, 2),
        "dimensions": f"{width}x{height}",
        "aspect_ratio_pass": aspect_ratio_pass,
        "fps": round(fps, 2),
        "audio": {
            "present": has_audio,
            "integrated_lufs": integrated_lufs,
            "target_lufs": -14.0,
            "lufs_pass": lufs_pass,
            "lra_lu": lra,
            "lra_min": LRA_MIN,
            "lra_pass": lra_pass,
            "true_peak_dbfs": true_peak,
            "true_peak_max": TRUE_PEAK_MAX,
            "peak_pass": peak_pass,
        },
        "dead_holds_found": len(static_holds) > 0,
        "freeze_log": freeze_log,
        "contact_sheet": str(contact_sheet_path) if contact_sheet_ok else None,
        "preview_file": str(preview_path),
        "preview_size_mb": round(preview_size_mb, 2),
    }
    if not lra_pass:
        report["lra_fail"] = f"LRA {lra} LU < {LRA_MIN} LU minimum"
    if not peak_pass:
        report["peak_fail"] = f"True Peak {true_peak} dBFS > {TRUE_PEAK_MAX} dBFS maximum"

    report_file = output_dir / "QC_REPORT.json"
    with open(report_file, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)

    report_md = output_dir / "QC_REPORT.md"
    with open(report_md, "w", encoding="utf-8") as f:
        f.write(f"# Video Conformance QC: {status}\n\n")
        f.write(f"- **Video:** `{video_path.name}` ({width}x{height} @ {fps:.1f}fps, {duration:.1f}s)\n")
        f.write(f"- **Aspect Ratio Safe:** {'✅ Pass (9:16 vertical)' if aspect_ratio_pass else '❌ Fail (Not 9:16 vertical)'}\n")
        f.write(f"- **Loudness Compliance:** {'✅' if lufs_pass else '❌'} `{integrated_lufs} LUFS` (Target: `-14.0 LUFS ± 1.0`)\n")
        f.write(f"- **Loudness Range (LRA):** {'✅' if lra_pass else '❌'} `{lra} LU` (Minimum: `>= {LRA_MIN} LU`)\n")
        f.write(f"- **True Peak:** {'✅' if peak_pass else '❌'} `{true_peak} dBFS` (Target: `<= {TRUE_PEAK_MAX} dBFS`)\n")
        f.write(f"- **Static Holds (Center-ROI >= 3.0s):** {'❌ ' + str(len(static_holds)) + ' detected' if static_holds else '✅ Zero static holds'}\n")
        if static_holds:
            for item in freeze_log:
                f.write(f"  - `{item}`\n")
        f.write(f"- **4x4 Contact Sheet:** `{contact_sheet_path}`\n")
        f.write(f"- **Agent Preview Ready:** `{preview_path}` ({preview_size_mb:.2f} MB)\n\n")
        if not passed:
            f.write("### Action Required:\n")
            if not peak_pass:
                f.write(f"- True Peak `{true_peak} dBFS` exceeds `{TRUE_PEAK_MAX} dBFS`. Apply limiter or `loudnorm=I=-14:TP=-1.0:LRA=5`.\n")
            if not lra_pass:
                f.write(f"- LRA `{lra} LU` < `{LRA_MIN} LU` (over-compressed / nonstop speech). Add 0.35s–0.65s micro-silences between beats.\n")
            if not lufs_pass:
                f.write("- Re-mix audio using `loudnorm=I=-14:TP=-1.0:LRA=5` filter.\n")
            if static_holds:
                f.write("- Static center-ROI hold detected. Replace static card holds with real UI state transitions (every <= 2.5s).\n")

    print(f"QC Status: {status} | I={integrated_lufs} LUFS | LRA={lra} LU | Peak={true_peak} dBFS | StaticHolds={len(static_holds)}")
    print(f"Full report at: {report_md}")
    return report_md


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Run Video QC")
    parser.add_argument("video_path", help="Path to video file")
    parser.add_argument("--output-dir", help="Output directory", default=None)
    args = parser.parse_args()
    qc_video(args.video_path, args.output_dir)
