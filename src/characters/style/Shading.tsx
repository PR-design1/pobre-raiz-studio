// Estilo v3 (pedido do criador, 29/11/2026): sombreamento suave tipo cel-shading, brilho e bochechas.
// Peças compartilhadas por todos os personagens que usam o esqueleto do Zé.
import React from 'react';
import {blushFor, shade} from '../../utils/color';

/** Sombra em meia-lua embaixo/à direita + brilho em cima/à esquerda, recortados no círculo da cabeça. */
export const HeadShade: React.FC<{r: number; skin: string; turn?: number}> = ({r, skin, turn = 0}) => {
  const id = React.useId().replace(/:/g, '');
  return (
    <g>
      <clipPath id={`hs${id}`}><circle r={r - 1} /></clipPath>
      <g clipPath={`url(#hs${id})`}>
        <circle cx={-r * 0.22 + turn * 30} cy={-r * 0.2} r={r * 1.02} fill="none" stroke={shade(skin, 0.13)} strokeWidth={r * 0.36} transform={`translate(${r * 0.18},${r * 0.18})`} opacity={0.9} />
        <ellipse cx={-r * 0.42 + turn * 20} cy={-r * 0.46} rx={r * 0.3} ry={r * 0.16} transform={`rotate(-30 ${-r * 0.42} ${-r * 0.46})`} fill="#FFFFFF" opacity={0.28} />
      </g>
    </g>
  );
};

export const Blush: React.FC<{x?: number; y?: number; turn?: number; skin?: string; perfil?: number}> = ({x = 84, y = 56, turn = 0, skin, perfil = 0}) => {
  const b = skin ? blushFor(skin) : {color: '#F2828C', opacity: 0.42};
  const t1 = Math.min(1, turn), t2 = Math.max(0, turn - 1) + perfil; // turn até 2 (perfil); `perfil` = só a parte 3/4→perfil
  return (
  <g fill={b.color} opacity={b.opacity}>
    <ellipse cx={-x + t1 * 40 + t2 * 30} cy={y} rx={22 * (1 - t1 * 0.3)} ry={12} opacity={Math.max(0, 1 - t2 * 1.6)} />
    <ellipse cx={x + t1 * 20 - t2 * 44} cy={y} rx={22 * (1 - t2 * 0.25)} ry={12} />
  </g>
  );
};

/** Sombra lateral + barra escurecida + dobras, recortadas no contorno do tronco (path em coordenadas do tronco). */
export const BodyShade: React.FC<{torso: string; color: string}> = ({torso, color}) => {
  const id = React.useId().replace(/:/g, '');
  return (
    <g>
      <clipPath id={`bs${id}`}><path d={torso} /></clipPath>
      <g clipPath={`url(#bs${id})`}>
        <path d="M60,-340 C120,-300 130,-220 120,-150 L140,-150 L140,-340 Z" fill={shade(color, 0.16)} />
        <rect x={-140} y={-184} width={280} height={40} fill={shade(color, 0.12)} />
        <path d="M-70,-330 C-90,-300 -96,-260 -92,-230" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.22} />
      </g>
      <path d="M-62,-300 Q-50,-280 -58,-258 M62,-300 Q50,-280 58,-258 M-20,-210 Q0,-200 20,-212" fill="none" stroke={shade(color, 0.3)} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};
