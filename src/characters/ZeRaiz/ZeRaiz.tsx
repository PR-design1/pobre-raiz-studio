// Componente oficial de Zé Raiz (13.5–13.7). Retorna um <g> SVG; use dentro de um <svg>.
// Parâmetros universais: positionX, positionY, scale, rotation, opacity, facing, expression, pose,
// animation, animationSpeed, animationIntensity, visible, accessoryState, startFrame, endFrame.
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {isBlinking} from '../../animations/cycles';
import {CHARACTER_COLORS, OUTLINE, PALETTE} from '../../config/brand';
import {add, dir, toWorld, type Placement} from '../../utils/geometry';
import {ZE_EXPRESSIONS, type ZeExpression} from './expressions';
import {ZeHead} from './Head';
import type {ArmPose, HandShape, ZePose} from './poses';
import {computeZeRig, zeAnchors, ZE_DIM, type ArmRig, type LegRig, type ZeAnimation, type ZeRig} from './rig';

const C = CHARACTER_COLORS.ze_raiz;
const K = PALETTE.preto;
const W = OUTLINE.personagem;

export type ZeRaizProps = {
  positionX: number;
  positionY: number; // posição dos pés no quadro
  scale?: number;
  rotation?: number;
  opacity?: number;
  facing?: 1 | -1;
  expression?: ZeExpression;
  pose?: ZePose;
  previousPose?: ZePose;
  poseTransition?: number;
  animation?: ZeAnimation;
  animationSpeed?: number;
  animationIntensity?: number;
  visible?: boolean;
  accessoryState?: {glasses?: number | boolean; cap?: boolean};
  look?: {x: number; y: number};
  armOverride?: {left?: Partial<ArmPose>; right?: Partial<ArmPose>};
  held?: {left?: React.ReactNode; right?: React.ReactNode}; // objeto desenhado sob os dedos (13.15)
  startFrame?: number;
  endFrame?: number;
  seed?: number;
  shadow?: boolean;
};

const resolve = (p: ZeRaizProps, frame: number, fps: number) => {
  const local = frame - (p.startFrame ?? 0);
  const rig = computeZeRig({
    pose: p.pose ?? 'standing',
    previousPose: p.previousPose,
    poseTransition: p.poseTransition,
    animation: p.animation ?? 'idle',
    frame: Math.max(0, local),
    fps,
    speed: p.animationSpeed ?? 1,
    intensity: p.animationIntensity ?? 1,
    seed: p.seed ?? 3,
    armOverride: p.armOverride,
  });
  const placement: Placement = {x: p.positionX, y: p.positionY, scale: p.scale ?? 1, facing: p.facing ?? 1, rotation: p.rotation ?? 0};
  return {rig, local, placement};
};

// Âncoras no quadro (coordenadas do vídeo), para posicionar objetos externos (13.15).
export const getZeRaizAnchors = (p: ZeRaizProps, frame: number, fps: number) => {
  const {rig, placement} = resolve(p, frame, fps);
  const a = zeAnchors(rig);
  const w = (k: keyof typeof a) => ({...toWorld(a[k], placement), rotation: a[k].rotation * placement.facing + placement.rotation});
  return {leftHandAnchor: w('leftHandAnchor'), rightHandAnchor: w('rightHandAnchor'), headAnchor: w('headAnchor'), shoulderAnchor: w('shoulderAnchor'), feetAnchor: w('feetAnchor')};
};

const Leg: React.FC<{leg: LegRig; s: 1 | -1}> = ({leg, s}) => {
  const d = `M${leg.hip.x},${leg.hip.y} L${leg.knee.x},${leg.knee.y} L${leg.ankle.x},${leg.ankle.y + 6}`;
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={62 + W * 2} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={C.calca} strokeWidth={62} strokeLinejoin="round" />
      <g transform={`translate(${leg.ankle.x + s * 6},${leg.ankle.y}) rotate(${s * 5})`}>
        <path d="M-52,38 L52,38 Q60,38 60,24 Q60,-2 30,-6 L-30,-6 Q-60,-2 -60,24 Q-60,38 -52,38 Z" fill={C.sapato} stroke={K} strokeWidth={W} strokeLinejoin="round" />
        <rect x={-58} y={26} width={116} height={14} rx={7} fill={C.sola} stroke={K} strokeWidth={W - 1} />
      </g>
    </g>
  );
};

const Hand: React.FC<{shape: HandShape; angle: number; held?: React.ReactNode}> = ({shape, angle, held}) => {
  const fist = <circle r={27} fill={C.pele} stroke={K} strokeWidth={W - 1} />;
  const thumb = (rot: number) => <path d="M-12,-6 Q-2,-14 10,-8" transform={`rotate(${rot})`} fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" />;
  switch (shape) {
    case 'open':
      return (
        <g transform={`rotate(${-angle})`}>
          <ellipse cx={0} cy={6} rx={24} ry={30} fill={C.pele} stroke={K} strokeWidth={W - 1} />
          <ellipse cx={-22} cy={-4} rx={8} ry={14} transform="rotate(35 -22 -4)" fill={C.pele} stroke={K} strokeWidth={W - 2} />
        </g>
      );
    case 'point':
      return (
        <g>
          <g transform={`rotate(${-angle})`}>
            <rect x={-9} y={10} width={18} height={44} rx={9} fill={C.pele} stroke={K} strokeWidth={W - 2} />
          </g>
          {fist}
        </g>
      );
    case 'thumbs_up':
      return (
        <g>
          {fist}
          <rect x={-9} y={-52} width={18} height={36} rx={9} fill={C.pele} stroke={K} strokeWidth={W - 2} />
          <path d="M-14,-8 L14,-8 M-14,4 L14,4" stroke={K} strokeWidth={3} />
        </g>
      );
    case 'hold':
      return (
        <g>
          {held}
          {fist}
          {thumb(-30)}
        </g>
      );
    default:
      return (
        <g>
          {fist}
          {thumb(-35)}
        </g>
      );
  }
};

const Arm: React.FC<{arm: ArmRig; s: 1 | -1; held?: React.ReactNode}> = ({arm, s, held}) => {
  const d = `M${arm.shoulder.x},${arm.shoulder.y} L${arm.elbow.x},${arm.elbow.y} L${arm.wrist.x},${arm.wrist.y}`;
  // manga curta acompanha o braço (movimento secundário)
  const upperAngle = Math.atan2(arm.elbow.x - arm.shoulder.x, arm.elbow.y - arm.shoulder.y);
  const ux = Math.sin(upperAngle), uy = Math.cos(upperAngle);
  const px = uy, py = -ux; // perpendicular
  // a manga nasce dentro da camiseta (sem contorno do lado de dentro) e abre até o punho
  const at = (k: number, w: number) => ({x: arm.shoulder.x + ux * k + px * w, y: arm.shoulder.y + uy * k + py * w});
  const A = at(-26, 28), B = at(46, 36), Cc = at(46, -36), D = at(-26, -28);
  const sleeveFill = `M${A.x},${A.y} L${B.x},${B.y} L${Cc.x},${Cc.y} L${D.x},${D.y} Z`;
  const a2 = at(2, 30), d2 = at(2, -30);
  const sleeveLine = `M${a2.x},${a2.y} L${B.x},${B.y} L${Cc.x},${Cc.y} L${d2.x},${d2.y}`;
  const handPos = add(arm.wrist, dir(arm.foreAngle, 12));
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={40 + W * 2} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.pele} strokeWidth={40} strokeLinejoin="round" strokeLinecap="round" />
      <path d={sleeveFill} fill={C.camiseta} />
      <path d={sleeveLine} fill="none" stroke={K} strokeWidth={W} strokeLinejoin="round" strokeLinecap="round" />
      <g transform={`translate(${handPos.x},${handPos.y}) scale(${s},1)`}>
        <Hand shape={arm.hand} angle={arm.foreAngle * s} held={held ? <g transform={`scale(${s},1)`}>{held}</g> : undefined} />
      </g>
    </g>
  );
};

const Body: React.FC<{rig: ZeRig}> = ({rig}) => {
  const hem = ZE_DIM.hemY + rig.bodyY;
  const sx = 1 + rig.chest * 0.04;
  const sy = 1 + rig.breath * 0.012;
  return (
    <g transform={`translate(${rig.shakeX},${hem}) scale(${sx},${sy}) translate(0,${-ZE_DIM.hemY})`}>
      <path d="M-104,-324 Q0,-338 104,-324 L112,-168 Q0,-152 -112,-168 Z" fill={C.camiseta} stroke={K} strokeWidth={W} strokeLinejoin="round" />
      <path d="M-38,-328 Q0,-292 38,-328 Z" fill={C.pele} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
    </g>
  );
};

export const ZeRaiz: React.FC<ZeRaizProps> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (p.visible === false) return null;
  if (p.startFrame !== undefined && frame < p.startFrame) return null;
  if (p.endFrame !== undefined && frame > p.endFrame) return null;
  const {rig, local, placement} = resolve(p, frame, fps);
  const face = ZE_EXPRESSIONS[p.expression ?? 'neutral'];
  const g = p.accessoryState?.glasses;
  const glasses = typeof g === 'number' ? g : g ? 1 : 0;
  const blink = (p.animation ?? 'idle') !== 'none' && isBlinking(local, fps, p.seed ?? 3);
  const t = local / fps;
  const s = placement.scale;
  return (
    <g transform={`translate(${placement.x},${placement.y}) rotate(${placement.rotation}) scale(${s * placement.facing},${s})`} opacity={p.opacity ?? 1}>
      {p.shadow !== false ? <ellipse cx={0} cy={2} rx={128} ry={18} fill={K} opacity={0.18} /> : null}
      <Leg leg={rig.legs.left} s={-1} />
      <Leg leg={rig.legs.right} s={1} />
      <Body rig={rig} />
      <g transform={`translate(${rig.headCenter.x},${rig.headCenter.y}) rotate(${rig.headTilt + face.headTilt},0,${ZE_DIM.headR})`}>
        <ZeHead face={face} blink={blink} glasses={glasses} cap={p.accessoryState?.cap !== false} t={t} lookOverride={p.look} />
      </g>
      <Arm arm={rig.arms.left} s={-1} held={p.held?.left} />
      <Arm arm={rig.arms.right} s={1} held={p.held?.right} />
    </g>
  );
};
