// churrasco_familia v3 (D17 · CAUSOS003 · pedido do criador em 30/11/2026): quintal brasileiro num domingo de
// dezembro, fim de manhã, luz quente vindo do alto à esquerda. Mantém a identidade Pobre Raiz: cartoon 2D, contornos
// escuros, formas simples; sem 3D, sem textura realista. Camadas independentes (paralaxe e animações separadas):
//   0.25 céu quente (sol, nuvens que andam)        0.42 morros com vegetação ao longe
//   0.60 telhados do bairro (caixa d'água, antena, poste)  0.85 muro, casa com tanque e varal, bananeira e mangueira
//   1.00 área de churrasco (piso em perspectiva, cobertura, churrasqueira, bancada, mesa, isopor)
//   1.00 vida (fumaça discreta, brasa, pisca-pisca, cachorro)   1.15 primeiro plano (vasos/folhagens nas bordas)
// Sombras suaves coerentes com o sol à esquerda: sombras de contato deslocadas para a direita e para baixo.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const CHURRASCO = {
  width: 3400,
  height: 1920,
  floorY: 1380,
  characterY: 1700,
  churrasqueira: {x: 2830},
  mesa: {x: 1620},
  horizonte: 1000, // altura do ponto de fuga (linha dos olhos)
  fugaX: 1750,
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const SOMBRA = '#5A2E1A'; // sombra quente (nunca preto puro)

/* ───────────────────────── 0.25 · céu ───────────────────────── */
const Ceu: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="chu3-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5FB4EA" />
        <stop offset="0.55" stopColor="#A9DBF3" />
        <stop offset="1" stopColor="#FCE3B4" />
      </linearGradient>
      <radialGradient id="chu3-sol" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFF3C4" stopOpacity={0.9} />
        <stop offset="1" stopColor="#FFF3C4" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-1200} y={-800} width={CHURRASCO.width + 2400} height={CHURRASCO.floorY + 900} fill="url(#chu3-ceu)" />
    <circle cx={200} cy={180} r={360} fill="url(#chu3-sol)" />
    <circle cx={200} cy={180} r={90} fill="#FFE47A" stroke={K} strokeWidth={O - 2} />
    {[[700, 260, 1], [1900, 170, 0.8], [3100, 300, 0.9]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x + ((t * 14 + i * 300) % 400) - 200},${y}) scale(${s})`}>
        <path d="M-130,30 Q-130,-20 -66,-20 Q-44,-74 20,-62 Q74,-94 118,-42 Q172,-42 172,10 Q172,42 128,42 L-98,42 Q-130,42 -130,30 Z" fill="#FFFFFF" stroke={K} strokeWidth={O - 3} />
        <path d="M-96,30 L120,30" stroke="#DCEFF8" strokeWidth={10} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/* ───────────────────────── 0.42 · morros ───────────────────────── */
const Morros: React.FC = () => (
  <g>
    <path d="M-1200,820 Q-700,600 -200,760 Q300,560 900,740 Q1500,580 2100,730 Q2700,600 3300,750 Q3900,640 4600,760 L4600,1400 L-1200,1400 Z" fill="#8CC37A" stroke={K} strokeWidth={O - 2} />
    <path d="M-1200,900 Q-500,760 200,880 Q900,760 1600,870 Q2400,760 3100,880 Q3800,790 4600,880 L4600,1400 L-1200,1400 Z" fill="#6FB067" stroke={K} strokeWidth={O - 2} />
    {[[-500, 790], [-200, 770], [420, 700], [700, 720], [1350, 640], [1650, 680], [2500, 680], [2780, 700], [3500, 720], [3800, 700]].map(([x, y], i) => (
      <g key={i}>
        <path d={`M${x},${y + 40} L${x},${y + 80}`} stroke="#6B4A2B" strokeWidth={8} />
        <circle cx={x} cy={y + 20} r={36 + (i % 3) * 6} fill={i % 2 ? '#4E9A55' : '#5AA85E'} stroke={K} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/* ───────────────────────── 0.60 · telhados do bairro ───────────────────────── */
const Casinha: React.FC<{x: number; y: number; w: number; cor: string; telha?: string; caixa?: boolean; antena?: boolean}> = ({x, y, w, cor, telha = '#C9603F', caixa, antena}) => (
  <g>
    <rect x={x} y={y} width={w} height={420} fill={cor} stroke={K} strokeWidth={O - 2} />
    <rect x={x + w - 70} y={y} width={70} height={420} fill={SOMBRA} opacity={0.1} />
    <path d={`M${x - 36},${y} L${x + w / 2},${y - 140} L${x + w + 36},${y} Z`} fill={telha} stroke={K} strokeWidth={O - 2} strokeLinejoin="round" />
    <path d={`M${x + w / 2},${y - 140} L${x + w + 36},${y} L${x + w / 2 + 40},${y}`} fill={SOMBRA} opacity={0.14} />
    <rect x={x + w * 0.3} y={y + 80} width={w * 0.34} height={90} rx={4} fill="#CFEAF6" stroke={K} strokeWidth={4} />
    <path d={`M${x + w * 0.47},${y + 80} L${x + w * 0.47},${y + 170}`} stroke={K} strokeWidth={3} />
    {caixa ? (
      <g transform={`translate(${x + w * 0.7},${y - 90})`}>
        <path d="M-56,0 L56,0 L48,64 L-48,64 Z" fill="#3E8EF7" stroke={K} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={0} cy={0} rx={58} ry={13} fill="#6AA8FA" stroke={K} strokeWidth={4} />
      </g>
    ) : null}
    {antena ? <path d={`M${x + w * 0.25},${y - 80} l0,-110 M${x + w * 0.25 - 40},${y - 170} l80,0 M${x + w * 0.25 - 26},${y - 140} l52,0`} stroke={K} strokeWidth={4} strokeLinecap="round" /> : null}
  </g>
);

const Bairro: React.FC = () => (
  <g>
    <Casinha x={-260} y={700} w={420} cor="#F4D6A8" caixa />
    <Casinha x={300} y={740} w={360} cor="#E8C6D6" telha="#B9553A" antena />
    <Casinha x={2300} y={720} w={400} cor="#CFE3C2" caixa />
    <Casinha x={2830} y={760} w={360} cor="#F6E1B0" telha="#B9553A" antena />
    <path d="M1980,560 L1980,1100" stroke="#8A8A8A" strokeWidth={16} />
    <path d="M1920,600 L2040,600" stroke="#8A8A8A" strokeWidth={10} />
    <path d="M-1200,640 Q400,700 1925,600 M2035,600 Q3000,690 4600,620" fill="none" stroke={K} strokeWidth={3} />
    {[[1320, 650], [1380, 648]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x},${y})`}>
        <ellipse cx={0} cy={-12} rx={14} ry={11} fill="#4A4A4A" stroke={K} strokeWidth={2} />
        <circle cx={10} cy={-20} r={6} fill="#4A4A4A" stroke={K} strokeWidth={2} />
        <path d="M15,-20 l7,2 l-7,2" fill="#F2C14E" />
      </g>
    ))}
  </g>
);

/* ───────────────────────── 0.85 · muro, casa, árvores ───────────────────────── */
const Bananeira: React.FC<{x: number; t: number}> = ({x, t}) => (
  <g transform={`translate(${x},0)`}>
    <path d="M-16,1380 Q-24,1100 -6,900 L14,900 Q22,1100 18,1380 Z" fill="#9C8A4E" stroke={K} strokeWidth={O - 2} />
    {[[-1, 0], [1, 0.4], [-1, 0.9], [1, 1.3], [0, 1.7]].map(([d, ph], i) => (
      <path key={i} transform={`translate(0,${900 - i * 6}) rotate(${d * (40 + i * 6) + Math.sin(t * 1.4 + ph) * 3})`} d="M0,0 Q40,-60 20,-230 Q-10,-200 -18,-120 Q-20,-50 0,0 Z" fill={i % 2 ? '#5FB563' : '#4CA457'} stroke={K} strokeWidth={4} />
    ))}
  </g>
);

const Mangueira: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x},0)`}>
    <path d="M-34,1000 Q-44,820 -14,700 L26,700 Q48,820 40,1000 Z" fill="#7A4E2D" stroke={K} strokeWidth={O - 1} />
    {[[-210, 570, 160], [0, 480, 190], [200, 570, 160], [-100, 660, 140], [110, 660, 140]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#45A355' : '#38934E'} stroke={K} strokeWidth={O - 1} />
    ))}
    <circle cx={-120} cy={470} r={90} fill="#FFF3C4" opacity={0.16} />
    <circle cx={150} cy={640} r={120} fill={SOMBRA} opacity={0.12} />
    {[[-140, 600], [60, 520], [170, 640], [-40, 690]].map(([mx, my], i) => (
      <ellipse key={i} cx={mx} cy={my} rx={17} ry={23} fill="#F4A261" stroke={K} strokeWidth={3} />
    ))}
  </g>
);

const MuroCasa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-1200} y={880} width={CHURRASCO.width + 2400} height={CHURRASCO.floorY - 880} fill="#EFDDBA" stroke={K} strokeWidth={O} />
    <rect x={-1200} y={CHURRASCO.floorY - 70} width={CHURRASCO.width + 2400} height={70} fill={SOMBRA} opacity={0.08} />
    {Array.from({length: 90}).map((_, i) => (
      <circle key={i} cx={-1100 + ((i * 263) % (CHURRASCO.width + 2200))} cy={920 + ((i * 97) % 400)} r={3} fill="#D9C49E" />
    ))}
    <rect x={-1200} y={862} width={CHURRASCO.width + 2400} height={28} fill="#D8C39C" stroke={K} strokeWidth={O - 1} />
    {/* garrafas pet com plantinhas em cima do muro */}
    {[1100, 1180].map((x, i) => (
      <g key={x} transform={`translate(${x},862)`}>
        <path d="M-18,0 L-18,-50 L18,-50 L18,0 Z" fill="#BFE6D8" stroke={K} strokeWidth={3} />
        {[-12, 0, 12].map((dx) => <path key={dx} d={`M${dx},-50 q${dx / 2},-30 ${dx},-50`} fill="none" stroke="#3E9A52" strokeWidth={6} strokeLinecap="round" />)}
        <circle cx={i ? 6 : -6} cy={-96} r={8} fill={i ? '#E63946' : '#F2C14E'} stroke={K} strokeWidth={2} />
      </g>
    ))}
    {/* casa à esquerda (parede iluminada) */}
    <rect x={-1200} y={300} width={1500} height={CHURRASCO.floorY - 300} fill="#F8E7C2" stroke={K} strokeWidth={O} />
    <path d="M-1260,320 L-450,40 L360,320 Z" fill="#C9603F" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <path d="M-450,40 L360,320 L-300,320 Z" fill={SOMBRA} opacity={0.12} />
    {Array.from({length: 10}).map((_, i) => <path key={i} d={`M${-1220 + i * 160},322 q80,26 160,0`} fill="none" stroke="#A9482F" strokeWidth={5} />)}
    <g transform="translate(-620,520)">
      <rect x={0} y={0} width={320} height={250} rx={6} fill="#D7EEF7" stroke={K} strokeWidth={O} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={12} y={12 + i * 58} width={296} height={48} fill="#BCE2F2" stroke={K} strokeWidth={3} />)}
      <path d="M30,22 L120,22" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} />
      <rect x={-14} y={248} width={348} height={20} fill="#E6D2AA" stroke={K} strokeWidth={4} />
    </g>
    <rect x={-120} y={720} width={230} height={CHURRASCO.floorY - 720} rx={6} fill="#A9703F" stroke={K} strokeWidth={O} />
    <rect x={-92} y={760} width={174} height={140} fill="#93602F" stroke={K} strokeWidth={3} />
    <rect x={-92} y={940} width={174} height={300} fill="#93602F" stroke={K} strokeWidth={3} />
    <circle cx={86} cy={1070} r={10} fill="#F2C14E" stroke={K} strokeWidth={3} />
    <g transform="translate(-860,1090)">
      <rect x={-130} y={0} width={260} height={110} rx={12} fill="#DADADA" stroke={K} strokeWidth={O - 1} />
      <path d="M-108,24 L108,24 M-108,46 L108,46 M-108,68 L108,68" stroke="#BEBEBE" strokeWidth={4} />
      <rect x={-90} y={110} width={30} height={180} fill="#CDCDCD" stroke={K} strokeWidth={4} />
      <rect x={60} y={110} width={30} height={180} fill="#CDCDCD" stroke={K} strokeWidth={4} />
      <path d="M70,0 L70,-56 L28,-56" fill="none" stroke="#9E9E9E" strokeWidth={8} strokeLinecap="round" />
      <rect x={-110} y={-30} width={50} height={30} rx={6} fill="#3E8EF7" stroke={K} strokeWidth={3} />
    </g>
    <path d="M-560,560 L260,560" stroke={K} strokeWidth={3} />
    {[[-480, '#3E8EF7', 'c'], [-360, '#F2C14E', 't'], [-230, '#E63946', 'c'], [-100, '#FFFFFF', 't'], [40, '#7BC67E', 'c']].map(([x, cor, tipo], i) => (
      <g key={i} transform={`translate(${x},566) rotate(${Math.sin(t * 2 + i) * 4})`}>
        {tipo === 'c'
          ? <path d="M-44,0 L44,0 L66,28 L48,42 L40,32 L40,110 L-40,110 L-40,32 L-48,42 L-66,28 Z" fill={cor as string} stroke={K} strokeWidth={4} strokeLinejoin="round" />
          : <rect x={-40} y={0} width={80} height={130} rx={6} fill={cor as string} stroke={K} strokeWidth={4} />}
        <rect x={-26} y={-10} width={9} height={18} fill="#2E8B57" stroke={K} strokeWidth={2} />
        <rect x={17} y={-10} width={9} height={18} fill="#2E8B57" stroke={K} strokeWidth={2} />
      </g>
    ))}
  </g>
);

/* ───────────────────────── 1.00 · área de churrasco ───────────────────────── */
/** Piso vermelhão com rejunte em PERSPECTIVA: linhas convergindo para o ponto de fuga e fiadas que se espaçam. */
const PisoPerspectiva: React.FC = () => {
  const y0 = CHURRASCO.floorY, H = CHURRASCO.horizonte, VX = CHURRASCO.fugaX, yb = 2900;
  const fiadas: number[] = [];
  for (let k = 1; k < 12; k++) { const y = H + (y0 - H) * Math.pow(1.3, k); if (y > yb) break; fiadas.push(y); }
  return (
    <g>
      <defs>
        <linearGradient id="chu3-piso" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C2553C" />
          <stop offset="1" stopColor="#D2684B" />
        </linearGradient>
      </defs>
      <rect x={-1200} y={y0} width={CHURRASCO.width + 2400} height={yb - y0} fill="url(#chu3-piso)" stroke={K} strokeWidth={O} />
      {Array.from({length: 31}).map((_, i) => {
        const x0 = VX + (i - 15) * 170;
        const xb = VX + ((x0 - VX) * (yb - H)) / (y0 - H);
        return <path key={i} d={`M${x0},${y0} L${xb},${yb}`} stroke="#A2432E" strokeWidth={4} />;
      })}
      {fiadas.map((y) => <path key={y} d={`M-1200,${y} L${CHURRASCO.width + 1200},${y}`} stroke="#A2432E" strokeWidth={4} />)}
      <ellipse cx={900} cy={y0 + 260} rx={700} ry={90} fill="#FFD9A0" opacity={0.18} />
      <rect x={-1200} y={y0 - 6} width={2580} height={56} fill="#62B86A" stroke={K} strokeWidth={O - 1} />
      {Array.from({length: 40}).map((_, i) => <path key={i} d={`M${-1190 + i * 64},${y0} l9,-26 l9,26`} fill="#4CA457" stroke={K} strokeWidth={2} />)}
    </g>
  );
};

const Cobertura: React.FC = () => {
  const x0 = 1420, x1 = 4300, y = 420;
  return (
    <g>
      <path d={`M${x0},${y} L${x1},${y} L${x1},${y + 140} L${x0},${y + 140} Z`} fill="#C2905E" stroke={K} strokeWidth={O} />
      {Array.from({length: 20}).map((_, i) => <path key={i} d={`M${x0 + 30 + i * 140},${y + 8} L${x0 + 60 + i * 140},${y + 136}`} stroke="#9C6B3E" strokeWidth={5} />)}
      <rect x={x0} y={y + 100} width={x1 - x0} height={40} fill={SOMBRA} opacity={0.12} />
      <path d={`M${x0 - 70},${y - 110} L${x1 + 70},${y - 110} L${x1 + 70},${y + 8} L${x0 - 70},${y + 8} Z`} fill="#CF6545" stroke={K} strokeWidth={O} />
      {Array.from({length: 32}).map((_, i) => <path key={`c${i}`} d={`M${x0 - 70 + i * 92},${y + 8} q46,38 92,0`} fill="#B4513A" stroke={K} strokeWidth={4} />)}
      {Array.from({length: 32}).map((_, i) => <path key={`l${i}`} d={`M${x0 - 24 + i * 92},${y - 108} L${x0 - 24 + i * 92},${y + 6}`} stroke="#A9482F" strokeWidth={4} />)}
      <path d={`M${x0 - 70},${y - 80} L${x1 + 70},${y - 80}`} stroke="#E88A68" strokeWidth={8} opacity={0.6} />
      <rect x={x0 - 40} y={y + 140} width={x1 - x0 + 80} height={44} fill="#946238" stroke={K} strokeWidth={O} />
      {[x0, 3500].map((px) => (
        <g key={px}>
          <rect x={px - 26} y={y + 184} width={52} height={CHURRASCO.floorY - y - 184} fill="#A87142" stroke={K} strokeWidth={O} />
          <rect x={px + 4} y={y + 186} width={20} height={CHURRASCO.floorY - y - 190} fill={SOMBRA} opacity={0.16} />
          <path d={`M${px - 26},${y + 184} L${px - 100},${y + 140} M${px + 26},${y + 184} L${px + 100},${y + 140}`} stroke="#946238" strokeWidth={18} strokeLinecap="round" />
          <ellipse cx={px + 30} cy={CHURRASCO.floorY + 8} rx={60} ry={12} fill={SOMBRA} opacity={0.18} />
        </g>
      ))}
    </g>
  );
};

const SombraCobertura: React.FC = () => (
  <path d={`M1440,${CHURRASCO.floorY} L4300,${CHURRASCO.floorY} L4500,${CHURRASCO.floorY + 210} L1560,${CHURRASCO.floorY + 210} Z`} fill={SOMBRA} opacity={0.1} />
);

const PiscaPisca: React.FC<{t: number}> = ({t}) => {
  const cores = ['#E63946', '#F2C14E', '#2E8B57', '#3A86FF'];
  const y = 610, xa = 1420, xb = 3500, xm = 2460;
  return (
    <g>
      <path d={`M${xa},${y} Q${(xa + xm) / 2},${y + 90} ${xm},${y} Q${(xm + xb) / 2},${y + 90} ${xb},${y}`} fill="none" stroke={K} strokeWidth={4} />
      {Array.from({length: 22}).map((_, i) => {
        const u = i / 21, x = xa + u * (xb - xa);
        const seg = x < xm ? (x - xa) / (xm - xa) : (x - xm) / (xb - xm);
        const yy = y + Math.sin(seg * Math.PI) * 46;
        const on = Math.floor(t * 2.5 + i) % 3 !== 0;
        return (
          <g key={i}>
            {on ? <circle cx={x} cy={yy + 16} r={22} fill={cores[i % 4]} opacity={0.18} /> : null}
            <ellipse cx={x} cy={yy + 16} rx={9} ry={14} fill={cores[i % 4]} stroke={K} strokeWidth={3} opacity={on ? 1 : 0.4} />
          </g>
        );
      })}
    </g>
  );
};

export const Churrasqueira: React.FC<{t: number; x?: number}> = ({t, x = CHURRASCO.churrasqueira.x}) => (
  <g transform={`translate(${x},0)`}>
    <defs>
      <radialGradient id="chu3-brasa" cx="0.5" cy="0.85" r="0.75">
        <stop offset="0" stopColor="#FFB347" stopOpacity={0.95} />
        <stop offset="1" stopColor="#2B1B16" stopOpacity={1} />
      </radialGradient>
    </defs>
    <rect x={-58} y={220} width={116} height={420} fill="#BE5D35" stroke={K} strokeWidth={O} />
    <rect x={20} y={222} width={36} height={416} fill={SOMBRA} opacity={0.16} />
    {Array.from({length: 6}).map((_, r) => <path key={r} d={`M-58,${270 + r * 62} L58,${270 + r * 62}`} stroke="#9E4A2A" strokeWidth={3} />)}
    <path d="M-86,222 L86,222 L70,196 L-70,196 Z" fill="#8F4325" stroke={K} strokeWidth={O - 2} strokeLinejoin="round" />
    <path d="M-240,640 L240,640 L284,770 L-284,770 Z" fill="#CC6B46" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <path d="M100,640 L240,640 L284,770 L140,770 Z" fill={SOMBRA} opacity={0.15} />
    <rect x={-320} y={770} width={640} height={CHURRASCO.floorY - 770} fill="#CC6B46" stroke={K} strokeWidth={O} />
    <clipPath id="chu3-tij"><rect x={-316} y={774} width={632} height={CHURRASCO.floorY - 778} /></clipPath>
    <g clipPath="url(#chu3-tij)">
      {Array.from({length: 9}).map((_, r) => Array.from({length: 8}).map((__, c) => (
        <rect key={`${r}${c}`} x={-359 + c * 98 + (r % 2) * 49} y={778 + r * 66} width={92} height={60} rx={5} fill={['#D2734D', '#C76542', '#D97C55'][(r * 3 + c) % 3]} stroke="#9E4A2A" strokeWidth={3} />
      )))}
    </g>
    <rect x={160} y={772} width={158} height={CHURRASCO.floorY - 774} fill={SOMBRA} opacity={0.14} />
    <rect x={-336} y={770} width={672} height={26} fill="#B9B2A6" stroke={K} strokeWidth={O - 2} />
    <rect x={-250} y={800} width={500} height={190} rx={10} fill="url(#chu3-brasa)" stroke={K} strokeWidth={O} />
    {Array.from({length: 10}).map((_, i) => <circle key={i} cx={-215 + i * 48} cy={962} r={12 + (i % 3) * 3} fill={Math.floor(t * 3 + i * 1.7) % 2 ? '#FF8A2A' : '#E8472E'} stroke="#7A2A18" strokeWidth={2} />)}
    <path d="M-244,880 L244,880" stroke="#A9A9A9" strokeWidth={7} />
    {[
      {y: 850, tipo: 'ling', n: 4},
      {y: 900, tipo: 'carne', n: 3},
      {y: 940, tipo: 'pao', n: 3},
    ].map((esp, k) => (
      <g key={k}>
        <path d={`M-230,${esp.y} L240,${esp.y}`} stroke="#C9C9C9" strokeWidth={5} />
        <circle cx={250} cy={esp.y} r={9} fill="#6B4A2B" stroke={K} strokeWidth={3} />
        {Array.from({length: esp.n}).map((_, i) => {
          const cx = -170 + i * (esp.tipo === 'ling' ? 100 : 130);
          if (esp.tipo === 'ling') return <rect key={i} x={cx - 34} y={esp.y - 13} width={68} height={26} rx={13} fill="#B5523B" stroke={K} strokeWidth={3} />;
          if (esp.tipo === 'carne') return <path key={i} d={`M${cx - 44},${esp.y - 14} Q${cx},${esp.y - 34} ${cx + 44},${esp.y - 14} L${cx + 40},${esp.y + 14} Q${cx},${esp.y + 24} ${cx - 40},${esp.y + 14} Z`} fill="#8E3B2A" stroke={K} strokeWidth={3} />;
          return <rect key={i} x={cx - 40} y={esp.y - 14} width={80} height={28} rx={10} fill="#E9B872" stroke={K} strokeWidth={3} />;
        })}
      </g>
    ))}
    <rect x={-250} y={1090} width={500} height={230} rx={8} fill="#3B2A20" stroke={K} strokeWidth={O - 1} />
    {[[-190, 1272], [-70, 1282], [50, 1272], [-130, 1236], [0, 1236], [120, 1236]].map(([lx, ly], i) => <rect key={i} x={lx} y={ly} width={120} height={36} rx={16} fill={i % 2 ? '#9A6A3A' : '#8B5A2B'} stroke={K} strokeWidth={3} />)}
    <g transform="translate(-220,742)">
      <rect x={0} y={0} width={60} height={28} rx={6} fill="#FFFFFF" stroke={K} strokeWidth={3} />
      <text x={30} y={20} textAnchor="middle" fontSize={14} fontWeight={800} fill={K}>SAL</text>
    </g>
    <ellipse cx={60} cy={CHURRASCO.floorY + 10} rx={360} ry={22} fill={SOMBRA} opacity={0.16} />
  </g>
);

/** Fumaça discreta (camada própria): poucas nuvenzinhas translúcidas saindo da chaminé. */
export const FumacaChurrasco: React.FC<{t: number; x?: number}> = ({t, x = CHURRASCO.churrasqueira.x}) => (
  <g transform={`translate(${x},0)`}>
    {Array.from({length: 4}).map((_, i) => {
      const k = (t * 0.28 + i / 4) % 1;
      return <circle key={i} cx={Math.sin(k * 5 + i) * 24 + k * 90} cy={190 - k * 300} r={22 + k * 46} fill="#FFFFFF" opacity={(1 - k) * 0.38} />;
    })}
  </g>
);

const Bancada: React.FC = () => (
  <g>
    <rect x={2160} y={960} width={340} height={CHURRASCO.floorY - 960} fill="#F6F3EA" stroke={K} strokeWidth={O} />
    {Array.from({length: 6}).map((_, r) => Array.from({length: 5}).map((__, c) => (
      <rect key={`${r}${c}`} x={2164 + c * 67} y={980 + r * 66} width={63} height={62} fill={(r + c) % 2 ? '#D8EEF3' : '#F6F3EA'} stroke="#BFD2D6" strokeWidth={2} />
    )))}
    <rect x={2420} y={962} width={78} height={CHURRASCO.floorY - 964} fill={SOMBRA} opacity={0.1} />
    <rect x={2140} y={930} width={380} height={38} fill="#A4A4A4" stroke={K} strokeWidth={O - 1} />
    <rect x={2180} y={936} width={140} height={22} rx={6} fill="#CFCFCF" stroke={K} strokeWidth={3} />
    <path d="M2250,936 L2250,880 L2290,880" fill="none" stroke="#BDBDBD" strokeWidth={8} strokeLinecap="round" />
    <rect x={2340} y={900} width={150} height={32} rx={6} fill="#C8925A" stroke={K} strokeWidth={4} />
    <path d="M2360,906 l60,0 l20,10 l-80,0 Z" fill="#DCDCDC" stroke={K} strokeWidth={3} />
    <rect x={2435} y={894} width={60} height={14} rx={6} fill="#8E3B2A" stroke={K} strokeWidth={3} />
  </g>
);

export const MesaPlastico: React.FC<{x?: number}> = ({x = CHURRASCO.mesa.x}) => (
  <g transform={`translate(${x},0)`}>
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 250},0)`}>
        <path d="M-80,1040 Q0,990 80,1040 L80,1210 L-80,1210 Z" fill="#FAFAF6" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
        {[-40, 0, 40].map((sx) => <path key={sx} d={`M${sx},1050 L${sx},1150`} stroke="#DEDED6" strokeWidth={6} />)}
      </g>
    ))}
    <path d="M-360,1150 L360,1150 L380,1290 L-380,1290 Z" fill="#FFFFFF" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <clipPath id="chu3-toalha"><path d="M-360,1150 L360,1150 L380,1290 L-380,1290 Z" /></clipPath>
    <g clipPath="url(#chu3-toalha)">
      {Array.from({length: 16}).map((_, i) => <rect key={`v${i}`} x={-400 + i * 52} y={1140} width={26} height={160} fill="#E63946" opacity={0.5} />)}
      {Array.from({length: 4}).map((_, i) => <rect key={`h${i}`} x={-400} y={1150 + i * 40} width={800} height={20} fill="#E63946" opacity={0.5} />)}
      <rect x={-400} y={1250} width={800} height={50} fill={SOMBRA} opacity={0.12} />
    </g>
    <path d="M-380,1290 L-370,1330 L370,1330 L380,1290" fill="#FFFFFF" stroke={K} strokeWidth={O - 2} />
    <path d="M-330,1330 L-340,1392 M330,1330 L340,1392" stroke={K} strokeWidth={O + 2} />
    <ellipse cx={40} cy={1396} rx={420} ry={18} fill={SOMBRA} opacity={0.14} />
    <ellipse cx={-10} cy={1160} rx={120} ry={30} fill="#FFFFFF" stroke={K} strokeWidth={4} />
    {[-70, -30, 10, 50].map((cx, i) => <ellipse key={i} cx={cx} cy={1150 + (i % 2) * 6} rx={26} ry={14} fill="#8E3B2A" stroke={K} strokeWidth={3} />)}
    <ellipse cx={-220} cy={1170} rx={60} ry={18} fill="#EBC86F" stroke={K} strokeWidth={4} />
    <ellipse cx={180} cy={1172} rx={56} ry={17} fill="#E9765A" stroke={K} strokeWidth={4} />
    {[150, 170, 190].map((cx) => <circle key={cx} cx={cx} cy={1166} r={5} fill="#2E8B57" />)}
    <rect x={250} y={1150} width={90} height={26} rx={10} fill="#E9B872" stroke={K} strokeWidth={3} />
    <rect x={-330} y={1060} width={40} height={110} rx={10} fill="#5C2E1E" stroke={K} strokeWidth={4} opacity={0.92} />
    <rect x={-334} y={1050} width={48} height={20} rx={4} fill="#E63946" stroke={K} strokeWidth={3} />
    {[-270, -240, 290].map((cx) => <rect key={cx} x={cx} y={1124} width={26} height={40} rx={4} fill="#FFFFFF" stroke={K} strokeWidth={3} />)}
  </g>
);

const Isopor: React.FC = () => (
  <g transform="translate(2330,0)">
    <ellipse cx={20} cy={1378} rx={150} ry={14} fill={SOMBRA} opacity={0.16} />
    <rect x={-120} y={1220} width={240} height={150} rx={10} fill="#FFFFFF" stroke={K} strokeWidth={O - 1} />
    <rect x={60} y={1222} width={58} height={146} fill={SOMBRA} opacity={0.08} />
    {[-70, -30, 10, 50].map((x, i) => <rect key={i} x={x} y={1188} width={30} height={50} rx={6} fill={['#E63946', '#2E8B57', '#3A86FF', '#F2C14E'][i]} stroke={K} strokeWidth={3} />)}
    {Array.from({length: 6}).map((_, i) => <rect key={i} x={-100 + i * 36} y={1218} width={26} height={20} rx={4} fill="#E2F5FC" stroke={K} strokeWidth={2} />)}
  </g>
);

/* ───────────────────────── 1.00 · vida ───────────────────────── */
export const Caramelo: React.FC<{t: number; x?: number; y?: number}> = ({t, x = 2480, y = CHURRASCO.floorY + 520}) => {
  const rabo = Math.sin(t * 9) * 22;
  const resp = 1 + Math.sin(t * 2.2) * 0.02;
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx={30} cy={62} rx={180} ry={20} fill={SOMBRA} opacity={0.18} />
      <g transform={`translate(120,10) rotate(${-30 + rabo})`}>
        <path d="M0,0 Q40,-50 90,-40" fill="none" stroke={K} strokeWidth={30} strokeLinecap="round" />
        <path d="M0,0 Q40,-50 90,-40" fill="none" stroke="#DE9A44" strokeWidth={20} strokeLinecap="round" />
      </g>
      <g transform={`scale(1,${resp})`}>
        <path d="M-120,50 Q-130,-30 -20,-40 Q110,-50 130,20 Q140,58 100,58 L-100,58 Q-120,58 -120,50 Z" fill="#DE9A44" stroke={K} strokeWidth={O} />
        <path d="M-40,58 Q-30,10 40,10 Q90,14 100,58" fill="#F5D09A" opacity={0.75} />
      </g>
      <g transform="translate(-140,-20)">
        <ellipse cx={0} cy={0} rx={70} ry={56} fill="#DE9A44" stroke={K} strokeWidth={O} />
        <path d="M-40,-36 Q-70,-90 -20,-60 Z M30,-40 Q60,-90 50,-30 Z" fill="#B87A2E" stroke={K} strokeWidth={4} />
        <ellipse cx={-48} cy={18} rx={34} ry={26} fill="#F5D09A" stroke={K} strokeWidth={4} />
        <ellipse cx={-70} cy={8} rx={12} ry={9} fill={K} />
        <path d="M-30,-12 Q-20,-20 -10,-12 M10,-14 Q20,-22 30,-14" fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" />
      </g>
      <ellipse cx={-90} cy={56} rx={34} ry={14} fill="#DE9A44" stroke={K} strokeWidth={4} />
      <g transform="translate(-330,40)">
        <ellipse cx={0} cy={10} rx={66} ry={20} fill="#3E8EF7" stroke={K} strokeWidth={5} />
        <ellipse cx={0} cy={2} rx={52} ry={12} fill="#CFEAF6" stroke={K} strokeWidth={3} />
      </g>
    </g>
  );
};

/* ───────────────────────── 1.15 · primeiro plano ───────────────────────── */
const VasoGrande: React.FC<{x: number; y: number; s?: number; t: number; tipo: 'costela' | 'espada'}> = ({x, y, s = 1, t, tipo}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={30} cy={48} rx={120} ry={18} fill={SOMBRA} opacity={0.18} />
    {tipo === 'costela'
      ? [-60, -25, 15, 50, 85].map((a, i) => (
        <g key={i} transform={`rotate(${a - 15 + Math.sin(t * 1.2 + i) * 2})`}>
          <path d="M0,-60 Q-80,-200 0,-330 Q80,-200 0,-60 Z" fill={i % 2 ? '#3E9A52' : '#2E8B57'} stroke={K} strokeWidth={5} />
          <path d="M0,-80 L0,-310" stroke="#8FD18F" strokeWidth={4} opacity={0.7} />
        </g>
      ))
      : [-34, -14, 6, 26].map((dx, i) => <path key={i} d={`M${dx},-60 Q${dx - 10 + i * 6},-240 ${dx + (i - 1.5) * 22},-300 Q${dx + 22},-200 ${dx + 18},-60 Z`} fill={i % 2 ? '#4CA457' : '#2E8B57'} stroke={K} strokeWidth={5} />)}
    <path d="M-80,-60 L80,-60 L62,50 L-62,50 Z" fill="#CF6545" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <path d="M30,-60 L80,-60 L62,50 L20,50 Z" fill={SOMBRA} opacity={0.15} />
    <rect x={-88} y={-74} width={176} height={24} rx={5} fill="#B4513A" stroke={K} strokeWidth={5} />
  </g>
);

export const churrascoLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'chu-00-ceu', parallax: 0.25, node: <Ceu t={t} />},
      {id: 'chu-01-morros', parallax: 0.42, node: <Morros />},
      {id: 'chu-02-bairro', parallax: 0.6, node: <Bairro />},
      {id: 'chu-03-muro', parallax: 0.85, node: <g><Mangueira x={980} /><MuroCasa t={t} /><Bananeira x={1300} t={t} /></g>},
      {id: 'chu-04-area', parallax: 1, node: (
        <g>
          <PisoPerspectiva />
          <SombraCobertura />
          <Bancada />
          <Churrasqueira t={t} />
          <Cobertura />
          <PiscaPisca t={t} />
          <FumacaChurrasco t={t} />
          <MesaPlastico />
          <Isopor />
        </g>
      )},
      {id: 'chu-05-vida', parallax: 1, node: <Caramelo t={t} />},
    ],
    foreground: [
      {id: 'chu-08-frente', parallax: 1.15, node: (
        <g>
          <VasoGrande x={420} y={2000} s={1.25} t={t} tipo="costela" />
          <VasoGrande x={3180} y={2020} s={1.15} t={t} tipo="espada" />
        </g>
      )},
      {id: 'chu-09-luz', parallax: 1, node: (
        <g>
          <defs>
            <linearGradient id="chu3-luz" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0" stopColor="#FFD58A" stopOpacity={0.16} />
              <stop offset="0.6" stopColor="#FFD58A" stopOpacity={0.04} />
              <stop offset="1" stopColor="#7A3A1A" stopOpacity={0.06} />
            </linearGradient>
          </defs>
          <rect x={-1200} y={-800} width={CHURRASCO.width + 2400} height={3800} fill="url(#chu3-luz)" />
        </g>
      )},
    ],
  };
};
