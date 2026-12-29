# Come to Me — NYE 2026 -> 2027 Broadcast Centerpiece

The unhurried, full-bleed `1920×1080` centerpiece slideshow played immediately before **A Simple Invitation** / **02 - Release Promo** in the New Year’s Eve 2026 -> 2027 livestream.

## Design & Production Rules Met

- **Full-bleed 1920×1080** edge-to-edge cinematic artwork — zero flat black boxes, zero plain text walls.
- **No Ken Burns zoom effects** — smooth, unhurried `2.0 s` crossfades only (plus gentle fade-in from black and fade-out to black).
- **Headerless inner slides** — safe zone respects `nye-2026-theme-frame.png` (top header `102 px`, bottom footer `68 px`).
- **Scripture & Copy** — centered on **Matthew 11:28–30 (ESV)**, word for word, across three dedicated breathing slides, followed by the cross, a quiet prayer, and one honest step into 2027.
- **Typography** — large, stream-readable, clean thinner weights (`Barlow Condensed` 300, `Inter` 300–400, `Georgia` italic for Scripture).
- **Audio** — replaced the old thin electronic/ASMR-like sound with a warm, low-pass filtered felt-piano / low-strings / warm-pad placeholder bed (`warm-instrumental-bed.wav`, 48 kHz stereo, `-16 LUFS / -1.5 dBTP`). See [AUDIO-BRIEF.md](./AUDIO-BRIEF.md) and run `swap-audio.sh` to drop in Greg’s approved instrumental recording in one command.
- **Identity & Safety** — Greg Granger is a songwriter (never "AI artist"). FrequentSuspicion is a project and an experience (never a "band"). Ecosystem: **Stronger by Grace**, **SBG Records**, **Stronger by Grace Media**, and **Outkast**. No full song lyrics and no machine names appear in any asset or public copy.

## Slide Flow & Pacing (`150.0 s` / `2:30` total)

| Slide | File | Hold | Purpose |
| --- | --- | --- | --- |
| 01 | `01-title.png` | 14 s | *Come to Me* — opening title card |
| 02 | `02-no-pretending.png` | 15 s | *No Pretending.* — honest welcome leaving 2026 |
| 03 | `03-if-the-year-was-heavy.png` | 15 s | *If the Year Was Heavy* — naming exhaustion & grief |
| 04 | `04-matthew-11-28.png` | 19 s | Matthew 11:28 (ESV) — *“Come to me…”* |
| 05 | `05-matthew-11-29.png` | 19 s | Matthew 11:29 (ESV) — *“Take my yoke upon you…”* |
| 06 | `06-matthew-11-30.png` | 17 s | Matthew 11:30 (ESV) — *“For my yoke is easy…”* |
| 07 | `07-the-cross.png` | 17 s | *Mercy Reaches Further Than Ruin* — the cross |
| 08 | `08-a-quiet-prayer.png` | 19 s | *Pause & Pray* — guided prayer & breath |
| 09 | `09-entering-2027.png` | 16 s | *One Honest Step* — Meet Jesus, Grace Is a Gift, Walk With Him |
| 10 | `10-end-card.png` | 17 s | *Come to Him.* — invitation & live links |

## Asset Inventory

- `come-to-me-centerpiece.mp4` — Finished `1920×1080`, `30 fps`, H.264 `yuv420p`, `150.0 s`, stereo AAC `48 kHz / 256 kbps` (`-16 LUFS / -1.5 dBTP`).
- `01-title.png` – `10-end-card.png` — Individual `1920×1080` headerless PNG slides.
- `warm-instrumental-bed.wav` — Warm placeholder stereo instrumental bed (felt piano + low strings + dark warm pad).
- `AUDIO-BRIEF.md` — Full audio direction & technical broadcast spec.
- `swap-audio.sh` — One-command lossless video remux to swap in an approved instrumental track.
- `render-slides.mjs`, `make_warm_bed.py`, `build-video.sh` — Reproducible build scripts.

## Rebuild / Swap Audio

```bash
# Re-render slides
node render-slides.mjs

# Rebuild MP4 with current warm bed
bash build-video.sh

# Swap in Greg's approved instrumental track (lossless video copy + -16 LUFS norm)
bash swap-audio.sh /path/to/approved-track.wav
```

## Deployment Note

Pending Greg’s review before live broadcast. Show updates deploy to the primary show host first; no machine names are placed on thumbnails or public copy.
