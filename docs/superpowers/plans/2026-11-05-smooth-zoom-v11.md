# Smooth zoom v11 (WAAPI rewrite)

**Problem (v10):** stepped poses / freezes, sideways content snap, hero CTA bleeding through, CSS transitions fighting JS FLIP.

## Approach
- `openStory`/`closeStory` rewritten. Layout is measured ONCE (`measurePose`) at identity pose; no per-frame rect reads, no `transition='none'` mid-flight, no class flips that reset transform.
- `runZoom()` starts three Web Animations with identical timing (`1000ms`, `cubic-bezier(0.22,1,0.36,1)`, `fill:forwards`):
  - `.story-phone`: `translate(dx,dy) rotate(rot) scale(s)` → identity (one continuous transform).
  - `.story-ghost`: `rotate(-rot)` + opacity 1→0.
  - `.story-inner`: `rotate(-rot)` + opacity 0→1.
  Counter-rotation uses the same easing, so text stays upright every frame (option A). Close = same keyframes reversed.
- Landscape: phone starts rotated 90° (looks like the portrait carousel phone) and turns into the wide frame; ghost is sized as an upright portrait box (`layoutGhost`) centred in the wide screen.
- Hero: `.hero.zooming` added at open start → caption/CTA `opacity:0` + `pointer-events:none` instantly, active carousel phone hidden instantly, side phones fade opacity only. Restored at close end. `render()` is not re-run during animation.
- CSS v11 block: all CSS transitions on story-phone/ghost/inner disabled (WAAPI owns them); `will-change` set only during animation, cleared on finish; overlay no longer fades its whole opacity (only background), so the phone is visible from frame 1.
- Fixed: landscape story CTA was stretched by grid row (`align-self:start`).
- Cache bust `?v=11`.

## Verification
- `node --check assets/app.js` OK.
- Headless Chrome 1440×900 & 800×1200: transform matrix and inner opacity sampled during open progress monotonically (no plateaus), caption opacity 0 throughout, close returns to `class="story"`, no page errors. Shots: `shots/v11-*.png`.
