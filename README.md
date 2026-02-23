# The Bitter Lesson Matrix Rain

A fullscreen Matrix-style code rain page powered by key quotes from Rich Sutton's *The Bitter Lesson*, optimized for large-screen display.

## Reference Implementation
- High-star Matrix web implementation on GitHub (searched with `matrix code rain javascript`):
  - https://github.com/Rezmason/matrix (about 3.7k+ stars, checked on 2026-02-23)
- This project follows the classic Canvas digital rain approach, but replaces glyph content with *The Bitter Lesson* quotes.

## Run Locally
```bash
cd /Users/lightencc/Documents/Developer/Projects/TheBitterLesson
python3 -m http.server 8080
```

Open in browser:
- http://localhost:8080

## Fullscreen Controls (Large Display)
- The first click attempts to enter fullscreen mode.
- Press `F` or double-click to toggle fullscreen.
- Press `Esc` to exit fullscreen.

## Files
- `index.html`: page structure
- `styles.css`: fullscreen styles, scanline overlay, and HUD
- `script.js`: Matrix rain animation (character source: quotes from *The Bitter Lesson*)
