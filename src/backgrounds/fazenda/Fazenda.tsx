// fazenda (EP012 · pedido do criador 02/12, padrão de cenário v3 · D28 + guia): sítio brasileiro numa manhã de sol,
// luz quente vindo do alto à esquerda. Camadas independentes (paralaxe):
//   0.25 céu (sol, nuvens que andam, passarinhos)        0.42 serra azulada e morros com plantação em faixas
//   0.60 sede da fazenda (casa com varanda), celeiro vermelho e caixa d'água   0.85 pomar ao fundo e cerca de madeira com porteira
//   1.00 terreiro: chão de terra com trilha em perspectiva, gramado e canteiro de plantio (onde as mudas vão)
//   1.00 vida: vaca pastando ao fundo, borboletas   1.15 primeiro plano: touceiras de capim inteiras nas bordas
// Sombras quentes deslocadas para a direita (sol à esquerda). Nada de marca, nada cortado sem sentido.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const FAZENDA = {
  width: 3400,
  height: 1920,
  floorY: 1360,
  characterY: 1700,
  canteiro: {x: 2280, y: 1600}, // onde a mangueira do Zé é plantada
  horizonte: 980,
  fugaX: 1650,
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const SOMBRA = '#5A2E1A';

/* 0.25 · céu */
const Ceu: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="faz-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5AB0EA" />
        <stop offset="0.6" stopColor="#AEDDF4" />
        <stop offset="1" stopColor="#FDE6B8" />
      </linearGradient>
      <radialGradient id="faz-sol" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFF3C4" stopOpacity={0.9} />
        <stop offset="1" stopColor="#FFF3C4" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-1200} y={-800} width={FAZENDA.width + 2400} height={FAZENDA.floorY + 900} fill="url(#faz-ceu)" />
    <circle cx={260} cy={170} r={380} fill="url(#faz-sol)" />
    <circle cx={260} cy={170} r={95} fill="#FFE47A" stroke={K} strokeWidth={O - 2} />
    {[[800, 230, 1], [2000, 150, 0.8], [3200, 270, 0.95]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x + ((t * 12 + i * 300) % 400) - 200},${y}) scale(${s})`}>
        <path d="M-130,30 Q-130,-20 -66,-20 Q-44,-74 20,-62 Q74,-94 118,-42 Q172,-42 172,10 Q172,42 128,42 L-98,42 Q-130,42 -130,30 Z" fill="#FFFFFF" stroke={K} strokeWidth={O - 3} />
        <path d="M-96,30 L120,30" stroke="#DCEFF8" strokeWidth={10} strokeLinecap="round" />
      </g>
    ))}
    {[0, 1, 2].map((i) => {
      const x = ((t * 60 + i * 140) % 2600) - 300, y = 330 + i * 26 + Math.sin(t * 3 + i) * 10;
      const asa = Math.sin(t * 10 + i) * 10;
      return <path key={i} d={`M${x - 18},${y - asa} Q${x - 8},${y - 8} ${x},${y} Q${x + 8},${y - 8} ${x + 18},${y - asa}`} fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" />;
    })}
  </g>
);

/* 0.42 · serra e morros com plantação em faixas */
const Morros: React.FC = () => (
  <g>
    <path d="M-1200,760 Q-600,520 0,700 Q700,480 1400,690 Q2100,500 2800,680 Q3500,540 4600,700 L4600,1400 L-1200,1400 Z" fill="#9CC3D9" stroke={K} strokeWidth={O - 3} opacity={0.9} />
    <path d="M-1200,860 Q-400,720 400,840 Q1200,700 2000,830 Q2900,720 3700,840 Q4200,800 4600,840 L4600,1400 L-1200,1400 Z" fill="#9FCB7E" stroke={K} strokeWidth={O - 2} />
    {/* faixas de plantação (curvas de nível) no morro do meio */}
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${1200 + i * 20},${790 + i * 22} Q${2000},${740 + i * 26} ${2900 - i * 30},${800 + i * 24}`} fill="none" stroke={i % 2 ? '#7DB35F' : '#B9D98F'} strokeWidth={14} strokeLinecap="round" />
    ))}
    <path d="M-1200,930 Q-300,840 600,920 Q1500,840 2400,920 Q3300,850 4600,930 L4600,1400 L-1200,1400 Z" fill="#7FBA65" stroke={K} strokeWidth={O - 2} />
    {[[-700, 880], [-300, 860], [150, 880], [3200, 880], [3600, 870], [4000, 890]].map(([x, y], i) => (
      <g key={i}>
        <path d={`M${x},${y + 20} L${x},${y + 60}`} stroke="#6B4A2B" strokeWidth={8} />
        <circle cx={x} cy={y} r={34 + (i % 3) * 6} fill={i % 2 ? '#4E9A55' : '#5AA85E'} stroke={K} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/* 0.60 · sede, celeiro, caixa d'água */
const Sede: React.FC = () => (
  <g>
    {/* casa da sede com varanda */}
    <g transform="translate(260,0)">
      <rect x={0} y={620} width={760} height={380} fill="#F6E6C4" stroke={K} strokeWidth={O - 1} />
      <rect x={640} y={620} width={120} height={380} fill={SOMBRA} opacity={0.1} />
      <path d="M-70,630 L380,440 L830,630 Z" fill="#C9603F" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
      <path d="M380,440 L830,630 L480,630 Z" fill={SOMBRA} opacity={0.14} />
      {/* varanda: telhado baixo e colunas */}
      <path d="M-40,760 L800,760 L820,800 L-60,800 Z" fill="#B9553A" stroke={K} strokeWidth={O - 2} />
      {[20, 260, 500, 740].map((x) => <rect key={x} x={x - 12} y={800} width={24} height={200} fill="#FFFFFF" stroke={K} strokeWidth={4} />)}
      {[120, 380, 620].map((x) => <rect key={x} x={x - 60} y={850} width={120} height={110} rx={6} fill="#CFEAF6" stroke={K} strokeWidth={5} />)}
      {[120, 380, 620].map((x) => <g key={`j${x}`}><rect x={x - 78} y={850} width={18} height={110} fill="#2E8B57" stroke={K} strokeWidth={3} /><rect x={x + 60} y={850} width={18} height={110} fill="#2E8B57" stroke={K} strokeWidth={3} /></g>)}
      <rect x={-40} y={960} width={840} height={40} fill="#C9A47A" stroke={K} strokeWidth={4} />
    </g>
    {/* celeiro vermelho (centro do enquadramento vertical): tábuas, acabamento branco, telhado de telhas, palheiro com roldana */}
    <g transform="translate(1760,0)">
      <ellipse cx={300} cy={1004} rx={340} ry={20} fill={SOMBRA} opacity={0.14} />
      {/* base de pedra */}
      <rect x={-8} y={960} width={536} height={44} fill="#A89F94" stroke={K} strokeWidth={5} />
      {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${i * 60 + 20},962 L${i * 60 + 20},1002`} stroke="#7F776D" strokeWidth={3} />)}
      {/* parede de tábuas */}
      <rect x={0} y={640} width={520} height={322} fill="#C0392B" stroke={K} strokeWidth={O - 1} />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M${20 + i * 42},648 L${20 + i * 42},958`} stroke="#9E2C21" strokeWidth={4} />)}
      <rect x={420} y={640} width={100} height={320} fill={SOMBRA} opacity={0.16} />
      {/* acabamento branco nas quinas e no beiral */}
      <rect x={0} y={640} width={18} height={322} fill="#F7F1E6" stroke={K} strokeWidth={3} />
      <rect x={502} y={640} width={18} height={322} fill="#F7F1E6" stroke={K} strokeWidth={3} />
      {/* telhado: duas águas com telhas e beiral branco */}
      <path d="M-50,656 L260,452 L570,656 Z" fill="#8E2A20" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((k) => { const y = 500 + k * 32; const w = ((y - 452) / 204) * 310 - 14; return <path key={k} d={`M${260 - w},${y} L${260 + w},${y}`} stroke="#6E1F17" strokeWidth={4} />; })}
      <path d="M260,452 L570,656 L380,656 Z" fill={SOMBRA} opacity={0.16} />
      <path d="M-50,656 L260,452 L570,656" fill="none" stroke="#F7F1E6" strokeWidth={12} strokeLinejoin="round" />
      <path d="M-50,656 L260,452 L570,656" fill="none" stroke={K} strokeWidth={3} strokeLinejoin="round" opacity={0.5} />
      {/* palheiro: portinhola com feno e viga com roldana */}
      <rect x={215} y={560} width={90} height={80} fill="#F7F1E6" stroke={K} strokeWidth={5} />
      <rect x={225} y={570} width={70} height={62} fill="#5A3A22" />
      <path d="M230,632 q10,-24 20,-6 q10,-20 20,-2 q10,-18 20,0 L290,632 Z" fill="#E9C46A" stroke={K} strokeWidth={3} />
      <path d="M260,500 L260,540" stroke="#5A3A22" strokeWidth={10} />
      <circle cx={260} cy={546} r={9} fill="#9AA3AD" stroke={K} strokeWidth={3} />
      <path d="M260,555 L260,600" stroke="#C9A47A" strokeWidth={3} />
      {/* portão grande de correr com X e trilho */}
      <path d="M140,770 L380,770" stroke="#5A5A60" strokeWidth={8} />
      <rect x={160} y={776} width={200} height={184} fill="#F3E3C3" stroke={K} strokeWidth={6} />
      <rect x={160} y={776} width={200} height={184} fill="none" stroke="#F7F1E6" strokeWidth={14} />
      <rect x={160} y={776} width={200} height={184} fill="none" stroke={K} strokeWidth={4} />
      <path d="M172,788 L348,948 M348,788 L172,948" stroke="#C0392B" strokeWidth={14} />
      <path d="M260,780 L260,956" stroke={K} strokeWidth={3} />
      {/* janelinha lateral e lampião */}
      <rect x={52} y={700} width={66} height={66} fill="#CFEAF6" stroke="#F7F1E6" strokeWidth={8} />
      <rect x={52} y={700} width={66} height={66} fill="none" stroke={K} strokeWidth={3} />
      <path d="M85,700 L85,766 M52,733 L118,733" stroke="#F7F1E6" strokeWidth={6} />
      <path d="M440,700 L460,700 L460,716" fill="none" stroke={K} strokeWidth={4} />
      <path d="M446,716 L474,716 L470,744 L450,744 Z" fill="#FFE08A" stroke={K} strokeWidth={4} />
      {/* fardos de feno */}
      {[[-90, 960], [-30, 960], [-60, 910]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 40} y={y - 20} width={80} height={44} rx={8} fill="#E9C46A" stroke={K} strokeWidth={4} />
          <path d={`M${x - 14},${y - 20} L${x - 14},${y + 24} M${x + 14},${y - 20} L${x + 14},${y + 24}`} stroke="#B8862F" strokeWidth={4} />
        </g>
      ))}
    </g>
    {/* caixa d'água: torre de madeira com travamento em X, escada, plataforma e cano */}
    <g transform="translate(1440,0)">
      <ellipse cx={20} cy={1004} rx={120} ry={14} fill={SOMBRA} opacity={0.14} />
      {/* pernas inclinadas */}
      {[[-80, -46], [80, 46]].map(([b, t2], i) => <path key={i} d={`M${b},1002 L${t2},660`} stroke={K} strokeWidth={20} strokeLinecap="round" />)}
      {[[-80, -46], [80, 46]].map(([b, t2], i) => <path key={`f${i}`} d={`M${b},1002 L${t2},660`} stroke="#8B5A2B" strokeWidth={12} strokeLinecap="round" />)}
      {/* travessas e X */}
      {[[900, -73, 73], [780, -64, 64]].map(([y, a, b2]) => <path key={y} d={`M${a},${y} L${b2},${y}`} stroke="#6B4228" strokeWidth={8} />)}
      <path d="M-73,900 L64,780 M73,900 L-64,780 M-64,780 L54,690 M64,780 L-54,690" stroke="#6B4228" strokeWidth={6} />
      {/* escada */}
      <path d="M34,1002 L22,660 M58,1002 L46,660" stroke="#5A3A22" strokeWidth={5} />
      {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${33 - i * 1.2},${980 - i * 38} L${57 - i * 1.2},${980 - i * 38}`} stroke="#5A3A22" strokeWidth={4} />)}
      {/* plataforma com guarda-corpo */}
      <rect x={-86} y={648} width={172} height={16} fill="#8B5A2B" stroke={K} strokeWidth={5} />
      {/* tanque azul com cintas */}
      <path d="M-82,560 L82,560 L76,648 L-76,648 Z" fill="#3E8EF7" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      {[586, 618].map((y) => <path key={y} d={`M-80,${y} L80,${y}`} stroke="#2A6CC4" strokeWidth={6} />)}
      <path d="M50,566 L46,644" stroke="#FFFFFF" strokeWidth={8} opacity={0.35} strokeLinecap="round" />
      <path d="M-82,560 L82,560 L76,648 L40,648 L48,560 Z" fill={SOMBRA} opacity={0.12} />
      {/* tampa */}
      <ellipse cx={0} cy={560} rx={84} ry={18} fill="#6AA8FA" stroke={K} strokeWidth={5} />
      <path d="M-40,552 Q0,520 40,552" fill="#6AA8FA" stroke={K} strokeWidth={4} />
      {/* cano descendo */}
      <path d="M-60,648 L-60,700 Q-60,720 -40,720 L-30,720 L-30,1000" fill="none" stroke={K} strokeWidth={14} />
      <path d="M-60,648 L-60,700 Q-60,720 -40,720 L-30,720 L-30,1000" fill="none" stroke="#9AA3AD" strokeWidth={8} />
    </g>
  </g>
);

/* 0.85 · pomar ao fundo e cerca com porteira */
const Arvore: React.FC<{x: number; y: number; s: number; cor: string; fruta?: string}> = ({x, y, s, cor, fruta}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-16,0 Q-20,-120 -8,-200 L10,-200 Q22,-120 18,0 Z" fill="#7A4E2D" stroke={K} strokeWidth={5} />
    {[[-80, -240, 90], [0, -290, 110], [80, -240, 90], [0, -200, 90]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? cor : '#3E9A52'} stroke={K} strokeWidth={5} />)}
    {fruta ? [[-60, -230], [40, -280], [70, -210], [-10, -190]].map(([fx, fy], i) => <circle key={i} cx={fx} cy={fy} r={13} fill={fruta} stroke={K} strokeWidth={3} />) : null}
    <ellipse cx={30} cy={6} rx={120} ry={14} fill={SOMBRA} opacity={0.14} />
  </g>
);
const Cerca: React.FC = () => {
  const y = 1240;
  return (
    <g>
      <Arvore x={650} y={1150} s={0.9} cor="#45A355" fruta="#F2C14E" />
      <Arvore x={2900} y={1130} s={0.8} cor="#4CA457" fruta="#E63946" />
      <Arvore x={3250} y={1150} s={0.9} cor="#45A355" fruta="#F4A261" />
      <Arvore x={3650} y={1140} s={0.85} cor="#4CA457" fruta="#F2C14E" />
      {/* cerca de madeira */}
      <path d={`M-1200,${y - 70} L4600,${y - 70} M-1200,${y - 20} L4600,${y - 20}`} stroke={K} strokeWidth={26} />
      <path d={`M-1200,${y - 70} L4600,${y - 70} M-1200,${y - 20} L4600,${y - 20}`} stroke="#A8794A" strokeWidth={16} />
      {Array.from({length: 40}).map((_, i) => {
        const x = -1150 + i * 150;
        if (x > 900 && x < 1200) return null; // vão da porteira
        return <rect key={i} x={x - 14} y={y - 110} width={28} height={130} rx={4} fill="#9C6B3E" stroke={K} strokeWidth={4} />;
      })}
      {/* porteira */}
      <g transform={`translate(910,${y - 110})`}>
        <rect x={0} y={0} width={280} height={120} fill="none" stroke={K} strokeWidth={14} />
        <rect x={0} y={0} width={280} height={120} fill="none" stroke="#C9A47A" strokeWidth={8} />
        <path d="M0,120 L280,0 M0,60 L280,60" stroke={K} strokeWidth={14} />
        <path d="M0,120 L280,0 M0,60 L280,60" stroke="#C9A47A" strokeWidth={8} />
      </g>
    </g>
  );
};

/* 1.00 · terreiro: chão de terra com trilha em perspectiva, gramado, canteiro */
const Terreiro: React.FC = () => {
  const y0 = FAZENDA.floorY, H = FAZENDA.horizonte, VX = FAZENDA.fugaX, yb = 2900;
  const xAt = (x0: number, y: number) => VX + ((x0 - VX) * (y - H)) / (y0 - H);
  return (
    <g>
      <defs>
        <linearGradient id="faz-grama" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7DBE5F" /><stop offset="1" stopColor="#5EA84E" /></linearGradient>
      </defs>
      <rect x={-1200} y={y0 - 140} width={FAZENDA.width + 2400} height={yb - y0 + 140} fill="url(#faz-grama)" stroke={K} strokeWidth={O} />
      {/* trilha de terra saindo da porteira e abrindo para a frente (perspectiva) */}
      <path d={`M${xAt(980, y0 - 120)},${y0 - 120} L${xAt(1120, y0 - 120)},${y0 - 120} L${xAt(1750, yb)},${yb} L${xAt(300, yb)},${yb} Z`} fill="#C99A63" stroke={K} strokeWidth={O - 2} />
      {[0.2, 0.45, 0.7].map((u, i) => <ellipse key={i} cx={xAt(1050, y0 + u * 800)} cy={y0 + u * 800} rx={30 + i * 20} ry={6 + i * 3} fill="#A87A48" opacity={0.6} />)}
      {/* listras do gramado em perspectiva */}
      {Array.from({length: 14}).map((_, i) => {
        const x0 = 1900 + i * 260;
        return <path key={i} d={`M${x0},${y0 - 120} L${xAt(x0, yb)},${yb}`} stroke="#6FB257" strokeWidth={10} opacity={0.5} />;
      })}
      {/* tufinhos de grama espalhados */}
      {Array.from({length: 34}).map((_, i) => {
        const x = -1100 + ((i * 337) % 5600), y = y0 - 80 + ((i * 131) % 700);
        return <path key={i} d={`M${x - 12},${y} l6,-22 l6,18 l6,-24 l6,20 l6,-16 l6,24`} fill="none" stroke="#3E8A45" strokeWidth={4} strokeLinejoin="round" />;
      })}
      {/* canteiro de terra para o plantio */}
      <ellipse cx={FAZENDA.canteiro.x} cy={FAZENDA.canteiro.y} rx={420} ry={70} fill="#8C5E36" stroke={K} strokeWidth={O - 2} />
      <ellipse cx={FAZENDA.canteiro.x} cy={FAZENDA.canteiro.y - 10} rx={380} ry={50} fill="#9E6C40" />
      {[-260, -120, 30, 170, 300].map((dx, i) => <path key={i} d={`M${FAZENDA.canteiro.x + dx - 30},${FAZENDA.canteiro.y - 4} q30,-14 60,0`} fill="none" stroke="#7A4E2D" strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};

/* vida: vaca pastando ao fundo, borboletas */
const Vida: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform={`translate(3050,1235) scale(0.55)`}>
      <ellipse cx={20} cy={6} rx={170} ry={18} fill={SOMBRA} opacity={0.16} />
      {[-90, -50, 60, 100].map((x) => <rect key={x} x={x - 14} y={-90} width={28} height={92} rx={8} fill="#FFFFFF" stroke={K} strokeWidth={6} />)}
      <ellipse cx={0} cy={-140} rx={160} ry={80} fill="#FFFFFF" stroke={K} strokeWidth={7} />
      <path d="M-60,-200 Q-20,-160 -70,-110 Q-110,-150 -60,-200 Z M50,-190 Q90,-150 60,-100 Q20,-140 50,-190 Z" fill="#2B2B2E" />
      <g transform={`translate(-170,${-120 + Math.sin(t * 1.5) * 8}) rotate(${20 + Math.sin(t * 1.5) * 6})`}>
        <ellipse rx={62} ry={50} fill="#FFFFFF" stroke={K} strokeWidth={6} />
        <ellipse cx={-30} cy={18} rx={34} ry={24} fill="#F4A6B7" stroke={K} strokeWidth={5} />
        <circle cx={-10} cy={-14} r={6} fill={K} />
        <path d="M20,-40 l20,-26 M-2,-46 l-8,-28" stroke={K} strokeWidth={6} strokeLinecap="round" />
      </g>
      <path d={`M150,-160 q${30 + Math.sin(t * 3) * 10},40 10,90`} fill="none" stroke={K} strokeWidth={6} strokeLinecap="round" />
    </g>
    {[0, 1].map((i) => {
      const x = 700 + i * 1900 + Math.sin(t * 0.8 + i) * 160, y = 1150 + Math.cos(t * 1.1 + i) * 60;
      const a = Math.abs(Math.sin(t * 12 + i)) * 0.8 + 0.2;
      return (
        <g key={i} transform={`translate(${x},${y})`}>
          <ellipse cx={-10} cy={0} rx={14 * a} ry={12} fill={i ? '#F2C14E' : '#F4A6B7'} stroke={K} strokeWidth={3} />
          <ellipse cx={10} cy={0} rx={14 * a} ry={12} fill={i ? '#F2C14E' : '#F4A6B7'} stroke={K} strokeWidth={3} />
          <rect x={-2} y={-10} width={4} height={20} rx={2} fill={K} />
        </g>
      );
    })}
  </g>
);

/* 1.15 · primeiro plano: touceiras de capim inteiras nas bordas */
const Touceira: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({length: 9}).map((_, i) => {
      const a = (i - 4) * 12 + Math.sin(t * 1.3 + i) * 3;
      return <path key={i} transform={`rotate(${a})`} d="M-10,0 Q-14,-120 0,-230 Q14,-120 10,0 Z" fill={i % 2 ? '#4CA457' : '#3E9A52'} stroke={K} strokeWidth={4} />;
    })}
    {[-40, 30].map((dx, i) => <g key={i} transform={`translate(${dx},${-200 - i * 20})`}><circle r={14} fill={i ? '#F2C14E' : '#FFFFFF'} stroke={K} strokeWidth={3} /><circle r={5} fill="#E76F51" /></g>)}
  </g>
);

export const fazendaLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'faz-00-ceu', parallax: 0.25, node: <Ceu t={t} />},
      {id: 'faz-01-morros', parallax: 0.42, node: <Morros />},
      {id: 'faz-02-sede', parallax: 0.6, node: <Sede />},
      {id: 'faz-03-cerca', parallax: 0.85, node: <Cerca />},
      {id: 'faz-04-terreiro', parallax: 1, node: <Terreiro />},
      {id: 'faz-05-vida', parallax: 1, node: <Vida t={t} />},
    ],
    foreground: [
      {id: 'faz-08-frente', parallax: 1.15, node: <g><Touceira x={700} y={2010} s={1.1} t={t} /><Touceira x={2900} y={2030} s={1.0} t={t} /></g>},
      {id: 'faz-09-luz', parallax: 1, node: (
        <g>
          <defs>
            <linearGradient id="faz-luz" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0" stopColor="#FFD58A" stopOpacity={0.16} />
              <stop offset="0.6" stopColor="#FFD58A" stopOpacity={0.04} />
              <stop offset="1" stopColor="#7A3A1A" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <rect x={-1200} y={-800} width={FAZENDA.width + 2400} height={3800} fill="url(#faz-luz)" />
        </g>
      )},
    ],
  };
};
