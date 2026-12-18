# Lionmate Landing Implementation Plan

> **For agentic workers:** Implement task-by-task. Steps use checkbox syntax.

**Goal:** Dunkle cineastische Lionmate-Landing im CIRO-Energy-Stil mit 3D-Handy-Karussell, DE/EN, Download.

**Architecture:** Eine statische Seite (`index.html`) + `css/styles.css` + `js/app.js`. CSS perspective Karussell mit Handy-Frames (SVG/CSS Phone chrome + innere Screen-UI). Scroll und Klick wechseln Slides.

**Tech Stack:** HTML5, CSS3 transforms, Vanilla JS. Kein Build-Tool.

## Global Constraints
- Language toggle DE|EN
- Download default: relative path `downloads/Leon-Setup-4.24.1.exe` (symlink/copy from leon-x)
- No deploy without Malik confirmation
- Look: near-black, radial glow, bold all-caps titles, phone carousel with scale falloff

---

### Task 1: Scaffold + i18n shell

**Files:**
- Create: `/workspace/lionmate-landing/index.html`
- Create: `/workspace/lionmate-landing/css/styles.css`
- Create: `/workspace/lionmate-landing/js/app.js`
- Create: `/workspace/lionmate-landing/downloads/` with copy or symlink of Leon-Setup-4.24.1.exe

- [ ] Write HTML: nav (logo Lionmate, lang toggle, download pill), hero stage, title, progress, CTA, feature sections, footer
- [ ] Wire CSS dark base + glow CSS variables
- [ ] JS: `i18n` dict DE/EN, `setLang(lang)`, persist `localStorage.lionmate_lang`
- [ ] Verify: open index, toggle DE/EN changes visible strings

### Task 2: Phone carousel hero

**Files:** Modify index.html, styles.css, app.js

- [ ] Build `.phone` component (bezel, notch, screen content per slide)
- [ ] Slides: Alltag (violet glow), Schule (blue), Gaming (red/orange), Insel (gold)
- [ ] CSS 3D carousel: center focused, neighbors rotated/scaled, glow `--glow` per slide
- [ ] Scroll wheel / trackpad advances slide when hero in view; click dots or drag optional
- [ ] Title + progress bar sync to active index
- [ ] Verify: scroll changes phone/title/glow

### Task 3: Feature sections + polish

**Files:** Modify index.html, styles.css, app.js

- [ ] 3 short feature blocks below hero matching slides
- [ ] Footer download CTA
- [ ] Responsive: stack phones smaller on narrow screens
- [ ] Copy setup into downloads/
- [ ] Serve with `python3 -m http.server` and smoke-check

### Done when
- Page looks like dark product showcase with phones instead of cans
- DE/EN works
- Download button points at setup file
