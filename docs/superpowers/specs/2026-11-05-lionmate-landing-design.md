# Lionmate Landing — Design Spec (2026-11-05)

## Goal
Dunkle, cineastische Landingpage im Stil der Instagram „CIRO Energy“ Cola-3D-Seite, aber für Lionmate (AI-Assistent, früher Leon).

## Stack
- Statisches HTML + CSS + Vanilla JS
- 3D-Effekt per CSS `perspective` / transforms + PNGs (kein Three.js)
- Kein Backend; Download-Link auf bestehende Leon-Setup-Datei

## Language
- Deutsch und Englisch umschaltbar (Toggle oben rechts)
- Default: Deutsch

## Hero (Vollbild)
- Near-black Hintergrund, radialer Glow von unten (Farbe wechselt mit aktivem Slide)
- Mitte: 3D-Handy mit Lionmate-UI
- Bogen/Karussell weiterer Handys (andere Modi/Features), Skalen-Falloff + Rotation
- Darunter großer Display-Titel (all-caps, bold), Feature-Name wechselt mit Slide
- Dünne horizontale Progress-/Slider-Linie
- Oben: Logo links, DE|EN + kleiner Download-Pill rechts
- Primär-CTA: „Herunterladen“ / „Download“ → Leon/Lionmate Setup EXE

## Scroll
- Scroll wechselt Karussell-Slide (Modus): z. B. Alltag, Schule, Gaming, Insel
- Titel + Glow-Farbe ändern sich
- Darunter kurze Feature-Abschnitte, Footer mit erneutem Download

## Out of scope
- Echtes 3D (Three.js), Login, Zahlung, echte App-Screenshots-Pipeline (Platzhalter-UI auf dem Handy-Screen ok)
- Kein Deploy ohne Malik-Freigabe

## Success
Lokal öffnenbar, sieht nach dunklem Produkt-Showcase aus, DE/EN funktioniert, Download-Button zeigt auf Setup-Datei.
