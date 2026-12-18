# Story orientation: landscape rotate + zoom / portrait zoom-only

Date: 2026-11-05  
Assets: `assets/style.css?v=9`, `assets/app.js?v=9`

## Behaviour
- Opening a phone story:
  - **Landscape** (`matchMedia('(orientation: landscape)')` or `innerWidth > innerHeight`): carousel phone rotates ~90° while zooming; story frame enters from `rotate(90deg)` into a **landscape phone chrome** (wide bezel, notch on the short edge). Text stays upright.
  - **Portrait** (`height >= width`): zoom only — no rotate. Story stays in the tall phone frame.
- `resize` and `orientation` change re-sync `.is-landscape` on `html`, `#hero`, and `#story` (also while the story is open).
- Reduced motion: skip the rotate flourish; show landscape chrome immediately.

## UX (DE)
Querformat-Monitor: Handy dreht sich beim Reinzoomen und die Story erscheint im quer liegenden Handy-Rahmen — Text bleibt lesbar. Hochkant: nur Zoom, kein Drehen.
