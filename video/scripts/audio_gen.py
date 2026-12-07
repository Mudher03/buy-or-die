"""Synthesizes all music loops and SFX in code (numpy) so everything is royalty-free by construction."""
import numpy as np, wave, os, sys
SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
os.makedirs(OUT, exist_ok=True)

def save(name, x):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1: x = np.stack([x, x], 1)
    x = x / max(1e-9, np.abs(x).max()) * 0.9
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

def t(d): return np.arange(int(SR * d)) / SR
def env(n, a=0.005, r=0.1):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def lp(x, k):  # one-pole lowpass
    y = np.zeros_like(x); a = 0.0
    for i in range(len(x)): a += k * (x[i] - a); y[i] = a
    return y
rng = np.random.default_rng(7)

def sfx():
    # pop
    tt = t(0.16); f = 900 * np.exp(-tt * 14) + 180
    save("pop.wav", np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*26))
    # tick
    tt = t(0.07); save("tick.wav", (np.sin(2*np.pi*1900*tt) + 0.5*np.sin(2*np.pi*2850*tt)) * np.exp(-tt*90))
    # ding (two bell partial notes)
    tt = t(1.1); d = sum(np.sin(2*np.pi*f*tt)*a for f, a in [(1318.5,1),(1975.5,.5),(2637,.3)]) * np.exp(-tt*4.5)
    d2 = np.concatenate([np.zeros(int(.09*SR)), sum(np.sin(2*np.pi*f*tt)*a for f, a in [(1760,1),(2637,.5),(3520,.25)])*np.exp(-tt*4.5)])[:len(tt)]
    save("ding.wav", d + d2)
    # buzzer
    tt = t(0.45); save("buzzer.wav", np.sign(np.sin(2*np.pi*110*tt)) * 0.6 * env(len(tt), .005, .08) + 0.4*np.sign(np.sin(2*np.pi*155*tt))*env(len(tt), .005, .08))
    # whoosh: band-swept noise
    tt = t(0.5); n = rng.standard_normal(len(tt)); k = 0.02 + 0.5*np.sin(np.pi*tt/0.5)**2
    y = np.zeros(len(n)); a = 0.0
    for i in range(len(n)): a += k[i]*(n[i]-a); y[i] = a
    save("whoosh.wav", y * np.sin(np.pi*tt/0.5)**1.5)
    # record scratch: pitch-wobbled noise bursts
    tt = t(0.55); ph = np.cumsum(600 + 500*np.sin(2*np.pi*7*tt) * np.exp(-tt*2))/SR
    save("scratch.wav", (np.sign(np.sin(2*np.pi*ph)) * 0.4 + lp(rng.standard_normal(len(tt)), 0.3)) * (0.5+0.5*np.sin(2*np.pi*7*tt)**2) * env(len(tt), .003, .12))
    # slam (title hit)
    tt = t(0.6); f = 140*np.exp(-tt*9)+38
    save("slam.wav", np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*6) + 0.3*lp(rng.standard_normal(len(tt)),0.2)*np.exp(-tt*30))
    # sparkle (streak up)
    tt = t(0.5); save("sparkle.wav", sum(np.concatenate([np.zeros(int(i*.05*SR)), np.sin(2*np.pi*f*tt)*np.exp(-tt*12)])[:len(tt)] for i, f in enumerate([1047,1319,1568,2093])))

NOTE = lambda n: 440 * 2 ** ((n - 69) / 12)
def saw(f, tt): return 2 * ((f * tt) % 1) - 1
def sq(f, tt): return np.sign(np.sin(2*np.pi*f*tt))
def tri(f, tt): return 2*np.abs(2*((f*tt)%1)-1)-1

def music(name, bpm, root, prog, seed, swing=0.0, style=0):
    """8-bar loop. prog: list of 4 (degree offset, minor?) chords, each 2 bars."""
    r = np.random.default_rng(seed)
    beat = 60 / bpm; bar = 4 * beat; total = 8 * bar
    N = int(total * SR); L = np.zeros(N); R = np.zeros(N)
    def add(sig, at, pan=0.0, g=1.0):
        i = int(at * SR); j = min(N, i + len(sig)); s = sig[: j - i] * g
        L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
    def kick():
        tt = t(0.22); f = 120*np.exp(-tt*22)+45; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*14)
    def snare():
        tt = t(0.16); return (r.standard_normal(len(tt))*0.7*np.exp(-tt*26) + np.sin(2*np.pi*190*tt)*np.exp(-tt*30)*0.5)
    def hat(open_=False):
        tt = t(0.12 if open_ else 0.04); n = r.standard_normal(len(tt)); n = n - lp(n, 0.5); return n*np.exp(-tt*(25 if open_ else 110))
    K, S, H = kick(), snare(), hat()
    for b in range(8):
        for q in range(4):
            at = b*bar + q*beat
            if q in (0, 2) or (style == 1): add(K, at, 0, 0.9)
            if q == 2 and style == 2: add(K, at + beat*0.5, 0, 0.6)
            if q in (1, 3): add(S, at, 0.1, 0.5)
            for e in range(2):
                add(H, at + e*beat/2 + (swing*beat/2 if e else 0), -0.3, 0.16 if e else 0.22)
        if b % 4 == 3: 
            for e in range(4): add(S, b*bar + 3*beat + e*beat/4, 0.1, 0.25 + e*0.07)
    for ci, (deg, minor) in enumerate(prog):
        base = root + deg; third = 3 if minor else 4
        chord = [base, base + third, base + 7, base + 12]
        for b in range(2):
            barat = (ci*2 + b) * bar
            # bass: eighth-note pattern
            pat = [0, None, 0, 12, None, 0, 7, None] if style != 1 else [0, 0, 12, 0, 0, 12, 7, 12]
            for e, p in enumerate(pat):
                if p is None: continue
                tt = t(beat/2*0.9); f = NOTE(base - 24 + p)
                add(lp(saw(f, tt), 0.12)*env(len(tt), .004, .05), barat + e*beat/2, 0, 0.55)
            # chord stabs
            for st in ([0.0, 1.5, 2.5] if style != 2 else [0.5, 1.5, 2.5, 3.5]):
                tt = t(beat*0.45)
                s = sum(lp(sq(NOTE(n), tt)*0.5 + tri(NOTE(n), tt), 0.25) for n in chord) * env(len(tt), .004, .12)
                add(s, barat + st*beat, 0.35, 0.10)
            # arp lead
            arp = [chord[i % 4] + 12 for i in r.permutation(8)]
            for e, n in enumerate(arp):
                if r.random() < 0.3: continue
                tt = t(beat/2*0.8); s = tri(NOTE(n), tt)*env(len(tt), .003, .1)
                add(s, barat + e*beat/2 + (swing*beat/2 if e % 2 else 0), -0.35, 0.16)
    save(name, np.stack([np.tanh(L*1.3), np.tanh(R*1.3)], 1))

if __name__ == "__main__":
    sfx()
    # one loop per episode: (bpm, root midi, progression, seed, swing, style)
    P = {
      1: (104, 57, [(0,1),(8,0),(3,0),(10,0)], 1, .12, 0),
      2: (110, 60, [(0,0),(9,1),(5,0),(7,0)], 2, .0, 2),
      3: (116, 62, [(0,1),(5,1),(8,0),(7,0)], 3, .0, 1),
      4: (112, 55, [(0,1),(3,0),(10,0),(5,0)], 4, .1, 0),
      5: (100, 65, [(0,0),(4,1),(9,1),(5,0)], 5, .18, 0),
      6: (108, 58, [(0,0),(7,0),(9,1),(5,0)], 6, .0, 2),
      7: (114, 52, [(0,1),(8,0),(5,1),(7,0)], 7, .0, 1),
      8: (106, 59, [(0,1),(5,1),(3,0),(10,0)], 8, .14, 0),
      9: (102, 64, [(0,0),(9,1),(2,1),(7,0)], 9, .16, 2),
      10:(118, 61, [(0,1),(10,0),(8,0),(7,0)], 10, .0, 1),
      11:(128, 50, [(0,1),(1,0),(8,0),(7,0)], 11, .0, 1),
    }
    for ep, a in P.items():
        music(f"music{ep:02d}.wav", *a)
    print("ok")
