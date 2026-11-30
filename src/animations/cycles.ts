// Ciclos de animação reutilizáveis, sempre em função do quadro (13.13).
import {hash} from '../utils/geometry';

// Piscada natural: fecha por ~3 quadros a cada 2,6–4,0 s, com intervalo variável e determinístico.
export const isBlinking = (frame: number, fps: number, seed = 0): boolean => {
  let t = Math.floor(fps * (0.6 + hash(seed) * 1.2));
  let i = 0;
  while (t <= frame) {
    if (frame < t + Math.max(3, Math.round(fps * 0.1))) return true; // ≈ 0,1 s em qualquer fps
    t += Math.floor(fps * (2.6 + hash(seed * 13 + i) * 1.4));
    i++;
  }
  return false;
};

// Respiração: oscilação suave (≈ 0,28 Hz), valor entre -1 e 1.
export const breath = (frame: number, fps: number, seed = 0): number => Math.sin((frame / fps) * Math.PI * 2 * 0.28 + seed);

// Fase da caminhada (radianos); passos por segundo ajustáveis.
export const walkPhase = (frame: number, fps: number, stepsPerSecond = 2): number => (frame / fps) * Math.PI * stepsPerSecond;
