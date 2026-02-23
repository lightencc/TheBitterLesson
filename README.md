# The Bitter Lesson Matrix Rain

A fullscreen Matrix-style code rain page for large displays, using mixed AI engineering proverbs and rotating header themes.

## Live Demo
- https://lightencc.github.io/TheBitterLesson/

## Features
- Fullscreen Canvas Matrix rain, optimized for big screens.
- Mixed proverb pools from multiple collections.
- Header `title + author` auto-rotates every 15 minutes.
- Manual header switch with key `N`.
- Minimum proverb density enforced: at least 30 columns per screen.
- Slower cinematic rain speed for display walls.

## Proverbs Source
Current setup contains 3 collections and 99 candidate lines in total:
- `THE BITTER LESSON` (Rich Sutton)
- `SCALING LAWS PLAYBOOK` (curated aphorisms)
- `AI ENGINEERING COMMON WISDOM` (curated field notes)

Full candidate list is documented in:
- `PROVERBS_CANDIDATES.md`

## Reference Implementation
- Matrix web reference: https://github.com/Rezmason/matrix
- This project follows classic Canvas rain mechanics and customizes text/content behavior for proverb streaming.

## Run Locally
```bash
cd /Users/lightencc/Documents/Developer/Projects/TheBitterLesson
python3 -m http.server 8080
```

Open:
- http://localhost:8080

## Controls
- First click: attempt fullscreen.
- `F` or double-click: toggle fullscreen.
- `N`: switch to next header collection immediately.
- `Esc`: exit fullscreen.

## Project Files
- `index.html`: page structure and HUD markup
- `styles.css`: fullscreen styling, scanline overlay, HUD look
- `script.js`: rain engine, proverb pools, header rotation logic
- `PROVERBS_CANDIDATES.md`: all candidate proverb lines
