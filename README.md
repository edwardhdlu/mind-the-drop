# Mind the Drop

[Play the daily challenge](https://edwardhdlu.github.io/mind-the-drop/)

Build five platforms by picking percentile-ranked answers. Survive the final hop to score. Lower fifth-bar heights win.

## Local preview

Run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000/.

## Deployment

GitHub Actions publishes the contents of `dist/` to GitHub Pages when those files or the Pages workflow change on `main`. You can also run **Deploy to GitHub Pages** manually from Actions. Keep asset paths relative so the game works at `/mind-the-drop/`.
