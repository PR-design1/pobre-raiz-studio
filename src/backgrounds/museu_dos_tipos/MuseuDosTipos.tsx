// museu_dos_tipos (D17 · CAUSOS002): museu de história natural de brincadeira. Salão com colunas, piso de mármore
// xadrez, cordões de veludo e VITRINES de vidro iluminadas por spots, cada uma com uma plaquinha de latão.
// A vitrine é dividida em fundo (`VitrineFundo`, atrás do personagem) e vidro (`VitrineVidro`, na frente).
// `Plaquinha` gira (flip) e acende. Genérico, sem marcas.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';
import {shade} from '../../utils/color';

export const MUSEU = {
  width: 3900,
  height: 1920,
  floorY: 1660,
  characterY: 1560, // pés do personagem em cima do pedestal da vitrine
  vitrines: [500, 1225, 1950, 2675, 3400],
  pedestalTop: 1560,
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const LATAO = '#D9A93E';
const PAREDE = '#1F4E5A';

const Coluna: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x},0)`}>
    <rect x={-70} y={120} width={140} height={MUSEU.floorY - 160} fill="#E9E1CF" stroke={K} strokeWidth={O} />
    {[-40, -14, 14, 40].map((dx) => <path key={dx} d={`M${dx},150 L${dx},${MUSEU.floorY - 70}`} stroke="#CFC4AA" strokeWidth={8} />)}
    <rect x={-100} y={70} width={200} height={60} rx={8} fill="#F2EBDA" stroke={K} strokeWidth={O} />
    <rect x={-100} y={MUSEU.floorY - 60} width={200} height={60} rx={8} fill="#F2EBDA" stroke={K} strokeWidth={O} />
    <path d="M-50,140 L-50,600" stroke="#FFFFFF" strokeWidth={10} opacity={0.4} />
  </g>
);

const Parede: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-2500} y={-3500} width={MUSEU.width + 5000} height={MUSEU.floorY + 3500} fill={PAREDE} />
    {/* faixas e molduras */}
    <rect x={-700} y={60} width={MUSEU.width + 1400} height={28} fill={LATAO} />
    <rect x={-700} y={MUSEU.floorY - 260} width={MUSEU.width + 1400} height={260} fill={shade(PAREDE, 0.25)} />
    <rect x={-700} y={MUSEU.floorY - 270} width={MUSEU.width + 1400} height={14} fill={LATAO} />
    {Array.from({length: 26}).map((_, i) => <rect key={i} x={-660 + i * 200} y={MUSEU.floorY - 230} width={150} height={190} rx={10} fill="none" stroke={shade(PAREDE, 0.4)} strokeWidth={6} />)}
    {/* letreiro do museu */}
    <g transform={`translate(${MUSEU.width / 2},-70)`}>
      <rect x={-640} y={-80} width={1280} height={160} rx={24} fill="#5A1F2B" stroke={LATAO} strokeWidth={12} />
      <text y={30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={96} fill={LATAO} letterSpacing={6}>MUSEU DOS TIPOS</text>
      <text y={-100} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={40} fill="#F2E3B3" opacity={0.85}>ala do 13º salário</text>
    </g>
    {/* colunas entre as vitrines */}
    {[-180, 862, 1588, 2312, 3038, 4080].map((x) => <Coluna key={x} x={x} />)}
    {/* luminárias de parede piscando de leve */}
    {[862, 1588, 2312, 3038].map((x, i) => <circle key={x} cx={x} cy={40} r={14} fill="#FFE7A0" opacity={0.7 + 0.3 * Math.sin(t * 3 + i)} />)}
  </g>
);

const Piso: React.FC = () => {
  const y0 = MUSEU.floorY;
  return (
    <g>
      <rect x={-2500} y={y0} width={MUSEU.width + 5000} height={4500} fill="#EDE6D6" />
      {Array.from({length: 66}).map((_, i) => Array.from({length: 50}).map((__, r) => (
        (i + r) % 2 === 0 ? <rect key={`${i}-${r}`} x={-2500 + i * 140} y={y0 + r * 90} width={140} height={90} fill="#3C4A57" opacity={0.85} /> : null
      )))}
      <rect x={-700} y={y0} width={MUSEU.width + 1400} height={10} fill={K} opacity={0.4} />
    </g>
  );
};

/** fundo da vitrine: pedestal de madeira + painel do fundo + facho do spot (lit 0..1) */
export const VitrineFundo: React.FC<{x: number; lit: number; ouro?: boolean}> = ({x, lit, ouro}) => {
  const top = MUSEU.pedestalTop;
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={-300} y={top - 900} width={600} height={900} fill={ouro ? '#3B2E10' : shade(PAREDE, 0.45)} />
      {lit > 0 ? <path d={`M-90,${top - 900} L90,${top - 900} L290,${top} L-290,${top} Z`} fill={ouro ? '#FFE07A' : '#FFF3C4'} opacity={0.22 * lit} /> : null}
      {lit > 0 ? <ellipse cx={0} cy={top} rx={240 * (0.6 + 0.4 * lit)} ry={26} fill={ouro ? '#FFE07A' : '#FFF3C4'} opacity={0.35 * lit} /> : null}
      <rect x={-320} y={top} width={640} height={MUSEU.floorY - top + 60} fill="#6B4226" stroke={K} strokeWidth={O} />
      <rect x={-340} y={top - 6} width={680} height={30} rx={8} fill="#8A5A35" stroke={K} strokeWidth={O} />
      <rect x={-300} y={top + 40} width={600} height={10} fill="#4F2F1A" />
    </g>
  );
};

/** vidro e moldura da vitrine (camada da frente) */
export const VitrineVidro: React.FC<{x: number; lit: number}> = ({x, lit}) => {
  const top = MUSEU.pedestalTop;
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={-300} y={top - 900} width={600} height={900} fill="#BFE3F5" opacity={0.1} />
      <path d={`M-220,${top - 880} L-120,${top - 880} L-280,${top - 300} L-300,${top - 300} L-300,${top - 600} Z`} fill="#FFFFFF" opacity={0.16} />
      <path d={`M180,${top - 880} L230,${top - 880} L120,${top - 20} L70,${top - 20} Z`} fill="#FFFFFF" opacity={0.1} />
      <rect x={-300} y={top - 900} width={600} height={900} fill="none" stroke={LATAO} strokeWidth={14} />
      <rect x={-300} y={top - 900} width={600} height={900} fill="none" stroke={K} strokeWidth={4} />
      {/* spot no topo */}
      <g transform={`translate(0,${top - 930})`}>
        <rect x={-60} y={-24} width={120} height={36} rx={12} fill="#2A2C30" stroke={K} strokeWidth={5} />
        <ellipse cx={0} cy={14} rx={44} ry={10} fill={lit > 0 ? '#FFF3C4' : '#555'} opacity={0.4 + 0.6 * lit} />
      </g>
    </g>
  );
};

/** plaquinha de latão: flip 0..1 (gira e revela o texto), lit 0..1 (acende) */
export const Plaquinha: React.FC<{x: number; titulo: string; sub?: string; flip: number; lit: number; ouro?: boolean; y?: number}> = ({x, titulo, sub, flip, lit, ouro, y = MUSEU.pedestalTop + 72}) => {
  if (flip <= 0) return null;
  const sy = Math.sin((Math.min(1, flip) * Math.PI) / 2); // abre como uma placa girando (uma vez só, sem estrobo)
  const w = Math.max(420, titulo.length * 30 + 80, (sub?.length ?? 0) * 17 + 70);
  return (
    <g transform={`translate(${x},${y}) scale(1,${Math.max(0.05, sy)})`}>
      {lit > 0 ? <rect x={-w / 2 - 20} y={-90} width={w + 40} height={180} rx={30} fill={ouro ? '#FFE07A' : '#FFF3C4'} opacity={0.35 * lit} /> : null}
      <rect x={-w / 2} y={-70} width={w} height={140} rx={16} fill={ouro ? '#F2C94C' : LATAO} stroke={K} strokeWidth={6} />
      <rect x={-w / 2 + 12} y={-58} width={w - 24} height={116} rx={10} fill="none" stroke={shade(LATAO, 0.35)} strokeWidth={4} />
      <text y={sub ? -6 : 16} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#3B2507">{titulo}</text>
      {sub ? <text y={40} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={28} fill="#5A3A12">{sub}</text> : null}
      {[-1, 1].map((s) => <circle key={s} cx={s * (w / 2 - 22)} cy={0} r={7} fill={shade(LATAO, 0.4)} />)}
    </g>
  );
};

/** cordão de veludo com pedestais (primeiro plano) */
export const Cordao: React.FC<{x0: number; x1: number; y?: number}> = ({x0, x1, y = MUSEU.floorY + 300}) => {
  const n = Math.max(1, Math.round((x1 - x0) / 420));
  const xs = Array.from({length: n + 1}).map((_, i) => x0 + ((x1 - x0) * i) / n);
  return (
    <g>
      {xs.slice(0, -1).map((x, i) => <path key={i} d={`M${x},${y - 150} Q${(x + xs[i + 1]) / 2},${y - 60} ${xs[i + 1]},${y - 150}`} fill="none" stroke="#8E1B2B" strokeWidth={18} strokeLinecap="round" />)}
      {xs.map((x) => (
        <g key={x} transform={`translate(${x},${y})`}>
          <ellipse cx={0} cy={0} rx={50} ry={14} fill={LATAO} stroke={K} strokeWidth={5} />
          <rect x={-10} y={-160} width={20} height={160} fill={LATAO} stroke={K} strokeWidth={5} />
          <circle cx={0} cy={-170} r={20} fill={LATAO} stroke={K} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};

export const museuLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'mus-01-parede', parallax: 0.9, node: <Parede t={t} />},
      {id: 'mus-02-piso', parallax: 1, node: <Piso />},
    ],
    foreground: [],
  };
};
