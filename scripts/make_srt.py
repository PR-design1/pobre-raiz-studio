"""Gera subtitles.srt a partir das marcações de tempo por palavra (EPxxx_words.json).
Junta pedaços de números ("1" ".700" -> "1.700", "400" "%" -> "400%"), aplica as grafias
oficiais de episode.json (subtitles.corrections) e quebra em blocos curtos (<= 42 caracteres).
Uso: python3 scripts/make_srt.py episodes/EP001
"""
import json, re, sys
from pathlib import Path

ep = Path(sys.argv[1])
words = json.loads(next(ep.glob('EP*_words.json')).read_text(encoding='utf-8'))
cfg = json.loads((ep / 'episode.json').read_text(encoding='utf-8')).get('subtitles', {})
corr = cfg.get('corrections', {})

toks = []
for i, w in enumerate(words):
    t = w['w'].strip()
    # "Juros" com maiúscula só no nome do personagem (depois de "senhor")
    if re.match(r'^Juros', t) and not (i and re.match(r'^senhor', words[i - 1]['w'], re.I)):
        t = 'j' + t[1:]
    if toks and toks[-1]['w'] == 'R' and t.startswith('$'):
        toks[-1] = {**toks[-1], 'w': ('R$ ' + t[1:]) if re.match(r'^\$\d', t) else 'R$', 'end': w['end']}; continue
    if toks and toks[-1]['w'] == 'R$' and re.match(r'^\d', t):
        toks[-1] = {**toks[-1], 'w': 'R$ ' + t, 'end': w['end']}; continue
    if toks and re.match(r'^-\w', t):
        toks[-1] = {**toks[-1], 'w': toks[-1]['w'].rstrip(',.') + t, 'end': w['end']}; continue
    if toks and re.match(r'^mil[,.!?]?$', t) and re.search(r'\d$', toks[-1]['w']):
        toks[-1] = {**toks[-1], 'w': toks[-1]['w'] + ' ' + t, 'end': w['end']}; continue
    if toks and (re.match(r'^[.,]\d', t) or t in ('%',)):
        toks[-1] = {**toks[-1], 'w': toks[-1]['w'] + t, 'end': w['end']}
    else:
        toks.append({'w': t, 'start': w['start'], 'end': w['end']})
for i, t in enumerate(toks):
    core = re.sub(r'[^\wÀ-ÿ]', '', t['w']).lower()
    if core in corr:
        fixed = corr[core]
        punct = '' if fixed.endswith(('!', '?', '.')) else re.sub(r'^[\wÀ-ÿ]+', '', t['w'])
        t['w'] = re.sub(r'[\wÀ-ÿ]+.*', fixed, t['w']) if not punct else fixed + punct
        if fixed.endswith('!'):
            t['w'] = fixed

# 1) frases: quebra em . ? ! sempre, e em , : quando o trecho já tem tamanho de leitura
phrases, cur = [], []
for t in toks:
    cur.append(t)
    line = ' '.join(x['w'] for x in cur)
    abbrev = t['w'] in ('Sr.', 'Sra.', 'Dr.')
    if (t['w'][-1] in '.?!' and not abbrev) or (t['w'][-1] in ',:' and len(line) >= 18):
        phrases.append(cur); cur = []
if cur:
    phrases.append(cur)

# 2) frases longas: divide no ponto que deixa as duas metades mais equilibradas
def split(ph):
    text = ' '.join(x['w'] for x in ph)
    if len(text) <= 42 or len(ph) < 2:
        return [ph]
    best = min(range(1, len(ph)), key=lambda k: abs(len(' '.join(x['w'] for x in ph[:k])) - len(' '.join(x['w'] for x in ph[k:]))))
    return split(ph[:best]) + split(ph[best:])
cues = [c for ph in phrases for c in split(ph)]

def ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{sec:02},{ms:03}'
out = []
for i, c in enumerate(cues, 1):
    end = c[-1]['end']
    if i < len(cues):
        end = min(max(end, c[-1]['end'] + 0.25), cues[i][0]['start'])
    text = ' '.join(x['w'] for x in c)
    if i == 1 or cues[i - 2][-1]['w'][-1] in '.?!':
        text = text[0].upper() + text[1:]
    out.append(f"{i}\n{ts(c[0]['start'])} --> {ts(end)}\n{text}\n")
(ep / 'subtitles.srt').write_text('\n'.join(out), encoding='utf-8')
print(f'{len(cues)} blocos -> {ep / "subtitles.srt"}')
