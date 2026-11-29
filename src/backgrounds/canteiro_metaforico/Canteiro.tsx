// canteiro_metaforico (NOVO, D17 · EP006): terreno de obra ensolarado onde a reserva de emergência é uma PAREDE DE
// TIJOLOS. O 1º tijolo é dourado (o envelope "Reserva" do 13º, EP003). Contorno tracejado opcional de um muro gigante
// ("6 meses de gastos"). Ambiente metafórico, claro e otimista.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const CANTEIRO = {
  width: 3400,
  height: 1920,
  groundY: 1420,
  characterY: 1700,
  wall: {x: 1700, baseY: 1420, cols: 6}, // parede: 6 tijolos por fileira, centrada em x
} as const;
export const BRICK = {w: 150, h: 70, gap: 8} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);

export const Tijolo: React.FC<{gold?: boolean; label?: string; w?: number; h?: number}> = ({gold, label, w = BRICK.w, h = BRICK.h}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={gold ? '#F2C14E' : '#C8553D'} stroke={K} strokeWidth={6} />
    <rect x={-w / 2 + 10} y={-h / 2 + 8} width={w - 20} height={10} rx={5} fill={gold ? '#FFE9A3' : '#E07A5F'} opacity={0.8} />
    {[-0.25, 0.1, 0.32].map((k, i) => <circle key={i} cx={w * k} cy={h * (0.12 - i * 0.08)} r={4} fill={gold ? '#D9A520' : '#A63D2A'} />)}
    {label ? <text y={h * 0.2} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={h * 0.42} fill={gold ? '#7A4A0E' : PALETTE.branco}>{label}</text> : null}
  </g>
);

// posição (centro) do tijolo de índice i na parede: fileiras alternadas deslocadas (aparelho "corrido")
export const brickPos = (i: number) => {
  const {cols, x, baseY} = CANTEIRO.wall;
  const row = Math.floor(i / cols);
  const col = i % cols;
  const off = row % 2 ? (BRICK.w + BRICK.gap) / 2 : 0;
  const totalW = cols * (BRICK.w + BRICK.gap);
  return {x: x - totalW / 2 + (BRICK.w + BRICK.gap) * (col + 0.5) + off - (row % 2 ? (BRICK.w + BRICK.gap) / 4 : 0), y: baseY - BRICK.h / 2 - row * (BRICK.h + BRICK.gap)};
};

const Ceu: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="can-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC6F2" /><stop offset="1" stopColor="#DFF2FB" /></linearGradient>
    </defs>
    <rect x={-600} y={-400} width={CANTEIRO.width + 1200} height={2000} fill="url(#can-ceu)" />
    <circle cx={2900} cy={300} r={120} fill="#FFE27A" />
    <circle cx={2900} cy={300} r={180} fill="#FFE27A" opacity={0.25} />
    {[0, 1, 2, 3, 4].map((i) => {
      const x = ((i * 820 + t * 20) % (CANTEIRO.width + 1000)) - 500;
      return <g key={i} transform={`translate(${x},${180 + (i * 97) % 220})`} opacity={0.9}><ellipse rx={130} ry={40} fill="#fff" /><ellipse cx={-70} cy={12} rx={80} ry={30} fill="#fff" /><ellipse cx={80} cy={14} rx={70} ry={26} fill="#fff" /></g>;
    })}
  </g>
);

const Fundo: React.FC = () => (
  <g>
    {/* bairro distante e um guindaste */}
    {Array.from({length: 14}).map((_, i) => <rect key={i} x={-400 + i * 300} y={1180 - ((i * 73) % 160)} width={220} height={400} fill="#B8C9D9" />)}
    <g stroke="#E0A12E" strokeWidth={14} fill="none">
      <path d="M380,1420 L380,520 M380,560 L1100,560 M380,560 L220,560" />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M${380 + i * 60},560 l30,-40 l30,40`} strokeWidth={6} />)}
    </g>
    <path d="M1000,560 L1000,760" stroke="#555" strokeWidth={5} />
    <rect x={970} y={760} width={60} height={34} rx={6} fill="#555" />
  </g>
);

const Chao: React.FC = () => (
  <g>
    <rect x={-600} y={CANTEIRO.groundY} width={CANTEIRO.width + 1200} height={800} fill="#C9A06A" />
    <rect x={-600} y={CANTEIRO.groundY} width={CANTEIRO.width + 1200} height={24} fill="#A77D48" />
    {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={-500 + i * 110} cy={CANTEIRO.groundY + 80 + ((i * 37) % 300)} rx={16} ry={6} fill="#B68B54" />)}
    {/* pilha de tijolos e carrinho de mão */}
    <g transform="translate(2650,1420)">
      {[0, 1, 2].map((r) => [0, 1, 2, 3 - r].slice(0, 3 - r + 1).map((c) => <g key={`${r}${c}`} transform={`translate(${c * 120 + r * 60},${-36 - r * 66}) scale(0.78)`}><Tijolo /></g>))}
    </g>
    <g transform="translate(760,1420)">
      <path d="M-150,-120 L120,-120 L80,-20 L-110,-20 Z" fill="#5B8DB8" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <circle cx={-10} cy={0} r={34} fill="#333" stroke={K} strokeWidth={O} />
      <path d="M120,-110 L220,-60" stroke={K} strokeWidth={12} strokeLinecap="round" />
    </g>
    {/* cerquinha de obra */}
    {Array.from({length: 7}).map((_, i) => (
      <g key={i} transform={`translate(${-200 + i * 160},${CANTEIRO.groundY})`}>
        <rect x={-6} y={-130} width={12} height={130} fill="#7A5A3A" />
        <rect x={-80} y={-110} width={160} height={22} fill={i % 2 ? '#F4A72E' : PALETTE.branco} stroke={K} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// contorno tracejado do muro gigante ("6 meses de gastos")
export const MuroGigante: React.FC<{appear: number}> = ({appear}) => {
  if (appear <= 0) return null;
  const {x, baseY} = CANTEIRO.wall;
  const w = 1500, h = 1300 * appear;
  return (
    <g opacity={Math.min(1, appear * 1.4)}>
      <rect x={x - w / 2} y={baseY - h} width={w} height={h} fill="#C8553D" opacity={0.12} stroke="#C8553D" strokeWidth={10} strokeDasharray="40 24" />
      {Array.from({length: Math.floor(h / 78)}).map((_, r) => <path key={r} d={`M${x - w / 2},${baseY - (r + 1) * 78} L${x + w / 2},${baseY - (r + 1) * 78}`} stroke="#C8553D" strokeWidth={3} strokeDasharray="20 16" opacity={0.5} />)}
      <text x={x} y={baseY - h + 120} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={86} fill="#A63D2A" opacity={appear}>6 MESES DE GASTOS</text>
    </g>
  );
};

export const canteiroLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'can-01-ceu', parallax: 0.5, node: <Ceu t={t} />},
      {id: 'can-02-fundo', parallax: 0.8, node: <Fundo />},
      {id: 'can-03-chao', parallax: 1, node: <Chao />},
    ],
    foreground: [],
  };
};
