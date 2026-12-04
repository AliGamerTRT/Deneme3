#!/usr/bin/env python3
"""
Original procedural music bed for the STYLE-TEST films (music3.wav).
Same synthesis approach as make_audio2.py (no third-party recordings): a
curious, light C-major arc with a plucky marimba-ish arp and a soft 96 BPM
pulse, tuned to the boredom/attention narration (50.28 s + 1.62 s tail).

Deterministic: numpy default_rng(11). Re-run:
    python3 tools/make_audio3.py
Output: public/audio/music3.wav (44.1 kHz, 16-bit stereo).
"""
import numpy as np
from scipy import signal
from pathlib import Path
import wave

SR = 44100
RNG = np.random.default_rng(11)
OUT = Path(__file__).resolve().parent.parent / "public" / "audio"
TOTAL = 51.9  # narration 50.28 s + 1.62 s deliberate tail


def write_wav(path: Path, x: np.ndarray, stereo: bool = False):
    x = np.clip(x, -1.0, 1.0)
    data = (x * 32767).astype(np.int16)
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2 if stereo else 1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    peak = float(np.max(np.abs(x))) if x.size else 0.0
    rms = float(np.sqrt(np.mean(x**2))) if x.size else 0.0
    print(f"{path.name:22s} peak={peak:.3f} rms={rms:.4f}")


def env(n: int, a: float, r: float) -> np.ndarray:
    e = np.ones(n)
    ai, ri = int(a * SR), int(r * SR)
    if ai > 0:
        e[:ai] = np.linspace(0, 1, ai) ** 1.5
    if ri > 0:
        e[-ri:] = np.linspace(1, 0, ri) ** 1.5
    return e


def lowpass(x: np.ndarray, fc: float, order: int = 4) -> np.ndarray:
    b, a = signal.butter(order, fc / (SR / 2), btype="low")
    return signal.lfilter(b, a, x)


def pad(freqs, dur, gain=0.1, detune=0.0015):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for f in freqs:
        for d in (1 - detune, 1 + detune):
            x += np.sin(2 * np.pi * f * d * t + RNG.uniform(0, 2 * np.pi))
    x = lowpass(x, 1600)
    return x * env(n, 0.8, 1.0) * gain / max(1, len(freqs))


def pluck(freq, dur=0.5, gain=0.1):
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.sin(2 * np.pi * freq * t)
    y += 0.4 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 14)
    y += 0.2 * np.sin(2 * np.pi * freq * 3 * t) * np.exp(-t * 20)
    y *= np.exp(-t * 6.5) * env(n, 0.004, 0.08)
    return y * gain


def thump(freq=70, dur=0.16, gain=0.05):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = freq * np.exp(-t * 8) + 40
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 12) * env(n, 0.003, 0.03) * gain


def music():
    n = int(TOTAL * SR)
    x = np.zeros(n)

    def add(seg, start):
        s = int(start * SR)
        e = min(n, s + len(seg))
        if s < 0:
            seg = seg[-s:]
            s = 0
        x[s:e] += seg[: e - s]

    # Light pads — C major arc, curious and warm.
    add(pad([130.81, 196.0, 261.63, 329.63], 11.0, 0.13), 0.0)     # C (hook → boredom)
    add(pad([174.61, 261.63, 349.23], 11.0, 0.12), 11.0)           # F (too easy/hard)
    add(pad([146.83, 220.0, 293.66], 9.0, 0.12), 22.0)             # Dm (reason → switching)
    add(pad([196.0, 293.66, 392.0], 8.5, 0.12), 31.0)              # G (the test)
    add(pad([130.81, 196.0, 261.63, 329.63], 13.0, 0.13), 39.5)    # C (mug question → outro)

    # Plucky marimba arp — playful, 96 BPM eighth notes, C-major pentatonic.
    beat = 60.0 / 96.0
    step = beat / 2
    notes = [261.63, 329.63, 392.0, 440.0, 523.25, 392.0, 329.63, 440.0]
    tt = 3.0
    i = 0
    while tt < 46.0:
        g = 0.05 if 32.0 <= tt <= 40.0 else 0.07   # duck under the study stretch
        add(pluck(notes[i % len(notes)], 0.45, g), tt)
        tt += step
        i += 1

    bt = 11.0
    while bt < 44.0:
        add(thump(gain=0.04), bt)
        bt += beat

    air = lowpass(RNG.standard_normal(n), 600) * 0.010
    x += air * env(n, 1.5, 2.0)

    x *= env(n, 0.6, 0.01)
    fo = int(1.55 * SR)
    x[-fo:] *= np.linspace(1, 0, fo) ** 1.4
    x /= max(1e-9, np.max(np.abs(x)))
    x *= 0.30

    d = int(0.011 * SR)
    right = np.concatenate([np.zeros(d), x[:-d]]) * 0.9 + x * 0.1
    stereo = np.stack([x, right], axis=1)
    write_wav(OUT / "music3.wav", stereo, stereo=True)


if __name__ == "__main__":
    music()
    print("done — original procedural music bed for the style-test films (CC0-equivalent)")
