// Efeitos visuais reutilizáveis (13.21) com duração/intensidade configuráveis.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';
import {hash} from '../utils/geometry';
import {Coin} from '../props/Money';

// Símbolos flutuando (ex.: % de juros): progress 0..1 dentro do efeito
export const FloatingSymbols: React.FC<{progress: number; symbol?: string; count?: number; spread?: number; color?: string; size?: number; seed?: number}> = ({progress, symbol = '%', count = 6, spread = 300, color = PALETTE.vermelho, size = 80, seed = 1}) => (
  <g>
    {Array.from({length: count}).map((_, i) => {
      const local = Math.max(0, Math.min(1, progress * 1.4 - i * 0.07));
      if (local <= 0 || local >= 1) return null;
      const x = (hash(i + seed) - 0.5) * spread * 2, y = -local * spread - hash(i + seed + 5) * 60;
      return <text key={i} x={x} y={y} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={size * (0.7 + hash(i + seed + 9) * 0.6)} fill={color} stroke={PALETTE.preto} strokeWidth={6} paintOrder="stroke" opacity={1 - local}>{symbol}</text>;
    })}
  </g>
);

export const CoinBurst: React.FC<{progress: number; count?: number; radius?: number; seed?: number}> = ({progress, count = 8, radius = 260, seed = 3}) => (
  <g>
    {progress > 0 && progress < 1 ? Array.from({length: count}).map((_, i) => {
      const a = (i / count) * Math.PI * 2 + hash(i + seed);
      const r = radius * Math.sin(progress * Math.PI * 0.5);
      const y = Math.sin(a) * r * 0.6 + progress * progress * 200;
      return <g key={i} transform={`translate(${Math.cos(a) * r},${y})`} opacity={1 - progress}><Coin r={26} spin={progress * 720 + i * 40} /></g>;
    }) : null}
  </g>
);

export const SparkleBurst: React.FC<{progress: number; count?: number; radius?: number; seed?: number}> = ({progress, count = 7, radius = 200, seed = 5}) => (
  <g fill={PALETTE.amarelo} stroke={PALETTE.preto} strokeWidth={3}>
    {progress > 0 && progress < 1 ? Array.from({length: count}).map((_, i) => {
      const a = (i / count) * Math.PI * 2 + hash(i + seed) * 0.6;
      const r = radius * (0.4 + progress * 0.8);
      const k = Math.sin(progress * Math.PI) * (0.8 + hash(i + seed + 2) * 0.6);
      return <path key={i} transform={`translate(${Math.cos(a) * r},${Math.sin(a) * r}) scale(${k})`} d="M0,-24 Q5,-5 24,0 Q5,5 0,24 Q-5,5 -24,0 Q-5,-5 0,-24Z" />;
    }) : null}
  </g>
);

// Anel de impacto/expansão (crescimento do Jureco, revelação de valor)
export const ImpactRing: React.FC<{progress: number; radius?: number; color?: string}> = ({progress, radius = 260, color = PALETTE.vermelho}) =>
  progress > 0 && progress < 1 ? <circle r={radius * progress} fill="none" stroke={color} strokeWidth={OUTLINE.objeto * 2 * (1 - progress)} opacity={1 - progress} /> : null;

// Confete colorido (entrada teatral do Sr. Juros, 5.11): explode e cai girando
export const Confetti: React.FC<{progress: number; count?: number; spread?: number; seed?: number}> = ({progress, count = 26, spread = 420, seed = 11}) => {
  if (progress <= 0 || progress >= 1) return null;
  const colors = [PALETTE.amarelo, PALETTE.verde, PALETTE.laranja, PALETTE.azulClaro, PALETTE.vermelho, PALETTE.roxo];
  return (
    <g>
      {Array.from({length: count}).map((_, i) => {
        const a = -Math.PI / 2 + (hash(i + seed) - 0.5) * Math.PI * 1.4;
        const v = spread * (0.5 + hash(i + seed + 3) * 0.7);
        const x = Math.cos(a) * v * progress;
        const y = Math.sin(a) * v * progress + progress * progress * spread * 1.3;
        const rot = progress * 720 * (hash(i + seed + 7) - 0.5) * 2;
        return <rect key={i} x={-9} y={-5} width={18} height={10} rx={2} fill={colors[i % colors.length]} stroke={PALETTE.preto} strokeWidth={2} transform={`translate(${x},${y}) rotate(${rot}) scale(${Math.cos(progress * 20 + i)},1)`} opacity={1 - progress * progress} />;
      })}
    </g>
  );
};
