// Árvore de Natal "caprichada" (thumbnails e cenas de destaque de vídeos sobre o Natal): 4 andares com barra
// recortada, sombra no lado direito, festão dourado, bolas com brilho, pisca-pisca com halo, estrela grande
// brilhando, saia vermelha e presentes no pé. Origem = chão, no centro do tronco. Altura ~960. Só em vídeo sobre o Natal.
import React from 'react';
import {PALETTE} from '../config/brand';

const K = PALETTE.preto;
const SOMBRA = '#3A2A22';

const ANDARES: [number, number, number][] = [
  // [topo, base, meia-largura]
  [-820, -590, 145],
  [-690, -420, 200],
  [-545, -250, 250],
  [-390, -80, 300],
];

const andarPath = (topo: number, base: number, w: number) => {
  const n = Math.max(4, Math.round(w / 45));
  let d = `M0,${topo} Q${w * 0.35},${(topo + base) / 2} ${w},${base}`;
  for (let i = 0; i < n; i++) {
    const x1 = w - ((i + 1) * 2 * w) / n;
    const xm = (w - (i * 2 * w) / n + x1) / 2;
    d += ` Q${xm},${base + 34} ${x1},${base}`;
  }
  return `${d} Q${-w * 0.35},${(topo + base) / 2} 0,${topo} Z`;
};

const Bola: React.FC<{x: number; y: number; r: number; cor: string}> = ({x, y, r, cor}) => (
  <g transform={`translate(${x},${y})`}>
    <path d={`M0,${-r - 14} L0,${-r}`} stroke="#C98A1B" strokeWidth={3} />
    <rect x={-6} y={-r - 6} width={12} height={9} rx={2} fill="#F2C14E" stroke={K} strokeWidth={2.5} />
    <circle r={r} fill={cor} stroke={K} strokeWidth={4} />
    <ellipse cx={-r * 0.35} cy={-r * 0.35} rx={r * 0.28} ry={r * 0.18} fill="#FFFFFF" opacity={0.75} transform={`rotate(-35,${-r * 0.35},${-r * 0.35})`} />
  </g>
);

const Presente: React.FC<{x: number; w: number; h: number; cor: string; fita: string}> = ({x, w, h, cor, fita}) => (
  <g transform={`translate(${x},0)`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={cor} stroke={K} strokeWidth={6} />
    <rect x={-w / 2 - 6} y={-h - 4} width={w + 12} height={26} rx={5} fill={cor} stroke={K} strokeWidth={5} />
    <rect x={-10} y={-h - 4} width={20} height={h + 4} fill={fita} stroke={K} strokeWidth={4} />
    <path d={`M0,${-h - 4} q-40,-40 -46,-6 q4,18 46,6 q40,-40 46,-6 q-4,18 -46,6`} fill={fita} stroke={K} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

export const ArvoreNatalLinda: React.FC<{t?: number; s?: number}> = ({t = 0, s = 1}) => {
  const cores = ['#E63946', '#3A86FF', '#F2C14E', '#9B5DE5', '#FFFFFF'];
  // bolas distribuídas por andar
  const bolas: [number, number, number, string][] = [];
  ANDARES.forEach(([topo, base, w], a) => {
    const n = a + 3;
    for (let i = 0; i < n; i++) {
      const fx = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;
      bolas.push([fx * w * 0.62, base - 40 - (i % 2) * 40, a < 2 ? 22 : 27, cores[(a * 3 + i) % cores.length]]);
    }
    void topo;
  });
  const luzes: [number, number][] = [];
  ANDARES.forEach(([topo, base, w], a) => {
    for (let i = 0; i < 5; i++) {
      const k = (i + 0.5) / 5;
      const y = topo + (base - topo) * (0.35 + 0.5 * k);
      const half = w * (0.35 + 0.5 * k);
      luzes.push([(((i * 37 + a * 19) % 100) / 50 - 1) * half * 0.8, y]);
    }
  });
  return (
    <g transform={`scale(${s})`}>
      {/* brilho atrás */}
      <ellipse cx={0} cy={-450} rx={330} ry={440} fill="#FFE9A8" opacity={0.18} />
      <ellipse cx={30} cy={6} rx={330} ry={30} fill={SOMBRA} opacity={0.2} />
      {/* tronco e saia */}
      <rect x={-34} y={-120} width={68} height={110} fill="#7A4E2D" stroke={K} strokeWidth={7} />
      <ellipse cx={0} cy={-12} rx={320} ry={48} fill="#C0392B" stroke={K} strokeWidth={7} />
      <ellipse cx={0} cy={-12} rx={320} ry={48} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeDasharray="2 26" strokeLinecap="round" />
      {/* andares (de baixo para cima, para o de cima ficar na frente) */}
      {[...ANDARES].reverse().map(([topo, base, w], i) => (
        <g key={i}>
          <path d={andarPath(topo, base, w)} fill={i % 2 ? '#3FA05A' : '#2E8B57'} stroke={K} strokeWidth={8} strokeLinejoin="round" />
          <path d={`M0,${topo + 20} Q${w * 0.4},${(topo + base) / 2} ${w * 0.92},${base - 4} Q${w * 0.5},${base + 10} ${w * 0.15},${base} Z`} fill="#1F6B42" opacity={0.35} />
          <path d={`M${-w * 0.2},${topo + (base - topo) * 0.35} Q${-w * 0.35},${topo + (base - topo) * 0.6} ${-w * 0.6},${base - 20}`} fill="none" stroke="#7BCB8B" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
          {/* festão dourado */}
          <path d={`M${-w * 0.78},${base - 70} Q0,${base - 10} ${w * 0.78},${base - 110}`} fill="none" stroke="#F2C14E" strokeWidth={9} strokeLinecap="round" />
          <path d={`M${-w * 0.78},${base - 70} Q0,${base - 10} ${w * 0.78},${base - 110}`} fill="none" stroke="#FFF3B0" strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" />
        </g>
      ))}
      {/* pisca-pisca */}
      {luzes.map(([x, y], i) => (
        <g key={`l${i}`}>
          <circle cx={x} cy={y} r={15} fill="#FFE9A8" opacity={Math.floor(t * 3 + i) % 3 ? 0.55 : 0.2} />
          <circle cx={x} cy={y} r={6} fill="#FFF7CF" stroke={K} strokeWidth={2} />
        </g>
      ))}
      {bolas.map(([x, y, r, c], i) => <Bola key={`b${i}`} x={x} y={y} r={r} cor={c} />)}
      {/* estrela */}
      <g transform={`translate(0,-860) rotate(${Math.sin(t * 2) * 3})`}>
        <circle r={95} fill="#FFE9A8" opacity={0.35} />
        <circle r={65} fill="#FFF3B0" opacity={0.45} />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={-3} y={-112} width={6} height={26} rx={3} fill="#F2C14E" transform={`rotate(${i * 45 + 22.5})`} />)}
        <path d="M0,-66 L18,-22 L64,-20 L28,10 L40,56 L0,30 L-40,56 L-28,10 L-64,-20 L-18,-22 Z" fill="#F2C14E" stroke={K} strokeWidth={7} strokeLinejoin="round" />
        <path d="M0,-40 L9,-14 L-6,-8 Z" fill="#FFFFFF" opacity={0.7} />
      </g>
      {/* presentes */}
      <Presente x={-200} w={130} h={110} cor="#E63946" fita="#F2C14E" />
      <Presente x={-70} w={100} h={80} cor="#3A86FF" fita="#FFFFFF" />
      <Presente x={150} w={150} h={130} cor="#9B5DE5" fita="#F2C14E" />
      <Presente x={270} w={90} h={70} cor="#2E8B57" fita="#E63946" />
    </g>
  );
};
