// banco_escritorio (5.15): escritório do Sr. Juros numa instituição financeira FICTÍCIA.
// Decoração roxa e dourada, mesa executiva, cadeira, computador, contratos, cofre e gráficos.
// Nenhuma marca, logotipo ou nome de banco real. Mundo de 3400 × 1920; chão a partir de y = 1320.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {Calendar} from '../../props/Calendar';
import type {SceneLayer} from '../../camera/Camera';

export const BANCO = {
  width: 3400,
  height: 1920,
  floorY: 1320,
  desk: {x: 2330, top: 1170, w: 760},
  vault: {x: 1330, y: 640, r: 190},
  calendar: {x: 2120, y: 640},
  characterY: 1700,
  characterScale: 1.05,
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const WALL = '#E9DFF5'; // roxo + creme (variação de tonalidade, 2.2)
const WALL_STRIPE = '#DED0EF';
const PANEL = '#5E3D96'; // variação escura do roxo
const GOLD = '#E8B923'; // amarelo + marrom (dourado)
const GOLD_DARK = '#B8860B';
const FLOOR_A = '#F3EBDD';
const FLOOR_B = '#E4D6C2';
const WOOD = '#6E4A2F';
const STEEL = '#C9D2DE';
const STEEL_DARK = '#8E9AAB';
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);

const Wall: React.FC = () => (
  <g>
    <rect x={-400} y={-300} width={4200} height={1620} fill={WALL} />
    {Array.from({length: 30}).map((_, i) => <rect key={i} x={-400 + i * 150} y={-300} width={60} height={1620} fill={WALL_STRIPE} />)}
    {/* rodameio de madeira roxa com friso dourado */}
    <rect x={-400} y={1010} width={4200} height={310} fill={PANEL} />
    <rect x={-400} y={1000} width={4200} height={18} fill={GOLD} stroke={K} strokeWidth={4} />
    {Array.from({length: 14}).map((_, i) => <rect key={i} x={-340 + i * 300} y={1060} width={240} height={210} rx={10} fill="none" stroke={GOLD_DARK} strokeWidth={5} opacity={0.7} />)}
    {/* sanca do teto */}
    <rect x={-400} y={-300} width={4200} height={360} fill="#D7C6EC" />
    <rect x={-400} y={50} width={4200} height={16} fill={GOLD} stroke={K} strokeWidth={4} />
  </g>
);

const Vault: React.FC<{open?: number}> = ({open = 0}) => {
  const {x, y, r} = BANCO.vault;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r + 34} fill={STEEL_DARK} stroke={K} strokeWidth={O} />
      <g transform={`rotate(${open * 40})`}>
        <circle r={r} fill={STEEL} stroke={K} strokeWidth={O} />
        <circle r={r * 0.78} fill="none" stroke={STEEL_DARK} strokeWidth={10} />
        {Array.from({length: 12}).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <circle key={i} cx={Math.cos(a) * r * 0.9} cy={Math.sin(a) * r * 0.9} r={13} fill={STEEL_DARK} stroke={K} strokeWidth={3} />;
        })}
        {Array.from({length: 6}).map((_, i) => (
          <g key={i} transform={`rotate(${i * 60})`}>
            <rect x={-12} y={-r * 0.56} width={24} height={r * 0.56} rx={8} fill={GOLD} stroke={K} strokeWidth={4} />
            <circle cy={-r * 0.56} r={22} fill={GOLD} stroke={K} strokeWidth={4} />
          </g>
        ))}
        <circle r={58} fill={GOLD} stroke={K} strokeWidth={O} />
        <circle r={22} fill={GOLD_DARK} stroke={K} strokeWidth={4} />
      </g>
    </g>
  );
};

const Sign: React.FC = () => (
  <g transform="translate(1700,190)">
    <rect x={-330} y={-82} width={660} height={164} rx={26} fill={PANEL} stroke={K} strokeWidth={O} />
    <rect x={-306} y={-60} width={612} height={120} rx={18} fill="none" stroke={GOLD} strokeWidth={6} />
    <text y={34} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={104} letterSpacing={18} fill={GOLD} stroke={K} strokeWidth={5} paintOrder="stroke">BANCO</text>
    {/* moedinhas decorativas */}
    <circle cx={-370} cy={0} r={34} fill={GOLD} stroke={K} strokeWidth={5} />
    <circle cx={370} cy={0} r={34} fill={GOLD} stroke={K} strokeWidth={5} />
    <text x={-370} y={14} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={38} fill={GOLD_DARK}>$</text>
    <text x={370} y={14} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={38} fill={GOLD_DARK}>$</text>
  </g>
);

const WallChart: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-230} y={-170} width={460} height={340} rx={10} fill={GOLD} stroke={K} strokeWidth={O} />
    <rect x={-206} y={-146} width={412} height={292} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
    {[60, 100, 90, 150, 210].map((h, i) => <rect key={i} x={-170 + i * 72} y={120 - h} width={46} height={h} fill={i === 4 ? PALETTE.roxo : '#A58AD0'} stroke={K} strokeWidth={3} />)}
    <path d="M-170,40 L-90,0 L-20,20 L60,-50 L170,-110" fill="none" stroke={PALETTE.verde} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M130,-118 L174,-112 L160,-70" fill="none" stroke={PALETTE.verde} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Lamp: React.FC<{x: number; t: number}> = ({x, t}) => (
  <g transform={`translate(${x},60) rotate(${Math.sin(t * 0.9 + x) * 1.2})`}>
    <path d="M0,0 L0,170" stroke={K} strokeWidth={6} />
    <path d="M-80,250 Q-70,170 0,166 Q70,170 80,250 Z" fill={GOLD} stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <ellipse cx={0} cy={252} rx={60} ry={14} fill="#FFF3C4" stroke={K} strokeWidth={4} />
    <ellipse cx={0} cy={420} rx={260} ry={150} fill="#FFF3C4" opacity={0.18} />
  </g>
);

const Plant: React.FC<{x: number; t: number}> = ({x, t}) => (
  <g transform={`translate(${x},1320)`}>
    <g transform={`rotate(${Math.sin(t * 1.1 + x) * 1.5},0,-150)`}>
      {[-50, -18, 18, 50].map((a, i) => <path key={i} d={`M0,-150 Q${a},-300 ${a * 1.6},-380 Q${a * 0.6},-260 0,-150`} fill={PALETTE.verde} stroke={K} strokeWidth={5} />)}
    </g>
    <path d="M-70,-160 L70,-160 L54,0 L-54,0 Z" fill={GOLD} stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <rect x={-80} y={-176} width={160} height={24} rx={6} fill={GOLD_DARK} stroke={K} strokeWidth={4} />
  </g>
);

const Floor: React.FC = () => (
  <g>
    <rect x={-400} y={1320} width={4200} height={900} fill={FLOOR_A} />
    {Array.from({length: 24}).map((_, i) => <path key={i} d={`M${-400 + i * 200},1320 L${-1000 + i * 260},2220`} stroke={FLOOR_B} strokeWidth={6} />)}
    {[1420, 1560, 1740, 1960].map((y) => <path key={y} d={`M-400,${y} L3800,${y}`} stroke={FLOOR_B} strokeWidth={6} />)}
    {/* tapete roxo com borda dourada */}
    <ellipse cx={1720} cy={1720} rx={980} ry={150} fill={PANEL} stroke={GOLD} strokeWidth={12} />
    <ellipse cx={1720} cy={1720} rx={900} ry={118} fill="none" stroke={GOLD_DARK} strokeWidth={5} strokeDasharray="30 20" />
  </g>
);

const Desk: React.FC = () => {
  const {x, top, w} = BANCO.desk;
  return (
    <g>
      {/* cadeira executiva atrás da mesa */}
      <g transform={`translate(${x + 40},${top})`}>
        <rect x={-130} y={-420} width={260} height={420} rx={70} fill={PANEL} stroke={K} strokeWidth={O} />
        <rect x={-96} y={-386} width={192} height={340} rx={50} fill="#7B5BB0" stroke={K} strokeWidth={4} />
        {[-300, -200, -100].map((yy) => [-40, 40].map((xx) => <circle key={`${xx}${yy}`} cx={xx} cy={yy} r={7} fill={GOLD} stroke={K} strokeWidth={2} />))}
      </g>
      {/* tampo */}
      <rect x={x - w / 2 - 20} y={top - 20} width={w + 40} height={40} rx={10} fill={WOOD} stroke={K} strokeWidth={O} />
      {/* frente */}
      <rect x={x - w / 2} y={top + 20} width={w} height={1320 - top - 20 + 60} fill={PANEL} stroke={K} strokeWidth={O} />
      <rect x={x - w / 2 + 30} y={top + 50} width={w - 60} height={150} rx={12} fill="none" stroke={GOLD} strokeWidth={6} />
      <circle cx={x} cy={top + 125} r={36} fill={GOLD} stroke={K} strokeWidth={5} />
      <text x={x} y={top + 140} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={42} fill={GOLD_DARK}>$</text>
      {/* computador genérico */}
      <g transform={`translate(${x + 190},${top - 20})`}>
        <rect x={-14} y={-90} width={28} height={90} fill="#3A4A63" stroke={K} strokeWidth={4} />
        <rect x={-150} y={-330} width={300} height={240} rx={16} fill="#3A4A63" stroke={K} strokeWidth={O} />
        <rect x={-130} y={-310} width={260} height={200} rx={8} fill={PALETTE.azulEscuro} />
        <path d="M-110,-140 L-50,-170 L0,-160 L50,-220 L110,-270" fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <text x={0} y={-250} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={38} fill={PALETTE.verde}>+ % + %</text>
      </g>
      {/* pilha de contratos, porta-caneta dourado e plaquinha de nome */}
      <g transform={`translate(${x - 240},${top - 20})`}>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-90 + i * 4} y={-24 - i * 18} width={180} height={18} rx={3} fill={PALETTE.branco} stroke={K} strokeWidth={3} />)}
      </g>
      <g transform={`translate(${x - 60},${top - 20})`}>
        <rect x={-26} y={-60} width={52} height={60} rx={8} fill={GOLD} stroke={K} strokeWidth={4} />
        <path d="M-8,-60 L-20,-120 M10,-60 L22,-116" stroke={K} strokeWidth={7} strokeLinecap="round" />
      </g>
      <g transform={`translate(${x - 20},${top + 260})`}>
        <rect x={-150} y={-36} width={300} height={72} rx={10} fill={GOLD} stroke={K} strokeWidth={5} />
        <text y={16} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={44} fill={PANEL}>SR. JUROS</text>
      </g>
    </g>
  );
};

const CoinStacks: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x},1320)`}>
    {[[0, 7], [70, 5], [140, 9]].map(([dx, n]) =>
      Array.from({length: n}).map((_, i) => <ellipse key={`${dx}-${i}`} cx={dx} cy={-14 - i * 22} rx={36} ry={14} fill={GOLD} stroke={K} strokeWidth={4} />),
    )}
  </g>
);

export type BancoEscritorioProps = {
  t?: number;
  calendar?: {month: string; nextMonth?: string; flip?: number};
  vaultOpen?: number;
};

export const bancoEscritorioLayers = (p: BancoEscritorioProps): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'banco-01-parede', parallax: 0.7, node: <Wall />},
      {
        id: 'banco-02-decoracao',
        parallax: 0.88,
        node: (
          <g>
            <Sign />
            <Vault open={p.vaultOpen} />
            <WallChart x={2900} y={640} />
            <g transform={`translate(${BANCO.calendar.x},${BANCO.calendar.y})`}><Calendar width={180} month={p.calendar?.month ?? 'MAR'} nextMonth={p.calendar?.nextMonth} flip={p.calendar?.flip} /></g>
            <Lamp x={1250} t={t} />
            <Lamp x={2250} t={t} />
          </g>
        ),
      },
      {
        id: 'banco-03-mobiliario',
        parallax: 0.96,
        node: (
          <g>
            <Floor />
            <Plant x={1020} t={t} />
            <Plant x={3150} t={t} />
            <CoinStacks x={140} />
            <Desk />
          </g>
        ),
      },
    ],
    foreground: [{id: 'banco-07-luz', parallax: 1, node: <rect x={-400} y={-300} width={4200} height={2500} fill={GOLD} opacity={0.04} />}],
  };
};
