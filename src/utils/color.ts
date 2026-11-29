// Utilitários de cor para o sombreamento (estilo v3).
const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
const parse = (hex: string) => {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
};
const toHex = (r: number, g: number, b: number) => '#' + [r, g, b].map((v) => clamp(v).toString(16).padStart(2, '0')).join('');
/** escurece (amt > 0) ou clareia (amt < 0) misturando com preto/branco */
export const shade = (hex: string, amt: number) => {
  if (!hex.startsWith('#')) return hex;
  const [r, g, b] = parse(hex);
  if (amt >= 0) return toHex(r * (1 - amt), g * (1 - amt), b * (1 - amt));
  const a = -amt;
  return toHex(r + (255 - r) * a, g + (255 - g) * a, b + (255 - b) * a);
};

export const mix = (a: string, b: string, t: number) => {
  const [r1, g1, b1] = parse(a), [r2, g2, b2] = parse(b);
  return toHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
};
const luma = (hex: string) => { const [r, g, b] = parse(hex); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
/** bochecha que combina com o tom de pele: rosa na pele clara, tom quente um pouco mais escuro que a pele nas peles escuras */
export const blushFor = (skin: string): {color: string; opacity: number} => {
  if (!skin.startsWith('#')) return {color: '#F2828C', opacity: 0.42};
  const l = luma(skin);
  if (l > 0.72) return {color: '#F2828C', opacity: 0.42};
  const k = Math.min(1, (0.72 - l) / 0.32); // 0 = pele média-clara, 1 = pele escura
  return {color: mix(mix(skin, '#C8504A', 0.45 - 0.15 * k), '#000000', 0.08 + 0.1 * k), opacity: 0.5 - 0.1 * k};
};
