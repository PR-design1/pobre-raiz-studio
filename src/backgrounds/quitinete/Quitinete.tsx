// quitinete (D17 · CAUSOS001): o apartamento de verdade do Tavinho. Pequeno, aconchegante e arrumado do jeito
// dele — NÃO é motivo de piada (regra: nunca humilhar quem mora simples). Cama de solteiro com colcha, varal
// com roupas, fogão de duas bocas com chaleira, frigobar, janela com plantinha, pôster e luz quente.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const QUITINETE = {
  width: 3400,
  height: 1920,
  floorY: 1340,
  characterY: 1700,
  bed: {x: 1250, top: 1180, w: 900},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;

const Parede: React.FC<{t: number; noite?: boolean}> = ({t, noite}) => (
  <g>
    <rect x={-600} y={-400} width={QUITINETE.width + 1200} height={QUITINETE.floorY + 400} fill="#E9D8B4" />
    {Array.from({length: 30}).map((_, i) => <rect key={i} x={-600 + i * 160} y={-400} width={6} height={QUITINETE.floorY + 400} fill="#DCC9A2" />)}
    {/* janela com plantinha */}
    <g transform="translate(1250,520)">
      <rect x={-230} y={-200} width={460} height={340} rx={14} fill={noite ? '#22305A' : '#BFE3F5'} stroke={K} strokeWidth={O} />
      {noite ? <circle cx={120} cy={-110} r={36} fill="#FFF1B8" /> : <circle cx={120} cy={-110} r={40} fill="#FFE27A" />}
      <path d="M0,-200 L0,140 M-230,-30 L230,-30" stroke={K} strokeWidth={8} />
      <rect x={-260} y={140} width={520} height={30} rx={8} fill="#C9A06A" stroke={K} strokeWidth={5} />
      <g transform="translate(-140,140)"><rect x={-34} y={-60} width={68} height={60} rx={8} fill="#C8553D" stroke={K} strokeWidth={4} /><circle cx={-18} cy={-80} r={26} fill="#3FA45E" stroke={K} strokeWidth={4} /><circle cx={18} cy={-90} r={28} fill="#3FA45E" stroke={K} strokeWidth={4} /></g>
    </g>
    {/* pôster */}
    <g transform="translate(560,520) rotate(-3)">
      <rect x={-150} y={-190} width={300} height={380} fill="#2C67A3" stroke={K} strokeWidth={O} />
      <circle cx={0} cy={-40} r={80} fill="#FFD447" />
      <path d="M-150,100 Q-40,40 40,90 T150,70 L150,190 L-150,190 Z" fill="#168A55" />
    </g>
    {/* varal com roupas */}
    <g transform="translate(2050,330)">
      <path d="M-420,0 Q0,70 420,0" fill="none" stroke="#6B5B4A" strokeWidth={5} />
      {[{x: -300, c: PALETTE.laranja}, {x: -120, c: PALETTE.azulClaro}, {x: 80, c: '#F4A3A8'}, {x: 260, c: PALETTE.verde}].map((r, i) => (
        <g key={i} transform={`translate(${r.x},${30 + Math.abs(r.x) * -0.05 + 34}) rotate(${Math.sin(t * 1.5 + i) * 3})`}>
          <path d="M-60,0 L60,0 L70,30 L46,34 L46,140 L-46,140 L-46,34 L-70,30 Z" fill={r.c} stroke={K} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-8} y={-14} width={16} height={22} fill="#C9A06A" stroke={K} strokeWidth={3} />
        </g>
      ))}
    </g>
    {/* luz do teto */}
    <path d="M1700,-400 L1700,40" stroke="#444" strokeWidth={5} />
    <circle cx={1700} cy={70} r={34} fill="#FFF1B8" stroke={K} strokeWidth={5} />
    <path d="M1666,90 L1300,1340 L2100,1340 L1734,90 Z" fill="#FFE7A0" opacity={0.08} />
  </g>
);

const Moveis: React.FC = () => {
  const {x, top, w} = QUITINETE.bed;
  return (
    <g>
      {/* cama de solteiro com colcha xadrez e travesseiro */}
      <rect x={x - w / 2} y={top - 140} width={40} height={300} rx={10} fill="#8B5E3C" stroke={K} strokeWidth={O} />
      <rect x={x - w / 2} y={top} width={w} height={160} rx={16} fill="#8B5E3C" stroke={K} strokeWidth={O} />
      <rect x={x - w / 2 + 20} y={top - 50} width={w - 40} height={80} rx={20} fill="#F2F2F2" stroke={K} strokeWidth={O} />
      <rect x={x - w / 2 + 160} y={top - 60} width={w - 180} height={110} rx={20} fill="#C94F5E" stroke={K} strokeWidth={O} />
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M${x - w / 2 + 200 + i * 110},${top - 56} l0,100`} stroke="#A83A49" strokeWidth={10} />)}
      <rect x={x - w / 2 + 50} y={top - 100} width={150} height={70} rx={30} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
      {/* fogão de duas bocas + chaleira, frigobar */}
      <g transform="translate(2550,1340)">
        <rect x={-200} y={-300} width={400} height={300} rx={10} fill="#E6E6E6" stroke={K} strokeWidth={O} />
        <rect x={-180} y={-280} width={360} height={30} fill="#3A3F4B" />
        {[-80, 80].map((dx) => <ellipse key={dx} cx={dx} cy={-286} rx={50} ry={10} fill="#222" />)}
        <g transform="translate(80,-300)"><path d="M-50,0 Q-56,-70 0,-76 Q56,-70 50,0 Z" fill="#E8A33A" stroke={K} strokeWidth={5} /><path d="M50,-40 L90,-60" stroke={K} strokeWidth={10} strokeLinecap="round" /><path d="M-30,-76 Q0,-110 30,-76" fill="none" stroke={K} strokeWidth={6} /></g>
        <rect x={-160} y={-220} width={320} height={190} rx={8} fill="#D6D6D6" stroke={K} strokeWidth={4} />
      </g>
      <g transform="translate(3000,1340)">
        <rect x={-130} y={-360} width={260} height={360} rx={18} fill="#F2F2F2" stroke={K} strokeWidth={O} />
        <rect x={90} y={-300} width={16} height={90} rx={8} fill="#B9C3CC" />
      </g>
    </g>
  );
};

const Piso: React.FC = () => (
  <g>
    <rect x={-600} y={QUITINETE.floorY} width={QUITINETE.width + 1200} height={2000} fill="#C8A675" />
    {Array.from({length: 24}).map((_, i) => <path key={i} d={`M${-600 + i * 200},${QUITINETE.floorY} l-60,700`} stroke="#B08E5E" strokeWidth={4} />)}
    <ellipse cx={1700} cy={QUITINETE.floorY + 240} rx={600} ry={110} fill="#4F86C6" opacity={0.85} />
  </g>
);

export const quitineteLayers = (p: {t?: number; noite?: boolean}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'quit-01-parede', parallax: 0.85, node: <Parede t={t} noite={p.noite} />},
      {id: 'quit-02-moveis', parallax: 0.97, node: <g><Piso /><Moveis /></g>},
    ],
    foreground: p.noite ? [{id: 'quit-07-noite', parallax: 1, node: <rect x={-600} y={-400} width={QUITINETE.width + 1200} height={2600} fill="#1B2550" opacity={0.16} />}] : [],
  };
};
