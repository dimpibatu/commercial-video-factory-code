# VectorLab UI/UX & Visual Taste Standards (SaaS & Commercial Promos)

> Extracted from VectorLab Taste & Microcopy engine for high-end SaaS commercial promos and Instagram Reels / Shorts.

## 1. The 35–40% Breathing Whitespace Rule
- **The Problem:** Bad AI videos pack edge-to-edge full-bleed cards, ugly multi-colored badges, and crowded text blocks across all 4 corners. It looks like cheap Fiverr work.
- **The Solution:** Keep **35–40% of the canvas completely empty and uncluttered** (using luxury background tone `#FAF9F6` or dark obsidian `#0E0E10`).
- The hero UI element (phone mockup, browser card, or photo grid) must sit gracefully in the center with ample padding.

## 2. Strict 9:16 Mobile Dead-Zone Protection
In vertical video (1080×1920), native app UI covers crucial screen real estate:
- **Bottom 20% (`y > 1536px` / bottom 384px):** Username, caption, sound marquee, and comment bar. **NEVER place buttons, prices, or key text here.**
- **Right 12% (`x > 960px` / right 120px):** Like, comment, share, and audio icons. Keep interactive elements away from the right edge.
- **Top 120px (`y < 120px`):** Status bar, notch, and back navigation.
- **Safe Zone Rect:** `X: 80px to 940px`, `Y: 160px to 1500px`.

## 3. Editorial Typography (Sound-Off Friendly)
- **Zero Bottom Subtitle Bars:** Never burn in ugly, 7–9 word generic subtitle pills across the bottom.
- **3–5 Word Sentence-Case Editorial Headlines:**
  - Good: *"Instant 4K photo delivery."*
  - Good: *"Zero commission. Real-time UPI."*
  - Bad: *"OUR AMAZING ARTIFICIAL INTELLIGENCE PLATFORM ALLOWS YOU TO DELIVER ULTRA HIGH DEFINITION..."*
- Use refined fonts (e.g., Cormorant Garamond, Syne, Inter Display, SF Pro Display, Plus Jakarta Sans).

## 4. Interaction Physics & Motion Realism
- **Real Cursor & Tap Physics:**
  - Cursor must ease in smoothly (`cubic-bezier(0.16, 1, 0.3, 1)`), pause naturally for 0.15s, depress with scale `0.94`, then trigger instant UI response.
- **Skeleton Shimmer -> Staggered Content Load:**
  - Instead of static popping, UI shows subtle animated skeleton rectangles (`#EBEAE5`) that gracefully cross-fade into real content with a staggered 60ms delay.
- **Continuous Camera Velocity (Zero Dead Holds):**
  - Never let the camera sit static for > 1.8 seconds.
  - Always have a continuous, silky slow push-in (`scale: 1.00 -> 1.05`) or subtle parallax drift.

## 5. Authentic Assets & Zero Toy UI
- Use genuine high-resolution assets (12–15 distinct real photos in galleries — never repeated clone images).
- Clean system alerts (iOS push notifications, authentic WhatsApp message bubbles) rather than cartoonish alert boxes.
