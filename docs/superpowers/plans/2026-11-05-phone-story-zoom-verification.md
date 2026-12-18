# Verification — Phone Story Zoom (2026-11-05)

## Done
- `#story` fullscreen overlay in `index.html` (back, kicker, title, lead, bullets, CTA)
- CSS: `.hero.zooming` strong active-phone scale (~1.65 / ~1.45 mobile), sides fade, caption fade; `.story.open` cola glow panel
- JS: `openStory(i)` / `closeStory()`; phone click → select + zoom (~780ms) → story; Esc + Zurück; wheel/arrows blocked while open
- i18n: DE/EN × Privat/Firma story copy for all 8 slide keys
- Cache bump `?v=7`

## Manual checks
1. Privat DE: click ALLTAG phone → zoom → story with 3 bullets → Esc closes
2. Switch Firma → click TEAM → purple glow + business copy
3. EN + Personal: story titles/leads in English
4. Narrow phone width: zoom + story still usable, no horizontal scroll

## Out of scope
- No deploy
- Setup EXE still missing in downloads/

## Automated spot-check
- `node --check assets/app.js` OK
- Story i18n: 4 blocks × 4 keys × 3 bullets (de/en × privat/firma)
- Headless dump-dom after phone click: `hero zooming`, `story open`, title `ALLTAG`
- Screenshots: `shots/story-forced-alltag.png`, `shots/story-forced-firma-team.png`
