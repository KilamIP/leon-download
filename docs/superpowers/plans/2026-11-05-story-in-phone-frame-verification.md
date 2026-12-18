# Verification — Story in phone frame (v8)

## Changes
- `#story` wraps content in `.story-phone` > `.story-bezel` > `.story-scr` (notch + status bar + scrollable inner)
- Overlay is dark stage + glow; content stays inside large phone chrome
- Back button outside frame (fixed top-left); Esc still closes
- Zoom handoff: carousel phone zooms, framed phone fades in, carousel phone hides
- Cache bump `?v=8` on CSS/JS

## Checks
- Headless shots: `shots/v8-story-privat.png`, `v8-story-firma.png`, `v8-story-phone.png`, `v8-hero.png`
- Privat ALLTAG pink glow + frame ✓
- Firma TEAM purple glow + frame ✓
- Mobile viewport frame still visible ✓
- No deploy

## UX DE (for parent)
Klick → Zoom → Story im großen Handy-Rahmen (nicht Fullscreen). Zurück/Esc zurück zum Karussell.
