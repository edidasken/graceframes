# NYE 2026 / 2027 Live Broadcast — Unified Agent Handoff Package

> **Target Folder:** `generated/nye-2027/`
> **Reasoning Level:** Medium reasoning
> **Multi-Pass Instruction:** Complete as many passes cleanly as possible in one run. If additional passes are required, stop at a clean boundary and end your reply with the exact line:
> `Please say next to continue.`

---

## 1. Locked Creative & Technical Rules

- **Outer Frame (Single Master Wrapper):** `nye-2026-theme-frame.html` (`1920×1080`, **transparent**) sits **on top** of all slides, videos, and scenes in OBS.
  - Already updated in this repo: old flat black top/bottom bars removed; floating frosted dark-glass corner badges with **`82px`** cross-in-O logos (`assets/stronger-by-grace-wordmark.png` and `assets/frequent-suspicion-wordmark.png`); razor-thin glowing crimson-to-gold perimeter rim (`#831D16` → `#ffe7a3`) with a 10s breathing pulse; minimal floating bottom corner pills (`Stronger by Grace · New Year’s Eve 2026` and `www.strongerbygrace.com`).
  - Keep existing URL params (`?pill=...`, `?footer=...`).
- **Headerless & Footerless Content Rule:** **Every** slide, deck, HTML Browser Source, and video underneath must be rendered `1920×1080` **without any baked-in header or footer bars**, leaving safe padding (~`140px` top, ~`90px` bottom) so content never overlaps the floating `82px` logo badges or bottom pills.
- **Visual Direction:** **Direction 1 — Moody Crimson Orchard + Live Glass**
  - Deep twilight slate/charcoal sky with warm golden horizon bloom and subtle glowing world map lights.
  - Deep `#831D16` crimson fruit branch motif (never bright daytime/clip-art aesthetic).
  - Sleek frosted dark-glass rounded cards with thin, large, stream-readable typography.
  - Reference concept: Direction 1 crimson orchard glass board.
- **Brand, Scripture & Safety Rules:**
  - **Credit:** Greg Granger (songwriter). FrequentSuspicion is a **project**, never a band.
  - **Ecosystem:** Stronger by Grace (`www.strongerbygrace.com`), SBG Records, SBG Media, Outkast.
  - **Scripture:** **ESV only**, word for word. (1 Corinthians 10:31 ESV: *"So whatever you do, do all to the glory of God."*)
  - **No platform-locked icons:** No baked-in red YouTube bar/icons (stream feeds YouTube, X, and Outkast).
  - **No Ken Burns zoom effects** on slides or song artwork.
  - **No full song lyrics** and **no machine names** in any graphic or public text.
  - **Existing Overlays Preserved:** Keep existing live **Daily Devotion** and **Weather** OBS browser overlays intact inside the frame (no static weather slide).

---

## 2. Complete Workstream & Pass Plan

### Pass 1 — Headerless/Footerless Re-Renders + Spotlight Country Verification
1. Verify Afghanistan's official rank on **bibleaccesslist.org** / World Missions (Greg notes it is likely `#2`, not `#1`).
   - Label it **"Spotlight Country: Afghanistan"** and keep it pinned in **Position 1** while showing its accurate official rank.
2. Expand the persecuted-church nation list from Top 7 → **Top 15** restricted nations.
3. Strip baked-in headers and footers (and add ~`140px` top / ~`90px` bottom safe padding) from existing renderers:
   - `render-samples.mjs`
   - `afghanistan-slideshow/render-slides.mjs`
   - `2027-goals/render-goals.mjs`
   - `come-to-me-centerpiece/render-slides.mjs`
   - `render-persecuted-flashes.mjs` (updated for Top 15)
4. Re-render and verify zero double-header/double-footer overlap when layered behind `nye-2026-theme-frame.html`.

### Pass 2 — Animated 3D "Nations Reached" Globe (`nations-reached-globe.html`)
1. Port the `GlobalReachMap` 2D canvas globe code provided by Greg (`MAP_NATIONS` 149 reached countries / 94 itemized + `LAND_RINGS` + `projectGlobe` + `greatCircle` seed-planting arcs from US) into a **standalone, transparent `1920×1080` HTML/Canvas OBS Browser Source** (zero React or `grok/canvas` dependencies).
2. Theme colors to **Direction 1**: deep crimson (`#831D16`), warm gold (`#ffe7a3`), subtle translucent land outlines/grid, glowing seed-planting arcs.
3. Support URL parameters for flexible OBS layering (behind frosted glass cards OR in front with fruit/Spotlight segments):
   - `?size=` (globe radius scale), `?x=` / `?y=` (position), `?speed=` (rotation speed), `?opacity=`, `?arcs=1|0`, `?all=1|0` (all 194 vs reached only).

### Pass 3 — "Seeds Planted / Seeds Watered" Card + Apologetics 3D Flip Deck
1. **Gospel Card (`seeds-planted-watered.html` / PNG):** Two-column frosted dark-glass rounded cards over the Direction 1 background (headerless/footerless `1920×1080`) with **1 Corinthians 10:31 (ESV)**.
2. **Apologetics Flash Cards (`apologetics-flip-cards.html`):** Lightweight transparent `1920×1080` HTML/CSS OBS Browser Source with smooth 3D horizontal flip (`perspective` + `rotateY(180deg)`):
   - **Front:** Question only (**no numbers**) on frosted dark-glass crimson/gold card.
   - **Pause:** ~6–8 seconds → animated flip → **Back:** concise 2–3 sentence answer + **1 ESV Scripture anchor**.
   - Auto-advances on a continuous loop.
   - Starter questions (6–10):
     - *If God is good, why is there so much suffering and persecution?*
     - *Is the Bible actually trustworthy today?*
     - *What makes Jesus different from every other religious figure?*
     - *Can a new year really give you a clean slate?*
     - *Why pray if God already knows what we need?*
     - *What does it actually mean to follow Jesus—not just believe in Him?*

### Pass 4 — Broadcast Polish Additions & Midnight Escalation
1. **Midnight Escalation Neon Rim (`midnight-neon-rim.html`):** Transparent `1920×1080` HTML/CSS OBS Browser Source with a 10s scrolling crimson/gold/neon edge border + subtle background hue pulse.
   - URL modes: `?mode=calm`, `?mode=build`, `?mode=midnight` (short ~15–30s celebration flash at `00:00:00`, then auto-settles).
2. **Now-Playing Corner Chip (`now-playing-chip.html`):** Small frosted dark-glass pill for music blocks (song title + category tag like `Christmas Catalog`, `New Single`, or `Unreleased Preview`; zero full lyrics).
3. **`02 - Release Promo` & Top-of-Hour Reset Bumper:** Clean `1920×1080` headerless graphic spotlighting *A Simple Invitation* (Dec 25, 2026) and anchoring the X 60:00 drift-free cycle.
4. **Milestone Switchover Cards:** Dedicated headerless `1920×1080` cards for:
   - **11:30 AM PT (Dec 31, 2026):** *Afghanistan Enters 2027 (AFT)*
   - **12:00 AM PT (Jan 1, 2027):** *Happy New Year 2027 (Pacific Time)*
5. **Subtle CTA / Link Card:** Clean frosted glass card pointing to `www.strongerbygrace.com` (Daily Bible, Prayer, World Missions) — no platform-locked buttons.
6. **Be Right Back Card:** Matching Direction 1 headerless holding card for quick live resets.

### Pass 5 — Composite Verification & Run-of-Show Sync
1. Render headless Chrome / Playwright composite PNG previews (`1920×1080`) of key scenes layered behind `nye-2026-theme-frame.html` to verify spacing, contrast, readability, and zero overlap.
2. Update `RUN-OF-SHOW.md` and `README.md` inventory with every new HTML Browser Source and PNG/MP4 asset.

---

## 3. Existing Key Files (Already in Repo)

- `nye-2026-theme-frame.html` — Updated master transparent outer frame (`82px` logos, no bars).
- `countdown-kabul-to-pacific.html` — Existing live countdown Browser Source.
- `brainstorm.md` — Running brainstorm log from this session.
- `README.md` & `RUN-OF-SHOW.md` — Master broadcast rules and timing sheets.
- Sub-folders: `assets/`, `afghanistan-slideshow/`, `2027-goals/`, `come-to-me-centerpiece/`, `persecuted-church-flashes/`.

---

*When handing off across multiple turns, complete the current pass cleanly and end with:*
`Please say next to continue.`
