// Utilidades geométricas para rigs 2D. Convenção: SVG (y para baixo);
// ângulo 0° aponta para baixo, 90° aponta para a direita da tela.
export type Vec = {x: number; y: number};

export const deg = (a: number): number => (a * Math.PI) / 180;
export const dir = (angleDeg: number, len: number): Vec => ({x: Math.sin(deg(angleDeg)) * len, y: Math.cos(deg(angleDeg)) * len});
export const add = (a: Vec, b: Vec): Vec => ({x: a.x + b.x, y: a.y + b.y});
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const clamp = (v: number, lo = 0, hi = 1): number => Math.max(lo, Math.min(hi, v));

// Transformação local → mundo de um personagem (posição, escala, direção, rotação)
export type Placement = {x: number; y: number; scale: number; facing: 1 | -1; rotation: number};
export const toWorld = (p: Vec, pl: Placement): Vec => {
  const sx = p.x * pl.scale * pl.facing;
  const sy = p.y * pl.scale;
  const r = deg(pl.rotation);
  return {x: pl.x + sx * Math.cos(r) - sy * Math.sin(r), y: pl.y + sx * Math.sin(r) + sy * Math.cos(r)};
};

// Pseudoaleatório determinístico (13.13: nada de Math.random na renderização)
export const hash = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
