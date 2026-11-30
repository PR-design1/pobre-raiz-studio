// Boca falando por sílaba (visemas): a partir das palavras com tempo (transcrição) escolhe o formato da boca
// para cada instante (A, E, O, U, M, F ou repouso). Usado nas falas dos Causos (D13).
export type Viseme = 'A' | 'E' | 'O' | 'U' | 'M' | 'F' | 'rest';
export type TimedWord = {w: string; start: number; end: number};

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
const charViseme = (c: string): Viseme | null => {
  if ('a'.includes(c)) return 'A';
  if ('ei'.includes(c)) return 'E';
  if ('o'.includes(c)) return 'O';
  if ('u'.includes(c)) return 'U';
  if ('mbp'.includes(c)) return 'M';
  if ('fv'.includes(c)) return 'F';
  return null;
};

/** visema no tempo t (segundos, na mesma base das palavras) */
export const visemeAt = (words: TimedWord[], t: number): Viseme => {
  const w = words.find((x) => t >= x.start && t < x.end);
  if (!w) return 'rest';
  const letters = norm(w.w);
  if (!letters.length) return 'rest';
  const k = Math.min(letters.length - 1, Math.floor(((t - w.start) / Math.max(0.01, w.end - w.start)) * letters.length));
  // procura o som mais próximo com formato definido (vogais e m/b/p, f/v); consoantes "neutras" pegam a vogal vizinha
  for (let d = 0; d < letters.length; d++) {
    const a = charViseme(letters[k + d] ?? ''), b = charViseme(letters[k - d] ?? '');
    if (a) return a;
    if (b) return b;
  }
  return 'E';
};
