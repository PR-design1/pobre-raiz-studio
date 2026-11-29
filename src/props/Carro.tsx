// SUV compacto genérico em VISTA LATERAL (estilo v3; visual inspirado na referência do criador): prata,
// caixas de roda e saias pretas, rack no teto, vidros azuis com reflexo, farol amarelado, rodas de liga.
// Sem marca real. Frente para a ESQUERDA (−x). Origem = chão, no meio do carro. Comprimento ≈ 1000.
// roll: distância percorrida (px do desenho já escalado) — gira as rodas sem "patinar" (andando para a esquerda).
import React from 'react';
import {PALETTE} from '../config/brand';

const K = PALETTE.preto;
const O = 8;
const PRATA = '#E2E5E9';
const PRATA_ESC = '#BCC2CA';
const PRATA_CLARO = '#F7F8FA';
const PLAST = '#3B3E43';
const PLAST_ESC = '#26282C';
const VIDRO = '#3A86D6';
const VIDRO_ESC = '#173866';
const LUZ = '#FFD56E';
const R = 92; // raio do pneu
const WX = [-300, 310]; // centros das rodas
const WY = -R;

const BODY = 'M-466,-36 Q-500,-40 -502,-80 L-506,-170 Q-506,-214 -470,-224 L-200,-258 L-90,-370 Q-76,-386 -46,-388 L292,-392 Q340,-392 372,-368 L448,-300 Q478,-290 486,-258 L494,-90 Q494,-40 462,-36 Z';

const Roda: React.FC<{x: number; rot: number}> = ({x, rot}) => (
  <g transform={`translate(${x},${WY})`}>
    <circle r={R} fill={PLAST_ESC} stroke={K} strokeWidth={O} />
    <circle r={R - 9} fill="none" stroke="#3E4147" strokeWidth={6} strokeDasharray="14 10" />
    <circle r={R * 0.64} fill="#DADFE5" stroke={K} strokeWidth={5} />
    <circle r={R * 0.58} fill="#8F979F" />
    <g transform={`rotate(${rot})`}>
      {Array.from({length: 6}).map((_, i) => (
        <path key={i} transform={`rotate(${i * 60})`} d={`M-6,-12 L-13,${-R * 0.57} L13,${-R * 0.57} L6,-12 Z`} fill="#E8EBEE" stroke="#6F7780" strokeWidth={2.5} />
      ))}
    </g>
    <circle r={14} fill="#EEF0F3" stroke={K} strokeWidth={4} />
    <circle r={5} fill="#4A4D52" />
  </g>
);

export const Carro: React.FC<{roll?: number; s?: number; faroisOn?: number}> = ({roll = 0, s = 1, faroisOn = 1}) => {
  const id = React.useId().replace(/:/g, '');
  const rot = -(roll / s / (2 * Math.PI * R)) * 360;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <linearGradient id={`vd${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={VIDRO} />
          <stop offset="1" stopColor={VIDRO_ESC} />
        </linearGradient>
        <linearGradient id={`ld${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={PRATA_CLARO} />
          <stop offset="0.5" stopColor={PRATA} />
          <stop offset="1" stopColor={PRATA_ESC} />
        </linearGradient>
        <clipPath id={`bd${id}`}><path d={BODY} /></clipPath>
      </defs>
      {/* sombra e facho do farol */}
      <ellipse cx={0} cy={4} rx={540} ry={22} fill={K} opacity={0.22} />
      {faroisOn > 0 ? <path d="M-500,-206 L-1000,-300 L-1000,-40 Z" fill="#FFF1B8" opacity={0.25 * faroisOn} /> : null}
      {/* rack do teto (atrás da carroceria) */}
      {[-10, 270].map((x) => <rect key={x} x={x} y={-416} width={26} height={32} rx={6} fill={PLAST} stroke={K} strokeWidth={6} />)}
      <rect x={-30} y={-426} width={330} height={20} rx={10} fill={PLAST} stroke={K} strokeWidth={6} />

      {/* carroceria */}
      <path d={BODY} fill={`url(#ld${id})`} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <g clipPath={`url(#bd${id})`}>
        {/* vinco lateral com brilho em cima e sombra embaixo */}
        <path d="M-470,-196 L486,-214" stroke={PRATA_CLARO} strokeWidth={16} strokeLinecap="round" />
        <path d="M-470,-182 L486,-200" stroke={PRATA_ESC} strokeWidth={4} />
        {/* saia preta inferior */}
        <path d="M-520,-92 L520,-98 L520,10 L-520,10 Z" fill={PLAST} />
        <path d="M-520,-92 L520,-98" stroke={K} strokeWidth={4} />
      </g>
      {/* para-choques pretos */}
      <path d="M-504,-118 L-440,-116 L-438,-36 L-470,-36 Q-500,-40 -502,-80 Z" fill={PLAST} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M494,-130 L450,-128 L452,-36 L462,-36 Q494,-40 494,-90 Z" fill={PLAST} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      {/* caixas de roda: vão escuro + alargador preto por cima */}
      {WX.map((x) => (
        <g key={x}>
          <path d={`M${x - 90},-36 A106,106 0 1 1 ${x + 90},-36 Z`} fill="#15171A" />
          <path d={`M${x - 115},-36 A128,128 0 1 1 ${x + 115},-36 L${x + 90},-36 A106,106 0 1 0 ${x - 90},-36 Z`} fill={PLAST} stroke={K} strokeWidth={6} strokeLinejoin="round" />
        </g>
      ))}

      {/* vidros: para-brisa + janelas, com colunas pretas */}
      <path d="M-182,-262 L-88,-364 Q-76,-376 -50,-376 L136,-378 L136,-262 Z" fill={`url(#vd${id})`} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M160,-262 L160,-380 L296,-382 L296,-264 Z" fill={`url(#vd${id})`} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M320,-264 L320,-382 Q352,-380 366,-366 L438,-304 Q444,-280 438,-266 Z" fill={`url(#vd${id})`} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M148,-262 L148,-380 M308,-264 L308,-382" stroke={PLAST_ESC} strokeWidth={20} />
      <path d="M-130,-268 L-56,-368 M0,-268 L64,-372 M190,-268 L246,-376 M352,-270 L392,-334" stroke="#8CC2F5" strokeWidth={22} strokeLinecap="round" opacity={0.35} />
      {/* portas e maçanetas */}
      <path d="M-182,-258 Q-192,-160 -186,-96 M148,-262 L150,-96 M438,-266 Q442,-170 434,-98" fill="none" stroke={K} strokeWidth={5} />
      <rect x={40} y={-236} width={52} height={14} rx={7} fill={PRATA_CLARO} stroke={K} strokeWidth={4} />
      <rect x={300} y={-238} width={52} height={14} rx={7} fill={PRATA_CLARO} stroke={K} strokeWidth={4} />
      {/* retrovisor */}
      <path d="M-214,-258 Q-220,-302 -174,-306 L-136,-304 Q-124,-284 -136,-260 Z" fill={PRATA} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-202,-286 Q-174,-296 -146,-292" stroke={PRATA_CLARO} strokeWidth={6} strokeLinecap="round" />
      {/* farol, farol de neblina e lanterna */}
      <path d="M-504,-198 Q-502,-216 -470,-222 L-400,-230 Q-404,-200 -434,-188 L-502,-184 Z" fill={LUZ} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-490,-206 L-420,-214" stroke="#FFFBEA" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * faroisOn} />
      {/* grade dianteira (vista de lado) */}
      <path d="M-506,-176 L-470,-178 L-470,-130 L-504,-128 Z" fill={PLAST_ESC} stroke={K} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={-480} cy={-80} r={11} fill={LUZ} stroke={K} strokeWidth={4} />
      <path d="M466,-294 Q482,-292 486,-262 L490,-224 L462,-226 Z" fill="#D7263D" stroke={K} strokeWidth={5} strokeLinejoin="round" />
      {/* rodas */}
      {WX.map((x) => <Roda key={x} x={x} rot={rot} />)}
    </g>
  );
};
