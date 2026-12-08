---
name: commercial-video-master
description: >-
  The definitive master skill for commercial SaaS promo & Reels production with
  human-director level accuracy. Combines multi-reference breakdown (watch-video),
  VectorLab UI/UX visual taste & safe-zones, ElevenLabs 1-take conversational VO,
  tactile micro-Foley sound design, Remotion pure light-mode motion plates, and mandatory
  215-point A/V playback QC.
---

# Commercial Video Master Skill

> **ABSOLUTE RULES**:
> 1. **25-Point Production Gate:** Every reel must pass [`references/25-point-production-gate.md`](file:///Users/dimpibatu/Downloads/premiere%20test/.agents/skills/commercial-video-master/references/25-point-production-gate.md) before presentation.
> 2. **Pure Light-Mode Aesthetic:** Strictly maintain 100% Pure Light-Mode (`#FFFFFF` / `#FAF9F6` / `#F8FAFC`). Zero dark mode anywhere.
> 3. **Dual-Font Typography Engine:** Always pair `Plus Jakarta Sans` / `Inter` with `Instrument Serif` (*Italic*) and `JetBrains Mono` for numbers/badges.
> 4. **Flat 2D Real Hardware Smartphone Chassis + Zero Ambient Wobble:** Use real hardware PNGs via `IPhone16Chassis.tsx` (flat 2D, no fake 3D tilt) and NEVER apply `Math.sin()` floating/bobbing or camera shake to main screens or cards.
> 5. **Browser ChatGPT + Browser ElevenLabs Rule:** Script & Storyboard MUST be crafted via **Browser ChatGPT** (`chrome-devtools-mcp` in Brave), and Voiceover MUST be generated/downloaded via **Browser ElevenLabs** (`chrome-devtools-mcp` in Brave using `Be3X8pg7kLN4vyyMC3QN`) — never use generic API fallback voices.
> 6. **Remotion Pure-Code Engine:** Never assemble motion graphics in Premiere Pro MCP. Render directly through Remotion (`npx remotion render`).

---

## 🎯 5-Phase Human-Accuracy Pipeline

```
[Phase 0: Multi-Reference Breakdown] ➔ [Phase 1: Actionable Test Script & ElevenLabs VO]
                                                      ⬇
[Phase 4: 215-Point Playback QC Gate] ⬅ [Phase 3: Remotion Physics Engine] ⬅ [Phase 2: 3D Chassis & Dual-Font]
```

---

### Phase 0: Multi-Reference Breakdown & Synthesis
When the user provides reference videos (e.g., `1.mp4`):
1. **Deconstruct by Category:**
   - **Hero Reference (`1.mp4`):** Benchmark for dual-typography, lavender light canvas (`#F8F9FD`), micro-physics, and actionable test hook.
2. Calculate target cut cadence: **new visual event every 1.5–2.0 seconds**.

---

### Phase 1: Browser ChatGPT Script & Browser ElevenLabs Voiceover
1. **Step 1A — Script & Storyboard via Browser ChatGPT (`chrome-devtools-mcp`):**
   - Open/select the user's connected Brave `https://chatgpt.com/` tab via `chrome-devtools-mcp`.
   - Ask ChatGPT to draft & refine the 0–3s hook, 1-take Hinglish/English script (with natural `...` pauses for `LRA >= 3.0 LU`), and beat-by-beat storyboard.
2. **Step 1B — Human-Grade Voiceover via Browser ElevenLabs (`chrome-devtools-mcp`):**
   - Do NOT use generic/robotic API fallback voices.
   - Open/select the connected Brave ElevenLabs Web UI (`https://elevenlabs.io/app/speech-synthesis/text-to-speech`) with locked voice `Be3X8pg7kLN4vyyMC3QN`, generate and audition until natural human-like inflection is achieved, download directly to `studio_assets/audio/voiceover/input_vo.mp3`, and extract exact timestamps locally with `generate_vo_and_sync.py --input-vo studio_assets/audio/voiceover/input_vo.mp3` (`faster-whisper`).

---

### Phase 2: 3D Chassis, Dual-Font & Micro-Physics
1. **Dual-Font Setup:**
   - Heading base: `Inter` / `Plus Jakarta Sans` (Bold `#18181B`).
   - Emotional highlights: `Instrument Serif` (*Italic* `#1D4ED8` or `#E11D48`).
2. **3D Smartphone Chassis:**
   - Curved metal frame, camera hole punch, glass glare sheen, and multi-stop ambient drop shadow.
3. **Micro-Physics & Haptics:**
   - Key-magnifier bubbles popping on typed characters.
   - Spring overshoot curves: `spring({ damping: 12, stiffness: 180 })`.

---

### Phase 3: Remotion Pure Light-Mode Engine
1. **Composition Structure:**
   - 1080×1920 @ 60 FPS, 1440 frames (24.0s).
   - Background: Pure light `#F8F9FD` with floating ambient concentric rings.
2. **Audio Track Layering:**
   - 1-Take Conversational VO (`vo_master.mp3`).
   - Tactile Micro-Foley: Pitch-varied keyboard taps, bubble pop, stopwatch tick, magnetic snap.
   - Audio Ducking: Background music ducks `-8 dB` during VO.

---

### Phase 4: Preview-First & 25-Point Playback QC Gate
Before running a heavy final MP4 render:
0. **Preview First → Render Last (`Remotion Studio`):** Run `cd instantgallery_promo/remotion-app && npm run studio` (`http://localhost:3000`) to inspect live audio + SFX + UI timing in real time (zero heavy render, instant hot-reload). Only run `npx remotion render` / `run_factory.py` once the live preview is approved.
1. Run the single-command factory runner (or individual QC scripts):
   ```bash
   python3 ".agents/skills/commercial-video-master/scripts/run_factory.py" --composition "<CompositionId>" --input-vo "studio_assets/audio/voiceover/input_vo.mp3" --out "<final_video.mp4>"
   ```
   Or run QC + VLM gate manually:
   ```bash
   python3 ".agents/skills/commercial-video-master/scripts/qc_video.py" "<rendered_video.mp4>"
   python3 ".agents/skills/commercial-video-master/scripts/nvidia_visual_gate.py" --contact-sheet "<qc_output/..._contact_sheet.png>"
   ```
2. Verify:
   - Integrated Loudness: `-14.0 LUFS ± 1.0` (`LRA >= 3.0 LU`)
   - True Peak: `<= -1.0 dBFS`
   - Dead Holds: 0 frozen segments >= 3.0s
   - Zero Ambient Wobble: no continuous `Math.sin()` floating/shake
   - Safe Zones: 100% compliance in `y < 1500px`
   - 25-point gate verified against [`references/25-point-production-gate.md`](file:///Users/dimpibatu/Downloads/premiere%20test/.agents/skills/commercial-video-master/references/25-point-production-gate.md).

---

### 2026 UI Perfection & Voice-Timeline Alignment (Mandatory Standard)

Every new commercial reel MUST use deterministic Remotion TSX micro-interactions (zero external runtime animation libraries like `framer-motion` or CSS `@keyframes` that flicker in headless rendering) synchronized to `vo_timestamps.json` via `VoiceSync.ts`:

1. **Animated Dynamic Island (`IPhone16Chassis` + `DynamicIslandConfig`):**
   - Pass `dynamicIsland={{ mode, progress, title, subtitle, tone, transitionFrame }}` to `<IPhone16Chassis />`.
   - Driven deterministically by `useCurrentFrame()` + `spring()`, transitioning `idle` (`120×32`) → `compact` (`244×38`) → `expanded` (`344×78`) on exact spoken beats.
2. **2026 Pure Light-Mode Motion Primitives (`src/remotion-kit/MotionPrimitives.tsx`):**
   - `<AnimatedBeam />`: Deterministic SVG Bezier gradient pulse connecting source → destination UI nodes.
   - `<NumberTicker />`: Smooth `tabular-nums` rolling metric counter (`BEZIER_EDITORIAL`) with zero layout jitter.
   - `<BorderBeamCard />`: Crisp `#FFFFFF` card with a deterministic traveling SVG border beam when `active={true}`.
3. **Voice-to-Timeline Alignment (`VoiceSync.ts`):**
   - Import `vo_timestamps.json` and resolve beat frames with `findWordFrame(words, keyword, fps, voOffset)` so UI transitions, `DynamicIsland` states, and `<AudioCueSequence>` SFX fire on the exact spoken word frame.
