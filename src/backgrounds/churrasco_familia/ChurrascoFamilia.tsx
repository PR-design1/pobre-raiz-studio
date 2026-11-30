// churrasco_familia (D17 · CAUSOS003): quintal de casa de bairro num domingo de dezembro. Céu de dia, muro chapiscado
// com trepadeira, casa com janela e porta à esquerda, churrasqueira de tijolo com chaminé e fumaça subindo, grelha com
// espetos, mesa e cadeiras de plástico brancas, caixa de isopor, varal com roupas, pisca-pisca de Natal (em vez de
// bandeirinhas, que lembram festa junina), piso cimentado com canteiro de grama. Genérico, sem marcas.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const CHURRASCO = {
  width: 3400,
  height: 1920,
  floorY: 1380,
  characterY: 1700,
  churrasqueira: {x: 2600},
  mesa: {x: 1500},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;

const Ceu: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="chu-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7EC8F0" />
        <stop offset="1" stopColor="#CDEBFA" />
      </linearGradient>
    </defs>
    <rect x={-700} y={-600} width={CHURRASCO.width + 1400} height={CHURRASCO.floorY + 600} fill="url(#chu-ceu)" />
    <circle cx={2900} cy={120} r={110} fill="#FFE27A" stroke={K} strokeWidth={O - 1} />
    {[[600, 160], [1900, 90], [3300, 230]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x + ((t * 12 + i * 200) % 300) - 150},${y})`}>
        <path d="M-120,30 Q-120,-20 -60,-20 Q-40,-70 20,-60 Q70,-90 110,-40 Q160,-40 160,10 Q160,40 120,40 L-90,40 Q-120,40 -120,30 Z" fill="#FFFFFF" stroke={K} strokeWidth={O - 2} opacity={0.95} />
      </g>
    ))}
    {/* telhados da vizinhança ao fundo */}
    {[[-300, 820], [300, 780], [3200, 800], [3700, 840]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x} y={y} width={460} height={500} fill={i % 2 ? '#F2C9A0' : '#E9D7B8'} stroke={K} strokeWidth={O - 1} />
        <path d={`M${x - 40},${y} L${x + 230},${y - 160} L${x + 500},${y} Z`} fill="#C0583B" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
      </g>
    ))}
  </g>
);

const Muro: React.FC = () => (
  <g>
    {/* muro chapiscado */}
    <rect x={-700} y={900} width={CHURRASCO.width + 1400} height={CHURRASCO.floorY - 900} fill="#E8DCC4" stroke={K} strokeWidth={O} />
    {Array.from({length: 160}).map((_, i) => (
      <circle key={i} cx={-650 + ((i * 197) % (CHURRASCO.width + 1300))} cy={930 + ((i * 89) % 420)} r={3 + (i % 3)} fill="#CFC1A6" />
    ))}
    <rect x={-700} y={880} width={CHURRASCO.width + 1400} height={34} fill="#D3C4A6" stroke={K} strokeWidth={O - 1} />
    {/* trepadeira */}
    {Array.from({length: 26}).map((_, i) => (
      <ellipse key={i} cx={1000 + (i % 13) * 70 + (i > 12 ? 30 : 0)} cy={900 + (i > 12 ? 40 : 0) + Math.sin(i) * 14} rx={34} ry={22} fill={i % 3 ? '#3FA05A' : '#2E8B57'} stroke={K} strokeWidth={3} />
    ))}
    {/* casa à esquerda */}
    <rect x={-700} y={300} width={1000} height={CHURRASCO.floorY - 300} fill="#F6E7C1" stroke={K} strokeWidth={O} />
    <path d="M-760,320 L-200,40 L360,320 Z" fill="#C0583B" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <rect x={-560} y={560} width={320} height={260} rx={8} fill="#BFE3F2" stroke={K} strokeWidth={O} />
    <path d="M-400,560 L-400,820 M-560,690 L-240,690" stroke={K} strokeWidth={O - 1} />
    <rect x={20} y={760} width={220} height={CHURRASCO.floorY - 760} rx={6} fill="#A0673A" stroke={K} strokeWidth={O} />
    <circle cx={200} cy={1080} r={10} fill="#F2C14E" stroke={K} strokeWidth={3} />
  </g>
);

const PiscaPisca: React.FC<{t: number}> = ({t}) => {
  const cores = ['#E63946', '#F2C14E', '#2E8B57', '#3A86FF'];
  return (
    <g>
      <path d={`M300,340 Q1000,520 1700,380 Q2400,520 3100,380`} fill="none" stroke={K} strokeWidth={4} />
      {Array.from({length: 26}).map((_, i) => {
        const u = i / 25, x = 300 + u * 2800;
        const y = u < 0.5 ? 340 + Math.sin(u * 2 * Math.PI) * 120 + 20 : 380 + Math.sin((u - 0.5) * 2 * Math.PI) * 120;
        const on = Math.floor(t * 3 + i) % 3 !== 0;
        return <ellipse key={i} cx={x} cy={y + 16} rx={10} ry={15} fill={cores[i % 4]} stroke={K} strokeWidth={3} opacity={on ? 1 : 0.35} />;
      })}
    </g>
  );
};

const Varal: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M700,560 L700,1380 M1250,560 L1250,1380" stroke="#7B5A3A" strokeWidth={14} />
    <path d="M700,600 Q975,650 1250,600" fill="none" stroke={K} strokeWidth={3} />
    {[[760, '#3A86FF', 'camiseta'], [880, '#F2C14E', 'toalha'], [1010, '#E63946', 'camiseta'], [1130, '#FFFFFF', 'toalha']].map(([x, cor, tipo], i) => {
      const sw = Math.sin(t * 2 + i) * 4;
      return (
        <g key={i} transform={`translate(${x},${622 + (i === 1 || i === 2 ? 6 : 0)}) rotate(${sw})`}>
          {tipo === 'camiseta'
            ? <path d="M-50,0 L50,0 L74,30 L54,46 L44,34 L44,120 L-44,120 L-44,34 L-54,46 L-74,30 Z" fill={cor as string} stroke={K} strokeWidth={4} strokeLinejoin="round" />
            : <rect x={-44} y={0} width={88} height={140} rx={6} fill={cor as string} stroke={K} strokeWidth={4} />}
          <rect x={-30} y={-10} width={10} height={20} fill="#C0583B" stroke={K} strokeWidth={2} />
          <rect x={20} y={-10} width={10} height={20} fill="#C0583B" stroke={K} strokeWidth={2} />
        </g>
      );
    })}
  </g>
);

export const Churrasqueira: React.FC<{t: number; x?: number}> = ({t, x = CHURRASCO.churrasqueira.x}) => (
  <g transform={`translate(${x},0)`}>
    {/* fumaça */}
    {Array.from({length: 6}).map((_, i) => {
      const k = (t * 0.35 + i / 6) % 1;
      return <circle key={i} cx={Math.sin(k * 6 + i) * 30 + k * 60} cy={260 - k * 420} r={30 + k * 50} fill="#FFFFFF" opacity={(1 - k) * 0.55} />;
    })}
    {/* chaminé e corpo de tijolo */}
    <rect x={-70} y={260} width={140} height={360} fill="#B5562F" stroke={K} strokeWidth={O} />
    <path d="M-220,620 L220,620 L260,760 L-260,760 Z" fill="#C8694A" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <rect x={-300} y={760} width={600} height={CHURRASCO.floorY - 760} fill="#C8694A" stroke={K} strokeWidth={O} />
    <clipPath id="chu-tijolos"><rect x={-296} y={764} width={592} height={CHURRASCO.floorY - 768} /></clipPath>
    <g clipPath="url(#chu-tijolos)">
      {Array.from({length: 9}).map((_, r) => Array.from({length: 7}).map((__, c) => (
        <rect key={`${r}${c}`} x={-339 + c * 98 + (r % 2) * 49} y={770 + r * 66} width={90} height={58} rx={4} fill="none" stroke="#9E4A2A" strokeWidth={3} />
      )))}
    </g>
    {Array.from({length: 5}).map((_, r) => <path key={r} d={`M-60,${290 + r * 66} L60,${290 + r * 66}`} stroke="#9E4A2A" strokeWidth={3} />)}
    {/* boca com brasa e grelha */}
    <rect x={-240} y={790} width={480} height={200} rx={10} fill="#2B1B16" stroke={K} strokeWidth={O} />
    {Array.from({length: 9}).map((_, i) => <circle key={i} cx={-200 + i * 50} cy={960} r={14 + (i % 3) * 3} fill={Math.floor(t * 4 + i) % 2 ? '#FF7A1A' : '#E63946'} opacity={0.9} />)}
    <path d="M-230,880 L230,880" stroke="#9A9A9A" strokeWidth={8} />
    {[-140, -20, 100].map((sx) => (
      <g key={sx} transform={`translate(${sx},868)`}>
        <path d="M-80,0 L120,0" stroke="#BDBDBD" strokeWidth={6} />
        {[-50, -10, 30, 70].map((px) => <rect key={px} x={px} y={-14} width={30} height={26} rx={10} fill="#8E3B2A" stroke={K} strokeWidth={3} />)}
      </g>
    ))}
  </g>
);

export const MesaPlastico: React.FC<{x?: number}> = ({x = CHURRASCO.mesa.x}) => (
  <g transform={`translate(${x},0)`}>
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 330},0)`}>
        <path d="M-70,1180 L70,1180 L80,1380 M-70,1180 L-80,1380 M-70,1060 Q0,1020 70,1060 L70,1180 L-70,1180 Z" fill="#F5F5F2" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
      </g>
    ))}
    <ellipse cx={0} cy={1150} rx={300} ry={46} fill="#F5F5F2" stroke={K} strokeWidth={O} />
    <path d="M-230,1170 L-260,1380 M230,1170 L260,1380 M-80,1190 L-90,1380 M80,1190 L90,1380" stroke={K} strokeWidth={O} />
    {/* em cima: copos, farofa, vinagrete, prato com pão */}
    <rect x={-210} y={1090} width={40} height={56} rx={6} fill="#FFFFFF" stroke={K} strokeWidth={3} />
    <rect x={-150} y={1096} width={40} height={50} rx={6} fill="#FFD6A0" stroke={K} strokeWidth={3} />
    <ellipse cx={-30} cy={1130} rx={70} ry={20} fill="#E9C46A" stroke={K} strokeWidth={3} />
    <ellipse cx={110} cy={1132} rx={60} ry={18} fill="#E76F51" stroke={K} strokeWidth={3} />
    <ellipse cx={210} cy={1130} rx={50} ry={16} fill="#F2D3A0" stroke={K} strokeWidth={3} />
  </g>
);

const Piso: React.FC = () => (
  <g>
    <rect x={-700} y={CHURRASCO.floorY} width={CHURRASCO.width + 1400} height={CHURRASCO.height - CHURRASCO.floorY + 900} fill="#CFCAC0" stroke={K} strokeWidth={O} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${-700 + i * 520},${CHURRASCO.floorY} L${-900 + i * 600},${CHURRASCO.height + 800}`} stroke="#B9B3A7" strokeWidth={4} />)}
    <path d={`M-700,${CHURRASCO.floorY + 160} L${CHURRASCO.width + 700},${CHURRASCO.floorY + 160}`} stroke="#B9B3A7" strokeWidth={4} />
    {/* canteiro de grama */}
    <rect x={2000} y={CHURRASCO.floorY} width={1700} height={70} fill="#58B368" stroke={K} strokeWidth={O - 1} />
    {Array.from({length: 40}).map((_, i) => <path key={i} d={`M${2010 + i * 42},${CHURRASCO.floorY + 6} l8,-26 l8,26`} fill="#3E9A52" stroke={K} strokeWidth={2} />)}
  </g>
);

const Isopor: React.FC = () => (
  <g transform="translate(2050,0)">
    <rect x={-110} y={1230} width={220} height={150} rx={10} fill="#FFFFFF" stroke={K} strokeWidth={O - 1} />
    <rect x={-120} y={1210} width={240} height={34} rx={8} fill="#EDEDED" stroke={K} strokeWidth={O - 1} />
    <path d="M-60,1210 Q0,1180 60,1210" fill="none" stroke={K} strokeWidth={5} />
  </g>
);

export const churrascoLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'chu-01-ceu', parallax: 0.7, node: <Ceu t={t} />},
      {id: 'chu-02-muro', parallax: 0.9, node: <g><Muro /><PiscaPisca t={t} /><Varal t={t} /></g>},
      {id: 'chu-03-piso', parallax: 1, node: <g><Piso /><Churrasqueira t={t} /><Isopor /><MesaPlastico /></g>},
    ],
    foreground: [{id: 'chu-07-sol', parallax: 1, node: <rect x={-700} y={-600} width={CHURRASCO.width + 1400} height={3200} fill="#FFE9A8" opacity={0.06} />}],
  };
};
