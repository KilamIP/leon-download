# Responsive v5 (2026-11-05)
Mechanik: CSS-Variable `--s` skaliert `.ring` (Handys), Pedestal (top = --ry + 128px·s) und glow2 gemeinsam; `--ry` = vertikale Handy-Position. Hero nutzt 100svh. Alte 700px-Regel (stage-scale) entfernt.

| Breakpoint | --s | Änderungen |
|---|---|---|
| ≥2560px | 1.45 | --ry 37%, größeres h1, Features 1800px |
| ≥1920px | 1.2 | mehr Padding, Features 1500px |
| ≤1280px | .9 | – |
| ≤1024px | .8 | Features-Padding kleiner |
| ≤768px | .66 | --ry 36%, Header kompakt, Grid minmax 220px |
| ≤560px | .56 | --ry 34%, Download-Pill + Logo-Zusatz weg, h1 clamp(44px,15vw,72px), Hint weg, Grid 1 Spalte |
| ≤380px | .5 | Header/CTA noch kleiner |
| Höhe ≤800px | .82 | --ry 34%, Caption tiefer, Hint weg (Breiten-Regeln danach überschreiben) |
| Höhe ≤620px | Ring fix .6 | Progress/Count weg, h1 kleiner, min-height 520 |
| ≤560px & Höhe ≥760px | .62 | --ry 38% (hohe schmale Phones) |
| prefers-reduced-motion | – | Transitions aus |

Nicht visuell geprüft (kein Browser).
