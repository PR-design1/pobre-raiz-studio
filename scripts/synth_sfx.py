"""Sintetiza a biblioteca de efeitos sonoros do Pobre Raiz (12.14 / 12.16 / 12.17).
Obra original (sem amostras de terceiros). Saída: WAV PCM 16 bits, 48 kHz, estéreo (12.24).
Uso: python scripts/synth_sfx.py   (requer numpy)"""
import numpy as np, wave, os, math
SR = 48000
ROOT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'audio')
rng = np.random.default_rng(42)

def t(d): return np.arange(int(SR * d)) / SR
def env(n, a=0.005, r=0.1, curve=4.0):
    x = np.ones(n); na = max(1, int(SR * a)); x[:na] = np.linspace(0, 1, na)
    x *= np.exp(-curve * np.linspace(0, 1, n) * (1 / max(r, 1e-3)) * (n / SR)) if r else 1
    return x
def sweep(f0, f1, d, shape='exp'):
    tt = t(d)
    f = f0 * (f1 / f0) ** (tt / d) if shape == 'exp' else f0 + (f1 - f0) * tt / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def lowpass(x, cutoff):
    a = math.exp(-2 * math.pi * cutoff / SR); y = np.zeros_like(x); s = 0.0
    for i, v in enumerate(x): s = (1 - a) * v + a * s; y[i] = s
    return y
def bell(freq, d, decay=6.0, partials=((1, 1), (2.0, .4), (3.01, .2))):
    tt = t(d); y = sum(a * np.sin(2 * np.pi * freq * m * tt) * np.exp(-decay * m * tt) for m, a in partials)
    return y * env(len(tt), 0.002, 0)
def mix(*parts):
    n = max(len(p[1]) + int(SR * p[0]) for p in parts); y = np.zeros(n)
    for start, x in parts: s = int(SR * start); y[s:s + len(x)] += x
    return y
def save(rel, x, peak_db=-3.0):
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (peak_db / 20)
    fade = min(len(x), int(SR * 0.01)); x[-fade:] *= np.linspace(1, 0, fade)
    st = np.stack([x, x], axis=1); data = (st * 32767).astype('<i2')
    path = os.path.join(ROOT, rel); os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())
    print(rel, f'{len(x)/SR:.2f}s')

def noise(d): return rng.uniform(-1, 1, int(SR * d))

# efeitos gerais
d = .09; save('sound_effects/sfx_pop_01.wav', sweep(900, 250, d) * env(int(SR*d), .001, .5))
d = .45; tt = t(d); save('sound_effects/sfx_boing_01.wav', np.sin(2*np.pi*np.cumsum(180 + 120*tt/d + 25*np.sin(2*np.pi*18*tt))/SR) * np.exp(-5*tt))
d = .4; n = noise(d); tt = t(d); w = np.sin(np.pi*tt/d)**2; save('sound_effects/sfx_whoosh_01.wav', lowpass(n, 1800) * w)
save('sound_effects/sfx_notification_01.wav', mix((0, bell(1318.5, .5)), (.09, bell(1760, .6))))
save('sound_effects/sfx_payment_approved_01.wav', mix((0, bell(1046.5, .35, 7)), (.08, bell(1318.5, .35, 7)), (.16, bell(1568, .55, 5))))
d = .14; save('sound_effects/sfx_drawer_click_01.wav', mix((0, lowpass(noise(.02), 3000) * env(int(SR*.02), .001, .5)), (.0, np.sin(2*np.pi*120*t(d)) * np.exp(-28*t(d)))))
d = .18; save('sound_effects/sfx_stamp_01.wav', mix((0, np.sin(2*np.pi*90*t(d)) * np.exp(-20*t(d))), (0, lowpass(noise(.06), 1500) * np.exp(-40*t(.06)))))
save('sound_effects/sfx_coin_01.wav', mix((0, bell(2400, .6, 5, ((1, 1), (1.5, .5), (2.7, .25)))), (.05, bell(3200, .4, 7, ((1, .6),)))))
d = .025; save('sound_effects/sfx_tick_01.wav', np.sin(2*np.pi*2000*t(d)) * np.exp(-120*t(d)))
d = .3; save('sound_effects/sfx_surprise_01.wav', sweep(500, 1500, d) * np.sin(np.pi*t(d)/d))
d = .5; save('sound_effects/sfx_cash_register_01.wav', mix((0, lowpass(noise(.05), 2500) * np.exp(-50*t(.05))), (.06, bell(2093, .45, 6)), (.06, bell(2637, .45, 6))))

# Jureco (12.16)
J = 'character_sounds/jureco/'
d = .35; save(J + 'sfx_jureco_spawn_01.wav', mix((0, sweep(900, 250, .08) * env(int(SR*.08), .001, .5)), (.05, sweep(280, 900, .3) * np.sin(np.pi*t(.3)/.3))))
d = .12; ch = lowpass(noise(d), 900) * np.exp(-25*t(d)); save(J + 'sfx_jureco_eat_01.wav', mix((0, ch), (.14, ch * .8)))
d = .6; tt = t(d); save(J + 'sfx_jureco_grow_01.wav', np.sin(2*np.pi*np.cumsum(150*(500/150)**(tt/d) * (1 + .06*np.sin(2*np.pi*14*tt)))/SR) * np.sin(np.pi*tt/d)**.5)
d = .6; tt = t(d); save(J + 'sfx_jureco_shrink_01.wav', mix((0, np.sin(2*np.pi*np.cumsum(520*(120/520)**(tt/d))/SR) * (1 - tt/d)), (0, lowpass(noise(d), 4000) * .25 * (1 - tt/d))))
d = .5; save(J + 'sfx_jureco_disappear_01.wav', mix((0, lowpass(noise(.3), 1200) * np.sin(np.pi*t(.3)/.3)), (.12, bell(1760, .35, 9, ((1, .5),)))))
d = .07; save(J + 'sfx_jureco_step_01.wav', np.sin(2*np.pi*70*t(d)) * np.exp(-40*t(d)))
d = .3; tt = t(d); save(J + 'sfx_jureco_bounce_01.wav', np.sin(2*np.pi*np.cumsum(220 + 160*np.sin(np.pi*tt/d))/SR) * np.exp(-6*tt))
d = .3; save(J + 'sfx_jureco_surprise_01.wav', sweep(400, 1100, d) * np.sin(np.pi*t(d)/d))
d = .7; save(J + 'sfx_jureco_defeat_01.wav', sweep(420, 140, d, 'lin') * (1 - t(d)/d) * (1 + .3*np.sin(2*np.pi*8*t(d))))

# assinatura sonora da marca (12.17): ~1,6 s, melodia simples + moeda
notes = [(0, 783.99), (.14, 1046.5), (.28, 1318.5), (.42, 1568.0)]
sig = mix(*[(s, bell(f, .9, 4, ((1, 1), (2, .25), (4, .08)))) for s, f in notes], (.75, bell(2400, .8, 4, ((1, .7), (1.5, .35)))))
save('brand/brand_signature_01.wav', sig, -2.0)

# Sr. Juros (EP002) — fanfarra curta de entrada, "uóóó" descendente e teclas de calculadora
S = 'character_sounds/sr_juros/'
def brass(freq, d, vib=0.0):
    tt = t(d); f = freq * (1 + vib * np.sin(2*np.pi*6*tt))
    ph = 2*np.pi*np.cumsum(f)/SR
    y = sum((1/k) * np.sin(k*ph) for k in range(1, 8))  # timbre de metal (harmônicos)
    a = np.minimum(1, tt/0.02) * np.exp(-1.2*tt)
    return lowpass(y * a, 3500)
save(S + 'sfx_srjuros_tada_01.wav', mix((0, brass(523.25, .14)), (.13, brass(783.99, .5, .01))), -3.0)
wah = [(0, 392.0, .32), (.34, 369.99, .32), (.68, 349.23, .32), (1.02, 329.63, .8)]
save(S + 'sfx_srjuros_sad_01.wav', mix(*[(s, brass(f, d, .025 if i == 3 else .0)) for i, (s, f, d) in enumerate(wah)]), -4.0)
d = .05; key = np.sin(2*np.pi*1500*t(d)) * np.exp(-70*t(d)) + lowpass(noise(d), 4000) * .3 * np.exp(-90*t(d))
save('sound_effects/sfx_calc_keys_01.wav', mix(*[(i * .11, key) for i in range(5)]), -6.0)
