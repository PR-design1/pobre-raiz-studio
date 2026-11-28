"""Gera subtitles.srt a partir das marcações de tempo por palavra (EPxxx_words.json).
Junta pedaços de números ("1" ".700" -> "1.700", "400" "%" -> "400%"), aplica as grafias
oficiais de episode.json (subtitles.corrections) e quebra em blocos curtos (<= 42 caracteres).
Uso: python3 scripts/make_srt.py episodes/EP001
"""
import json, re, sys
from pathlib import Path

ep = Path(sys.argv[1])
wf = ep / f'{ep.name}_words.json'
if not wf.exists():
    wf = next(p for p in ep.glob('*_words.json') if '_p' not in p.stem)
words = json.loads(wf.read_text(encoding='utf-8'))
cfg = json.loads((ep / 'episode.json').read_text(encoding='utf-8')).get('subtitles', {})
corr = cfg.get('corrections', {})

# pontuação: se a transcrição veio sem pontuação, copia a do roteiro aprovado (narration.txt),
# alinhando as palavras (difflib). Só a pontuação final de cada palavra é transferida.
narr = ep / 'narration.txt'
if narr.exists():
    import difflib, unicodedata
    def norm(x):
        x = unicodedata.normalize('NFD', x.lower())
        return re.sub(r'[^a-z0-9]', '', ''.join(c for c in x if unicodedata.category(c) != 'Mn'))
    script = [t for t in re.sub(r'\[PARTE \d\]', ' ', narr.read_text(encoding='utf-8')).split() if norm(t)]
    a = [norm(w['w']) for w in words]; b = [norm(t) for t in script]
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            wi, si = blk.a + k, blk.b + k
            punct = re.search(r'[.,;:?!]+$', script[si])
            base = re.sub(r'[.,;:?!]+$', '', words[wi]['w'])
            words[wi] = {**words[wi], 'w': base + (punct.group(0) if punct else '')}

# número sem pontuação seguido de início de frase ("R$ 1.500 O Zé", "150% E o pior") → ponto final
STARTERS = {'O', 'A', 'E', 'Os', 'As', 'Mas', 'Então', 'Em', 'Desses', 'Dessa', 'Na', 'No'}
for i in range(len(words) - 1):
    cur, nxt = words[i]['w'], words[i + 1]['w']
    is_num = re.search(r'\d%?$', cur) or (cur == '%' and i > 0 and re.search(r'\d$', words[i - 1]['w']))
    if is_num and nxt in STARTERS:
        words[i] = {**words[i], 'w': cur + '.'}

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
    if toks and (re.match(r'^[.,]\d', t) or t.rstrip('.,;:?!') == '%'):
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
