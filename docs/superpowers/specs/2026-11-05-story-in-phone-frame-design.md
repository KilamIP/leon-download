# Story inside phone frame (2026-11-05)

## Goal
After phone zoom, story is NOT fullscreen. Content sits inside a large phone chrome (bezel, notch, rounded screen) centered on dark bg + mode glow — like an enlarged phone showing the topic page.

## Flow
1. Click phone → zoom active phone (existing)
2. Story opens as oversized phone frame in center; content scrolls inside the screen
3. Back outside or overlay on frame; Esc closes; reverse zoom

## Stack
index.html `#story`, style.css, app.js; cache `?v=8`. Keep DE/EN + Privat/Firma. No deploy.
