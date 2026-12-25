# Mind the Drop

[Play the daily challenge](https://edwardhdlu.github.io/mind-the-drop/)

Build five platforms by picking percentile-ranked answers. Finish with as much HP as possible after the final hop. At 0 HP you keep playing as a ghost. A perfect run scores 100 HP.

## Play a specific date

Append `?date=YYYY-MM-DD` to the game URL, for example `http://localhost:8000/?date=2026-12-24`. Replay keeps that date, and shared scores link to the completed puzzle. Missing or invalid dates use the player’s local day. Dates use the current question pool, so older puzzles may differ from their original versions.

## Local preview

Run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000/.

## Deployment

GitHub Actions publishes the contents of `dist/` to GitHub Pages when those files or the Pages workflow change on `main`. You can also run **Deploy to GitHub Pages** manually from Actions. Keep asset paths relative so the game works at `/mind-the-drop/`.
