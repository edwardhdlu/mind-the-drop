# Mind the Drop

[Play the daily challenge](https://edwardhdlu.github.io/mind-the-drop/)

Build five platforms by picking percentile-ranked answers. Finish with as much HP as possible after the final hop. At 0 HP you keep playing as a ghost. A perfect run scores 100 HP.

## Daily rotation

Each day draws five distinct question types. Themes can repeat. Geography and entertainment questions have five times the usual weight. Elements, birds, volcanoes, star luminosity, and cricket have 5% of the usual weight, with no weekly quota.

Each question type sits out the next three calendar days, including across week and year boundaries. The schedule depends only on the date, so puzzles can be visited in any order.

Food includes produce, fast food, breakfast cereals, candy poll results, and Starbucks drinks. Science includes elements, solar system objects, stars, and space travelers. The star questions use a sample of named stars from [HYG v4.1](https://github.com/astronexus/HYG-Database/tree/main/hyg) by David Nash. The selected star data, with distances converted to light-years and rounded values, remain under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

The entertainment pool includes seven movie and seven TV questions. Ratings and box office totals are snapshots. The movie-year and Oscar pools use Academy Award winners. TVmaze runtimes may include commercial slots.

The sports categories cover NBA minutes, NFL passing yards, international soccer goals, MLB home runs, NHL points, Formula 1 wins, first golf major wins by year, weeks at No. 1 in singles tennis, and cricket Test appearances. Each uses a fixed sample of 51 players or drivers. The source links may show newer totals.

## Play a specific date

Append `?date=YYYY-MM-DD` to the game URL, for example `http://localhost:8000/?date=2026-12-24`. Replay keeps that date, and shared scores link to the completed puzzle. Missing or invalid dates use the player’s local day. Dates use the current question pool, so older puzzles may differ from their original versions.

## Local preview

Run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000/.

## Deployment

GitHub Actions publishes the contents of `dist/` to GitHub Pages when those files or the Pages workflow change on `main`. You can also run **Deploy to GitHub Pages** manually from Actions. Keep asset paths relative so the game works at `/mind-the-drop/`.

## Sampling answers

When a source has more than 51 eligible answers, use `tools/sample_answers.py` to draw 51 distinct names without replacement during data preparation. Use a stable seed and commit the resulting rows so everyone plays the same sample. For related measurements, sample complete rows together. Check for excessive ties and verify that the daily draws still allow perfect runs.

To refresh mammal weight and sleep, download the [msleep CSV](https://vincentarelbundock.github.io/Rdatasets/csv/ggplot2/msleep.csv) and run `python3 tools/sample_mammals.py path/to/msleep.csv`.
