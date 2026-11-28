// casa_raiz_financas (10.2, "Área de planejamento financeiro"): cantinho de organização da casa do Zé.
// Elementos oficiais: mesa, duas cadeiras, notebook, calculadora, caderno, canetas, boletos, cofrinho,
// calendário e quadro de metas. Mundo de 3400 × 1920; chão a partir de y = 1320.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {Calendar} from '../../props/Calendar';
import {Calculator} from '../../props/LoanProps';
import type {SceneLayer} from '../../camera/Camera';

export const FINANCAS = {
  width: 3400,
  height: 1920,
  floorY: 1320,
  desk: {x: 2120, top: 1190, w: 820},
  piggy: {x: 1985, y: 1186},
  calendar: {x: 1420, y: 640},
  board: {x: 1880, y: 560},
  characterY: 1700,
  characterScale: 1.05,
} as const;

export type FinancasVariant = 'dia' | 'tarde';

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const WALL = '#FBE7B5'; // amarelo + creme (variação de tonalidade, 2.2)
const WALL_DOT = '#F6DA96';
const BASEBOARD = '#E9C77A';
const FLOOR = '#C9A27A';
const FLOOR_LINE = '#B38B62';
const WOOD = PALETTE.marrom;
const WOOD_DARK = '#6E4A2F';
const CORK = '#D9A86A';
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);

const Wall: React.FC = () => (
  <g>
    <rect x={-400} y={-300} width={4200} height={1640} fill={WALL} />
    {Array.from({length: 22}).map((_, r) => Array.from({length: 30}).map((__, c) => (
      <circle key={`${r}-${c}`} cx={-380 + c * 150 + (r % 2) * 75} cy={-280 + r * 75} r={7} fill={WALL_DOT} />
    )))}
    <rect x={-400} y={1240} width={4200} height={80} fill={BASEBOARD} stroke={K} strokeWidth={4} />
  </g>
);

const Window: React.FC<{v: FinancasVariant}> = ({v}) => (
  <g transform="translate(700,640)">
    <rect x={-230} y={-280} width={460} height={540} rx={12} fill={v === 'tarde' ? '#F7B26C' : '#BFE6F5'} stroke={K} strokeWidth={O} />
    <circle cx={90} cy={-120} r={56} fill={PALETTE.amarelo} opacity={0.9} />
    <path d="M-230,160 Q-90,90 40,150 T230,120 L230,260 L-230,260Z" fill={PALETTE.verde} opacity={0.8} />
    <path d="M0,-280 L0,260 M-230,-10 L230,-10" stroke={K} strokeWidth={10} />
    <rect x={-260} y={250} width={520} height={30} rx={8} fill={PALETTE.branco} stroke={K} strokeWidth={5} />
  </g>
);

// Quadro de metas: cortiça com cartões presos
const GoalsBoard: React.FC = () => {
  const {x, y} = FINANCAS.board;
  const cards = [
    {dx: -170, dy: -70, c: PALETTE.verde, t: 'RESERVA', bar: 0.4},
    {dx: 40, dy: -90, c: PALETTE.laranja, t: 'CONTAS', bar: 0.7},
    {dx: -60, dy: 60, c: PALETTE.azulClaro, t: 'FÉRIAS', bar: 0.2},
    {dx: 160, dy: 60, c: PALETTE.amarelo, t: 'METAS', bar: 0},
  ];
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-300} y={-200} width={600} height={400} rx={16} fill={WOOD} stroke={K} strokeWidth={O} />
      <rect x={-276} y={-176} width={552} height={352} rx={8} fill={CORK} />
      {Array.from({length: 40}).map((_, i) => <circle key={i} cx={-260 + ((i * 97) % 520)} cy={-160 + ((i * 53) % 320)} r={3} fill="#B98848" />)}
      <text y={-140} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={40} fill={PALETTE.azulEscuro}>NOSSAS METAS</text>
      {cards.map((c) => (
        <g key={c.t} transform={`translate(${c.dx},${c.dy + 34}) rotate(${c.dx % 7}) scale(0.92)`}>
          <rect x={-90} y={-48} width={180} height={110} rx={6} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
          <rect x={-90} y={-48} width={180} height={30} rx={6} fill={c.t === 'METAS' ? PALETTE.amarelo : c.c} stroke={K} strokeWidth={4} />
          <text y={-26} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={22} fill={PALETTE.preto}>{c.t}</text>
          {c.t !== 'METAS' ? (
            <g>
              <rect x={-70} y={12} width={140} height={18} rx={9} fill="#EEE6D6" stroke={K} strokeWidth={3} />
              <rect x={-70} y={12} width={140 * c.bar} height={18} rx={9} fill={PALETTE.verde} />
            </g>
          ) : <path d="M-50,10 L-20,34 L50,-10" fill="none" stroke={PALETTE.verde} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
          <circle cx={0} cy={-56} r={9} fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

const Shelf: React.FC = () => (
  <g transform="translate(2660,520)">
    <rect x={-220} y={0} width={440} height={22} rx={6} fill={WOOD} stroke={K} strokeWidth={5} />
    {[PALETTE.verde, PALETTE.laranja, PALETTE.azulClaro, PALETTE.roxo, PALETTE.amarelo].map((c, i) => (
      <rect key={i} x={-200 + i * 62} y={-150 + (i % 2) * 14} width={52} height={150 - (i % 2) * 14} rx={6} fill={c} stroke={K} strokeWidth={4} />
    ))}
    <g transform="translate(140,-40)">
      <path d="M-40,40 L40,40 L32,-10 L-32,-10 Z" fill={PALETTE.laranja} stroke={K} strokeWidth={4} />
      {[-30, 0, 30].map((a) => <path key={a} d={`M0,-10 Q${a},-80 ${a * 1.4},-110`} fill="none" stroke={PALETTE.verde} strokeWidth={12} strokeLinecap="round" />)}
    </g>
  </g>
);

const Chair: React.FC<{x: number; flip?: boolean}> = ({x, flip}) => (
  <g transform={`translate(${x},1320) scale(${flip ? -1 : 1},1)`}>
    <rect x={-70} y={-420} width={24} height={420} rx={8} fill={WOOD_DARK} stroke={K} strokeWidth={5} />
    <rect x={-80} y={-420} width={150} height={150} rx={20} fill={PALETTE.laranja} stroke={K} strokeWidth={O} />
    <rect x={-80} y={-200} width={170} height={36} rx={10} fill={PALETTE.laranja} stroke={K} strokeWidth={O} />
    <rect x={60} y={-170} width={20} height={170} rx={6} fill={WOOD_DARK} stroke={K} strokeWidth={5} />
  </g>
);

const Desk: React.FC = () => {
  const {x, top, w} = FINANCAS.desk;
  return (
    <g>
      <Chair x={x - 300} />
      <Chair x={x + 330} flip />
      {/* tampo e pés */}
      <rect x={x - w / 2 - 20} y={top - 22} width={w + 40} height={44} rx={10} fill={WOOD} stroke={K} strokeWidth={O} />
      <rect x={x - w / 2} y={top + 20} width={36} height={1320 - top - 20} fill={WOOD_DARK} stroke={K} strokeWidth={5} />
      <rect x={x + w / 2 - 36} y={top + 20} width={36} height={1320 - top - 20} fill={WOOD_DARK} stroke={K} strokeWidth={5} />
      <rect x={x - w / 2 + 36} y={top + 20} width={w - 72} height={60} fill={WOOD_DARK} stroke={K} strokeWidth={5} />
      {/* notebook genérico */}
      <g transform={`translate(${x + 200},${top - 22})`}>
        <path d="M-150,0 L150,0 L170,14 L-170,14 Z" fill="#9AA7B8" stroke={K} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-140} y={-210} width={280} height={210} rx={12} fill="#3A4A63" stroke={K} strokeWidth={O} />
        <rect x={-122} y={-192} width={244} height={174} rx={6} fill={PALETTE.branco} />
        {/* planilha simples */}
        {[0, 1, 2, 3].map((r) => <rect key={r} x={-110} y={-176 + r * 38} width={220} height={28} fill={r === 0 ? PALETTE.verde : '#EEF3F0'} stroke="#C9D6CF" strokeWidth={2} />)}
        <text x={0} y={-155} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={20} fill={PALETTE.branco}>ORÇAMENTO</text>
        <text x={-100} y={-114} fontFamily={N} fontWeight={800} fontSize={18} fill={PALETTE.azulEscuro}>Entradas</text>
        <text x={-100} y={-76} fontFamily={N} fontWeight={800} fontSize={18} fill={PALETTE.azulEscuro}>Contas</text>
        <text x={-100} y={-38} fontFamily={N} fontWeight={800} fontSize={18} fill={PALETTE.azulEscuro}>Reserva</text>
      </g>
      {/* caderno, canetas, calculadora e boletos */}
      <g transform={`translate(${x - 10},${top - 30}) rotate(-6)`}>
        <rect x={-70} y={-16} width={140} height={18} rx={4} fill={PALETTE.verde} stroke={K} strokeWidth={4} />
        <rect x={-62} y={-26} width={124} height={12} rx={3} fill={PALETTE.branco} stroke={K} strokeWidth={3} />
      </g>
      <g transform={`translate(${x - 80},${top - 46}) rotate(-80)`}>
        <rect x={-4} y={-50} width={8} height={70} rx={3} fill={PALETTE.vermelho} stroke={K} strokeWidth={2} />
      </g>
      <g transform={`translate(${x + 390},${top - 60}) rotate(8) scale(0.38)`}><Calculator width={160} display="0" /></g>
      <g transform={`translate(${x - 320},${top - 28})`}>
        {[0, 1, 2].map((i) => <rect key={i} x={-50 + i * 6} y={-10 - i * 8} width={100} height={10} rx={2} fill={PALETTE.branco} stroke={K} strokeWidth={3} />)}
        <rect x={-36} y={-34} width={60} height={8} fill={PALETTE.vermelho} />
      </g>
    </g>
  );
};

const Lamp: React.FC = () => (
  <g transform="translate(3040,1320)">
    <rect x={-12} y={-520} width={24} height={520} fill="#3A4A63" stroke={K} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={70} ry={16} fill="#3A4A63" stroke={K} strokeWidth={4} />
    <path d="M-90,-520 L90,-520 L60,-640 L-60,-640 Z" fill={PALETTE.amarelo} stroke={K} strokeWidth={O} strokeLinejoin="round" />
  </g>
);

const Floor: React.FC = () => (
  <g>
    <rect x={-400} y={1320} width={4200} height={900} fill={FLOOR} />
    {Array.from({length: 26}).map((_, i) => <path key={i} d={`M${-400 + i * 180},1320 L${-400 + i * 180 - 160},2220`} stroke={FLOOR_LINE} strokeWidth={5} />)}
    <ellipse cx={1760} cy={1730} rx={920} ry={140} fill={PALETTE.verde} opacity={0.85} stroke={K} strokeWidth={6} />
    <ellipse cx={1760} cy={1730} rx={840} ry={110} fill="none" stroke={PALETTE.amarelo} strokeWidth={8} strokeDasharray="28 18" />
  </g>
);

export type CasaRaizFinancasProps = {
  variant?: FinancasVariant;
  calendar?: {month: string; nextMonth?: string; flip?: number};
};

export const casaRaizFinancasLayers = (p: CasaRaizFinancasProps): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const v = p.variant ?? 'dia';
  return {
    background: [
      {id: 'financas-01-parede', parallax: 0.7, node: <g><Wall /><Window v={v} /></g>},
      {
        id: 'financas-02-decoracao',
        parallax: 0.88,
        node: (
          <g>
            <GoalsBoard />
            <Shelf />
            <g transform={`translate(${FINANCAS.calendar.x},${FINANCAS.calendar.y})`}><Calendar width={180} month={p.calendar?.month ?? 'NOV'} nextMonth={p.calendar?.nextMonth} flip={p.calendar?.flip} /></g>
          </g>
        ),
      },
      {id: 'financas-03-mobiliario', parallax: 0.96, node: <g><Floor /><Desk /><Lamp /></g>},
    ],
    foreground: [{id: 'financas-07-luz', parallax: 1, node: v === 'tarde' ? <rect x={-400} y={-300} width={4200} height={2500} fill={PALETTE.laranja} opacity={0.1} /> : <g />}],
  };
};
