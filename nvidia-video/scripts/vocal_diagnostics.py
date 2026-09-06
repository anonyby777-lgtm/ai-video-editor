#!/usr/bin/env python3
"""Diagnostics: per-second curves of center-vocalness, side ratio and RMS."""
import io
import subprocess
import sys
import wave

import numpy as np

FFMPEG = "node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg"
SR = 22050
WIN, HOP = 2048, 441
VOCAL_LO, VOCAL_HI = 180.0, 4500.0


def decode(path):
    p = subprocess.run([FFMPEG, "-v", "error", "-i", path, "-ac", "2",
                        "-ar", str(SR), "-c:a", "pcm_s16le", "-f", "wav",
                        "pipe:1"], capture_output=True, check=True)
    with wave.open(io.BytesIO(p.stdout)) as w:
        d = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, 2)
    return d.astype(np.float64) / 32768.0


def stft(x):
    n = 1 + (len(x) - WIN) // HOP
    win = np.hanning(WIN)
    out = np.empty((n, WIN // 2 + 1), dtype=np.float32)
    for i in range(n):
        out[i] = np.abs(np.fft.rfft(x[i * HOP: i * HOP + WIN] * win))
    return out


src = sys.argv[1]
st = decode(src)
mL, mR = stft(st[:, 0]), stft(st[:, 1])
freqs = np.fft.rfftfreq(WIN, 1.0 / SR)
band = (freqs >= VOCAL_LO) & (freqs <= VOCAL_HI)

sim = 2 * np.minimum(mL[:, band], mR[:, band]) / (mL[:, band] + mR[:, band] + 1e-9)
mag = 0.5 * (mL[:, band] + mR[:, band])
ref = np.median(mag[mag > 0])
vocalness = (sim ** 2 * np.log1p(mag / ref)).sum(axis=1)

mid = 0.5 * (mL + mR)
side = 0.5 * (mL - mR)
side_ratio = side.sum(axis=1) / (mid.sum(axis=1) + side.sum(axis=1) + 1e-9)

rms = np.sqrt((st ** 2).mean(axis=1))
fps = SR / HOP

def per_sec(x, agg="mean"):
    n = int(len(x) / fps)
    if agg == "mean":
        return np.array([x[int(i * fps):int((i + 1) * fps)].mean() for i in range(n)])
    return np.array([np.percentile(x[int(i * fps):int((i + 1) * fps)], q) for i in range(n)])

vs = per_sec(vocalness)
sr_ = per_sec(side_ratio)
rm = per_sec(rms)
n = min(len(vs), len(sr_), len(rm))

def scale(vals, lo, hi):
    idx = np.clip(((vals - lo) / (hi - lo) * 7), 0, 7).astype(int)
    return "".join(" .:-=+*#"[i] for i in idx)

top = np.percentile(vs, 98)
print("cols: V=center-vocalness | S=side-ratio(high=wide/instr) | R=rms")
for i in range(0, n, 60):
    print(f"{i:4d}s V {scale(vs[i:i+60], 0, top)}")
    print(f"      S {scale(sr_[i:i+60], np.percentile(sr_, 5), np.percentile(sr_, 95))}")
    print(f"      R {scale(rm[i:i+60], 0, np.percentile(rm, 95))}")
print("\nV percentiles:", {p: round(float(np.percentile(vs, p)), 2) for p in (5, 25, 50, 75, 95, 98)})
print("S percentiles:", {p: round(float(np.percentile(sr_, p)), 3) for p in (5, 25, 50, 75, 95)})
print("\nVocalness by 10s blocks (mean):")
for i in range(0, n, 10):
    print(f"  {i:3d}-{i+10:3d}s  V={vs[i:i+10].mean():7.2f}  S={sr_[i:i+10].mean():.3f}  R={rm[i:i+10].mean():.3f}")
