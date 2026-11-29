// Cenário metafórico NOVO (D17): corredor dos meses JAN→OUT.
// Cada mês é um portal-folha de calendário com ícone da estação; as parcelas andam de portal em portal
// como etiquetas com perninhas. Usado dentro da imaginação do Zé (tom claro, sonhador, sem escuridão).
import React from 'react';
import type {SceneLayer} from '../../camera/Camera';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';

const K = PALETTE.preto;
const O = OUTLINE.cenario + 2;
const T = fontFamily(FONTS.titulo);

export const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT'] as const;

export const CALENDARIO = {
  width: 6400,
  height: 1920,
  floorY: 1380,
  characterY: 1720,
  firstX: 760,
  spacing: 560,
  gateW: 380,
  gateTop: 520,
};
export const gateX = (i: number) => CALENDARIO.firstX + i * CALENDARIO.spacing;

const HEADER = ['#EF3434', '#7952B3', '#168A55', '#FF902F', '#69C5E8', '#E8A33A', '#2C67A3', '#B05A9E', '#168A55', '#E2681E'];

// Ícone de cada mês (genérico, sem marcas): fogos, máscara, gota de chuva, ovo, flor, bandeirinha, floco, pipa, flor-de-ipê, abóbora
const MonthIcon: React.FC<{i: number; t: number}> = ({i, t}) => {
  const bob = Math.sin(t * 3 + i) * 4;
  const g = (n: React.ReactNode) => <g transform={`translate(0,${bob})`}>{n}</g>;
  switch (i) {
    case 0: return g(<g>{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={k} d={`M0,0 L${Math.cos((k / 8) * Math.PI * 2) * 52},${Math.sin((k / 8) * Math.PI * 2) * 52}`} stroke={['#FFD447', '#EF3434', '#69C5E8'][k % 3]} strokeWidth={10} strokeLinecap="round" />)}<circle r={14} fill="#FFD447" stroke={K} strokeWidth={4} /></g>);
    case 1: return g(<g><path d="M-62,-10 Q-60,-34 -26,-30 Q0,-20 26,-30 Q60,-34 62,-10 Q58,26 22,22 Q0,10 -22,22 Q-58,26 -62,-10 Z" fill="#7952B3" stroke={K} strokeWidth={5} /><ellipse cx={-28} cy={-6} rx={13} ry={9} fill={PALETTE.creme} /><ellipse cx={28} cy={-6} rx={13} ry={9} fill={PALETTE.creme} /><path d="M50,-26 Q76,-70 60,-90" fill="none" stroke="#FFD447" strokeWidth={8} strokeLinecap="round" /></g>);
    case 2: return g(<path d="M0,-58 Q42,0 30,26 Q0,60 -30,26 Q-42,0 0,-58 Z" fill="#69C5E8" stroke={K} strokeWidth={5} />);
    case 3: return g(<g><ellipse rx={40} ry={52} fill="#F4B6C2" stroke={K} strokeWidth={5} /><path d="M-38,-4 L-20,-16 L0,-4 L20,-16 L38,-4" fill="none" stroke={K} strokeWidth={5} /></g>);
    case 4: return g(<g>{[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={Math.cos((k / 5) * Math.PI * 2) * 26} cy={Math.sin((k / 5) * Math.PI * 2) * 26} rx={22} ry={22} fill="#F4B6C2" stroke={K} strokeWidth={4} />)}<circle r={16} fill="#FFD447" stroke={K} strokeWidth={4} /></g>);
    case 5: return g(<g><path d="M-80,-40 Q0,-10 80,-40" fill="none" stroke={K} strokeWidth={4} />{[-60, -20, 20, 60].map((x, k) => <path key={k} d={`M${x - 18},${-34 + Math.abs(x) * -0.15 + 12} L${x + 18},${-34 + Math.abs(x) * -0.15 + 12} L${x},${8 + Math.abs(x) * -0.15 + 12} Z`} fill={['#EF3434', '#FFD447', '#168A55', '#69C5E8'][k]} stroke={K} strokeWidth={3} />)}</g>);
    case 6: return g(<g>{[0, 1, 2].map((k) => <path key={k} d={`M${Math.cos((k / 3) * Math.PI) * -56},${Math.sin((k / 3) * Math.PI) * -56} L${Math.cos((k / 3) * Math.PI) * 56},${Math.sin((k / 3) * Math.PI) * 56}`} stroke="#69C5E8" strokeWidth={12} strokeLinecap="round" />)}<circle r={10} fill={PALETTE.branco} stroke={K} strokeWidth={3} /></g>);
    case 7: return g(<g transform={`rotate(${Math.sin(t * 2) * 8})`}><path d="M0,-60 L44,0 L0,60 L-44,0 Z" fill="#EF3434" stroke={K} strokeWidth={5} /><path d="M0,-60 L0,60 M-44,0 L44,0" stroke={K} strokeWidth={3} /><path d="M0,60 Q14,90 -6,120" fill="none" stroke={K} strokeWidth={4} /></g>);
    case 8: return g(<g>{[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={Math.cos((k / 5) * Math.PI * 2) * 28} cy={Math.sin((k / 5) * Math.PI * 2) * 28} rx={24} ry={20} fill="#FFD447" stroke={K} strokeWidth={4} />)}<circle r={14} fill="#E2681E" stroke={K} strokeWidth={4} /></g>);
    default: return g(<g><ellipse rx={62} ry={48} fill="#FF902F" stroke={K} strokeWidth={5} /><path d="M-24,-44 Q-30,0 -24,44 M24,-44 Q30,0 24,44" fill="none" stroke={K} strokeWidth={4} /><path d="M0,-48 Q4,-70 18,-76" fill="none" stroke="#168A55" strokeWidth={9} strokeLinecap="round" /></g>);
  }
};

// Portal-folha de calendário
export const MonthGate: React.FC<{i: number; t: number; active?: number; dim?: number}> = ({i, t, active = 0, dim = 0}) => {
  const {gateW: w, gateTop: top, floorY} = CALENDARIO;
  const x = gateX(i);
  const h = floorY - top;
  const lift = -active * 18;
  return (
    <g transform={`translate(${x},${lift})`} opacity={1 - dim * 0.55}>
      {active > 0.01 ? <ellipse cx={0} cy={top + h / 2} rx={w * 0.75} ry={h * 0.6} fill="#FFF1B8" opacity={0.55 * active} /> : null}
      <rect x={-w / 2} y={top} width={w} height={h} rx={24} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
      <rect x={-w / 2} y={top} width={w} height={130} rx={24} fill={HEADER[i]} stroke={K} strokeWidth={O} />
      <rect x={-w / 2 + 3} y={top + 100} width={w - 6} height={30} fill={HEADER[i]} />
      {[-110, 110].map((dx) => <rect key={dx} x={dx - 12} y={top - 34} width={24} height={64} rx={12} fill="#C9C9C9" stroke={K} strokeWidth={4} />)}
      <text x={0} y={top + 96} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={84} fill={PALETTE.branco} stroke={K} strokeWidth={3} paintOrder="stroke">{MESES[i]}</text>
      {/* abertura do portal (por onde as parcelas passam) */}
      <path d={`M${-w / 2 + 60},${floorY} L${-w / 2 + 60},${top + 420} Q0,${top + 300} ${w / 2 - 60},${top + 420} L${w / 2 - 60},${floorY} Z`} fill="#EAF4FB" stroke={K} strokeWidth={5} />
      <g transform={`translate(0,${top + 230})`}><MonthIcon i={i} t={t} /></g>
    </g>
  );
};

// Etiqueta de parcela com perninhas (anda quando walk>0)
export const ParcelaTag: React.FC<{label: string; sub?: string; color?: string; t: number; walk?: number; width?: number; seed?: number}> = ({label, sub, color = PALETTE.vermelho, t, walk = 0, width = 230, seed = 0}) => {
  const h = width * 0.52;
  const ph = t * 9 + seed;
  const sw = Math.sin(ph) * 26 * walk;
  const bob = Math.abs(Math.cos(ph)) * -10 * walk;
  const leg = (s: number) => {
    const a = (s * sw * Math.PI) / 180;
    const hx = s * width * 0.18;
    return <g key={s}><path d={`M${hx},0 L${hx + Math.sin(a) * 70},${Math.cos(a) * 70}`} stroke={K} strokeWidth={9} strokeLinecap="round" /><ellipse cx={hx + Math.sin(a) * 70 + 10} cy={Math.cos(a) * 70 + 2} rx={20} ry={10} fill={K} /></g>;
  };
  return (
    <g transform={`translate(0,${bob})`}>
      {leg(-1)}{leg(1)}
      <g transform={`translate(0,${-h / 2 - 4}) rotate(${Math.sin(ph) * 3 * walk})`}>
        <path d={`M${-width / 2 + 34},${-h / 2} L${width / 2},${-h / 2} L${width / 2},${h / 2} L${-width / 2 + 34},${h / 2} L${-width / 2},0 Z`} fill={color} stroke={K} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={-width / 2 + 34} cy={0} r={11} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
        <text x={18} y={sub ? -2 : 16} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={Math.min(width * 0.2, (width * 0.78) / (label.length * 0.62))} fill={PALETTE.branco}>{label}</text>
        {sub ? <text x={18} y={h * 0.34} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={width * 0.15} fill={PALETTE.branco}>{sub}</text> : null}
      </g>
    </g>
  );
};

// Conta fixa do começo do ano (papel parado, não anda)
export const ContaPapel: React.FC<{label: string; width?: number; color?: string}> = ({label, width = 200, color = PALETTE.creme}) => (
  <g>
    <rect x={-width / 2} y={-width * 0.62} width={width} height={width * 0.62} rx={10} fill={color} stroke={K} strokeWidth={5} />
    <path d={`M${-width / 2 + 20},${-width * 0.62 + 70} L${width / 2 - 20},${-width * 0.62 + 70} M${-width / 2 + 20},${-width * 0.62 + 92} L${width / 2 - 60},${-width * 0.62 + 92}`} stroke="#B9B2A3" strokeWidth={6} strokeLinecap="round" />
    <text x={0} y={-width * 0.62 + 48} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={width * 0.2} fill={K}>{label}</text>
  </g>
);

const Sky: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="cal-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE8F7" /><stop offset="1" stopColor="#F4E8FF" /></linearGradient>
    </defs>
    <rect x={-600} y={-400} width={CALENDARIO.width + 1200} height={2000} fill="url(#cal-ceu)" />
    {Array.from({length: 14}).map((_, i) => {
      const x = ((i * 523 + t * 30) % (CALENDARIO.width + 1000)) - 400;
      const y = 140 + ((i * 137) % 320);
      return <g key={i} transform={`translate(${x},${y})`} opacity={0.85}><ellipse rx={110} ry={40} fill={PALETTE.branco} /><ellipse cx={-60} cy={10} rx={70} ry={30} fill={PALETTE.branco} /><ellipse cx={70} cy={12} rx={60} ry={26} fill={PALETTE.branco} /></g>;
    })}
  </g>
);

const Path: React.FC = () => {
  const {floorY, width} = CALENDARIO;
  return (
    <g>
      <rect x={-600} y={floorY} width={width + 1200} height={2000} fill="#E9DDF7" />
      <rect x={-600} y={floorY + 60} width={width + 1200} height={240} fill="#F7F0FF" stroke={K} strokeWidth={5} />
      {Array.from({length: 40}).map((_, i) => <rect key={i} x={-600 + i * 190} y={floorY + 170} width={90} height={16} rx={8} fill="#D8C8F0" />)}
    </g>
  );
};

export type CalendarioProps = {t?: number; active?: number; dimBefore?: number};

// active = índice (contínuo) do mês em destaque; meses anteriores podem ser esmaecidos com dimBefore
export const calendarioLayers = (p: CalendarioProps): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  const a = p.active ?? -1;
  return {
    background: [
      {id: 'cal-01-ceu', parallax: 0.6, node: <Sky t={t} />},
      {id: 'cal-02-caminho', parallax: 1, node: <Path />},
      {id: 'cal-03-portais', parallax: 1, node: <g>{MESES.map((_, i) => <MonthGate key={i} i={i} t={t} active={Math.max(0, 1 - Math.abs(a - i))} dim={(p.dimBefore ?? 0) * (i < Math.floor(a) ? 1 : 0)} />)}</g>},
    ],
    foreground: [],
  };
};
