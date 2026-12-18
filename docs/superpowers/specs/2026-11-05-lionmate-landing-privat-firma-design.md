# Lionmate Landing — Privat / Firma + Cola-Polish (2026-11-05)

## Goal
Bestehende Cola-Landing erweitern: stärkerer Glow/Look, Features ausbauen, Umschalter **Privat | Firma** (neben DE|EN). Eine Seite, zwei Audience-Inhalte.

## Audience toggle
- Oben rechts: `Privat | Firma` (wie DE|EN), Default **Privat**, Persistenz `localStorage` Key `lm-audience`
- Umschalten wechselt sofort: Karussell-Slides, Titel/Subs, Feature-Karten, Footer-Texte, Handy-UI-Inhalte; Glow-Farben bleiben mode-basiert
- DE/EN bleibt unabhängig; beide Audiences sind komplett i18n (de/en)

## Privat (bestehend, poliert)
- Slides: Alltag, Schule, Gaming, Insel (wie jetzt)
- Features: vier Karten Chat/Schule/Gaming/Insel
- Footer: „Bereit für Lionmate?“ / Consumer-Download

## Firma (neu)
- Slides (4): Team, Support, Auto (Automatisierung), Overview (Übersicht)
  - Team: Team-Chat / Aufgaben (blau/cyan Glow)
  - Support: Kundenanfragen-Inbox (grün)
  - Auto: Workflows / Erinnerungen (violett)
  - Overview: Kennzahlen-Dashboard (amber)
- Features: Team-Chat, Support, Automatisierung, Übersicht — kurze Business-Texte
- Footer: „Für dein Unternehmen“ / „Lionmate für Teams und Firmen. Windows-App, schnell installiert.“
- Handy-Screens: Business-Platzhalter-UI (keine echten Logos fremder Firmen)

## Cola-Look Verstärkung
- Stärkerer unterer Glow + leichter Partikel-/Lichtschein (CSS only)
- Chrom-Titel etwas kräftiger, Pedestal/Spiegel etwas klarer
- Features: etwas reichere Karten (Accent-Rand, Hover Glow), ggf. kurze Intro-Zeile unter der Section-Überschrift
- Kein Three.js

## Stack / Constraints
- Nur HTML/CSS/JS in `/workspace/lionmate-landing/`
- Kein Deploy ohne Malik-Freigabe
- Download bleibt `downloads/Leon-Setup-4.24.1.exe`
- Cache-Bust `?v=4` an CSS/JS

## Out of scope
- Echtes Login, CRM, Zahlung, Waitlist-Backend
- App-UI restyle (Credit fehlt)
- Online-Host in diesem Schritt

## Success
Lokal: Umschalter Privat/Firma + DE/EN funktionieren; Firma-Karussell und Features sichtbar; Cola-Glow sichtbarer als vorher; Screenshot an Malik.
