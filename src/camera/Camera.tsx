// Câmera virtual básica (13.17) com parallax por camada (13.18).
// O cenário vive em coordenadas de "mundo"; a câmera escolhe o ponto central e o zoom.
// Movimentos com easing, foco e tremor serão ampliados na Fase 05.
import React from 'react';
import {useVideoConfig} from 'remotion';

export type CameraState = {x: number; y: number; zoom: number; rotation?: number};

export type SceneLayer = {
  id: string;
  node: React.ReactNode;
  parallax?: number; // 1 = acompanha a câmera; <1 = fundo distante; >1 = primeiro plano
  screenSpace?: boolean; // camada 08: textos e gráficos presos à tela
};

export const SceneView: React.FC<{camera: CameraState; base?: {x: number; y: number}; layers: SceneLayer[]}> = ({camera, base, layers}) => {
  const {width, height} = useVideoConfig();
  const b = base ?? {x: camera.x, y: camera.y};
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', inset: 0}}>
      {layers.map((l) => {
        if (l.screenSpace) return <g key={l.id}>{l.node}</g>;
        const p = l.parallax ?? 1;
        const cx = b.x + (camera.x - b.x) * p;
        const cy = b.y + (camera.y - b.y) * p;
        const z = camera.zoom * (1 + (p - 1) * 0.15 * (camera.zoom - 1));
        return (
          <g key={l.id} transform={`translate(${width / 2},${height / 2}) rotate(${camera.rotation ?? 0}) scale(${z}) translate(${-cx},${-cy})`}>
            {l.node}
          </g>
        );
      })}
    </svg>
  );
};

// Enquadramentos padrão para cenários com mundo de 3400 × 1920 (10.23)
export const defaultCamera = (vertical: boolean, focusX = 1700): CameraState =>
  vertical ? {x: focusX, y: 960, zoom: 1} : {x: 1700, y: 960, zoom: 1080 / 1920};
