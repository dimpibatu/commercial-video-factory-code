# Universal Commercial Video Kit — Locked Defaults

> **Status:** Locked Standard (Phase 2 — Pure Light-Mode Upgrade)  
> **Policy:** 100% Pure Light-Mode ONLY. Zero dark themes or dark backgrounds anywhere.

---

## 1. Visual Theme & Color Tokens (Pure Light-Mode Only)

| Token | Value | Usage |
|---|---|---|
| `CANVAS_WHITE` | `#FFFFFF` | Pure white product-demo canvas |
| `CANVAS_CREAM` | `#FAF9F6` | Editorial paper SaaS canvas |
| `CANVAS_ALABASTER` | `#F8FAFC` | Kinetic explainer light canvas |
| `SURFACE_CARD` | `#FFFFFF` | Elevated UI cards & mockups |
| `BORDER_HAIRLINE` | `#EAE6E1` | Crisp `1px` editorial card borders |
| `BORDER_SLATE` | `#E2E8F0` | Subtle UI dividers |
| `TEXT_PRIMARY` | `#0F172A` | Deep slate ink for headlines & primary copy |
| `TEXT_SECONDARY` | `#475569` | Muted slate for subcopy & descriptions |
| `ACCENT_CORAL` | `#F43F5E` | Primary coral/rose highlight & badge accent |
| `ACCENT_INDIGO` | `#4F46E5` | Secondary crisp SaaS action accent |

- **Safe Zone:** `1080×1920` (9:16 Reels/Shorts), `SAFE_BOTTOM = 1500` (bottom 420px reserved for platform UI & captions).

---

## 2. Audio, Script & Browser-First Production Rules (Locked)

- **Script & Storyboard (Browser ChatGPT Mandatory):** Always draft & refine hooks, scripts, and beat-by-beat storyboards in **Browser ChatGPT** (`https://chatgpt.com/` via `chrome-devtools-mcp` in Brave) before coding.
- **Voiceover (Browser ElevenLabs Mandatory):** Generate & download human-grade VO (`Be3X8pg7kLN4vyyMC3QN`) via **Browser ElevenLabs** (`https://elevenlabs.io/app/speech-synthesis/text-to-speech` via `chrome-devtools-mcp` in Brave) into `studio_assets/audio/voiceover/input_vo.mp3`, then sync timestamps with `generate_vo_and_sync.py --input-vo ...`. Never fall back to generic/robotic API voices.
- **Voiceover Cadence:** 1-take conversational delivery with micro-pause cadence targeting `LRA >= 3.0 LU` and `-14 LUFS` integrated loudness.
- **Downloader:** Use the user's existing video downloader (do NOT install `yt-dlp`).

---

## 3. Typography Stack

| Role | Font Family | Notes |
|---|---|---|
| Headlines | `Plus Jakarta Sans` | ExtraBold (`800`), tight tracking (`-0.03em`) |
| Italic Accent | `Instrument Serif` | Italic emphasis words inside headlines |
| UI & Body Copy | `Inter` | Minimum `>= 22px` in 1080×1920 frames |
| Badges & Numbers | `JetBrains Mono` | `01` / `02` step counters, KPIs, price tags |

---

## 4. Motion & Composition Standards

- **Remotion Kit:** `instantgallery_promo/remotion-app/src/remotion-kit/`
  - `IPhone16Chassis` (`SAFE_BOTTOM = 1500`, frozen `9:41` status bar, deterministic spring-animated `DynamicIslandConfig`: `idle` | `compact` | `expanded`)
  - `TouchTapIndicator` (mobile touch press + ripple, never desktop cursor inside phone)
  - `AudioCueSequence` (SFX & VO frame markers)
  - `VoiceSync`: `timeToFrame`, `findWordFrame` (aligns UI transitions, Dynamic Island states, and `<AudioCueSequence>` SFX to `vo_timestamps.json` word beats)
  - `MotionPrimitives`: `BEZIER_SNAPPY`, `BEZIER_EDITORIAL`, `BEZIER_EXIT`, `<CalloutArrow />`, `<HighlightRing />`, `<EditorialCard />`, `<AnimatedBeam />`, `<NumberTicker />`, `<BorderBeamCard />`

---

## 5. Official Pure Light-Mode Defaults (Locked)

- **Primary Editorial Canvas (`ShowcaseLightA`):** Editorial Paper SaaS (`#FAF9F6` warm cream paper, crisp `1px` `#EAE6E1` hairline cards, `Plus Jakarta Sans` + `Instrument Serif` italic emphasis, `JetBrains Mono` `01/02/03` step counters).
- **Primary Device Showcase (`ShowcaseLightB`):** Flat 2D real iPhone 16 Pro hardware chassis (`natural_titanium` / `black_titanium` from `public/mockups/iphone16-pro/`) + real shipped app UI (live album header, selfie/event search bar, filter chips, 2×2 real wedding photo grid, `<TouchTapIndicator />`, and floating KPI callouts), strictly bounded above `SAFE_BOTTOM = 1500`.
- **Desktop / Browser Mockup (`browser-chrome/` & `public/mockups/macbook-pro/`):** Real MacBook Pro 16" Silver PNG frame + `template.json` (`4256×2834`, screen `3456×2170` at `(400, 364)`).
- **Curated Audio Vault (`studio_assets/audio/`):**
  - `sfx/`: Trimmed 48kHz PCM `.wav` cues (`tap.wav`, `whoosh.wav`, `pop.wav`, `success.wav`, `swipe.wav`, `soft_impact.wav`), also mirrored in `public/audio/sfx_wav/`.
  - `music/`: `light_bgm.mp3` (clean light-mode instrumental bed).

---

## 6. 2026 UI Perfection & Voice-Timeline Alignment Standard

All new Pure Light-Mode compositions must implement **100% deterministic Remotion TSX** micro-interactions (driven by `useCurrentFrame()`, `spring()`, and `interpolate()` — never CSS `@keyframes` or external runtime animation libraries) wired to `VoiceSync.ts`:
- **Dynamic Island (`DynamicIslandConfig`):** Sync `idle` → `compact` (progress ring) → `expanded` (`✓` emerald completion) to the exact spoken AI/action word frame.
- **`<AnimatedBeam />`:** Connect device mockups to floating KPI/action cards with a glowing Bezier light pulse on voice beats.
- **`<NumberTicker />`:** Render all live counters (`1,240`, `48`, `₹42,500`) with `fontVariantNumeric: "tabular-nums"`.
- **`<BorderBeamCard />`:** Highlight active `#FFFFFF` cards with a deterministic SVG border beam synced to narration focus.
- **Zero Ambient Wobble / Camera Shake:** Main phones, cards, and containers must NEVER bob or oscillate (`Math.sin()` float). Enter cleanly with `spring()`, then stay rock-solid steady.
- **Presentation:** Flat 2D front-facing hardware frames (`IPhone16Chassis` / MacBook Pro) — no unnecessary 3D tilt.
- **Preview-First Workflow:** Always verify live A/V sync & UI in `Remotion Studio` (`npm run studio` → `http://localhost:3000`) BEFORE running heavy MP4 exports.
- **Reference Analysis:** `.agents/skills/commercial-video-master/scripts/analyze_reference.py` extracts scene cuts, 0.5s interval keyframes, Whisper transcript, librosa beats, and FFmpeg 0.5s motion-energy curves.
