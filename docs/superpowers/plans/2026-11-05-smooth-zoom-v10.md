# Smooth phone zoom v10 — 2026-11-05

## What was choppy
- Open was a **two-phone handoff**: carousel `.phone.active` zoomed via `.zooming`, then after ~720ms a **separate** `.story-phone` faded in and the carousel phone was hidden (`.story-open`). Visible pop / hard cut.
- Landscape made it worse: carousel rotated 90°, then story phone started at `rotate(90deg)` and settled to `0` — second discontinuous motion.
- Screen content **hard-replaced** (different DOM, no crossfade).
- Class toggles + timeouts fought inline `transform` from `render()` (carousel 3D poses).

## Fix
1. **FLIP** on `#storyPhone`: measure active carousel phone → place story phone at same visual center/size (landscape: start `rotate(90deg)` + scale) → one continuous `transform` (~1100ms cubic-bezier) to final framed pose.
2. **Ghost layer** `#storyGhost` clones the mini `.scr` and crossfades out while `.story-inner` fades in during the same motion.
3. Carousel active phone opacity → 0 immediately once ghost is aligned (no mid-flight swap).
4. Close = reverse FLIP + reverse crossfade; then clear classes.
5. Prefer `transform`/`opacity` only; bump cache to `?v=10`.

## Verify
- `node --check assets/app.js`
- Manual: portrait = zoom only; landscape = rotate+zoom together; Esc/Zurück equally smooth.
