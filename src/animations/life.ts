// Motor de movimento v4 ("performance"): curvas com antecipação/exagero, olhar que passeia (sacadas), troca de peso
// e atraso de partes soltas (movimento secundário). Funções puras, determinísticas (mesmo quadro = mesmo resultado).
import React from 'react';

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
/** passa um pouco do ponto e volta (exagero) */
export const easeOutBack = (t: number, s = 1.6) => {
  const x = clamp01(t) - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
};
/** antecipação: recua antes de ir (para o tempo da transição 0..1) */
export const anticipate = (t: number, amount = 0.12) => {
  const x = clamp01(t);
  return x < 0.2 ? -amount * Math.sin((x / 0.2) * Math.PI) : 0;
};

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** olhar que passeia: pequenas sacadas a cada 0,8–2,4 s, com transição rápida (≈ 0,1 s) */
export const gaze = (frame: number, fps: number, seed = 0): {x: number; y: number} => {
  const t = frame / fps;
  let t0 = 0, i = 0;
  let prev = {x: 0, y: 0}, cur = {x: 0, y: 0};
  while (true) {
    const dur = 0.8 + hash(seed * 7 + i) * 1.6;
    if (t0 + dur > t) break;
    t0 += dur;
    prev = cur;
    i++;
    cur = i % 3 === 0 ? {x: 0, y: 0} : {x: (hash(seed + i * 3.1) - 0.5) * 0.55, y: (hash(seed * 2 + i * 5.7) - 0.5) * 0.3};
    if (i > 400) break;
  }
  const k = easeOutCubic((t - t0) / 0.1);
  return {x: prev.x + (cur.x - prev.x) * k, y: prev.y + (cur.y - prev.y) * k};
};

/** troca de peso em pose parada: deslocamento lateral lento + leve inclinação da cabeça */
export const weightShift = (frame: number, fps: number, seed = 0) => {
  const t = frame / fps;
  return {x: Math.sin(t * 0.55 + seed) * 4 + Math.sin(t * 1.3 + seed * 2) * 1.2, tilt: Math.sin(t * 0.8 + seed * 3) * 1.4};
};

/** configuração global do motor (ligado por padrão; dá para desligar para comparar "antes × depois") */
export type MotionCfg = {v4: boolean};
export const MotionContext = React.createContext<MotionCfg>({v4: true});
