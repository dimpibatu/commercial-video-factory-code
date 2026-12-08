# Studio Assets Vault Guide (100% Original Assets)

> **Purpose:** Central, brand-agnostic vault for high-craft commercial video production.
> Zero recycled `bgm_raw.mp3`, zero low-res `630px` crops, zero AI-warped human B-roll.

## Directory Structure
- `mockups/` — Device frames & live Playwright UI captures
- `visuals/` — High-res photography (`>= 1024×1024px`) & pure SVG brand marks
- `audio/` — ElevenLabs voiceovers, silence-trimmed 48kHz WAV micro-foley, and original BGM stems

## Sourcing & Quality Standards
1. **Mockups:**
   - Royalty-free commercial device frames from Mr. Mockup (`mrm.link`), UI8, or Envato Elements.
   - Live product captures via **Playwright at `2×` DPR** (`375×812` mobile viewport for iPhone 16 Pro, `1440×900` for Mac browser).
   - Canonical TSX chassis lives in `instantgallery_promo/remotion-app/src/remotion-kit/IPhone16Chassis.tsx`.
2. **Visuals & Photography:**
   - Gallery images MUST be **`>= 1024×1024px`** (ideally `1600px+`). Any `630×640px` or `358px` thumbnails are **REJECTED**.
   - Brand logos & UI icons MUST be **pure SVG** (light + dark variants), never raster PNGs or raw OS emojis.
3. **Audio & Micro-Foley (100% ElevenLabs + Trimmed WAV):**
   - Voiceovers: ElevenLabs `eleven_v3` / `eleven_multilingual_v2`, `135–155 WPM` with `0.35s–0.65s` pauses (`LRA >= 3.0 LU`).
   - SFX: Trimmed WAV only (`<= 1.5s`, ideally `0.06s–0.45s` @ 48kHz), named `action_object_v{n}.wav` (no untrimmed MP3s).
   - BGM: Store original stems + `bgm_beats.json` downbeat timestamps.
