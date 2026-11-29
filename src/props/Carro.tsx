// SUV compacto genérico (estilo v3, referência enviada pelo criador): vista 3/4 de frente, frente para a ESQUERDA.
// Prata, caixas de roda pretas, rack no teto, vidros azuis com reflexo, faróis amarelados e placa "POBRE RAIZ".
// Sem marca real: o emblema da grade é um oval liso. Origem = chão, no meio do carro.
// roll: distância percorrida (px do desenho) — gira as rodas sem "patinar".
import React from 'react';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const O = 7;
const PRATA = '#E4E7EB';
const PRATA_ESC = '#C3C8CF';
const PRATA_CLARO = '#F6F7F9';
const PLAST = '#3A3D42';
const VIDRO = '#2D6CB4';
const VIDRO_ESC = '#1C3F72';

const Roda: React.FC<{cx: number; cy: number; rx: number; ry: number; rot: number}> = ({cx, cy, rx, ry, rot}) => (
  <g transform={`translate(${cx},${cy})`}>
    <ellipse rx={rx} ry={ry} fill="#1F2124" stroke={K} strokeWidth={O} />
    {/* banda de rodagem (gomos) */}
    <ellipse rx={rx * 0.86} ry={ry * 0.86} fill="none" stroke="#2C2F33" strokeWidth={rx * 0.1} />
    <g transform={`scale(${rx / ry},1)`}>
      <circle r={ry * 0.66} fill="#CFD4DA" stroke={K} strokeWidth={4} />
      <g transform={`rotate(${rot})`}>
        {Array.from({length: 10}).map((_, i) => (
          <path key={i} transform={`rotate(${i * 36})`} d={`M-5,${-ry * 0.16} L-9,${-ry * 0.6} L9,${-ry * 0.6} L5,${-ry * 0.16} Z`} fill={i % 2 ? '#7E868F' : '#A9B0B8'} />
        ))}
      </g>
      <circle r={ry * 0.15} fill="#E9ECEF" stroke={K} strokeWidth={3} />
      <circle r={ry * 0.05} fill="#555" />
    </g>
  </g>
);

const Farol: React.FC<{d: string; on: number}> = ({d, on}) => (
  <g>
    <path d={d} fill="#2B2B2B" stroke={K} strokeWidth={5} strokeLinejoin="round" />
    <path d={d} fill="#FFD36B" opacity={0.55 + 0.45 * on} transform="scale(0.98)" />
  </g>
);

export const Carro: React.FC<{roll?: number; s?: number; faroisOn?: number; placa?: string}> = ({roll = 0, s = 1, faroisOn = 1, placa = 'POBRE RAIZ'}) => {
  const id = React.useId().replace(/:/g, '');
  const rot = -(roll / (2 * Math.PI * 92)) * 360;
  const side = 'M-40,-72 L-62,-332 L-40,-392 L446,-374 L462,-210 L456,-112 Z';
  const front = 'M-470,-64 L-476,-236 Q-468,-296 -440,-302 L-62,-332 L-40,-238 L-40,-46 Z';
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <linearGradient id={`vd${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={VIDRO} />
          <stop offset="1" stopColor={VIDRO_ESC} />
        </linearGradient>
        <clipPath id={`sd${id}`}><path d={side} /></clipPath>
        <clipPath id={`fr${id}`}><path d={front} /></clipPath>
      </defs>
      {/* sombra no chão */}
      <ellipse cx={20} cy={4} rx={520} ry={34} fill={K} opacity={0.22} />
      {faroisOn > 0 ? <path d="M-470,-250 L-1000,-360 L-1000,40 Z" fill="#FFF1B8" opacity={0.22 * faroisOn} /> : null}
      {/* pneu dianteiro esquerdo (aparece por baixo do para-choque) e pneu traseiro do lado de lá */}
      <g>
        <rect x={-436} y={-104} width={112} height={104} rx={30} fill="#1F2124" stroke={K} strokeWidth={O} />
        {[-80, -58, -36].map((y) => <path key={y} d={`M-424,${y} L-336,${y}`} stroke="#3A3D42" strokeWidth={6} strokeLinecap="round" />)}
      </g>
      <rect x={340} y={-130} width={70} height={110} rx={24} fill="#1F2124" stroke={K} strokeWidth={O} />

      {/* lateral */}
      <path d={side} fill={PRATA} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <g clipPath={`url(#sd${id})`}>
        <path d="M-60,-250 L470,-268 L470,-200 L-60,-180 Z" fill={PRATA_ESC} opacity={0.5} />
        <path d="M-40,-300 L450,-318" stroke={PRATA_CLARO} strokeWidth={16} strokeLinecap="round" />
        <path d="M-50,-160 L460,-176 L460,-100 L-50,-60 Z" fill={PLAST} />
      </g>
      {/* portas e maçanetas */}
      <path d="M130,-372 L126,-112 M300,-366 L300,-118" stroke={K} strokeWidth={4} opacity={0.7} />
      <rect x={60} y={-318} width={44} height={14} rx={7} fill={PRATA_CLARO} stroke={K} strokeWidth={3.5} />
      <rect x={222} y={-322} width={42} height={14} rx={7} fill={PRATA_CLARO} stroke={K} strokeWidth={3.5} />
      {/* lanterna traseira */}
      <path d="M432,-366 L448,-366 L460,-286 L440,-290 Z" fill="#D7263D" stroke={K} strokeWidth={4} strokeLinejoin="round" />
      {/* caixas de roda pretas (lado visível) */}
      <path d="M-46,-90 Q-40,-232 74,-238 Q184,-236 196,-108 L196,-90 Z" fill={PLAST} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M290,-118 Q296,-230 372,-236 Q446,-232 452,-128 L452,-112 Z" fill={PLAST} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <Roda cx={78} cy={-92} rx={78} ry={96} rot={rot} />
      <Roda cx={372} cy={-108} rx={58} ry={84} rot={rot} />

      {/* vidros laterais + colunas */}
      <path d="M-26,-392 L40,-506 L384,-500 L446,-376 Z" fill={`url(#vd${id})`} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M190,-504 L196,-386" stroke={PLAST} strokeWidth={18} />
      <path d="M330,-500 L360,-380" stroke={PLAST} strokeWidth={12} />
      <path d="M60,-470 L110,-400 M230,-480 L280,-396" stroke="#7FB4EE" strokeWidth={16} strokeLinecap="round" opacity={0.45} />

      {/* capô */}
      <path d="M-440,-302 L-62,-332 L-40,-392 L-330,-382 Q-420,-360 -440,-302 Z" fill={PRATA_CLARO} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M-390,-322 L-120,-346 M-330,-350 L-90,-370" stroke={PRATA_ESC} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      {/* para-brisa */}
      <path d="M-330,-382 L-40,-394 L40,-508 L-166,-512 Z" fill={`url(#vd${id})`} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M-250,-392 L-150,-500 M-170,-394 L-80,-500" stroke="#7FB4EE" strokeWidth={22} strokeLinecap="round" opacity={0.4} />
      {/* teto e rack */}
      <path d="M-166,-512 L40,-508 L384,-500 L360,-524 L-140,-532 Z" fill={PRATA} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M-120,-548 Q-110,-566 -60,-566 L300,-560 Q340,-560 350,-540" fill="none" stroke={K} strokeWidth={20} strokeLinecap="round" />
      <path d="M-120,-548 Q-110,-566 -60,-566 L300,-560 Q340,-560 350,-540" fill="none" stroke={PLAST} strokeWidth={10} strokeLinecap="round" />
      {/* retrovisor */}
      <path d="M-34,-384 Q-40,-430 10,-432 L56,-428 Q70,-404 52,-382 Z" fill={PRATA} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-20,-412 Q10,-424 44,-418" stroke={PRATA_CLARO} strokeWidth={6} strokeLinecap="round" />

      {/* frente */}
      <path d={front} fill={PRATA} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <g clipPath={`url(#fr${id})`}>
        <path d="M-480,-160 L-36,-130 L-36,-30 L-480,-50 Z" fill={PLAST} />
        <path d="M-480,-132 L-36,-104" stroke="#555A61" strokeWidth={6} />
      </g>
      {/* grade + emblema oval genérico */}
      <path d="M-372,-268 L-196,-282 L-190,-200 L-360,-188 Z" fill="#26282C" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      {[-252, -236, -220].map((y, i) => <path key={y} d={`M-366,${y + 10 + i * 4} L-194,${y - 6 + i * 4}`} stroke="#6B7078" strokeWidth={5} />)}
      <path d="M-380,-274 L-186,-290" stroke={PRATA_CLARO} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={-280} cy={-242} rx={26} ry={20} fill="#2B2B2B" stroke={PRATA_CLARO} strokeWidth={6} />
      {/* faróis */}
      <Farol d="M-468,-262 L-386,-270 L-372,-238 L-446,-222 Q-470,-226 -468,-262 Z" on={faroisOn} />
      <Farol d="M-190,-284 L-80,-296 L-64,-272 L-120,-250 L-184,-250 Z" on={faroisOn} />
      {/* faróis de neblina */}
      <circle cx={-446} cy={-148} r={16} fill="#FFD36B" stroke={K} strokeWidth={4} />
      <circle cx={-96} cy={-130} r={16} fill="#FFD36B" stroke={K} strokeWidth={4} />
      {/* placa */}
      <g transform="translate(-282,-160) rotate(-3)">
        <rect x={-92} y={-30} width={184} height={60} rx={8} fill={PALETTE.branco} stroke={K} strokeWidth={5} />
        <rect x={-92} y={-30} width={184} height={13} rx={6} fill="#1F5FBF" />
        <rect x={-84} y={-12} width={18} height={14} fill="#1E9E4A" />
        <path d="M-75,-10 L-68,-5 L-75,0 L-82,-5 Z" fill="#F6D33C" />
        <text x={-82} y={20} fontSize={10} fontWeight={700} fontFamily={fontFamily(FONTS.titulo)} fill="#1F5FBF">BR</text>
        <text x={10} y={16} textAnchor="middle" fontSize={30} fontWeight={700} fontFamily={fontFamily(FONTS.titulo)} fill={K}>{placa}</text>
      </g>
      {/* protetor de cárter prata */}
      <path d="M-410,-96 L-120,-80 L-132,-58 L-400,-72 Z" fill={PRATA_CLARO} stroke={K} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
