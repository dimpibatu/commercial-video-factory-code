# 25-Point Commercial Video Production Gate (P0 / P1 / P2)

> **Purpose:** Priority-weighted quality gate replacing the legacy 215-point checklist.
> Every **P0** item is **blocking** — fix before any final render or publish.

---

## Pre-Code Contract: Beat-by-Beat Comprehension Table

Before writing Remotion TSX, every 2.0s–3.0s beat MUST pass this 4-column contract:

| Time | Spoken Line (max 8–10 words) | Exact Visual Action (what moves/clicks) | Single Readable Screen Takeaway (min 28px) |
| :--- | :--- | :--- | :--- |
| `0.0s–2.5s` | *Example hook line* | *Message bubble sends + link previews* | *1 clear phrase or badge* |

- **Rule:** Never repeat the voiceover verbatim as a card paragraph. Voiceover gives context; screen demonstrates action.
- **Mandatory Browser Workflow (Phase 1):**
  - **Script & Storyboard:** Draft and refine the hook, 1-take script, and beat-by-beat storyboard via **Browser ChatGPT** (`https://chatgpt.com/` using `chrome-devtools-mcp` in Brave).
  - **Voiceover:** Generate and download human-grade VO (`Be3X8pg7kLN4vyyMC3QN`) via **Browser ElevenLabs** (`https://elevenlabs.io/app/speech-synthesis/text-to-speech` using `chrome-devtools-mcp` in Brave) into `studio_assets/audio/voiceover/input_vo.mp3`. Never substitute generic/robotic API fallback voices.

---

## P0 — Blocking Gates (10 Points — Must Pass 10/10 Before Render)

1. **Mobile Typography Floor (`>= 22px`):** No text inside phone/UI frames smaller than `22px` at `1080×1920`. Hero headlines `56px–72px` (max 4–6 words).
2. **Safe Zone Compliance (`y < 1500`):** All critical UI, buttons, and captions stay within `X: 80–940`, `Y: 160–1500` (`SAFE_BOTTOM = 1500`). Zero overlap with Reels/Shorts bottom chrome.
3. **Audio True Peak (`<= -1.0 dBFS`):** Verified by `qc_video.py` (`ebur128` with `peak=true`). Prevents clipping on consumer earbuds.
4. **Audio Dynamic Range (`LRA >= 3.0 LU`):** Target `4.0–6.0 LU` via `135–155 WPM` VO with `0.35s–0.65s` micro-silences between beats. Reject crushed `< 3.0 LU` walls of speech.
5. **Loudness Target (`-14.0 LUFS ± 1.0`):** Consistent social-platform integrated loudness.
6. **Action -> Outcome Chain (`<= 90 frames`):** Every product claim shows **Input/Action** (tap/type/scroll) -> **System Response** -> **Clear Outcome Badge** within 90 frames.
7. **Zero Static Holds (`< 3.0s`) & Zero Ambient Wobble:** Center-ROI content must transition every `<= 2.5s`, and main frames/phones/cards must NEVER bob or wobble with `Math.sin()` float or continuous camera shake. Enter cleanly with `spring()`, then stay rock-solid steady.
8. **Touch Indicator Inside Mobile Mockups:** Use `TouchTapIndicator` (frosted disc + ripple) inside phones — NEVER render desktop `MousePointer2` on iOS/Android screens.
9. **Clean Production Strings & Vectors:** Zero dev placeholders (`[Example Studio Domain]`), zero raw OS emojis (`📸`, `⚠️`, `🤖`) — use crisp SVGs / `lucide-react`.
10. **Proper `<Sequence>` Audio Cuing:** Every timed SFX must use `AudioCueSequence` (`<Sequence from={cueFrame}>`) so clips play from `0.00s`.

---

## P1 — Should-Fix Gates (10 Points — Fix Before Publish)

11. **Immediate Hook (`0.0s–2.0s`):** Open directly inside the relatable UI moment or kinetic hook — no slow fade-in or uncanny AI human B-roll.
12. **Single Locked Theme Per Video:** Stay 100% Pure Light Editorial (`#FAF9F6` / `#F8F9FD`) or 100% Dark Luxury (`#0E0E10`). No jarring light/dark whiplash.
13. **Canonical `IPhone16Chassis`:** Frozen `9:41` status bar, Dynamic Island, 5G/battery icons, metallic titanium rim — no mismatched ad-hoc boxes.
14. **Self-Hosted Deterministic Fonts:** `local_fonts.css` loaded with local `.woff2` files so headless renders never fall back to system fonts.
15. **1:1 Visual-Spoken Sync:** What the viewer reads/sees at frame `F` matches the spoken idea at frame `F`.
16. **Single-Tap Payment/Action Clarity:** Never oscillate cursor/focus erratically across 3 buttons in 2 seconds; pick 1 clear tap target and complete the receipt state.
17. **High-Res Real Photography (`>= 1024×1024px`):** Reject low-res `358px–640px` crops or AI-warped hands/faces in gallery mockups.
18. **Trimmed Micro-Foley WAVs (`0.06s–0.45s`):** Use crisp silence-trimmed 48kHz WAV SFX, never untrimmed 2–3s MP3s.
19. **Music Downbeat Alignment & Ducking:** BGM ducked cleanly (`~0.12–0.18` volume) under VO; major act cuts snap to musical downbeats.
20. **Remotion TSX-Only Pipeline:** Render directly via `npx remotion render` — zero intermediate `.mov` layer exports.

---

## P2 — Nice-to-Have Polish (5 Points)

21. **Spring Physics (`damping: 16–22`, `stiffness: 180–240`):** Tactile, non-bouncy luxury motion curves.
22. **3-Color Accent Discipline:** 1 primary brand accent (e.g. Cobalt `#1D4ED8`), 1 success (`#059669`), 1 warning (`#E11D48`).
23. **4×4 Contact Sheet Visual Audit:** Inspect `qc_output/*_contact_sheet.png` to verify pacing and breathing room across all 16 beats.
24. **Synthetic Video / Style Gap Check:** Optional `nvclip` / `ai-synthetic-video-detector` pass when `NVIDIA_API_KEY` is configured.
25. **Clean Brand Workspace Isolation:** Brand compositions live under `src/brands/<BrandName>/` importing shared primitives from `src/remotion-kit/`.
