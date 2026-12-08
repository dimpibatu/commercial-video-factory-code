#!/usr/bin/env python3
"""
analyze_reference.py - Reference Video Breakdown Engine
Extracts keyframes at visual scene changes, detects audio beats,
transcribes voiceover, and calculates pacing metrics.
"""

import os
import re
import sys
import json
import subprocess
import argparse
from collections import defaultdict
from pathlib import Path

def analyze_reference(video_path, output_dir=None):
    video_path = Path(video_path).resolve()
    if not video_path.exists():
        print(f"Error: Video file not found: {video_path}")
        sys.exit(1)

    if output_dir is None:
        output_dir = video_path.parent / f"{video_path.stem}_analysis"
    else:
        output_dir = Path(output_dir).resolve()

    output_dir.mkdir(parents=True, exist_ok=True)
    keyframes_dir = output_dir / "keyframes"
    keyframes_dir.mkdir(exist_ok=True)

    print(f"Analyzing reference video: {video_path.name}")
    print(f"Output directory: {output_dir}")

    # 1. Video Probe via ffprobe
    probe_cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_format", "-show_streams", str(video_path)
    ]
    probe_res = subprocess.run(probe_cmd, capture_output=True, text=True)
    probe_data = json.loads(probe_res.stdout) if probe_res.stdout else {}

    duration = float(probe_data.get("format", {}).get("duration", 0))
    video_stream = next((s for s in probe_data.get("streams", []) if s.get("codec_type") == "video"), {})
    width = int(video_stream.get("width", 0))
    height = int(video_stream.get("height", 0))
    fps_eval = video_stream.get("r_frame_rate", "30/1")
    try:
        num, den = map(int, fps_eval.split('/'))
        fps = num / den if den != 0 else 30.0
    except:
        fps = 30.0

    print(f"Format: {width}x{height} @ {fps:.2f}fps, Duration: {duration:.2f}s")

    # 2. Hybrid Keyframe Extraction: Scene Cuts (0.08) + Fixed-Interval (0.5s)
    SCENE_THRESHOLD = 0.08
    FIXED_INTERVAL_S = 0.5
    print(f"Extracting scene keyframes (threshold={SCENE_THRESHOLD}) + fixed interval ({FIXED_INTERVAL_S}s)...")
    keyframe_pattern = str(keyframes_dir / "scene_%03d.jpg")
    extract_cmd = [
        "ffmpeg", "-y", "-i", str(video_path),
        "-vf", f"select='gt(scene,{SCENE_THRESHOLD})',scale='min(720,iw)':-1",
        "-vsync", "vfr", "-q:v", "3", keyframe_pattern
    ]
    subprocess.run(extract_cmd, capture_output=True)

    interval_pattern = str(keyframes_dir / "interval_%04d.jpg")
    interval_cmd = [
        "ffmpeg", "-y", "-i", str(video_path),
        "-vf", f"fps=1/{FIXED_INTERVAL_S},scale='min(720,iw)':-1",
        "-q:v", "3", interval_pattern
    ]
    subprocess.run(interval_cmd, capture_output=True)

    scene_frames = sorted(list(keyframes_dir.glob("scene_*.jpg")))
    interval_frames = sorted(list(keyframes_dir.glob("interval_*.jpg")))
    extracted_frames = sorted(list(keyframes_dir.glob("*.jpg")))
    print(f"Extracted {len(scene_frames)} scene frames + {len(interval_frames)} interval frames = {len(extracted_frames)} total keyframes.")

    # 3. Audio Extraction & Beat Detection via librosa
    audio_path = output_dir / "audio.wav"
    subprocess.run([
        "ffmpeg", "-y", "-i", str(video_path),
        "-vn", "-acodec", "pcm_s16le", "-ar", "22050", "-ac", "1",
        str(audio_path)
    ], capture_output=True)

    beats_list = []
    tempo_val = 0.0
    if audio_path.exists():
        try:
            import librosa
            y, sr = librosa.load(str(audio_path), sr=22050)
            tempo, beat_frames = librosa.beat.beat_track(y=y, sr=sr)
            beat_times = librosa.frames_to_time(beat_frames, sr=sr)
            tempo_val = float(tempo) if isinstance(tempo, (int, float)) else float(tempo[0])
            beats_list = [round(float(b), 3) for b in beat_times]
            print(f"Detected Tempo: {tempo_val:.1f} BPM, {len(beats_list)} beat markers.")
        except Exception as e:
            print(f"Librosa beat detection note: {e}")
    else:
        print("No audio stream found; skipping beat detection.")

    # 4. Transcription via faster_whisper ("small" for 2x Hinglish/English accuracy)
    transcript_segments = []
    full_transcript = ""
    if audio_path.exists():
        try:
            from faster_whisper import WhisperModel
            try:
                model = WhisperModel("small", device="cpu", compute_type="int8")
            except Exception:
                model = WhisperModel("tiny", device="cpu", compute_type="int8")
            segments, info = model.transcribe(str(audio_path), beam_size=3)
            for s in segments:
                transcript_segments.append({
                    "start": round(s.start, 2),
                    "end": round(s.end, 2),
                    "text": s.text.strip()
                })
                full_transcript += (" " + s.text.strip())
            full_transcript = full_transcript.strip()
            print(f"Transcription completed ({len(transcript_segments)} segments).")
        except Exception as e:
            print(f"Whisper note: {e}")

    # 5. Lightweight FFmpeg Motion-Energy / Beat Curve per 0.5s Window (MotionClone-inspired)
    motion_energy_curve = []
    try:
        print("Extracting 0.5s motion-energy curve via FFmpeg scene-diff...")
        motion_cmd = [
            "ffmpeg", "-v", "quiet", "-i", str(video_path),
            "-vf", "scale=320:-1,select='gte(scene,0)',metadata=print:file=-",
            "-f", "null", "-"
        ]
        motion_res = subprocess.run(motion_cmd, capture_output=True, text=True, timeout=60)
        window_scores = defaultdict(list)
        current_time = None
        for line in motion_res.stdout.splitlines():
            time_match = re.search(r"pts_time:([0-9.]+)", line)
            if time_match:
                current_time = float(time_match.group(1))
            score_match = re.search(r"lavfi\.scene_score=([0-9.]+)", line)
            if score_match and current_time is not None:
                score = float(score_match.group(1))
                bucket = round(int(current_time / FIXED_INTERVAL_S) * FIXED_INTERVAL_S, 2)
                window_scores[bucket].append(score)

        for bucket in sorted(window_scores.keys()):
            scores = window_scores[bucket]
            avg_e = round(sum(scores) / len(scores), 4)
            peak_e = round(max(scores), 4)
            motion_energy_curve.append({
                "window_start_s": bucket,
                "window_end_s": round(bucket + FIXED_INTERVAL_S, 2),
                "avg_energy": avg_e,
                "peak_energy": peak_e,
            })
        print(f"Extracted {len(motion_energy_curve)} motion-energy 0.5s windows.")
    except Exception as e:
        print(f"Motion-energy extraction note: {e}")

    # 6. Pacing & Motion Summary
    wpm = 0.0
    if duration > 0 and full_transcript:
        word_count = len(full_transcript.split())
        wpm = round((word_count / duration) * 60, 1)

    cut_frequency = round(duration / max(len(extracted_frames), 1), 2)

    report_data = {
        "reference_file": str(video_path),
        "duration_seconds": round(duration, 2),
        "resolution": f"{width}x{height}",
        "aspect_ratio": "9:16" if height > width else "16:9",
        "fps": round(fps, 2),
        "scene_count": len(extracted_frames),
        "average_cut_seconds": cut_frequency,
        "tempo_bpm": round(tempo_val, 1),
        "beat_count": len(beats_list),
        "beat_times": beats_list[:30], # sample
        "motion_energy_window_s": FIXED_INTERVAL_S,
        "motion_energy_curve": motion_energy_curve,
        "voiceover": {
            "has_voiceover": len(full_transcript) > 0,
            "spoken_wpm": wpm,
            "full_text": full_transcript,
            "segments": transcript_segments
        },
        "keyframes": [str(f.name) for f in extracted_frames]
    }

    report_json_path = output_dir / "breakdown.json"
    with open(report_json_path, "w", encoding="utf-8") as f:
        json.dump(report_data, f, indent=2)

    # Markdown Summary for Agent Reading
    report_md_path = output_dir / "REFERENCE_BREAKDOWN.md"
    with open(report_md_path, "w", encoding="utf-8") as f:
        f.write(f"# Reference Video Breakdown: {video_path.name}\n\n")
        f.write(f"- **Duration:** {duration:.2f}s | **Aspect Ratio:** {width}x{height} ({report_data['aspect_ratio']}) @ {fps:.2f}fps\n")
        f.write(f"- **Scene Cuts:** {len(extracted_frames)} scenes (Average cut every ~{cut_frequency}s)\n")
        f.write(f"- **Audio Tempo:** {tempo_val:.1f} BPM ({len(beats_list)} beat points)\n")
        f.write(f"- **Motion Energy Windows (0.5s):** {len(motion_energy_curve)} windows captured\n")
        f.write(f"- **Spoken WPM:** {wpm} WPM ({'Voiceover present' if full_transcript else 'No voiceover / Music only'})\n\n")
        f.write("## Spoken Dialogue / Voiceover Breakdown\n")
        if transcript_segments:
            for s in transcript_segments:
                f.write(f"- `[{s['start']}s - {s['end']}s]` {s['text']}\n")
        else:
            f.write("_No spoken speech detected; reliance is purely on visuals + BGM rhythm._\n\n")
        f.write(f"\n## Keyframe Scenes Extracted (`{len(extracted_frames)}` frames)\n")
        f.write(f"Keyframes saved to `{keyframes_dir}`. Agent should inspect these to match visual composition, spacing, and transitions.\n")

    print(f"Analysis complete. Report generated at: {report_md_path}")
    return report_md_path

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Analyze reference video")
    parser.add_argument("video_path", help="Path to video file")
    parser.add_argument("--output-dir", help="Output directory", default=None)
    args = parser.parse_args()
    analyze_reference(args.video_path, args.output_dir)
