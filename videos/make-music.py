"""Muzik latar 'kotak muzik' ringkas (ciptaan asal, bebas hak cipta).
Guna: python3 make-music.py <saat> <output.wav>"""
import sys, wave, numpy as np

dur = float(sys.argv[1]) if len(sys.argv) > 1 else 30
out = sys.argv[2] if len(sys.argv) > 2 else 'music.wav'
sr = 44100
n = int(dur * sr)
L = np.zeros(n); R = np.zeros(n)

def hz(midi): return 440 * 2 ** ((midi - 69) / 12)

def note(start, midi, vol=0.25, length=1.6, decay=3.2, pan=0.0):
    s = int(start * sr)
    if s >= n: return
    t = np.arange(min(int(length * sr), n - s)) / sr
    f = hz(midi)
    tone = (np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .12*np.sin(2*np.pi*3.01*f*t)
            + .05*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*12))
    env = np.minimum(t / .006, 1) * np.exp(-t * decay)
    sig = tone * env * vol
    L[s:s+len(t)] += sig * (1 - pan) / 2 * 2 ** .5
    R[s:s+len(t)] += sig * (1 + pan) / 2 * 2 ** .5

beat = 60 / 92
chords = [(60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62)]  # C  Am  F  G
pattern = [0, 1, 2, 1, 0, 2, 1, 2]                                   # arpeggio lapan-not
bar = 0
while bar * 4 * beat < dur:
    root, third, fifth = chords[bar % 4]
    tones = [root + 12, third + 12, fifth + 12]
    t0 = bar * 4 * beat
    note(t0, root - 12, vol=.18, length=3, decay=1.2)                 # bass lembut
    for i, p in enumerate(pattern):
        note(t0 + i * beat / 2, tones[p] + (12 if i == 4 else 0), vol=.16, pan=(-.4 if i % 2 else .4))
    if bar % 2 == 1:                                                    # melodi kecil setiap 2 bar
        for j, m in enumerate([tones[2] + 12, tones[1] + 12, tones[0] + 12]):
            note(t0 + (1.5 + j) * beat, m, vol=.10, decay=2.5)
    bar += 1

# gema ringkas
for d, g in [(.11, .28), (.23, .18), (.37, .1)]:
    k = int(d * sr)
    L[k:] += L[:-k] * g; R[k:] += R[:-k] * g * 0.9

mix = np.stack([L, R], 1)
mix /= np.abs(mix).max() / 0.45
fade_in, fade_out = int(.6 * sr), int(2.5 * sr)
mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
mix[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((mix * 32767).astype('<i2').tobytes())
print(out)
