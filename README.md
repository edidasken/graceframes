# graceframes

Public handoff repository for the **Stronger by Grace** and **Frequent Suspicion** livestream visuals: OBS broadcast overlays, infographics, and slides.

It exists so a Grok assistant that can only reach public repositories can see the current on-air look and add new generated visuals that match it.

Hosted landing and live pages from this repository (`index.html`, `landing.html`, `landing/`, `live.html`, and `live/`) automatically forward visitors to `https://www.strongerbygrace.com/live`. The GitHub repository page at `https://github.com/edidasken/graceframes` stays a normal repository page and cannot HTTP-redirect.

## What is here

| Path | What it is |
| --- | --- |
| `reference-frames/` | Screenshots of the current OBS scenes and overlays, 1920×1080 (the camera-offline card is 3840×2160). |
| `A Simple Invitation - end card 9x16.png` | Vertical (1080×1920) end card for the release *A Simple Invitation*. |
| `design-tokens.css` | Colors, fonts, weights, canvas sizes, and overlay tokens as CSS custom properties. |
| `obs-overlays.css` | The stylesheet that draws the live OBS browser-source overlays. Load `design-tokens.css` before it. |
| `promo-catalog/` | Public catalog of the work, plus briefs for the longer promo slide video, the new overnight show assets, a fresh original replacement invitation, and one prompt for the assistant doing that work. |
| `generated/nye-2027/` | New Year’s Eve 2026 / 2027 broadcast frames, headerless slides, and OBS browser sources, including the now-playing song pill. |

### Reference frames

- `01_Beginning_Soon.png` — opening card, paused until the show starts
- `02_Release_Promo_A_Simple_Invitation.png` — release promo / invitation
- `03_Weather.png` — live weather overlay
- `04_Live_View.png` — live camera frame with side panel
- `05_Break_Time.png` — intermission
- `06_Daily_Devotion.png` — Daily Discipleship devotion
- `07_World_Missions.png` — World Missions / pray for the nations
- `08_Testimony.png` — testimony
- `09_Be_Right_Back.png` — short intermission
- `10_Universal_Header_Footer.png` — shared header and footer
- `camera-offline.png` — camera offline holding card

## Design rules

**Canvas**
- OBS overlays and slides: **1920×1080**.
- Vertical pieces (Shorts, end cards, stories): **1080×1920**.

**Frame**
- Dark header and footer.
- **STRONGER BY GRACE** in the upper left (white STRONGER, red BY GRACE).
- **FREQUENT SUSPICION** in the upper right. On stream overlays, FREQUENT is white and SUSPICION is red.
- The public site `www.strongerbygrace.com` appears at the lower right.

**Color**
- Background gradient: `#1e3038` → `#0d171e` → `#0a0b0d`.
- Text: `#f5f5f2`; secondary text: `#bdc9c9`.
- Accent: `#831D16`; crimson: `#c1121f`.
- Highlights: `#ffe7a3` and `#f4c66b`.

**Type**
- Headings: **Barlow Condensed**, weight 400–600.
- Body: **Inter**, weight 400–500.
- Scripture: **Georgia**.
- Use large, clean, thinner weights. Never heavy, rubber-stamp bold.
- White text must stay readable at every time of day, including bright daytime camera shots. Put a dark veil or panel behind text when the background is light.

**Style**
- Highly graphical, full-frame TV-broadcast overlays that fill the whole canvas edge to edge with illustrations, icons, charts, maps, gauges, and atmospheric backdrops. No plain text walls or bare tables.
- Show the full devotional text (Reflection, Question, Prayer); never cut it down to one sentence.

**A Simple Invitation release look**
- Cinematic night sky, a dark hillside with sheep, and one bright star.

## Adding generated visuals

Other assistants may add new generated visuals to this repository:

- Put new work in a folder named for its purpose, for example `generated/obs/`, `generated/infographics/`, or `generated/slides/`.
- Use PNG for finished frames, at 1920×1080 or 1080×1920.
- Follow the design rules above and match the reference frames.
- Strip metadata (EXIF, device, location) from every image before adding it.
- This repository is public. Do not add secrets, keys, tokens, private hostnames, machine names, private file paths, stream keys, or personal information.
