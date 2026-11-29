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
