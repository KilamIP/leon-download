# Phone click → Zoom Story (2026-11-05)

## Goal
Klick auf ein Handy im Karussell: deutliche Zoom-Animation zum Handy, dann volle Bildschirm-Story zu diesem Thema (Cola-Produktseite-Feeling). Zurück zum Karussell.

## Flow
1. User klickt aktives oder Seiten-Handy → `go(i)` + Story öffnen für Slide `i`
2. Zoom: aktives Handy skaliert groß zur Mitte (CSS transform ~1.4–1.8 + translate), Side-Phones fade out, caption fade; Dauer ~700–900ms ease
3. Story-Panel (fullscreen fixed) faded/slides in overlapping end of zoom: dark bg, mode glow, big title, long copy, 2–3 feature bullets, mini phone or cards, CTA Download, Zurück
4. Zurück / Escape: reverse zoom out, story hide, carousel restore

## Content
- Per slide + audience (privat/firma) + lang: story title, lead, 3 bullets, optional tip
- Reuse existing slide keys (alltag/schule/… team/support/…)

## Stack
- Same page overlay `#story` in index.html; CSS + JS; no new routes; cache ?v=7
- No deploy without Malik yes

## Success
Click phone → visible zoom → full story; back works; DE/EN + Privat/Firma stories differ.
