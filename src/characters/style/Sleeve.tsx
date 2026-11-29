// Mangas v3 (pedido do criador): manga e camiseta formam UMA peça só, como no exemplo de referência.
// Técnica: o CONTORNO da manga é desenhado ANTES do tronco (o tronco cobre a parte interna), e o RECHEIO da manga
// é desenhado DEPOIS do tronco e do braço (cobre a costura do ombro). Sobra só a silhueta externa + a barra.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import {shade} from '../../utils/color';
import type {ArmRig} from '../ZeRaiz/rig';

const K = PALETTE.preto;
const W = OUTLINE.personagem;

type V = {x: number; y: number};
// manga curta: ombro arredondado, abre um pouco até a barra
export const sleevePath = (arm: ArmRig, len = 50, w0 = 70, w1 = 66) => {
  const dx = arm.elbow.x - arm.shoulder.x, dy = arm.elbow.y - arm.shoulder.y;
  const l = Math.hypot(dx, dy) || 1;
  const u: V = {x: dx / l, y: dy / l}, n: V = {x: -u.y, y: u.x};
  const S0: V = {x: arm.shoulder.x - u.x * 4, y: arm.shoulder.y - u.y * 4};
  const H: V = {x: arm.shoulder.x + u.x * len, y: arm.shoulder.y + u.y * len};
  const p = (b: V, k: number, w: number) => `${b.x + n.x * k * w / 2},${b.y + n.y * k * w / 2}`;
  const d = `M${p(S0, 1, w0)} L${p(H, 1, w1)} L${p(H, -1, w1)} L${p(S0, -1, w0)} A${w0 / 2},${w0 / 2} 0 0 0 ${p(S0, 1, w0)} Z`;
  const hem = `M${p({x: H.x - u.x * 7, y: H.y - u.y * 7}, 1, w1 - 6)} L${p({x: H.x - u.x * 7, y: H.y - u.y * 7}, -1, w1 - 6)}`;
  return {d, hem, u, n};
};

export const SleeveOutline: React.FC<{arm: ArmRig; long?: boolean}> = ({arm, long}) => {
  if (long) {
    const d = `M${arm.shoulder.x},${arm.shoulder.y} L${arm.elbow.x},${arm.elbow.y} L${arm.wrist.x},${arm.wrist.y}`;
    return <path d={d} fill="none" stroke={K} strokeWidth={52 + W * 2} strokeLinejoin="round" strokeLinecap="round" />;
  }
  return <path d={sleevePath(arm).d} fill="none" stroke={K} strokeWidth={W * 2} strokeLinejoin="round" />;
};

export const SleeveFill: React.FC<{arm: ArmRig; color: string; s: 1 | -1; long?: boolean}> = ({arm, color, s, long}) => {
  if (long) {
    const d = `M${arm.shoulder.x},${arm.shoulder.y} L${arm.elbow.x},${arm.elbow.y} L${arm.wrist.x},${arm.wrist.y}`;
    return (
      <g>
        <path d={d} fill="none" stroke={color} strokeWidth={52} strokeLinejoin="round" strokeLinecap="round" />
        <path d={d} transform={`translate(${s * 14},4)`} fill="none" stroke={shade(color, 0.12)} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
      </g>
    );
  }
  const {d, hem} = sleevePath(arm);
  return (
    <g>
      <path d={d} fill={color} />
      <path d={hem} stroke={shade(color, 0.22)} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};
