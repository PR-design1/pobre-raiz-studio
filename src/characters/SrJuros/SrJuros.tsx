// Componente oficial do Sr. Juros (Cap. 05; estrutura técnica 5.17). Retorna um <g> SVG.
// Usa o mesmo esqueleto articulado do Zé (rig compartilhado, 13.6) com corpo, cabeça e cores próprios.
// NÃO FALA (5.12): a boca só expressa emoção.
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {isBlinking} from '../../animations/cycles';
import {CHARACTER_COLORS, OUTLINE, PALETTE} from '../../config/brand';
import {add, dir, toWorld, type Placement} from '../../utils/geometry';
import {Brow, Effects, Eye, Mouth} from '../ZeRaiz/Head';
import {HeadShade, Blush, BodyShade} from '../style/Shading';
import {SleeveOutline} from '../style/Sleeve';
import {shade} from '../../utils/color';
import {Hand} from '../ZeRaiz/ZeRaiz';
import type {ArmPose, ZePose} from '../ZeRaiz/poses';
import {computeZeRig, zeAnchors, ZE_DIM, type ArmRig, type LegRig, type ZeAnimation, type ZeRig} from '../ZeRaiz/rig';
import {SR_JUROS_EXPRESSIONS, type SrJurosExpression} from './expressions';
import {SR_JUROS_POSES, type SrJurosOwnPose} from './poses';

const C = CHARACTER_COLORS.sr_juros;
const K = PALETTE.preto;
const W = OUTLINE.personagem;
const R = ZE_DIM.headR;
const SUIT_SHADE = '#5E3D96'; // variação escura do roxo (lapelas e dobras)

export type SrJurosPose = ZePose | SrJurosOwnPose;

export type SrJurosProps = {
  positionX: number;
  positionY: number; // posição dos pés
  scale?: number;
  rotation?: number; // gira em torno dos pés (ex.: desmaio)
  opacity?: number;
  facing?: 1 | -1;
  expression?: SrJurosExpression;
  pose?: SrJurosPose;
  previousPose?: SrJurosPose;
  poseTransition?: number;
  animation?: ZeAnimation;
  animationSpeed?: number;
  animationIntensity?: number;
  visible?: boolean;
  look?: {x: number; y: number};
  armOverride?: {left?: Partial<ArmPose>; right?: Partial<ArmPose>};
  held?: {left?: React.ReactNode; right?: React.ReactNode};
  tieSwing?: number; // graus extras da gravata (movimento independente, 5.17)
  startFrame?: number;
  endFrame?: number;
  seed?: number;
  shadow?: boolean;
};

const resolve = (p: SrJurosProps, frame: number, fps: number) => {
  const local = frame - (p.startFrame ?? 0);
  const rig = computeZeRig({
    pose: p.pose ?? 'standing',
    previousPose: p.previousPose,
    poseTransition: p.poseTransition,
    poseTable: SR_JUROS_POSES,
    animation: p.animation ?? 'idle',
    frame: Math.max(0, local),
    fps,
    speed: p.animationSpeed ?? 1,
    intensity: p.animationIntensity ?? 1,
    seed: p.seed ?? 7,
    armOverride: p.armOverride,
  });
  const placement: Placement = {x: p.positionX, y: p.positionY, scale: p.scale ?? 1, facing: p.facing ?? 1, rotation: p.rotation ?? 0};
  return {rig, local, placement};
};

export const getSrJurosAnchors = (p: SrJurosProps, frame: number, fps: number) => {
  const {rig, placement} = resolve(p, frame, fps);
  const a = zeAnchors(rig);
  const w = (k: keyof typeof a) => ({...toWorld(a[k], placement), rotation: a[k].rotation * placement.facing + placement.rotation});
  return {leftHandAnchor: w('leftHandAnchor'), rightHandAnchor: w('rightHandAnchor'), headAnchor: w('headAnchor'), shoulderAnchor: w('shoulderAnchor'), feetAnchor: w('feetAnchor')};
};

const Leg: React.FC<{leg: LegRig; s: 1 | -1}> = ({leg, s}) => {
  const d = `M${leg.hip.x},${leg.hip.y} L${leg.knee.x},${leg.knee.y} L${leg.ankle.x},${leg.ankle.y + 6}`;
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={66 + W * 2} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={C.terno} strokeWidth={66} strokeLinejoin="round" />
      <path d={d} transform={`translate(${s * 16},0)`} fill="none" stroke={shade(C.terno, 0.2)} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} transform={`translate(${-s * 6},0)`} fill="none" stroke={SUIT_SHADE} strokeWidth={3} strokeLinejoin="round" opacity={0.6} />
      {/* sapato social: bico arredondado, sem sola branca */}
      <g transform={`translate(${leg.ankle.x + s * 8},${leg.ankle.y}) rotate(${s * 4})`}>
        <path d="M-50,36 L56,36 Q66,36 64,20 Q58,-4 26,-6 L-30,-6 Q-58,-2 -58,22 Q-58,36 -50,36 Z" fill={C.sapato} stroke={K} strokeWidth={W} strokeLinejoin="round" />
        <path d="M-20,4 Q10,-2 40,8" fill="none" stroke="#595858" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        <ellipse cx={-26} cy={8} rx={18} ry={6} fill="#FFFFFF" opacity={0.28} />
      </g>
    </g>
  );
};

const Arm: React.FC<{arm: ArmRig; s: 1 | -1; held?: React.ReactNode; gripW?: number}> = ({arm, s, held, gripW}) => {
  const d = `M${arm.shoulder.x},${arm.shoulder.y} L${arm.elbow.x},${arm.elbow.y} L${arm.wrist.x},${arm.wrist.y}`;
  // manga comprida do paletó + punho branco da camisa (referência oficial)
  const back = dir(arm.foreAngle, -16);
  const cuffA = add(arm.wrist, back);
  const cuff = `M${cuffA.x},${cuffA.y} L${arm.wrist.x},${arm.wrist.y}`;
  const handPos = add(arm.wrist, dir(arm.foreAngle, 14));
  return (
    <g>
      {/* terno em peça única: o contorno do braço (ombro→cotovelo) vem do SleeveOutline, atrás do paletó;
          aqui só o antebraço ganha contorno próprio (para ler na frente do corpo) */}
      <path d={`M${arm.elbow.x},${arm.elbow.y} L${arm.wrist.x},${arm.wrist.y}`} fill="none" stroke={K} strokeWidth={50 + W * 2} strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.terno} strokeWidth={50} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} transform={`translate(${s * 13},4)`} fill="none" stroke={shade(C.terno, 0.16)} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
      <path d={cuff} fill="none" stroke={K} strokeWidth={44 + W * 2} strokeLinecap="butt" />
      <path d={cuff} fill="none" stroke={C.camisa} strokeWidth={44} strokeLinecap="butt" />
      <g transform={`translate(${handPos.x},${handPos.y}) scale(${s},1)`}>
        <Hand shape={arm.hand} angle={arm.foreAngle * s} gripW={gripW} skin={C.pele} held={held ? <g transform={`scale(${s},1)`}>{held}</g> : undefined} />
      </g>
    </g>
  );
};

const Body: React.FC<{rig: ZeRig; tie: number}> = ({rig, tie}) => {
  const hem = ZE_DIM.hemY + rig.bodyY;
  const sx = 1 + rig.chest * 0.05;
  const sy = 1 + rig.breath * 0.012;
  return (
    <g transform={`translate(${rig.shakeX},${hem}) scale(${sx},${sy}) translate(0,${-ZE_DIM.hemY})`}>
      {/* paletó: ombros redondos e barra um pouco abaixo do quadril */}
      <path d="M-58,-336 Q0,-344 58,-336 C98,-330 114,-306 114,-276 C116,-236 122,-196 118,-170 C114,-146 96,-138 70,-138 L-70,-138 C-96,-138 -114,-146 -118,-170 C-122,-196 -116,-236 -114,-276 C-114,-306 -98,-330 -58,-336 Z" fill={C.terno} stroke={K} strokeWidth={W} strokeLinejoin="round" />
      <BodyShade torso="M-58,-336 Q0,-344 58,-336 C98,-330 114,-306 114,-276 C116,-236 122,-196 118,-170 C114,-146 96,-138 70,-138 L-70,-138 C-96,-138 -114,-146 -118,-170 C-122,-196 -116,-236 -114,-276 C-114,-306 -98,-330 -58,-336 Z" color={C.terno} />
      {/* camisa branca em V */}
      <path d="M-46,-338 L0,-236 L46,-338 Z" fill={C.camisa} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
      {/* gravata amarela com movimento próprio */}
      <g transform={`rotate(${tie},0,-326)`}>
        <path d="M-15,-334 L15,-334 L10,-312 L-10,-312 Z" fill={C.gravata} stroke={K} strokeWidth={W - 3} strokeLinejoin="round" />
        <path d="M-10,-312 L10,-312 L20,-262 L0,-238 L-20,-262 Z" fill={C.gravata} stroke={K} strokeWidth={W - 3} strokeLinejoin="round" />
      </g>
      {/* lapelas */}
      <path d="M-46,-338 L-16,-250 L-48,-286 L-58,-318" fill={C.terno} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
      <path d="M46,-338 L16,-250 L48,-286 L58,-318" fill={C.terno} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
      <path d="M-34,-300 L-48,-286 M34,-300 L48,-286" stroke={SUIT_SHADE} strokeWidth={4} />
      {/* abertura do paletó e botão dourado */}
      <path d="M0,-236 L0,-140" stroke={K} strokeWidth={W - 2} />
      <circle cx={0} cy={-212} r={11} fill={C.botao} stroke={K} strokeWidth={5} />
      {/* lenço no bolso do peito */}
      <path d="M58,-284 L94,-284 L90,-276 L62,-276 Z" fill={SUIT_SHADE} />
      <path d="M62,-284 L68,-298 L76,-288 L84,-300 L90,-284 Z" fill={C.gravata} stroke={K} strokeWidth={4} strokeLinejoin="round" />
      {/* bolsos */}
      <path d="M-92,-196 L-52,-196 M52,-196 L92,-196" stroke={K} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

const Hair: React.FC = () => (
  <g>
    {/* cabelo penteado para trás: cobre o alto da cabeça e as têmporas, deixando a testa à mostra */}
    <path d="M-151,2 C-162,-98 -108,-166 -6,-170 C86,-174 152,-128 154,-58 C155,-34 153,-14 151,2 C140,-38 122,-68 92,-82 C40,-102 -42,-102 -92,-82 C-122,-68 -140,-38 -151,2 Z" fill={C.cabelo} stroke={K} strokeWidth={W + 2} strokeLinejoin="round" />
    {/* topete: onda na frente, penteada para o lado */}
    <path d="M-104,-146 C-70,-194 30,-208 90,-182 C114,-171 124,-152 114,-136 C92,-160 44,-170 -6,-156 C-42,-148 -78,-138 -104,-146 Z" fill={C.cabelo} stroke={K} strokeWidth={W + 2} strokeLinejoin="round" />
    {/* brilhos */}
    <path d="M-60,-170 C-20,-190 30,-194 76,-182" fill="none" stroke={C.cabeloBrilho} strokeWidth={8} strokeLinecap="round" />
    <path d="M-128,-80 C-120,-112 -100,-134 -74,-146" fill="none" stroke={C.cabeloBrilho} strokeWidth={7} strokeLinecap="round" />
  </g>
);

const Ear: React.FC<{s: 1 | -1}> = ({s}) => (
  <g transform={`translate(${s * 146},18)`}>
    <ellipse rx={26} ry={32} fill={C.pele} stroke={K} strokeWidth={W} />
    <path d={`M${s * 4},-14 Q${s * 14},0 ${s * 2},14`} fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" />
  </g>
);

const Head: React.FC<{expression: SrJurosExpression; blink: boolean; t: number; look?: {x: number; y: number}}> = ({expression, blink, t, look: lookOverride}) => {
  const face = SR_JUROS_EXPRESSIONS[expression];
  const look = lookOverride ?? face.look;
  const fx = look.x * 10, fy = look.y * 6;
  const asym = 'asym' in face.brows ? (face.brows as {asym?: number}).asym ?? 0 : 0;
  const wave = 'wave' in face.brows ? (face.brows as {wave?: boolean}).wave : undefined;
  return (
    <g>
      <Ear s={-1} />
      <Ear s={1} />
      {/* rosto largo e arredondado, mais cheio nas bochechas */}
      <path d={`M0,${-R} C${R * 0.62},${-R} ${R * 1.04},${-R * 0.62} ${R * 1.04},${-R * 0.05} C${R * 1.04},${R * 0.62} ${R * 0.6},${R * 0.98} 0,${R * 0.98} C${-R * 0.6},${R * 0.98} ${-R * 1.04},${R * 0.62} ${-R * 1.04},${-R * 0.05} C${-R * 1.04},${-R * 0.62} ${-R * 0.62},${-R} 0,${-R} Z`} fill={C.pele} stroke={K} strokeWidth={W + 2} />
      <HeadShade r={R * 1.0} skin={C.pele} />
      <g transform={`translate(${fx},${fy})`}>
        {/* sobrancelhas grossas e arqueadas (marca do personagem) */}
        <g transform="translate(0,-2) scale(1.1,1)">
          <Brow s={-1} inner={face.brows.inner} outer={face.brows.outer} wave={wave} width={15} />
          <Brow s={1} inner={face.brows.inner + asym} outer={face.brows.outer + asym} wave={wave} width={15} />
        </g>
        <g transform="scale(1.12,1)">
          <Blush x={82} y={58} />
          <Eye type={face.eyes} cx={-48} s={-1} look={look} blink={blink} skin={C.pele} />
          <Eye type={face.eyes} cx={48} s={1} look={look} blink={blink} skin={C.pele} />
        </g>
        <g transform="translate(0,-2) scale(1.18,1.05)">
          <Mouth type={face.mouth} />
        </g>
      </g>
      <Hair />
      <Effects effects={face.effects} t={t} />
    </g>
  );
};

export const SrJuros: React.FC<SrJurosProps> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (p.visible === false) return null;
  if (p.startFrame !== undefined && frame < p.startFrame) return null;
  if (p.endFrame !== undefined && frame > p.endFrame) return null;
  const {rig, local, placement} = resolve(p, frame, fps);
  const expression = p.expression ?? 'persuasao';
  const face = SR_JUROS_EXPRESSIONS[expression];
  const blink = (p.animation ?? 'idle') !== 'none' && isBlinking(local, fps, p.seed ?? 7);
  const t = local / fps;
  const s = placement.scale;
  const tie = Math.sin(t * 2.1) * 2 + rig.shakeX * 0.8 + (p.tieSwing ?? 0);
  return (
    <g transform={`translate(${placement.x},${placement.y}) rotate(${placement.rotation}) scale(${s * placement.facing},${s})`} opacity={p.opacity ?? 1}>
      {p.shadow !== false ? <ellipse cx={0} cy={2} rx={132} ry={18} fill={K} opacity={0.18} /> : null}
      <Leg leg={rig.legs.left} s={-1} />
      <Leg leg={rig.legs.right} s={1} />
      <SleeveOutline arm={rig.arms.left} long />
      <SleeveOutline arm={rig.arms.right} long />
      <Body rig={rig} tie={tie} />
      <g transform={`translate(${rig.headCenter.x},${rig.headCenter.y}) rotate(${rig.headTilt + face.headTilt},0,${ZE_DIM.headR})`}>
        <Head expression={expression} blink={blink} t={t} look={p.look} />
      </g>
      <Arm arm={rig.arms.left} s={-1} held={p.held?.left} />
      <Arm arm={rig.arms.right} s={1} held={p.held?.right} />
    </g>
  );
};
