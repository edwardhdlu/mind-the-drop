# Mind the Drop

[Play the daily challenge](https://edwardhdlu.github.io/mind-the-drop/)

Build five platforms by picking percentile-ranked answers. Finish with as much HP as possible after the final hop. At 0 HP you keep playing as a ghost. A perfect run scores 100 HP.

## Daily rotation

Each day draws five distinct question types. Themes can repeat. Geography and entertainment questions have five times the usual weight. Elements, birds, volcanoes, star luminosity, and cricket have 5% of the usual weight, with no weekly quota.

Each question type sits out the next three calendar days, including across week and year boundaries. The schedule depends only on the date, so puzzles can be visited in any order.

Food includes produce, fast food, breakfast cereals, candy poll results, and Starbucks drinks. Science includes elements, solar system objects, stars, and space travelers. The star questions use a sample of named stars from [HYG v4.1](https://github.com/astronexus/HYG-Database/tree/main/hyg) by David Nash. The selected star data, with distances converted to light-years and rounded values, remain under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

The entertainment pool includes seven movie and seven TV questions. Ratings and box office totals are snapshots. The movie-year and Oscar pools use Academy Award winners. TVmaze runtimes may include commercial slots.

The sports categories cover NBA minutes, NFL passing yards, international soccer goals, MLB home runs, NHL points, Formula 1 wins, first golf major wins by year, weeks at No. 1 in singles tennis, and cricket Test appearances. Each draws 26 players or drivers from a pool of 51. The source links may show newer totals.

## Play a specific date

Append `?date=YYYY-MM-DD` to the game URL, for example `http://localhost:8000/?date=2026-12-24`. Replay keeps that date, and shared scores link to the completed puzzle. Missing or invalid dates use the player’s local day. Dates use the current question pool, so older puzzles may differ from their original versions.

## Local preview

Run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000/.

## Deployment

GitHub Actions publishes the contents of `dist/` to GitHub Pages when those files or the Pages workflow change on `main`. You can also run **Deploy to GitHub Pages** manually from Actions. Keep asset paths relative so the game works at `/mind-the-drop/`.

## Sampling answers

Each question uses 26 answers drawn from a fixed pool of 51 candidates. Every lower answer adds 4m to the bar. Tied answers share a height. The sampler favors familiar names where specified, keeps identical pools together, and requires every 20m landing to be reachable.

After changing candidate data or preferences, rebuild the selected IDs from the project root on macOS with `swift tools/candidates.swift | python3 tools/curate.py`. Commit the resulting `dist/answers.js` alongside the source snapshots.
