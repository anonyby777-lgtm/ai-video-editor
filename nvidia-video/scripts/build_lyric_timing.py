#!/usr/bin/env python3
"""
Full lyric-timing pipeline for the AnimeMusicVideo composition.

The song mix is near-mono, so centre-channel extraction is useless. Instead we:
  1. band-pass the audio to kill the bass (which dominates pyin),
  2. run pyin twice — vocal register (200-800 Hz) and upper register
     (500-1600 Hz, catches the 2nd harmonic of the voice),
  3. build a voiced-density curve, segment it with hysteresis,
  4. fill micro-gaps, split phrases at breath dips, absorb too-short
     fragments into their nearest neighbour,
  5. emit phrase {start, end} segments used as LYRICS timings so subtitles
     appear ONLY while a line is actually being sung.

Run:
  python3 scripts/build_lyric_timing.py <song.mp3> <phrases.json>

Requires: numpy, scipy, librosa (pip install numpy scipy librosa) and the
Remotion compositor ffmpeg binary in node_modules.
"""
import io
import json
import subprocess
import sys
import wave

import numpy as np
import librosa
from scipy.signal import butter, sosfilt

SR = 22050
HOP = 441
FPS = SR / HOP
FFMPEG = "node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg"
SONG_END = 240.0


def decode(path: str) -> np.ndarray:
    p = subprocess.run([FFMPEG, "-v", "error", "-i", path, "-ac", "1",
                        "-ar", str(SR), "-c:a", "pcm_s16le", "-f", "wav",
                        "pipe:1"], capture_output=True, check=True)
    with wave.open(io.BytesIO(p.stdout)) as w:
        return np.frombuffer(w.readframes(w.getnframes()),
                             dtype=np.int16).astype(np.float64) / 32768.0


def pyin_band(y: np.ndarray, lo: int, hi: int, fmin: int, fmax: int):
    sos = butter(6, [lo, hi], btype="band", fs=SR, output="sos")
    yb = sosfilt(sos, y)
    f0, _, _ = librosa.pyin(yb, fmin=fmin, fmax=fmax, sr=SR,
                            frame_length=2048, hop_length=HOP, fill_na=np.nan)
    return (~np.isnan(f0)).astype(float)


def segments(v: np.ndarray):
    on_t, off_t, min_on, min_off = 0.35, 0.10, 5, 10
    state, on_c, off_c, cand, segs = False, 0, 0, 0, []
    for i, x in enumerate(v):
        a = x > on_t
        on_c = on_c + 1 if a else 0
        off_c = 0 if a else off_c + 1
        if not state and on_c >= min_on:
            state, cand = True, i - min_on
        elif state and off_c >= min_off:
            state = False
            segs.append([cand / FPS, (i - min_off) / FPS])
    if state:
        segs.append([cand / FPS, len(v) / FPS])
    return [s for s in segs if s[1] - s[0] >= 0.5]


def split_at_dips(v: np.ndarray, s: float, e: float):
    ia, ib = int(s * FPS), int(e * FPS)
    win = v[ia:ib]
    if len(win) < int(1.2 * FPS):
        return [[s, e]]
    thresh = max(0.14, 0.32 * max(win.mean(), 0.2))
    below = win < thresh
    cuts, j = [], 0
    while j < len(below):
        if below[j]:
            j2 = j
            while j2 < len(below) and below[j2]:
                j2 += 1
            if (j2 - j >= int(0.10 * FPS) and j > int(0.25 * FPS)
                    and j2 < len(win) - int(0.25 * FPS)):
                cuts.append((j + j2) // 2)
            j = j2
        else:
            j += 1
    pts = [s] + [(ia + c) / FPS for c in cuts] + [e]
    return [[a, b] for a, b in zip(pts, pts[1:]) if b - a >= 0.6]


def absorb_short(items, min_len=1.3, max_gap=1.5):
    changed = True
    while changed:
        changed = False
        for j, (s, e) in enumerate(items):
            if e - s >= min_len:
                continue
            prev_gap = s - items[j - 1][1] if j > 0 else 1e9
            next_gap = items[j + 1][0] - e if j + 1 < len(items) else 1e9
            if prev_gap == 1e9 and next_gap == 1e9:
                break
            if min(prev_gap, next_gap) > max_gap:
                items.pop(j)
            elif prev_gap <= next_gap:
                items[j - 1][1] = max(items[j - 1][1], e)
                items.pop(j)
            else:
                items[j + 1][0] = min(items[j + 1][0], s)
                items.pop(j)
            changed = True
            break
    return items


def main() -> None:
    src, dst = sys.argv[1], sys.argv[2]
    y = decode(src)
    vo = pyin_band(y, 240, 2200, 200, 800)
    vu = pyin_band(y, 600, 3200, 500, 1600)
    raw = np.maximum(vo, vu)
    v = np.convolve(raw, np.ones(int(0.12 * FPS)) / int(0.12 * FPS), mode="same")

    segs = segments(v)
    merged = []
    for s in segs:
        if merged and s[0] - merged[-1][1] < 0.55:
            merged[-1][1] = max(merged[-1][1], s[1])
        else:
            merged.append(list(s))
    i = 1
    while i < len(merged):
        if merged[i][0] - merged[i - 1][1] < 1.8:
            merged[i - 1][1] = merged[i][1]
            del merged[i]
        else:
            i += 1

    phrases = []
    for s, e in merged:
        phrases.extend(split_at_dips(v, s, e))
    final = []
    for s, e in phrases:
        guard = 0
        while e - s > 7.0 and guard < 20:
            guard += 1
            ia, ib = int(s * FPS), int(e * FPS)
            win = v[ia:ib]
            wlen = int(0.4 * FPS)
            cs = np.convolve(win, np.ones(wlen) / wlen, mode="same")
            lo, hi = int(len(win) * 0.22), int(len(win) * 0.78)
            cut = (ia + lo + int(np.argmin(cs[lo:hi]))) / FPS
            if cut - s < 1.2 or e - cut < 1.2:
                break
            final.append([s, cut])
            s = cut
        final.append([s, e])

    out = absorb_short([list(p) for p in final])
    out = [p for p in out if p[0] < 220.0]  # outro is instrumental
    for i in range(1, len(out)):
        if out[i][0] < out[i - 1][1]:
            out[i][0] = out[i - 1][1]
    out = [[round(max(0.0, s - 0.15), 2), round(min(SONG_END, e + 0.15), 2)]
           for s, e in out]

    with open(dst, "w") as f:
        json.dump(out, f, indent=1)
    sung = sum(e - s for s, e in out)
    print(f"{len(out)} phrases, {sung:.0f}s sung ({100*sung/SONG_END:.0f}%) -> {dst}")


if __name__ == "__main__":
    main()
