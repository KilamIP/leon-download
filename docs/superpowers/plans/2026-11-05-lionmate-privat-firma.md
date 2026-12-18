# Lionmate Landing Privat/Firma Implementation Plan

> **For agentic workers:** Use subagent-driven-development or executing-plans. Steps use checkbox syntax.

**Goal:** Add Privat|Firma audience toggle, stronger Cola glow, and business carousel/features/footer while keeping DE|EN and download.

**Architecture:** Extend existing `assets/app.js` data model with `audience` (privat/firma) and two slide sets + i18n blocks; small HTML header/features hooks; CSS glow/polish only. No backend.

**Tech Stack:** Static HTML, CSS, Vanilla JS in `/workspace/lionmate-landing/`

## Global Constraints
- No deploy without Malik yes
- Download stays `downloads/Leon-Setup-4.24.1.exe`
- Cache-bust CSS/JS to `?v=4`
- CSS-only polish (no Three.js)
- Spec: `docs/superpowers/specs/2026-11-05-lionmate-landing-privat-firma-design.md`

---

### Task 1: HTML audience toggle + feature hooks

**Files:**
- Modify: `/workspace/lionmate-landing/index.html`

- [ ] Add audience toggle next to lang: buttons `data-audience="privat"` / `firma`
- [ ] Give feature articles stable ids or `data-f` so JS can swap titles/descriptions
- [ ] Bump asset query to `?v=4`
- [ ] Optional short `p.fSub` under features h2 with `data-i18n="fSub"`

### Task 2: JS dual audience data + switch

**Files:**
- Modify: `/workspace/lionmate-landing/assets/app.js`

- [ ] `audience = localStorage lm-audience || 'privat'`
- [ ] `slidesByAudience.privat` = current 4 slides; `firma` = team/support/auto/overview with colors and ui keys
- [ ] Extend `T.de` / `T.en` with audience-specific `t`,`s`,`ui`,`fTitle`,`fSub`,`f1..f4`,`footT`,`footD` OR nest under `privat`/`firma`
- [ ] `slides` getter from audience; rebuild ring on audience change; reset `cur=0`
- [ ] Wire audience buttons like lang; `applyLang` + `applyAudience`
- [ ] Phone screens for team/support/auto/overview UI strings

### Task 3: Cola CSS polish

**Files:**
- Modify: `/workspace/lionmate-landing/assets/style.css`

- [ ] Stronger `.glow` / `.glow2` / pedestal light
- [ ] Style `.audience` toggle like `.lang`
- [ ] Richer feature cards (accent border, hover glow)
- [ ] Keep mobile media query working

### Task 4: Verify locally

- [ ] Serve or open file; toggle Privat/Firma and DE/EN
- [ ] Screenshot hero privat + firma to `shots/polish-4-privat.png` and `shots/polish-4-firma.png`
- [ ] Report paths + what changed
