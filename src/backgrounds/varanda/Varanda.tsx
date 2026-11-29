// varanda (D17 · HISTORIA01, encerramento): a varanda de uma casa de bairro hoje, no fim de tarde. Parede de tijolinho
// com reboco, janela com cortina, porta de madeira, piso de cerâmica, vasos de plantas, samambaia pendurada, varal de
// luzinhas acendendo, cadeira de balanço e mureta com portão de ferro; céu de entardecer ao fundo. Genérica.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const VARANDA = {
  width: 3400,
  height: 1920,
  floorY: 1380,
  characterY: 1700,
  cadeira: {x: 1300},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;

const Parede: React.FC<{t: number}> = ({t}) => (
  <g>
    {/* céu ao fundo (aparece acima da mureta, à direita) */}
    <defs>
      <linearGradient id="var-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5A4C9A" />
        <stop offset="0.6" stopColor="#E07A8E" />
        <stop offset="1" stopColor="#F7B267" />
      </linearGradient>
    </defs>
    <rect x={-700} y={-600} width={VARANDA.width + 1400} height={VARANDA.floorY + 600} fill="url(#var-ceu)" />
    <circle cx={3000} cy={760} r={120} fill="#FFC36B" opacity={0.85} />
    {/* parede da casa (esquerda) */}
    <rect x={-700} y={-600} width={2900} height={VARANDA.floorY + 600} fill="#F1E3C8" stroke={K} strokeWidth={O} />
    {Array.from({length: 13}).map((_, r) => Array.from({length: 26}).map((__, c) => (
      <rect key={`${r}-${c}`} x={-700 + c * 112 + (r % 2) * 56} y={VARANDA.floorY - 420 + r * 34} width={104} height={28} rx={4} fill="#C8694A" opacity={r < 12 ? 0.9 : 0} />
    )))}
    <rect x={-700} y={VARANDA.floorY - 440} width={2900} height={22} fill="#B85F31" />
    {/* janela com cortina */}
    <g transform="translate(300,600)">
      <rect x={-260} y={-260} width={520} height={440} rx={10} fill="#2E3B5E" stroke={K} strokeWidth={O} />
      <rect x={-240} y={-240} width={480} height={400} fill="#FFE8A8" opacity={0.85} />
      <path d="M0,-260 L0,180 M-260,-40 L260,-40" stroke="#8E5A3A" strokeWidth={12} />
      <path d="M-250,-250 Q-150,-40 -230,170 L-250,170 Z M250,-250 Q150,-40 230,170 L250,170 Z" fill="#7FB069" stroke={K} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-290} y={180} width={580} height={30} rx={8} fill="#8E5A3A" stroke={K} strokeWidth={5} />
      {/* vasinhos no parapeito */}
      {[-180, 0, 180].map((x, i) => (
        <g key={x} transform={`translate(${x},180)`}>
          <path d="M-36,0 L36,0 L28,-50 L-28,-50 Z" fill="#C96F3F" stroke={K} strokeWidth={4} />
          {[-1, 0, 1].map((d) => <circle key={d} cx={d * 20} cy={-66 - (d === 0 ? 14 : 0)} r={20} fill={['#E63946', '#F2B705', '#E85D75'][i]} stroke={K} strokeWidth={3} />)}
        </g>
      ))}
    </g>
    {/* porta */}
    <g transform="translate(1100,0)">
      <rect x={-200} y={VARANDA.floorY - 900} width={400} height={900} rx={10} fill="#8E5A3A" stroke={K} strokeWidth={O} />
      {[-1, 1].map((d) => <rect key={d} x={d < 0 ? -170 : 20} y={VARANDA.floorY - 860} width={150} height={360} rx={8} fill="#A06A44" stroke={K} strokeWidth={5} />)}
      {[-1, 1].map((d) => <rect key={d} x={d < 0 ? -170 : 20} y={VARANDA.floorY - 460} width={150} height={400} rx={8} fill="#A06A44" stroke={K} strokeWidth={5} />)}
      <circle cx={150} cy={VARANDA.floorY - 440} r={16} fill="#F2B705" stroke={K} strokeWidth={4} />
    </g>
    {/* varal de luzinhas acendendo */}
    <path d="M-600,180 Q700,320 2200,180" fill="none" stroke="#3A3F47" strokeWidth={5} />
    {Array.from({length: 26}).map((_, i) => {
      const x = -600 + i * 108;
      const tt = (x + 600) / 2800;
      const y = 180 + 4 * 140 * tt * (1 - tt);
      const on = Math.min(1, Math.max(0, (t - i * 0.08) * 0.8));
      return (
        <g key={i} transform={`translate(${x},${y + 14})`}>
          <rect x={-6} y={-10} width={12} height={12} fill="#3A3F47" />
          <ellipse cx={0} cy={14} rx={12} ry={16} fill={['#FFE08A', '#FF9AA6', '#9DD0F2', '#B8E6A0'][i % 4]} opacity={0.4 + 0.6 * on} stroke={K} strokeWidth={3} />
          <circle cx={0} cy={14} r={30} fill="#FFE08A" opacity={0.25 * on} />
        </g>
      );
    })}
    {/* samambaia pendurada */}
    <g transform="translate(1700,260)">
      <path d="M0,-260 L0,-40" stroke="#6E7681" strokeWidth={5} />
      <path d="M-70,0 L70,0 L56,70 L-56,70 Z" fill="#C96F3F" stroke={K} strokeWidth={5} />
      {Array.from({length: 9}).map((_, i) => {
        const a = -150 + i * 37.5;
        return <path key={i} d={`M0,0 Q${Math.cos((a * Math.PI) / 180) * 120},${-40 + Math.abs(a) * 0.8} ${Math.cos((a * Math.PI) / 180) * 160},${120 + Math.abs(a - -90) * 0.6}`} fill="none" stroke="#2E7D5B" strokeWidth={14} strokeLinecap="round" />;
      })}
    </g>
  </g>
);

const Piso: React.FC = () => (
  <g>
    <rect x={-700} y={VARANDA.floorY} width={VARANDA.width + 1400} height={2400} fill="#C9A26B" />
    {Array.from({length: 30}).map((_, i) => Array.from({length: 14}).map((__, r) => <rect key={`${i}-${r}`} x={-700 + i * 170} y={VARANDA.floorY + r * 90} width={166} height={86} fill={(i + r) % 2 ? '#D4B07A' : '#BE955C'} />))}
    <rect x={-700} y={VARANDA.floorY} width={VARANDA.width + 1400} height={12} fill={K} opacity={0.3} />
  </g>
);

/** mureta baixa com portão de ferro (direita, na frente do céu) */
const Mureta: React.FC = () => (
  <g transform={`translate(2200,${VARANDA.floorY})`}>
    <rect x={0} y={-320} width={1800} height={320} fill="#E9DCC0" stroke={K} strokeWidth={O} />
    <rect x={-10} y={-340} width={1820} height={30} rx={8} fill="#C9B79A" stroke={K} strokeWidth={5} />
    <g transform="translate(700,-340)">
      {Array.from({length: 10}).map((_, i) => <rect key={i} x={i * 50} y={-240} width={12} height={240} fill="#2F3337" />)}
      <rect x={-10} y={-250} width={480} height={16} fill="#2F3337" />
      {Array.from({length: 9}).map((_, i) => <circle key={i} cx={25 + i * 50} cy={-210} r={14} fill="none" stroke="#2F3337" strokeWidth={6} />)}
    </g>
    {[200, 1500].map((x) => (
      <g key={x} transform={`translate(${x},-340)`}>
        <path d="M-60,0 L60,0 L48,-90 L-48,-90 Z" fill="#C96F3F" stroke={K} strokeWidth={5} />
        <path d="M0,-90 Q-60,-200 -30,-260 M0,-90 Q0,-220 10,-280 M0,-90 Q60,-200 40,-250" fill="none" stroke="#2E7D5B" strokeWidth={18} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** cadeira de balanço (vista de lado/3-4) */
export const CadeiraBalanco: React.FC<{x: number; y: number; balanco?: number}> = ({x, y, balanco = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${balanco})`}>
    <path d="M-200,0 Q0,40 200,0" fill="none" stroke="#6B3E26" strokeWidth={18} strokeLinecap="round" />
    <rect x={-170} y={-420} width={26} height={420} rx={10} fill="#8E5A3A" stroke={K} strokeWidth={5} transform="rotate(-8 -157 -210)" />
    <rect x={-190} y={-760} width={30} height={420} rx={12} fill="#8E5A3A" stroke={K} strokeWidth={5} transform="rotate(-10 -175 -550)" />
    <rect x={150} y={-420} width={26} height={420} rx={10} fill="#8E5A3A" stroke={K} strokeWidth={5} />
    <path d="M-180,-430 L180,-430 L170,-380 L-170,-380 Z" fill="#A06A44" stroke={K} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-170,-430 L-230,-760" stroke="#A06A44" strokeWidth={0} />
    {/* palhinha do encosto */}
    <path d="M-176,-440 L-240,-740 L-60,-760 L-10,-450 Z" fill="#E8C98E" stroke={K} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M${-180 + i * 30},-440 L${-232 + i * 32},-740`} stroke="#C9A26B" strokeWidth={3} />)}
    {/* almofada */}
    <rect x={-160} y={-470} width={320} height={50} rx={22} fill="#E76F51" stroke={K} strokeWidth={5} />
  </g>
);

export const varandaLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'var-01-parede', parallax: 0.9, node: <Parede t={t} />},
      {id: 'var-02-piso', parallax: 1, node: <g><Piso /><Mureta /></g>},
    ],
    foreground: [{id: 'var-07-luz', parallax: 1, node: <rect x={-700} y={-600} width={VARANDA.width + 1400} height={3200} fill="#FFB36B" opacity={0.07} />}],
  };
};
