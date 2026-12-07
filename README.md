# VECTOR Music

**A music dashboard with weekly listening stats. Open Friday, preview the most-played track, and save it to On Repeat.**

![VECTOR Music preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-music](https://veraetogrex-portfolio.github.io/vector-music/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-music/mockup/vector-music.html)

A music streaming dashboard on smoked glass: a week of listening by day with a hover tip on each column, one day by the hour with its most-played track, a 30-second preview with a live progress bar and an On Repeat playlist that keeps the saved track across screens. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Your week for Nov 23 – 29: 14 h 20 min of listening, minutes by day with Friday the tallest column, top genres, top artists and the tracks played tonight. The mini player at the bottom rests on Harbor Lights, paused at 1:12.
- Hover a column (or Tab to it): the day and its time appear beside it — Friday · 3 h 10 min.
- Click Friday (or press Enter): the day opens at 3 h 10 min with listening by hour peaking at 9 PM, time of day, and Light Between Stations by Aster Lane as the most played track, 9 plays. Any other day opens the same view with its own numbers.
- Click Play preview: Now playing starts a 30-second preview with a short synth phrase of its own, and the position moves along the waveform. Pause stops the sound and the position, Play picks them up again; leaving the screen stops the preview.
- Click Add to On Repeat: the button turns into Added to On Repeat ✓ in the same place, and the On Repeat playlist goes from 24 to 25 songs with the track on top. The track stays saved when you move between screens; click again to remove it.
- Click Your week to start again.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `index.html`, or copy the three files into your project.

## License

MIT
