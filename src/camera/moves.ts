// Movimentos de câmera por quadros-chave (13.17): zoom_in/out, pan, close-up, wide e shake.
import {Easing} from 'remotion';
import type {CameraState} from './Camera';

export type CameraKey = CameraState & {frame: number; easing?: (t: number) => number};

const DEFAULT_EASING = Easing.inOut(Easing.cubic);

export const cameraAt = (frame: number, keys: CameraKey[]): CameraState => {
  if (keys.length === 0) throw new Error('cameraAt: informe ao menos um quadro-chave');
  const ks = [...keys].sort((a, b) => a.frame - b.frame);
  if (frame <= ks[0].frame) return ks[0];
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (frame <= b.frame) {
      const e = (b.easing ?? DEFAULT_EASING)((frame - a.frame) / Math.max(1, b.frame - a.frame));
      return {x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, zoom: a.zoom + (b.zoom - a.zoom) * e, rotation: (a.rotation ?? 0) + ((b.rotation ?? 0) - (a.rotation ?? 0)) * e};
    }
  }
  return ks[ks.length - 1];
};

// Tremor breve e controlado (13.17: só quando justificado)
export const shake = (frame: number, start: number, amplitude = 14, durationFrames = 12): {x: number; y: number} => {
  const f = frame - start;
  if (f < 0 || f > durationFrames) return {x: 0, y: 0};
  const decay = 1 - f / durationFrames;
  return {x: Math.sin(f * 2.3) * amplitude * decay, y: Math.cos(f * 3.1) * amplitude * 0.6 * decay};
};

export const withShake = (cam: CameraState, s: {x: number; y: number}): CameraState => ({...cam, x: cam.x + s.x / cam.zoom, y: cam.y + s.y / cam.zoom});
