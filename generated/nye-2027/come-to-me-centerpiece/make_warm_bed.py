#!/usr/bin/env python3
"""
Synthesizes a warm, reverent, full-bodied stereo placeholder instrumental bed
(48 kHz, 150.0 s) in D major / Bm7 / Gmaj7 / Asus4 for the "Come to Me" centerpiece.

Design goals:
- Warm felt-piano voicings (fundamental + gentle 2nd/3rd harmonics, soft attack)
- Deep cello/low-string root swells
- Dark, low-passed warm pad (zero fizzy high frequencies or ASMR sheen)
- Gentle 3.0 s fade-in and 4.5 s fade-out
- Normalized cleanly below -1.5 dBTP (zero clipping)
"""
import math
import os
import struct
import wave

SR = 48000
DURATION = 150.0
N = int(SR * DURATION)

# Frequencies (Hz)
NOTE = {
    "D2": 73.42, "E2": 82.41, "F#2": 92.50, "G2": 98.00, "A2": 110.00, "B2": 123.47,
    "D3": 146.83, "E3": 164.81, "F#3": 185.00, "G3": 196.00, "A3": 220.00, "B3": 246.94,
    "C#4": 277.18, "D4": 293.66, "E4": 329.63, "F#4": 369.99, "G4": 392.00, "A4": 440.00, "B4": 493.88,
    "D5": 587.33, "E5": 659.25, "F#5": 739.99,
}

# 8-bar-style slow harmonic progression (7.5s per chord = 30s per 4-chord cycle, 5 full cycles = 150s)
BAR_LEN = 7.5
CHORDS = [
    # (bass, pad_notes, piano_melody[(offset_s, note_name, amp)])
    ("D2", ["D3", "A3", "F#4"], [(0.2, "F#4", 0.32), (2.2, "E4", 0.20), (4.1, "D4", 0.26)]),
    ("B2", ["B2", "F#3", "D4", "A3"], [(0.2, "D4", 0.30), (2.5, "F#4", 0.22), (4.6, "E4", 0.20)]),
    ("G2", ["G2", "D3", "B3", "F#3"], [(0.2, "B3", 0.28), (2.1, "D4", 0.24), (4.3, "F#4", 0.22)]),
    ("A2", ["A2", "E3", "D4", "A3"], [(0.2, "E4", 0.26), (2.4, "D4", 0.22), (4.8, "C#4", 0.18)]),
]

def felt_piano(t, f):
    # Soft hammer onset + warm fundamental-heavy decay
    if t < 0:
        return 0.0
    env = (1.0 - math.exp(-t * 38.0)) * math.exp(-t * 0.62)
    s = (
        1.00 * math.sin(2.0 * math.pi * f * t)
        + 0.24 * math.sin(2.0 * math.pi * (f * 2.0) * t) * math.exp(-t * 1.1)
        + 0.06 * math.sin(2.0 * math.pi * (f * 3.0) * t) * math.exp(-t * 2.0)
    )
    return s * env

def main():
    out_dir = os.path.dirname(os.path.abspath(__file__))
    out_path = os.path.join(out_dir, "warm-instrumental-bed.wav")

    left = [0.0] * N
    right = [0.0] * N

    num_bars = int(math.ceil(DURATION / BAR_LEN))

    for bar_idx in range(num_bars):
        t0 = bar_idx * BAR_LEN
        bass_name, pad_names, piano_notes = CHORDS[bar_idx % len(CHORDS)]

        # Emotional arc swell: gentle intro -> fuller middle -> quiet outro
        mid_t = t0 + BAR_LEN * 0.5
        if mid_t < 26.0:
            arc_strings = 0.25 + 0.55 * (mid_t / 26.0)
        elif mid_t < 118.0:
            arc_strings = 0.85 + 0.15 * math.sin((mid_t - 26.0) / 92.0 * math.pi)
        else:
            arc_strings = max(0.28, 0.85 - 0.55 * ((mid_t - 118.0) / 32.0))

        # 1) Warm low cello / bass swell
        f_bass = NOTE[bass_name]
        s_start = max(0, int(t0 * SR))
        s_end = min(N, int((t0 + BAR_LEN + 1.2) * SR))
        bar_dur = (s_end - s_start) / SR
        for i in range(s_start, s_end):
            lt = (i - s_start) / SR
            env = math.sin(math.pi * min(1.0, lt / bar_dur)) ** 0.85
            vib = 1.0 + 0.0018 * math.sin(2.0 * math.pi * 4.2 * lt)
            val = (
                0.78 * math.sin(2.0 * math.pi * f_bass * vib * lt)
                + 0.22 * math.sin(2.0 * math.pi * f_bass * 2.0 * vib * lt)
            ) * env * 0.18 * arc_strings
            left[i] += val
            right[i] += val

        # 2) Subtle dark warm pad (slight stereo detune for width)
        for p_idx, pname in enumerate(pad_names):
            fp = NOTE[pname]
            pan = 0.35 + 0.30 * (p_idx / max(1, len(pad_names) - 1))
            l_gain = math.cos(pan * math.pi * 0.5)
            r_gain = math.sin(pan * math.pi * 0.5)
            for i in range(s_start, s_end):
                lt = (i - s_start) / SR
                env = math.sin(math.pi * min(1.0, lt / bar_dur)) ** 1.15
                sl = math.sin(2.0 * math.pi * (fp * 0.9985) * lt)
                sr = math.sin(2.0 * math.pi * (fp * 1.0015) * lt)
                amp = 0.048 * env * arc_strings
                left[i] += sl * amp * l_gain
                right[i] += sr * amp * r_gain

        # 3) Sparse warm felt-piano notes
        for offset_s, pname, pamp in piano_notes:
            nt0 = t0 + offset_s
            if nt0 >= DURATION:
                continue
            fp = NOTE[pname]
            ps = int(nt0 * SR)
            pe = min(N, int((nt0 + 6.5) * SR))
            pan = 0.42 if pname in ("D4", "B3", "C#4") else 0.58
            l_gain = math.cos(pan * math.pi * 0.5)
            r_gain = math.sin(pan * math.pi * 0.5)
            for i in range(ps, pe):
                lt = (i - ps) / SR
                val = felt_piano(lt, fp) * pamp * 0.34
                left[i] += val * l_gain
                right[i] += val * r_gain

    # Global one-pole low-pass filter (~1.4 kHz warmth) + soft fades + headroom
    alpha = 0.165
    lp_l = 0.0
    lp_r = 0.0
    peak = 1e-6

    fade_in = int(3.0 * SR)
    fade_out = int(4.5 * SR)

    for i in range(N):
        lp_l += alpha * (left[i] - lp_l)
        lp_r += alpha * (right[i] - lp_r)
        g = 1.0
        if i < fade_in:
            g = math.sin((i / fade_in) * math.pi * 0.5)
        elif i >= N - fade_out:
            rem = N - 1 - i
            g = math.sin((rem / fade_out) * math.pi * 0.5)
        sl = math.tanh(lp_l * 1.15) * g
        sr = math.tanh(lp_r * 1.15) * g
        left[i] = sl
        right[i] = sr
        a = max(abs(sl), abs(sr))
        if a > peak:
            peak = a

    # Target -1.8 dBTP (~0.812)
    target = 0.812
    scale = target / peak if peak > 0 else 1.0

    with wave.open(out_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        buf = bytearray()
        for i in range(N):
            il = max(-32767, min(32767, int(left[i] * scale * 32767.0)))
            ir = max(-32767, min(32767, int(right[i] * scale * 32767.0)))
            buf.extend(struct.pack("<hh", il, ir))
        wf.writeframes(buf)

    print(f"Wrote {out_path} ({DURATION:.1f}s, {SR}Hz stereo, peak={target:.3f})")

if __name__ == "__main__":
    main()
