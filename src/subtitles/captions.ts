// Legendas da narração (13.22): uma palavra (ou grupo curto) por vez, a partir das marcações de tempo.
// Representam o narrador externo, nunca falas de personagens.
export type WordStamp = {w: string; start: number; end: number; p?: number};
export type CaptionToken = {text: string; start: number; end: number; highlight: boolean};

export type CaptionOptions = {
  corrections?: Record<string, string>; // palavra (minúscula, sem pontuação) → grafia oficial
  keywords?: string[]; // destaque em amarelo (valores e termos-chave)
  holdGap?: number; // segundos: se a pausa for maior, a palavra some antes da próxima
  tail?: number; // segundos extras após a última palavra de uma frase
};

const stripEdge = (s: string) => s.replace(/^[«"“(]+/, '').replace(/[,.;:»"”)]+$/, '');

export const buildCaptionTokens = (words: WordStamp[], o: CaptionOptions = {}): CaptionToken[] => {
  // 1) juntar pedaços numéricos que o reconhecimento separa ("1" + ".700", "400" + "%", "2" + "mil")
  const merged: WordStamp[] = [];
  for (const w of words) {
    const prev = merged[merged.length - 1];
    const raw = w.w.trim();
    // "R" + "$" + "399" → "R$ 399"; "pré" + "-aprovado" → "pré-aprovado"
    if (prev && prev.w === 'R' && /^\$/.test(raw)) { prev.w = /^\$\d/.test(raw) ? 'R$ ' + raw.slice(1) : 'R' + raw; prev.end = w.end; continue; }
    if (prev && prev.w === 'R$' && /^\d/.test(raw)) { prev.w = 'R$ ' + raw; prev.end = w.end; continue; }
    if (prev && /^-\p{L}/u.test(raw)) { prev.w = stripEdge(prev.w) + raw; prev.end = w.end; continue; }
    if (prev && /\d/.test(stripEdge(prev.w)) && (/^[.,]\d/.test(raw) || raw === '%' || /^%/.test(raw) || /^mil[,.!?]?$/i.test(raw))) {
      const joiner = /^mil/i.test(raw) ? ' ' : '';
      prev.w = stripEdge(prev.w) + joiner + raw;
      prev.end = w.end;
      continue;
    }
    merged.push({...w, w: raw});
  }
  // 2) grafia oficial, pontuação e destaque
  const kw = (o.keywords ?? []).map((k) => k.toLowerCase());
  const tokens = merged.map((w, i) => {
    const key = stripEdge(w.w).toLowerCase();
    let text = o.corrections?.[w.w.toLowerCase()] ?? o.corrections?.[key] ?? stripEdge(w.w);
    if (/[?!]$/.test(w.w) && !/[?!]$/.test(text)) text += w.w.slice(-1);
    const next = merged[i + 1];
    const gap = next ? next.start - w.end : Infinity;
    const end = gap < (o.holdGap ?? 0.35) ? next.start : w.end + (o.tail ?? 0.25);
    const highlight = kw.some((k) => key.includes(k)) || /\d/.test(text);
    return {text, start: w.start, end, highlight};
  });
  return tokens;
};
