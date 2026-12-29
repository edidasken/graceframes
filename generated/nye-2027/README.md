# New Year’s Eve 2026 Livestream (Ringing in Jan 1, 2027 — Pacific Time)

Master folder for the **Stronger by Grace** / **FrequentSuspicion** NYE 2026 broadcast assets, rendered for `1920×1080` (16:9).

## Hard Production Rules

- **Identity:** Greg Granger is a songwriter (never an "AI artist"). FrequentSuspicion is a project and an experience (never a "band"). Ecosystem: **Stronger by Grace** (`www.strongerbygrace.com`), **Stronger by Grace Records (SBG Records)**, **Stronger by Grace Media**, and **Outkast** (unified Live + Radio broadcast app).
- **Resolution & framing:** `1920×1080` (16:9) full-frame, edge-to-edge TV-broadcast quality. No plain text walls, bare tables, or blank side margins.
- **No Ken Burns zoom effects** on slides or song artwork (zooming looks choppy).
- **Headerless videos** sit inside one primary NYE theme frame that wraps the show.
- **Preserve existing OBS overlays:** Live **Daily Devotion** and **Weather** OBS browser overlays stay intact; new NYE frames and backgrounds complement and frame them.
- **Typography:** Large, stream-readable, clean, thinner font weights (never heavy rubber-stamp bold). High-contrast across day and night backgrounds.
- **Show cycle:** Opens paused on `01 - Beginning Soon`, kicks off from `02 - Release Promo`, and runs on a drift-free repeating cycle (60-minute cycle for X; custom block length for YouTube / Outkast).
- **Brand & safety:** Official cross-in-O logos for **STRONGER BY GRACE** and **FREQUENT SUSPICION** on the primary theme frame. Never put machine names on thumbnails. Keep full song lyrics out of public code/repos.
- **Focus nations & data:** Afghanistan enters 2027 at **11:30 AM PT (Dec 31, 2026)** — 12h 30m ahead of Pacific Time. Persecuted-church stats pulled from **bibleaccesslist.org** and World Missions (`world-missions/country/afghanistan/`).

## Current Asset Inventory

| File | Type | Purpose |
| --- | --- | --- |
| `nye-2026-theme-frame.html` / `.png` | `1920×1080` HTML/PNG | Master transparent outer frame (`82px` cross-in-O corner badges, glowing crimson-to-gold rim, bottom pills; no flat bars). Top-center pill and bottom-left footer read Countdown to 2027 wording until 12:00 AM PT December 31, 2026, then switch to New Year’s Eve 2026. At 12:00 AM PT January 1, 2027 the wrapper switches to `jan-1-2027-theme-frame.html`. Preview with `?phase=countdown|nye|hny`. On Gospel Coding and Break Time the corner logos shrink so they sit above the editor tab bar. |
| `a-simple-invitation.html` / `.png` | `1920×1080` HTML/PNG | **`02 - Release Promo`** & feature page for *A Simple Invitation* (Dec 25, 2026) with custom Jesus calling the black sheep artwork (`assets/simple-invitation-sheep.jpg`), John 10:27 (ESV), and credit to Greg Granger, songwriter. |
| `countdown-kabul-to-pacific.html` | `1920×1080` HTML | Headerless live OBS Browser Source counting down to Kabul (AFT, 11:30 AM PT) and Pacific Time (12:00 AM PT). |
| `global-weather-flashes.html` | `1920×1080` HTML | Live full-page weather flash Browser Source rotating through Kabul (#1 Spotlight) + 12 rolling New Year’s cities worldwide with local clocks, large 2027 countdown, °F/°C, wind & humidity. Hides the weather box and retries within 25s if a fetch fails. Params: `?layout=card|chip`, `?interval=8000`, `?unit=both|C`, `?bg=0|1`, `?index=0`. |
| `nations-reached-globe.html` | `1920×1080` HTML | Standalone animated 3D globe (149 reached nations, 94 itemized, real `LAND_RINGS` + US seed-planting arcs) in Direction 1 crimson/gold. Params: `?size=`, `?x=`, `?y=`, `?speed=`, `?opacity=`, `?arcs=1|0`, `?all=1|0`, `?hud=1|0`, `?bg=1|0`. |
| `seeds-planted-watered.html` / `.png` | `1920×1080` HTML/PNG | Headerless two-column frosted glass Gospel card (Direction 1 motif) anchored with 1 Corinthians 10:31 (ESV). Supports `?bg=0` for layering over `nations-reached-globe.html`. |
| `apologetics-flip-cards.html` | `1920×1080` HTML | Transparent animated 3D horizontal flip card Browser Source (question front with no numbers, enlarged answer + ESV anchor back held 14s by default). Params: `?front=7000`, `?back=14000`, `?index=` (or `?start=`), `?bg=1`, `?side=back`, `?static=1`. |
| `midnight-neon-rim.html` | `1920×1080` HTML | Transparent 10s scrolling crimson/gold/neon escalation rim. Banner is off by default (`?banner=1` enables it). Params: `?mode=calm|build|midnight|auto`, `?at=ISO`, `?settle=25000`, `?banner=1`. |
| `now-playing-chip.html` | `1920×1080` HTML | Nearly opaque glazed music pill, bottom-center above the footer unless that spot covers content. Testimony, Weather, Missions, Jesus Tracker, and the nativity cards use a clear alternate spot. It shows for the first 30 seconds of a song and for 10 seconds at the midpoint, using playback position from `now-playing.json` (`title`, `tag`, `artist`, `scene`, `machine`, `position`, `duration`). |
| `theology-corner.html` | `1920×1080` HTML | Theology Corner cards rotating the 26 Theology Explorer doctrines from `https://strongerbygrace.com/content/theology.json`. Headerless/footerless, safe-area padded for the NYE theme frame. Params: `?hold=18000`, `?index=0`, `?static=1`. |
| `now-playing/` | Python + launchd | Persistent now-playing server for `127.0.0.1:18765`. Keeps one OBS websocket session open, sends a normal close frame, and uses `request_queue_size = 256` so concurrent theme-frame image loads are not dropped. `install-now-playing.sh` writes a KeepAlive LaunchAgent. Theme-frame wordmarks are inlined as data URIs so logos still render if an image request fails. |
| `milestone-afghanistan-2027.html` / `.png` | `1920×1080` HTML/PNG | 11:30 AM PT milestone card — *Afghanistan Enters 2027 (AFT)* with John 1:5 (ESV). |
| `milestone-pacific-2027.html` / `.png` | `1920×1080` HTML/PNG | 12:00 AM PT milestone card — *Happy New Year 2027 (Pacific Time)* with Lamentations 3:22–23 (ESV). |
| `cta-stronger-by-grace.html` / `.png` | `1920×1080` HTML/PNG | Subtle CTA card pointing to `www.strongerbygrace.com` (Daily Bible, Prayer, World Missions). |
| `brb-card.html` / `.png` | `1920×1080` HTML/PNG | Direction 1 headerless "One moment / Be Right Back" holding card. |
| `render-samples.mjs` | Node / Playwright | Headerless `1920×1080` sample PNG renderer (Opening, Spotlight Country: Afghanistan with 58/58 unreached groups, 2027 Goals, outer frame PNG, and live countdown snapshot). |
| `render-persecuted-flashes.mjs` | Node / Playwright / ffmpeg | Clears stale outputs, then renders **Top 15** Bible Access List animated MP4 prayer flashes (Afghanistan pinned Position 1, Rank #1 verified on `bibleaccesslist.org`) + `00-persecuted-church-loop-all.mp4`. |
| `render-pass3-4-and-composites.mjs` | Node / Playwright | Single renderer for standalone Direction 1 PNGs and composite verification previews (HTML + PNG layers) under `composites/` behind `nye-2026-theme-frame.html`. |
| `afghanistan-slideshow/` | `1920×1080` deck | 5-slide headerless Afghanistan Prayer Watch deck (`148px` top / `96px` bottom safe zone). |
| `2027-goals/` | `1920×1080` deck | 5-slide headerless 2027 Spiritual Goals deck (`148px` top / `98px` bottom safe zone). |
| `come-to-me-centerpiece/` | `1920×1080` deck + MP4 | 10-slide headerless *Come to Me* centerpiece deck (`slide-index` removed) and rebuilt `come-to-me-centerpiece.mp4`. |
| `composites/` | `1920×1080` PNGs | Verification previews of key scenes composited behind `nye-2026-theme-frame.html`. |
| `assets/direction1-motif.svg` | SVG overlay | Subtle crimson pomegranate orchard branch + glowing world map horizon motif shared by Direction 1 cards. |
| `assets/afghanistan-prayer.jpg` | 16:9 JPEG | Bespoke Hindu Kush twilight/dawn artwork with muted crimson/emerald flag-inspired atmospheric wash. |
| `assets/nye-horizon.jpg` | 16:9 JPEG | Bespoke midnight-to-dawn slate/gold/crimson horizon over dark water. |
| `assets/simple-invitation-sheep.jpg` | 16:9 JPEG | Custom Jesus calling the black sheep artwork for *A Simple Invitation*. |
| `assets/stronger-by-grace-wordmark.png` | PNG | Official Stronger by Grace cross-in-O wordmark. |
| `assets/frequent-suspicion-wordmark.png` | PNG | Official FrequentSuspicion cross-in-O wordmark. |

## Next Workstreams

- Live OBS scene import and broadcast dry-run on YouTube, X, and Outkast (including verifying `midnight-neon-rim.html?mode=auto&at=` timestamps and live weather feed).
