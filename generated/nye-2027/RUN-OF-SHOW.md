# New Year’s Eve 2026 Livestream — Run-of-Show, Timing Sheet & Promo Copy

> **Broadcast Event:** Stronger by Grace & FrequentSuspicion — New Year’s Eve 2026 Livestream (Ringing in January 1, 2027 — Pacific Time)
> **Master Output:** `1920×1080` (16:9), edge-to-edge TV-broadcast quality
> **Focus Nations & Milestones:** Afghanistan enters 2027 at **11:30 AM PT (Dec 31, 2026)** (AFT, 12h 30m ahead of PT) · Pacific Time enters 2027 at **12:00 AM PT (Jan 1, 2027)**
> **Ecosystem:** Stronger by Grace (`www.strongerbygrace.com`) · Stronger by Grace Records (SBG Records) · Stronger by Grace Media · Outkast (unified Live + Radio broadcast app)
> **Creator & Project:** Greg Granger is a songwriter (never "AI artist"). FrequentSuspicion is a project and an experience (never a "band").

---

## 1. Internal Operator & Production Rules (Do Not Publish)

- **Show updates deployment:** Deploy show updates to `captain-crunch` first. **Never** include machine names on thumbnails or in any public-facing descriptions, titles, or promo copy.
- **Opening state:** Show opens **paused** on `01 - Beginning Soon`. Live kickoff begins manually from `02 - Release Promo`.
- **Host camera:** The host camera scene stays **disabled/hidden by default** until Greg manually toggles it on for live commentary, prayer, or countdown moments.
- **Frame & motion:** All headerless videos and slides sit inside the single primary glazed NYE theme frame (`nye-2026-theme-frame.html`). **No Ken Burns zoom effects** on slides or song artwork.
- **Preserved overlays:** Keep existing live **Daily Devotion** and **Weather** OBS browser overlays intact; NYE frames and backgrounds complement and frame them.
- **Lyrics & data safety:** Never include full song lyrics in public descriptions, thumbnails, or repos. Persecuted-church stats pull from **bibleaccesslist.org** and World Missions (`world-missions/country/afghanistan/`).

---

## 2. Progressive Rollout Schedule (Dec 27 – Dec 31, 2026)

| Date | Phase | Platforms | Active Focus |
| --- | --- | --- | --- |
| **Dec 27, 2026** | Soft Rollout / Teaser | X (60:00 cycle) · Outkast test stream | Loop `01 - Beginning Soon` before going live; kick off from `02 - Release Promo` featuring *A Simple Invitation* (Dec 25, 2026) and Christmas catalog. |
| **Dec 28, 2026** | Build-Up Day 2 | YouTube · X · Outkast | Add 2027 Spiritual Goals spotlight rotation and World Missions Afghanistan teaser cards. |
| **Dec 29, 2026** | Build-Up Day 3 | YouTube · X · Outkast | Introduce Persecuted Church Prayer Flashes (animated, headerless, no Ken Burns) and unreleased/remade track previews. |
| **Dec 30, 2026** | Eve Warm-Up | YouTube · X · Outkast | Full continuous show dry-run on YouTube & Outkast; verify live `countdown-kabul-to-pacific.html` Browser Source timing. |
| **Dec 31, 2026 (AM)** | Peak Window Opens | YouTube · Outkast · X | **11:30 AM PT:** Afghanistan (Kabul, AFT) rings in **2027** — dedicated prayer watch & countdown milestone. |
| **Dec 31, 2026 (PM)** | Afternoon & Evening | YouTube · Outkast · X | Continuous music, devotionals, 2027 Spiritual Goals, and Persecuted Church Prayer Flashes building to Pacific midnight. |
| **Dec 31 → Jan 1 (12:00 AM PT)** | Pacific Midnight Finale | YouTube · Outkast · X | Live countdown to **12:00 AM PT (Jan 1, 2027)**, closing prayer moment (optional host cam toggle), and New Year’s Day music loop. |

---

## 3. OBS Scene List & Default States

| Scene / Source | Default State | Notes |
| --- | --- | --- |
| `01 - Beginning Soon` | **Active / Paused** | Opening holding card (`sample-01-beginning-soon.png`). Stream starts paused here before kickoff. |
| `02 - Release Promo` | Standby (Kickoff) | `a-simple-invitation.html` / `.png` + `now-playing-chip.html` — spotlights *A Simple Invitation* (released Dec 25, 2026). |
| `03 - Primary NYE Theme Frame` | Active (Top Wrapper) | `nye-2026-theme-frame.html` (`1920×1080`, transparent) with official Stronger by Grace & FrequentSuspicion `82px` cross-in-O badges. Switch to `jan-1-2027-theme-frame.html` (*HAPPY NEW YEAR!*) at **12:00 AM PT (Jan 1, 2027)**. |
| `04 - Live Countdown (Kabul → Pacific)` | Active in Peak Blocks | `countdown-kabul-to-pacific.html` counting down to **11:30 AM PT** (Kabul) and **12:00 AM PT** (Pacific). |
| `05 - Afghanistan Prayer Watch` | Rotation / Peak | `afghanistan-slideshow/` 5-slide deck with `bibleaccesslist.org` & World Missions data (`assets/afghanistan-prayer.jpg`). |
| `06 - Persecuted Church Prayer Flashes` | Rotation | `persecuted-church-flashes/` Top 15 looping headerless animated MP4s (`00-persecuted-church-loop-all.mp4`). |
| `07 - 2027 Spiritual Goals` | Rotation | `2027-goals/` spotlight deck: Read the Bible in a Year · Pray Daily · Reach Others · Draw Closer to Jesus Christ. |
| `08 - Daily Devotion & Weather Overlays` | **Preserved / Intact** | Existing live **`Daily_Devo`** and **`Server_Weather`** OBS browser overlays + `global-weather-flashes.html` (`?layout=card|chip`). |
| `09 - Nations Reached Globe & Seeds Card` | Rotation | `nations-reached-globe.html` layered behind `seeds-planted-watered.html?bg=0`. |
| `10 - Apologetics 3D Flip Deck` | Rotation | `apologetics-flip-cards.html` (question front with no numbers, answer + ESV verse back held 14s). |
| `11 - Come to Me Centerpiece Video` | Feature / Reflection | `come-to-me-centerpiece/come-to-me-centerpiece.mp4` (headerless, no `slide-index`). |
| `12 - Milestone Cards & Neon Rim` | Milestone Triggers | `milestone-afghanistan-2027.html` (11:30 AM PT), `milestone-pacific-2027.html` (12:00 AM PT), paired with `midnight-neon-rim.html?mode=auto&at=` (banner off by default). |
| `13 - CTA & BRB Holding Card` | Rotation / Reset | `cta-stronger-by-grace.html` (`www.strongerbygrace.com`) and `brb-card.html` (*One moment*). |
| `14 - Host Camera (Greg Granger)` | **DISABLED / HIDDEN** | Keep hidden/disabled by default. Toggle on only when Greg steps on screen live. |

---

## 4. X Broadcast — Tight 60:00 Drift-Free Repeating Cycle

The X feed runs on an exact **60:00** loop anchored to the wall clock so cycles never drift across hours. Kick off the first cycle from **`02 - Release Promo`**.

| Window (MM:SS) | Duration | Segment | Visual / Source | Audio / Music |
| --- | --- | --- | --- | --- |
| `00:00 – 03:00` | `03:00` | **Release Promo (Cycle Kickoff)** | `a-simple-invitation.html` (`02 - Release Promo`) + `now-playing-chip.html` inside NYE theme frame | Feature track: *A Simple Invitation* (released Dec 25, 2026) |
| `03:00 – 15:00` | `12:00` | **Christmas Livestream Catalog Block** | Full-frame static song artwork (no Ken Burns) + `now-playing-chip.html` + `global-weather-flashes.html?layout=chip` | 3–4 selections from the Christmas Livestream catalog |
| `15:00 – 18:00` | `03:00` | **Afghanistan Prayer Watch** | `05 - Afghanistan Prayer Watch` + `bibleaccesslist.org` stats | Soft instrumental bed |
| `18:00 – 21:00` | `03:00` | **Daily Devo, Weather & Countdown Check-In** | Existing **`Daily_Devo`** and **`Server_Weather`** OBS overlays + `countdown-kabul-to-pacific.html` + `nations-reached-globe.html` / `seeds-planted-watered.html?bg=0` | Instrumental underscore |
| `21:00 – 33:00` | `12:00` | **Unreleased & Remade Tracks Block** | Headerless video / static artwork + `now-playing-chip.html` + `apologetics-flip-cards.html` interlude | Unreleased demos & remade FrequentSuspicion tracks |
| `33:00 – 36:00` | `03:00` | **Persecuted Church Prayer Flashes** | `06 - Persecuted Church Prayer Flashes` (animated, no zoom) | Quiet prayer pad / instrumental |
| `36:00 – 48:00` | `12:00` | **Christmas + Come to Me Worship Block** | `come-to-me-centerpiece/come-to-me-centerpiece.mp4` + artwork + `now-playing-chip.html` + `global-weather-flashes.html` | Christmas Livestream catalog favorites + *A Simple Invitation* |
| `48:00 – 52:00` | `04:00` | **2027 Spiritual Goals Deck** | `07 - 2027 Spiritual Goals` (1 min per goal: Bible · Prayer · Reach · Jesus) | Reflective instrumental bed |
| `52:00 – 57:00` | `05:00` | **Stronger by Grace Spotlight** | `cta-stronger-by-grace.html` (`www.strongerbygrace.com`) + `countdown-kabul-to-pacific.html` | Featured FrequentSuspicion track |
| `57:00 – 60:00` | `03:00` | **Top-of-Hour Reset Bumper** | `countdown-kabul-to-pacific.html` → smooth transition back to `a-simple-invitation.html` | Bumper outro + silence tail (`≤ 2s`) for clean drift-free reset |

**Drift-Free Timing Rule:**
- Every cycle starts at `:00` (top of the hour). If a track finishes early, pad with `04 - Live Countdown` + ambient bed until `:00`. Never let a block bleed past `60:00`.

---

## 5. YouTube & Outkast — Continuous Show Run-of-Show (Dec 31, 2026)

One continuous, seamless broadcast on **YouTube** and **Outkast** (Live + Radio).

| Time (PT) | Block | Duration | Key Elements |
| --- | --- | --- | --- |
| **Pre-Show** | **Holding / Standby** | Variable | Open paused on **`01 - Beginning Soon`**. Verify existing **`Daily_Devo`** and **`Server_Weather`** overlays, audio levels, and ensure **Host Camera is disabled/hidden**. |
| **10:00 AM PT** | **Broadcast Kickoff** | `60 min` | Transition to **`02 - Release Promo`** (*A Simple Invitation*). Rotate Christmas Livestream catalog + unreleased/remade tracks with `now-playing-chip.html` and `global-weather-flashes.html?layout=chip`. Show live Kabul countdown (`04 - Live Countdown`). |
| **11:00 AM – 11:30 AM PT** | **Final 30 to Kabul Midnight** | `30 min` | Heavy Afghanistan focus: `05 - Afghanistan Prayer Watch`, `bibleaccesslist.org` context, Persecuted Church Prayer Flashes, and live `countdown-kabul-to-pacific.html`. |
| **11:30 AM PT** | **Milestone 1: Afghanistan Enters 2027 (AFT)** | `15 min` | `milestone-afghanistan-2027.html` + `midnight-neon-rim.html?mode=auto&at=2026-12-31T19:30:00Z` (banner off by default). Prayer watch for believers in Afghanistan; optional brief **Host Camera** toggle. |
| **11:45 AM – 3:00 PM PT** | **Afternoon Music & Devotional Flow** | `3h 15m` | Alternating 60-minute blocks: Christmas Livestream catalog, *A Simple Invitation*, and unreleased/remade tracks (all with `now-playing-chip.html`), plus existing **`Daily_Devo`** & **`Server_Weather`** overlays, `global-weather-flashes.html`, `apologetics-flip-cards.html`, and `07 - 2027 Spiritual Goals` deck. |
| **3:00 PM – 6:00 PM PT** | **Late Afternoon Global Watch** | `3h 00m` | Continuous music rotation (`now-playing-chip.html`) with `nations-reached-globe.html` + `seeds-planted-watered.html?bg=0`, `global-weather-flashes.html`, Persecuted Church Prayer Flashes, and World Missions Afghanistan cards at the bottom of each hour. |
| **6:00 PM – 9:00 PM PT** | **Evening Retrospective & Come to Me** | `3h 00m` | Deep-cut Christmas Livestream catalog + unreleased/remade FrequentSuspicion previews + *A Simple Invitation* hourly feature (`now-playing-chip.html`), `apologetics-flip-cards.html` interlude, and feature play of `come-to-me-centerpiece/come-to-me-centerpiece.mp4`. |
| **9:00 PM – 11:00 PM PT** | **Final 3 Hours to Pacific Midnight** | `2h 00m` | Tighten pacing: alternating music blocks (`now-playing-chip.html`) with `04 - Live Countdown` check-ins every 20 minutes, `nations-reached-globe.html` + `seeds-planted-watered.html?bg=0`, `global-weather-flashes.html?layout=chip`, and 2027 Spiritual Goals spotlight. |
| **11:00 PM – 11:45 PM PT** | **Final Hour Build-Up** | `45 min` | Feature *A Simple Invitation*, top Christmas Livestream catalog selections (`now-playing-chip.html`), `come-to-me-centerpiece/come-to-me-centerpiece.mp4` reflection, and final Afghanistan + Persecuted Church Prayer Flash sequence. |
| **11:45 PM – 12:00 AM PT** | **Final 15 to 2027 (Pacific Time)** | `15 min` | Full-focus `04 - Live Countdown (Kabul → Pacific)` anchored over `assets/nye-horizon.jpg` with ambient/worship build. Optional **Host Camera** toggle by Greg. |
| **12:00 AM PT (Jan 1, 2027)** | **Milestone 2: Happy New Year 2027 (PT)** | `15 min` | Switch top wrapper to `jan-1-2027-theme-frame.html` (*HAPPY NEW YEAR!*) + `milestone-pacific-2027.html` + `midnight-neon-rim.html?mode=auto&at=2027-01-01T08:00:00Z` (Lamentations 3:22–23 ESV) — New Year’s prayer moment, 2027 Spiritual Goals overview, and *A Simple Invitation* feature play (`now-playing-chip.html`). |
| **12:15 AM PT onward** | **New Year’s Morning After-Show Loop** | Continuous | Return to the 60:00 drift-free music & prayer cycle (starting from `02 - Release Promo`, with `jan-1-2027-theme-frame.html` active) until Greg wraps the stream. |

---

## 6. Music Programming Guide

| Category | Role in Show | Operator Notes |
| --- | --- | --- |
| ***A Simple Invitation*** *(released Dec 25, 2026)* | Signature single & kickoff anchor | Plays in `02 - Release Promo` at the top of every 60:00 cycle and at both midnight milestones. |
| **Christmas Livestream Catalog** | Core catalog foundation | Spread across every hour for warmth, familiarity, and steady pacing. |
| **Unreleased & Remade Tracks** | Exclusive NYE broadcast previews | Positioned in mid-cycle blocks on X and afternoon/evening blocks on YouTube & Outkast. Clearly mark as unreleased/remade previews on screen without posting full lyrics. |

---

## 7. Public Stream Descriptions (Copy-Paste Ready)

> *Safe for public publishing: zero machine names, zero full song lyrics, brand-accurate ecosystem credits.*

### YouTube Description
```text
Ring in 2027 with Stronger by Grace and the FrequentSuspicion project — one continuous New Year's Eve 2026 livestream from morning through midnight Pacific Time.

We begin watching as Afghanistan enters 2027 at 11:30 AM PT (Dec 31, 2026), lifting up the persecuted church with prayer flashes and data from bibleaccesslist.org, and carry the broadcast all the way to 12:00 AM PT (Jan 1, 2027).

Music all day and night by songwriter Greg Granger:
• "A Simple Invitation" (released December 25, 2026)
• Favorites from the Christmas Livestream catalog
• Unreleased and remade FrequentSuspicion tracks

Plus live Daily Devotion, Weather, and our 2027 Spiritual Goals:
Read the Bible in a Year • Pray Daily • Reach Others • Draw Closer to Jesus Christ.

Explore the ecosystem:
• Stronger by Grace: https://www.strongerbygrace.com
• Stronger by Grace Records (SBG Records) & Stronger by Grace Media
• Outkast — Live + Radio broadcast app
• Persecuted Church data: https://bibleaccesslist.org

Listen to FrequentSuspicion:
YouTube: https://www.youtube.com/@frequentsuspicion
Spotify: https://open.spotify.com/artist/4AMImD2SP1mFEEtcnLqxCJ
Apple Music: https://music.apple.com/us/artist/frequentsuspicion/6819800043

#StrongerByGrace #FrequentSuspicion #NewYearsEve2026 #RingIn2027 #PrayForAfghanistan #PersecutedChurch #GregGranger #SBGRecords #Outkast
```

### X Live Description
```text
Stronger by Grace x FrequentSuspicion — NYE 2026 Livestream (60:00 repeating cycle). Featuring "A Simple Invitation" (out Dec 25), the Christmas Livestream catalog, unreleased/remade tracks, Afghanistan Prayer Watch (11:30 AM PT midnight), and live countdown to 2027 PT. Songwriter: Greg Granger. Stronger by Grace · SBG Records · Stronger by Grace Media · Outkast. www.strongerbygrace.com
```

### Outkast (Live + Radio) Description
```text
Stronger by Grace & FrequentSuspicion present the New Year's Eve 2026 continuous broadcast. Live countdown from Afghanistan midnight (11:30 AM PT, Dec 31) to Pacific midnight (12:00 AM PT, Jan 1), music by songwriter Greg Granger — including "A Simple Invitation," the Christmas Livestream catalog, and unreleased/remade previews — plus Daily Devotion, Weather, and 2027 Spiritual Goals. Powered by Stronger by Grace Records (SBG Records) and Stronger by Grace Media.
```

---

## 8. Promo Copy Pack (Dec 27 – Dec 31, 2026)

### Dec 27 — Rollout Kickoff
> We’re building toward New Year’s Eve 2026. Join Stronger by Grace and the FrequentSuspicion project for music by songwriter Greg Granger — featuring *A Simple Invitation* (released Dec 25), the Christmas Livestream catalog, and unreleased/remade previews — plus a live countdown from Afghanistan midnight (11:30 AM PT) to Pacific midnight (12:00 AM PT). Watch on YouTube, X, and Outkast. `www.strongerbygrace.com`

### Dec 28–29 — Prayer Watch & Spiritual Goals
> As we close out 2026, we’re turning the dial toward prayer and purpose. On Dec 31, we’ll lift up Afghanistan as it enters 2027 (11:30 AM PT) alongside Persecuted Church Prayer Flashes and our 2027 Spiritual Goals: Read the Bible in a Year · Pray Daily · Reach Others · Draw Closer to Jesus Christ. Presented by Stronger by Grace, SBG Records, Stronger by Grace Media & Outkast.

### Dec 30 — Tomorrow Alert
> Tomorrow we go wall-to-wall for New Year’s Eve 2026. One continuous livestream on YouTube & Outkast, plus a tight 60-minute cycle on X. New music previews, *A Simple Invitation*, the Christmas catalog, Daily Devotion, and live Kabul-to-Pacific countdown.

### Dec 31 (11:15 AM PT) — Kabul Midnight Alert
> In 15 minutes (11:30 AM PT), Afghanistan enters 2027. Join us live right now on YouTube, X, and Outkast as we pause to pray for believers in Afghanistan with World Missions and `bibleaccesslist.org` context.

### Dec 31 (11:45 PM PT) — Pacific Midnight Alert
> 15 minutes until 2027 (Pacific Time). Come ring in the new year with Stronger by Grace, FrequentSuspicion, *A Simple Invitation*, and prayer for the year ahead.

### Approved Thumbnail Copy Options (No Machine Names)
- `NYE 2026 LIVESTREAM` · `RING IN 2027`
- `KABUL TO PACIFIC` · `LIVE COUNTDOWN`
- `A SIMPLE INVITATION` · `PRAY FOR 2027`
- `STRONGER BY GRACE` · `FREQUENTSUSPICION`

---

## 9. Direction 1 Overlay Stack & Top 15 Rotation (Synced Dec 28, 2026)

All scenes sit **beneath** `nye-2026-theme-frame.html` (`1920×1080`, transparent, `82px` cross-in-O corner badges, no flat bars). Every underlying asset is rendered **headerless and footerless** with `~148px` top / `~96px` bottom safe clearance.

| Layer / File | Type | Role & URL Params |
| --- | --- | --- |
| `nye-2026-theme-frame.html` | Top Wrapper (Transparent) | Always on top of all slides/videos on Dec 31, 2026. `?pill=...&footer=...` |
| `jan-1-2027-theme-frame.html` | Jan 1 Top Wrapper (Transparent) | Celebratory **HAPPY NEW YEAR! · January 1, 2027** top wrapper with gold shimmer rim. `?pill=...&sub=...&footer=...` |
| `midnight-neon-rim.html` | Optional Rim Overlay | `?mode=calm` (default), `?mode=build` (final hour), `?mode=midnight` (auto-settles after `25000ms`), or `?mode=auto&at=ISO`. Banner is off by default (`?banner=1` enables it). |
| `now-playing-chip.html` | Music Corner Pill | `?title=...&tag=New%20Single&artist=FrequentSuspicion%20%C2%B7%20Greg%20Granger` (`20px+`, 120px from bottom, zero lyrics). |
| `nations-reached-globe.html` | Animated 3D Globe | 149 reached nations / 94 itemized / real `LAND_RINGS` + US seed-planting arcs. Params: `?size=`, `?x=`, `?y=`, `?speed=`, `?opacity=`, `?arcs=1|0`, `?all=1|0`, `?hud=1|0`, `?bg=1|0`. |
| `seeds-planted-watered.html` / `.png` | Gospel Card | Headerless two-column frosted glass card (Direction 1 motif) anchored with **1 Corinthians 10:31 (ESV)**. Supports `?bg=0` over the globe. |
| `apologetics-flip-cards.html` | 3D Flip Deck | Continuous horizontal flip (`rotateY(180deg)`); question front (no numbers), enlarged answer + ESV anchor back. Params: `?front=7000&back=14000&index=0&bg=1`. |
| `global-weather-flashes.html` | Live Global Weather | Full-page frosted flash Browser Source rotating through **Kabul (#1)** + 12 rolling New Year’s cities worldwide with live local clocks, large 2027 countdown, °F/°C, wind, humidity, and gold 2027 badge. Hides empty box and retries within 25s on outage. Params: `?layout=card|chip`, `?interval=8000`, `?bg=0|1`. |
| `a-simple-invitation.html` / `.png` | `02 - Release Promo` / Feature | Biblical scenery feature page (Jesus calling the black sheep, `assets/simple-invitation-sheep.jpg`) with John 10:27 (ESV) and Greg Granger, songwriter. |
| `come-to-me-centerpiece/come-to-me-centerpiece.mp4` | Centerpiece Video | 10-slide headerless *Come to Me* reflection video (`slide-index` removed). |
| `countdown-kabul-to-pacific.html` | Headerless Countdown | Live dual countdown (Kabul AFT → Pacific PT) with enlarged clocks sitting cleanly behind `nye-2026-theme-frame.html`. |
| `milestone-afghanistan-2027.html` / `.png` | 11:30 AM PT Milestone | *Afghanistan Enters 2027 (AFT)* — Spotlight Country: Afghanistan (`#1` verified), John 1:5 (ESV). |
| `milestone-pacific-2027.html` / `.png` | 12:00 AM PT Milestone | *Happy New Year 2027 (Pacific Time)* — Lamentations 3:22–23 (ESV). |
| `cta-stronger-by-grace.html` / `.png` | CTA Card | `www.strongerbygrace.com` — Daily Bible · Prayer · World Missions (no platform-locked buttons). |
| `brb-card.html` / `.png` | Holding Card | Quick live holding card (*One moment / Be Right Back*) matching Direction 1. |
| `persecuted-church-flashes/` | **Top 15** Animated MP4s | **1. Spotlight Country: Afghanistan (#1, 94.47)** · 2. Yemen · 3. Somalia · 4. North Korea · 5. Eritrea · 6. Mauritania · 7. Turkmenistan · 8. Libya · 9. Sudan · 10. Iran · 11. Comoros · 12. Maldives · 13. Algeria · 14. Tajikistan · 15. Tunisia. Master reel: `00-persecuted-church-loop-all.mp4`. |

**Verified Afghanistan Rank:** Confirmed `#1` on `bibleaccesslist.org` (`94.47 / 100`, Maximum Access Restrictions) and labeled **Spotlight Country: Afghanistan** pinned in Position 1.

**Composite Previews:** Generated in `composites/` via `node render-pass3-4-and-composites.mjs`.
