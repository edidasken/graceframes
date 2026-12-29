# Afghanistan Prayer Watch Slideshow (NYE 2027)

Headerless `1920×1080` full-bleed inner slides designed to sit directly inside the primary NYE 2026 theme frame (`../nye-2026-theme-frame.html`).

- **No Ken Burns zooms** — clean `900ms` crossfade only.
- **Safe inner area** — content sits inside `top: 132px`, `bottom: 96px`, `left: 84px`, `right: 84px` to clear the 102px top header and 68px bottom footer.
- **Typography** — thin/regular weights (`300`/`400`/`500`) in Barlow Condensed and Inter.

## Slides

1. `slide-01-entering-2027.png` — Kabul, Afghanistan (AFT, UTC+4:30) entering 2027 at **11:30 AM PT** on Dec 31, 2026 (+12h 30m ahead).
2. `slide-02-bible-access-score.png` — Radial gauge for **94.47 / 100** restriction score, **#1 Bible Restrictions**, **Maximum Access Restrictions**, 58/58 unreached groups, World Watch List #10.
3. `slide-03-population-and-shortage.png` — **~43.8M** population (with `#1` restriction score bar) and **58 of 58** unreached people groups (`100%`).
4. `slide-04-how-to-pray.png` — Four focused prayer-watch points (Secret Fellowships, Safe Scripture Access, Women & Families, Endurance in 2027).
5. `slide-05-closing-watch.png` — Closing prayer watch card transitioning toward the Pacific countdown.

## OBS Browser Source Usage

Add `index.html` as a `1920×1080` Browser Source **underneath** `nye-2026-theme-frame.html`.

Optional URL parameters:
- `?duration=12` — seconds per slide (default `12`, minimum `4`).
- `?index=0` — starting slide (`0`–`4`).
- `?paused=1` — disable auto-advance (use click or Left/Right arrow keys).

## Re-render

```bash
node render-slides.mjs
```

## Sources

- `bibleaccesslist.org` (#1 Bible Restrictions, 94.47/100 restriction score, ~43.8M population, Maximum access restrictions)
- `strongerbygrace.com/world-missions/country/afghanistan/` (`assets/missions/v1/nations.json`)
