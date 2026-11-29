// restaurante_chique (Cap. 10 · D17 · CAUSOS001): salão elegante à noite. Lustre de cristal, papel de parede
// bordô com arabescos, janela panorâmica com a cidade iluminada, toalhas brancas, velas, taças e um piano ao fundo.
// Genérico (sem marca). A mesa principal é um prop separado (`MesaRestaurante`) para ficar NA FRENTE dos convidados.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const RESTAURANTE = {
  width: 3400,
  height: 1920,
  floorY: 1360,
  characterY: 1700,
  table: {x: 1700, top: 1330, w: 1500},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;

const Parede: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-400} width={RESTAURANTE.width + 1200} height={RESTAURANTE.floorY + 400} fill="#6E1E2C" />
    {Array.from({length: 22}).map((_, i) => Array.from({length: 9}).map((__, r) => (
      <path key={`${i}-${r}`} transform={`translate(${-560 + i * 200 + (r % 2) * 100},${-300 + r * 180})`} d="M0,-30 Q20,0 0,30 Q-20,0 0,-30 Z M-30,0 Q0,-14 30,0 Q0,14 -30,0 Z" fill="#8A2B3C" opacity={0.7} />
    )))}
    {/* lambri de madeira */}
    <rect x={-600} y={1000} width={RESTAURANTE.width + 1200} height={RESTAURANTE.floorY - 1000} fill="#4A2A18" />
    <rect x={-600} y={990} width={RESTAURANTE.width + 1200} height={20} fill="#C9993F" />
    {/* janela panorâmica com a cidade */}
    <g transform="translate(2550,520)">
      <rect x={-520} y={-340} width={1040} height={640} rx={20} fill="#0E1838" stroke="#C9993F" strokeWidth={16} />
      {Array.from({length: 16}).map((_, i) => {
        const w = 60 + ((i * 37) % 50), h = 120 + ((i * 71) % 260), x = -500 + i * 64;
        return (
          <g key={i}>
            <rect x={x} y={300 - h} width={w} height={h} fill="#1C2A56" />
            {Array.from({length: Math.floor(h / 40)}).map((_, k) => <rect key={k} x={x + 10 + (k % 2) * 22} y={300 - h + 14 + k * 36} width={12} height={14} fill="#FFE7A0" opacity={Math.sin(t * 2 + i + k) > -0.6 ? 0.9 : 0.2} />)}
          </g>
        );
      })}
      <circle cx={360} cy={-220} r={46} fill="#FFF1B8" />
      <path d="M0,-340 L0,300 M-520,-20 L520,-20" stroke="#C9993F" strokeWidth={12} />
    </g>
    {/* piano de cauda */}
    <g transform="translate(560,1250)">
      <path d="M-220,-150 Q-240,-300 -60,-310 Q160,-320 220,-200 L220,-150 Z" fill="#141414" stroke={K} strokeWidth={O} />
      <rect x={-220} y={-160} width={440} height={60} fill="#141414" stroke={K} strokeWidth={O} />
      <rect x={-200} y={-150} width={400} height={26} fill="#F2F2F2" />
      {Array.from({length: 16}).map((_, i) => <rect key={i} x={-196 + i * 25} y={-150} width={12} height={16} fill="#111" />)}
      {[-180, 180].map((x) => <rect key={x} x={x - 12} y={-100} width={24} height={100} fill="#141414" />)}
    </g>
    {/* lustre */}
    <g transform="translate(1700,0)">
      <path d="M0,-400 L0,120" stroke="#C9993F" strokeWidth={8} />
      <ellipse cx={0} cy={160} rx={260} ry={46} fill="#E8C567" stroke={K} strokeWidth={6} />
      {Array.from({length: 9}).map((_, i) => {
        const x = -220 + i * 55;
        return (
          <g key={i}>
            <path d={`M${x},${170} L${x},${230 + (i % 2) * 40}`} stroke="#E8F4FF" strokeWidth={4} />
            <path d={`M${x},${230 + (i % 2) * 40} l-9,16 l9,16 l9,-16 Z`} fill="#E8F4FF" stroke="#9BB7D0" strokeWidth={2} />
            <circle cx={x} cy={140} r={10} fill="#FFF1B8" />
          </g>
        );
      })}
      <ellipse cx={0} cy={200} rx={520} ry={260} fill="#FFE7A0" opacity={0.12} />
    </g>
  </g>
);

const Piso: React.FC = () => (
  <g>
    <rect x={-600} y={RESTAURANTE.floorY} width={RESTAURANTE.width + 1200} height={2000} fill="#3A2216" />
    {Array.from({length: 20}).map((_, i) => <path key={i} d={`M${-600 + i * 260},${RESTAURANTE.floorY} l-80,700`} stroke="#2A170D" strokeWidth={5} />)}
    <rect x={500} y={RESTAURANTE.floorY + 40} width={2400} height={500} rx={30} fill="#8A1F2E" opacity={0.75} />
  </g>
);

// mesas vazias ao fundo, com toalha, vela e taças
const MesaFundo: React.FC<{x: number; s?: number}> = ({x, s = 0.7}) => (
  <g transform={`translate(${x},1240) scale(${s})`}>
    <path d="M-220,-20 L220,-20 L260,160 L-260,160 Z" fill="#F7F3EA" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <rect x={-6} y={-90} width={12} height={70} fill="#F2E2B6" />
    <ellipse cx={0} cy={-96} rx={8} ry={14} fill="#FFB347" />
    {[-120, 120].map((dx) => <path key={dx} d={`M${dx - 16},-80 Q${dx},-40 ${dx + 16},-80 Z M${dx},-48 L${dx},-20`} fill="#DDEFFF" stroke="#7FA6C9" strokeWidth={3} />)}
  </g>
);

// mesa principal: na frente dos convidados (prop separado)
export const MesaRestaurante: React.FC<{t: number; pratos?: number; sobremesa?: number}> = ({t, pratos = 1, sobremesa = 0}) => {
  const {x, top, w} = RESTAURANTE.table;
  return (
    <g>
      <path d={`M${x - w / 2},${top} L${x + w / 2},${top} L${x + w / 2 + 60},${top + 300} L${x - w / 2 - 60},${top + 300} Z`} fill="#FBF8F1" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${x - w / 2 - 50 + i * ((w + 100) / 8)},${top + 300} q20,-30 40,0`} fill="none" stroke="#E6DFCF" strokeWidth={6} />)}
      {/* velas */}
      {[-175, 175].map((dx) => (
        <g key={dx} transform={`translate(${x + dx},${top - 10})`}>
          <rect x={-10} y={-110} width={20} height={110} fill="#F2E2B6" stroke={K} strokeWidth={3} />
          <ellipse cx={0} cy={-122 + Math.sin(t * 9 + dx) * 2} rx={10} ry={18} fill="#FFB347" />
          <ellipse cx={0} cy={-120} rx={40} ry={40} fill="#FFE7A0" opacity={0.25} />
        </g>
      ))}
      {/* pratos */}
      {pratos > 0 ? [-560, -190, 190, 560].map((dx, i) => (
        <g key={i} transform={`translate(${x + dx},${top + 40})`} opacity={pratos}>
          <ellipse rx={90} ry={26} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
          <ellipse cx={0} cy={-6} rx={50} ry={14} fill={i === 1 ? '#C8553D' : '#7FB069'} />
        </g>
      )) : null}
      {/* sobremesas para a mesa inteira */}
      {sobremesa > 0 ? [-470, -150, 150, 470].map((dx, i) => (
        <g key={i} transform={`translate(${x + dx},${top + 10 - (1 - sobremesa) * 60}) scale(${sobremesa})`}>
          <path d="M-36,0 L36,0 L28,-50 L-28,-50 Z" fill="#F4B6C2" stroke={K} strokeWidth={4} />
          <ellipse cx={0} cy={-50} rx={30} ry={10} fill={PALETTE.branco} stroke={K} strokeWidth={3} />
          <circle cx={0} cy={-64} r={10} fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
        </g>
      )) : null}
      {/* taças */}
      {[-500, 500].map((dx) => <path key={dx} transform={`translate(${x + dx},${top - 8}) scale(0.8)`} d="M-22,-90 Q0,-30 22,-90 Z M0,-58 L0,-4 M-18,0 L18,0" fill="#DDEFFF" stroke="#7FA6C9" strokeWidth={4} />)}
    </g>
  );
};

export const restauranteLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'rest-01-parede', parallax: 0.85, node: <Parede t={t} />},
      {id: 'rest-02-piso', parallax: 1, node: <g><Piso /><MesaFundo x={300} /><MesaFundo x={3150} /></g>},
    ],
    foreground: [{id: 'rest-07-luz', parallax: 1, node: <rect x={-600} y={-400} width={RESTAURANTE.width + 1200} height={2600} fill="#FFB85C" opacity={0.07} />}],
  };
};
