# Come to Me — Audio Direction & Swap-In Spec

This document defines the audio standard for the **"Come to Me" Centerpiece** (`come-to-me-centerpiece.mp4`), played right before **A Simple Invitation** / **02 - Release Promo** in the New Year's Eve 2026 -> 2027 livestream.

## Why the old audio was replaced

The previous synthesized bed felt thin, bright, and electronic/ASMR-like. For the highest-impact emotional moment of the night, the audio must feel **warm, human, reverent, and full-bodied**—supporting quiet reading, breathing, and prayer without distracting or fatiguing listeners on phones, TVs, or headphones.

## Musical Direction (for Greg's Approved Track)

- **Mood:** Reverent, tender, unhurried, deeply comforting, hopeful entering 2027.
- **Tempo:** `62–68 BPM` (free/rubato feel welcome).
- **Key:** `D major` / `B minor` (warm, open, grounded).
- **Primary Instrumentation:**
  - Warm felt or upright piano (soft hammers, natural room resonance, sparse single-note melodies and open fifth/third voicings).
  - Gentle cello or warm low string swells holding root notes and gentle inner motion.
  - Subtle, dark-warm analog pad or soft acoustic swell strictly underneath (no fizzy air, no shimmering high-frequency synth tails, no robotic pulsing).
- **Emotional Arc (matches the 2:30 / 150 s slideshow):**
  - `0:00 – 0:26` — Solo warm piano intro (Slide 01–02: *Come to Me* / *No Pretending*).
  - `0:26 – 0:56` — Low strings gently enter as weight is named (Slide 03–04: *If the Year Was Heavy* / *Matthew 11:28*).
  - `0:56 – 1:30` — Fullest warm harmony, open and peaceful (Slide 05–06: *Matthew 11:29–30*).
  - `1:30 – 2:00` — Deep, reverent swell into stillness (Slide 07–08: *The Cross* / *A Quiet Prayer*).
  - `2:00 – 2:30` — Gentle dawn resolution, soft piano chord fading to silence (Slide 09–10: *Stepping Into 2027* / *Come to Him*).

## Technical Broadcast Spec

- **Sample rate:** `48 kHz`, stereo
- **Codec (in MP4):** AAC-LC, `256 kbps` (or `192 kbps` minimum)
- **Loudness target:** `-16 LUFS` integrated (`loudnorm=I=-16:TP=-1.5:LRA=11`)
- **True peak ceiling:** `-1.5 dBTP` (zero clipping)
- **Tone shaping:** Keep `6–16 kHz` gentle and natural; avoid harsh upper-mid peaks (`2–4 kHz`) or fizzy high-end sheen.
- **Fades:** `3.0 s` gentle fade-in from silence; `4.5 s` slow fade-out to silence.

## Included Placeholder Bed

`warm-instrumental-bed.wav` is a newly generated warm placeholder bed using low-pass filtered felt-piano note voicings, deep cello-like harmonics, and soft warm pad swells in `D major / Bm7 / Gmaj7 / Asus4` at 64 BPM. It contains **zero** external samples, **zero** ASMR fizz, and is normalized below `-1.5 dBTP`.

## Swapping in Greg's Approved Instrumental Track

Once Greg approves a final piano/strings instrumental or unreleased recording, drop it in and run:

```bash
bash generated/nye-2027/come-to-me-centerpiece/swap-audio.sh /path/to/approved-track.wav
```

The script trims/fades the track to match the exact video duration, applies `-16 LUFS / -1.5 dBTP` loudness normalization, and remuxes the H.264 video stream losslessly (`-c:v copy`).

## Rights & Credits

- Greg Granger is a songwriter (never "AI artist").
- FrequentSuspicion is a project and an experience (never a "band").
- No full song lyrics are stored in this repository.
- Ecosystem: Stronger by Grace / SBG Records / Stronger by Grace Media / Outkast.
