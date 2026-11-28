#!/usr/bin/env python3
"""
Original procedural audio for the explainer (master-prompt music option 3:
Openverse API is unreachable from this sandbox, so the bed and all SFX are
synthesized here — no third-party recordings, no imitation of any song).

Deterministic: numpy default_rng(42). Edit sections/gains below and re-run:
    python3 tools/make_audio.py
Outputs: public/audio/music.wav + public/audio/sfx/*.wav (44.1 kHz, 16-bit).
"""
import numpy as np
from scipy import signal
from pathlib import Path
import wave

SR = 44100
RNG = np.random.default_rng(42)
OUT = Path(__file__).resolve().parent.parent / "public" / "audio"
TOTAL = 65.5  # narration 63.86 s + 1.64 s deliberate tail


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
    """Attack/release envelope in seconds."""
    t = np.arange(n) / SR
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
    """Slow ambient pad: slightly detuned sine pairs, low-passed, long env."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for f in freqs:
        for d in (1 - detune, 1 + detune):
            x += np.sin(2 * np.pi * f * d * t + RNG.uniform(0, 2 * np.pi))
    x /= 2 * len(freqs)
    x = lowpass(x, 1200)
    return x * env(n, min(1.2, dur * 0.3), min(1.6, dur * 0.4)) * gain


def noise_band(dur, f0, f1, gain=0.1):
    """Band-passed noise with a sweeping center — whooshes/risers/air."""
    n = int(dur * SR)
    x = RNG.standard_normal(n)
    # time-varying sweep via two filtered copies crossfaded
    b0, a0 = signal.butter(3, [max(40, f0 * 0.6) / (SR / 2), min(20000, f0 * 1.8) / (SR / 2)], btype="band")
    b1, a1 = signal.butter(3, [max(40, f1 * 0.6) / (SR / 2), min(20000, f1 * 1.8) / (SR / 2)], btype="band")
    y0 = signal.lfilter(b0, a0, x)
    y1 = signal.lfilter(b1, a1, x)
    k = np.linspace(0, 1, n)
    y = y0 * (1 - k) + y1 * k
    y /= max(1e-9, np.max(np.abs(y)))
    return y * gain


def thump(freq=55, dur=0.2, gain=0.06):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = freq * np.exp(-t * 6) + 30
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 14) * gain


def music():
    n = int(TOTAL * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)

    def add(seg, start):
        s = int(start * SR)
        e = min(n, s + len(seg))
        x[s:e] += seg[: e - s]

    # Section pads — a restrained D-minor → D-major arc matching the film.
    add(pad([73.42, 110.0, 146.83, 174.61], 11.6, 0.16), 0.0)          # A hook/contrast (Dm)
    add(pad([116.54, 174.61, 220.0], 14.6, 0.15), 10.86)               # B mechanism (Bb)
    add(pad([130.81, 196.0, 233.08], 10.9, 0.15), 24.84)               # C evolution/term (Cm)
    add(pad([87.31, 130.81, 174.61, 220.0], 18.4, 0.15), 35.10)        # D modern examples (F)
    add(pad([146.83, 220.0, 293.66, 369.99], 6.6, 0.16), 52.64)        # E the turn (D major)
    add(pad([146.83, 220.0, 293.66, 440.0], 6.9, 0.15), 58.66)         # F resolve (D major)

    # Soft 72 BPM sub pulse under the explanation (12 s → 52.6 s).
    beat = 60.0 / 72.0
    bt = 12.0
    while bt < 52.6:
        add(thump(gain=0.05), bt)
        bt += beat

    # Air: very quiet low-passed noise floor.
    air = lowpass(RNG.standard_normal(n), 500) * 0.012
    x += air * env(n, 2.0, 2.5)

    # Gentle transition swells at the three structural turns.
    for tt in (10.86, 32.02, 52.64):
        add(noise_band(0.9, 300, 1800, 0.05) * env(int(0.9 * SR), 0.5, 0.35), tt - 0.45)

    # Master shape: fade in, hold, fade out across the tail.
    x *= env(n, 0.7, 0.01)
    fo = int(1.55 * SR)
    x[-fo:] *= np.linspace(1, 0, fo) ** 1.4
    x /= max(1e-9, np.max(np.abs(x)))
    x *= 0.30  # headroom; final level set by props.levels.music in Remotion

    # Slight stereo width from a delayed copy.
    d = int(0.011 * SR)
    right = np.concatenate([np.zeros(d), x[:-d]]) * 0.9 + x * 0.1
    stereo = np.stack([x, right], axis=1)
    write_wav(OUT / "music.wav", stereo, stereo=True)


def sfx():
    def impact(dur, f0, f1, g):
        n = int(dur * SR)
        t = np.arange(n) / SR
        f = f1 + (f0 - f1) * np.exp(-t * 9)
        ph = 2 * np.pi * np.cumsum(f) / SR
        body = np.sin(ph) * np.exp(-t * 7)
        burst = lowpass(RNG.standard_normal(n), 900) * np.exp(-t * 40) * 0.5
        y = (body + burst) * env(n, 0.004, 0.05)
        return y / max(1e-9, np.max(np.abs(y))) * g

    def whoosh(dur, g):
        y = noise_band(dur, 400, 2400, 1.0)
        n = len(y)
        e = np.sin(np.linspace(0, np.pi, n)) ** 1.6
        return y * e * g

    def tone(dur, f0, f1, g, decay=18):
        n = int(dur * SR)
        t = np.arange(n) / SR
        f = f1 + (f0 - f1) * np.exp(-t * 10)
        ph = 2 * np.pi * np.cumsum(f) / SR
        return np.sin(ph) * np.exp(-t * decay) * env(n, 0.003, 0.03) * g

    def click(dur, f, g):
        n = int(dur * SR)
        t = np.arange(n) / SR
        y = np.sin(2 * np.pi * f * t) * np.exp(-t * 90)
        y += RNG.standard_normal(n) * np.exp(-t * 200) * 0.2
        return y * env(n, 0.002, 0.01) * g

    def riser(dur, g):
        n = int(dur * SR)
        t = np.arange(n) / SR
        y = noise_band(dur, 300, 3000, 1.0)
        f = 200 + 400 * (t / dur) ** 2
        y += 0.4 * np.sin(2 * np.pi * np.cumsum(f) / SR)
        e = (t / dur) ** 2.2
        y = y * e
        return y / max(1e-9, np.max(np.abs(y))) * g * env(n, 0.02, 0.06)

    def chime(dur, g):
        n = int(dur * SR)
        t = np.arange(n) / SR
        y = np.zeros(n)
        for f, a in ((523.25, 1.0), (783.99, 0.6), (1046.5, 0.35)):
            y += a * np.sin(2 * np.pi * f * t) * np.exp(-t * 2.6)
        return y * env(n, 0.006, 0.2) * g / 1.95

    def swell(dur, g):
        y = lowpass(RNG.standard_normal(int(dur * SR)), 700)
        e = np.sin(np.linspace(0, np.pi, len(y))) ** 2
        return y * e * g

    write_wav(OUT / "sfx" / "impact-low.wav", impact(0.5, 60, 32, 0.8))
    write_wav(OUT / "sfx" / "impact-mid.wav", impact(0.35, 90, 45, 0.7))
    write_wav(OUT / "sfx" / "thud.wav", impact(0.22, 100, 55, 0.7))
    write_wav(OUT / "sfx" / "whoosh.wav", whoosh(0.4, 0.5))
    write_wav(OUT / "sfx" / "whoosh-short.wav", whoosh(0.25, 0.45))
    write_wav(OUT / "sfx" / "click.wav", click(0.05, 1800, 0.5))
    write_wav(OUT / "sfx" / "tick.wav", click(0.04, 2400, 0.4))
    write_wav(OUT / "sfx" / "blip.wav", tone(0.14, 880, 660, 0.5, 12))
    write_wav(OUT / "sfx" / "riser.wav", riser(1.1, 0.45))
    write_wav(OUT / "sfx" / "chime.wav", chime(1.4, 0.5))
    write_wav(OUT / "sfx" / "swell.wav", swell(0.9, 0.3))


if __name__ == "__main__":
    music()
    sfx()
    print("done — original procedural audio, CC0-equivalent (see CREDITS.md)")
