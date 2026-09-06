#!/usr/bin/env python3
"""
Vocal-activity analysis for the anime music video subtitle timing.

Strategy: vocals are almost always centre-panned. For every STFT bin we
measure how similar the left and right channels are
(sim = 2*min(|L|,|R|)/(|L|+|R|)); centre-panned energy scores ~1, wide
instruments score low. Summing similarity-weighted magnitude over the vocal
frequency band gives a per-frame "vocalness" curve, from which we extract
the segments where a line is being sung.

Output: JSON list of {start, end} segments (seconds).

Run:  python3 scripts/vocal_analysis.py <audio.mp3> <out.json> [--map]
"""
import io
import json
import subprocess
import sys
import wave

import numpy as np

FFMPEG = "node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg"
SR = 22050
WIN = 2048        # ~93 ms
HOP = 441         # ~20 ms  -> 50 fps
VOCAL_LO, VOCAL_HI = 180.0, 4500.0


def decode_stereo(path: str) -> np.ndarray:
    proc = subprocess.run(
        [FFMPEG, "-v", "error", "-i", path, "-ac", "2", "-ar", str(SR),
         "-c:a", "pcm_s16le", "-f", "wav", "pipe:1"],
        capture_output=True, check=True)
    with wave.open(io.BytesIO(proc.stdout)) as w:
        n = w.getnframes()
        data = np.frombuffer(w.readframes(n), dtype=np.int16).reshape(-1, 2)
    return data.astype(np.float64) / 32768.0


def stft_mag(x: np.ndarray) -> np.ndarray:
    n_frames = 1 + (len(x) - WIN) // HOP
    win = np.hanning(WIN)
    out = np.empty((n_frames, WIN // 2 + 1), dtype=np.float32)
    for i in range(n_frames):
        out[i] = np.abs(np.fft.rfft(x[i * HOP: i * HOP + WIN] * win))
    return out


def main() -> None:
    src, dst = sys.argv[1], sys.argv[2]
    show_map = "--map" in sys.argv

    stereo = decode_stereo(src)
    print(f"decoded {len(stereo)/SR:.1f}s @ {SR} Hz stereo")

    mL = stft_mag(stereo[:, 0])
    mR = stft_mag(stereo[:, 1])
    freqs = np.fft.rfftfreq(WIN, 1.0 / SR)
    band = (freqs >= VOCAL_LO) & (freqs <= VOCAL_HI)

    Lb, Rb = mL[:, band], mR[:, band]
    sim = 2.0 * np.minimum(Lb, Rb) / (Lb + Rb + 1e-9)      # 1 = centre-panned
    avg_mag = 0.5 * (Lb + Rb)
    frame = float(np.median(avg_mag[avg_mag > 0])) if np.any(avg_mag > 0) else 1.0
    vocal = (sim ** 2 * np.log1p(avg_mag / frame)).sum(axis=1)

    # smooth ~0.4 s
    k = 20
    vocal = np.convolve(vocal, np.ones(k) / k, mode="same")

    # adaptive threshold: rolling 75th percentile over ~16 s + margin
    roll = 800
    thr = np.array([
        np.percentile(vocal[max(0, i - roll): i + roll], 75)
        for i in range(len(vocal))
    ])
    v = vocal - thr
    vmax = np.percentile(v, 97)
    on_t, off_t = 0.28 * vmax, 0.10 * vmax
    min_on, min_off = 4, 10

    fps = SR / HOP
    state = False
    on_count = off_count = 0
    cand = 0
    segments = []
    for i in range(len(v)):
        a = v[i] > on_t
        on_count = on_count + 1 if a else 0
        off_count = 0 if a else off_count + 1
        if not state and on_count >= min_on:
            state, cand = True, i - min_on
        elif state and off_count >= min_off:
            state = False
            segments.append((cand / fps, (i - min_off) / fps))
    if state:
        segments.append((cand / fps, len(v) / fps))

    segments = [(s, e) for s, e in segments if e - s >= 0.5]
    merged = []
    for s, e in segments:
        if merged and s - merged[-1][1] < 0.5:
            merged[-1] = (merged[-1][0], max(merged[-1][1], e))
        else:
            merged.append((s, e))
    merged = [(round(s, 2), round(e, 2)) for s, e in merged if e - s >= 0.5]

    with open(dst, "w") as f:
        json.dump(merged, f, indent=1)
    print(f"{len(merged)} vocal segments -> {dst}")

    marks = np.zeros(int(len(v) / fps) + 1, dtype=int)
    for s, e in merged:
        marks[int(s): int(np.ceil(e))] = 1
    if show_map:
        chars = " .:-=+*#"
        per_sec = np.array([
            vocal[int(i * fps): int((i + 1) * fps)].mean()
            for i in range(len(marks))
        ])
        top = np.percentile(per_sec, 98) + 1e-9
        print("\nVocalness per second (quiet->loud: ' .:-=+*#' | marks are detected vocals):")
        for i in range(0, len(marks), 60):
            row = "".join(chars[min(7, int(8 * per_sec[j] / top))]
                          if j < len(per_sec) else " "
                          for j in range(i, min(i + 60, len(marks))))
            tag = "".join("#" if m else "." for m in marks[i:i + 60])
            print(f"{i:4d}s {row}")
            print(f"      {tag}")
    total = sum(e - s for s, e in merged)
    print(f"\nsung time: {total:.0f}s of {len(stereo)/SR:.0f}s "
          f"({100*total*SR/len(stereo):.0f}%)")


if __name__ == "__main__":
    main()
