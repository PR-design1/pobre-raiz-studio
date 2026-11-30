// Componente oficial de Zé Raiz (13.5–13.7). Retorna um <g> SVG; use dentro de um <svg>.
// Parâmetros universais: positionX, positionY, scale, rotation, opacity, facing, expression, pose,
// animation, animationSpeed, animationIntensity, visible, accessoryState, startFrame, endFrame.
import React, {useContext} from 'react';
import {MotionContext} from '../../animations/life';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {isBlinking} from '../../animations/cycles';
import {CHARACTER_COLORS, OUTLINE, PALETTE} from '../../config/brand';
import {add, dir, toWorld, type Placement} from '../../utils/geometry';
import {ZE_EXPRESSIONS, type ZeExpression} from './expressions';
import {ZeHead} from './Head';
import {BodyShade} from '../style/Shading';
import {SleeveOutline, SleeveFill} from '../style/Sleeve';
import {shade} from '../../utils/color';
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
  accessoryState?: {glasses?: number | boolean; cap?: boolean; hat?: 'natal'}; // hat 'natal' = touca de Natal no lugar do boné
  look?: {x: number; y: number};
  armOverride?: {left?: Partial<ArmPose>; right?: Partial<ArmPose>};
  held?: {left?: React.ReactNode; right?: React.ReactNode}; // objeto desenhado sob os dedos (13.15)
  heldSize?: {left?: number; right?: number}; // largura do objeto segurado com a mão 'grip' (padrão 74 = celular)
  startFrame?: number;
  endFrame?: number;
  seed?: number;
  shadow?: boolean;
  walkDistance?: number; // deslocamento já percorrido (unidades do quadro): passos sincronizados, sem patinar
  turn?: number; // giro 3/4 do rosto/tronco parado (0..1), ex.: olhar para quem está ao lado
};

const resolve = (p: ZeRaizProps, frame: number, fps: number, v4 = true) => {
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
    walkDistance: p.walkDistance !== undefined ? p.walkDistance / (p.scale ?? 1) : undefined,
    v4,
    turn: p.turn,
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

// Quadril da calça: cápsula arredondada ligando as duas pernas (sem quinas entre pernas e tronco).
// layer 'outline' vai antes das pernas; 'fill' depois, cobrindo as emendas do alto das pernas.
export const Pelvis: React.FC<{rig: ZeRig; layer: 'outline' | 'fill'; color?: string; width?: number}> = ({rig, layer, color = C.calca, width = 74}) => {
  const l = rig.legs.left.hip, r = rig.legs.right.hip;
  const d = `M${l.x},${l.y + 4} L${r.x},${r.y + 4}`;
  return layer === 'outline'
    ? <path d={d} stroke={K} strokeWidth={width + W * 2} strokeLinecap="round" fill="none" />
    : <path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" />;
};

export const Leg: React.FC<{leg: LegRig; s: 1 | -1}> = ({leg, s}) => {
  const d = `M${leg.hip.x},${leg.hip.y} L${leg.knee.x},${leg.knee.y} L${leg.ankle.x},${leg.ankle.y + 6}`;
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={70 + W * 2} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.calca} strokeWidth={70} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} transform={`translate(${s * 17},0)`} fill="none" stroke={shade(C.calca, 0.22)} strokeWidth={20} strokeLinejoin="round" strokeLinecap="round" />
      <g transform={`translate(${leg.ankle.x + s * 6},${leg.ankle.y}) rotate(${s * 5})`}>
        <path d="M-52,38 L52,38 Q60,38 60,24 Q60,-2 30,-6 L-30,-6 Q-60,-2 -60,24 Q-60,38 -52,38 Z" fill={C.sapato} stroke={K} strokeWidth={W} strokeLinejoin="round" />
        <rect x={-58} y={26} width={116} height={14} rx={7} fill={C.sola} stroke={K} strokeWidth={W - 1} />
        <ellipse cx={-22} cy={6} rx={20} ry={7} fill="#FFFFFF" opacity={0.3} />
      </g>
    </g>
  );
};

// gripW: largura (px, espaço do personagem) do objeto segurado com a mão 'grip' — o objeto fica ao lado do punho.
export const Hand: React.FC<{shape: HandShape; angle: number; held?: React.ReactNode; gripW?: number; skin?: string}> = ({shape: requested, angle, held, gripW = 74, skin = C.pele}) => {
  let shape: HandShape = requested;
  // PUNHO v4 (anatomia): desenhado no eixo do antebraço (+y = para fora do pulso) e girado com ele. Dorso da mão
  // um pouco mais largo que o pulso, 4 nós dos dedos dobrados formando a borda de baixo (gomos), vincos dos dedos
  // dobrados e o polegar deitado por cima dos dedos, do lado de dentro. Sombra suave do lado de baixo.
  const shadeSkin = 'rgba(80,40,20,0.14)';
  const fistBody = (
    <g>
      {/* encaixe no pulso: o contorno da mão começa EXATAMENTE na linha do contorno do braço (±27,5), sem degrau */}
      <path d="M-24,-30 L-24,-12 L-28,-12 C-32,0 -37,12 -36,25 Q-35,38 -24,40 Q-17,47 -8,43 Q0,49 8,43 Q17,47 24,40 Q36,38 36,24 C37,11 33,-1 28,-12 L24,-12 L24,-30 Z" fill={skin} />
      <path d="M-28,-12 C-32,0 -37,12 -36,25 Q-35,38 -24,40 Q-17,47 -8,43 Q0,49 8,43 Q17,47 24,40 Q36,38 36,24 C37,11 33,-1 28,-12" fill="none" stroke={K} strokeWidth={W} strokeLinejoin="round" strokeLinecap="butt" />
      <path d="M-36,25 Q-35,38 -24,40 Q-17,47 -8,43 Q0,49 8,43 Q17,47 24,40 Q36,38 36,24 Q18,34 0,33 Q-19,33 -36,25 Z" fill={shadeSkin} />
      <path d="M-14,41 Q-15,33 -13,27 M0,43 Q-1,35 1,29 M14,41 Q14,33 16,27" fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      <path d="M-22,12 Q-2,18 22,12" fill="none" stroke={K} strokeWidth={2.6} strokeLinecap="round" opacity={0.28} />
    </g>
  );
  // polegar v5: deitado na DIAGONAL por cima dos dedos dobrados (da lateral de dentro até o meio da mão),
  // com a unha na ponta — como um punho fechado visto de frente. Nada de "anel" solto.
  const fistThumb = (
    <g transform="translate(-33,1) rotate(36)">
      {/* base sem contorno, fundida na lateral da mão (músculo do polegar); só as bordas e a ponta têm traço */}
      <path d="M-2,-8.5 L30,-8.5 A8.5,8.5 0 0 1 30,8.5 L-2,8.5 Z" fill={skin} />
      <path d="M1,-8.5 L30,-8.5 A8.5,8.5 0 0 1 30,8.5 L4,8.5" fill="none" stroke={K} strokeWidth={W - 2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4,4 Q16,7 26,5" fill="none" stroke={shadeSkin} strokeWidth={5} strokeLinecap="round" />
      <path d="M25,-5 Q34,-4.5 34,0 Q34,4.5 25,5 Q23,0 25,-5 Z" fill="#FFFFFF" fillOpacity={0.45} stroke={K} strokeWidth={2.2} strokeOpacity={0.5} strokeLinejoin="round" />
    </g>
  );
  const fist = (angle: number) => <g transform={`rotate(${-angle})`}>{fistBody}{fistThumb}</g>;
  // TRAVA DE GESTOS (regra permanente): um dedo único apontando para CIMA pode ser lido como gesto
  // obsceno, qualquer que seja o desenho. Se o indicador ficaria para cima (±50°), vira mão aberta.
  const upward = Math.cos((angle * Math.PI) / 180) < -0.64;
  if (shape === 'point' && upward) shape = 'open';
  switch (shape) {
    case 'open': {
      // mão aberta v4 (anatomia): palma encaixada no braço (sem contorno em cima), 4 dedos longos e SEPARADOS
      // (médio maior, mindinho menor), pontas arredondadas, polegar colado ao indicador (regra de gestos) e
      // vincos da palma. Contorno único: passe preto grosso por baixo e recheio por cima.
      const dedos: [number, number, number][] = [[-22, -15, 34], [-7.5, -5, 43], [7.5, 5, 42], [22, 15, 32]];
      const forma = (topo: number) => (
        <>
          {dedos.map(([x, r, l]) => <rect key={x} transform={`translate(${x},10) rotate(${r})`} x={-7} y={0} width={14} height={l} rx={7} />)}
          <rect transform="translate(-28,-2) rotate(24)" x={-8.5} y={-2} width={17} height={30} rx={8.5} />
          <path d={`M-24,${topo} L-24,-12 L-28,-12 Q-34,8 -26,22 L26,22 Q34,8 28,-12 L24,-12 L24,${topo} Z`} />
        </>
      );
      return (
        <g transform={`rotate(${-angle})`}>
          <clipPath id="mao-abaixo-pulso"><rect x={-80} y={-12} width={160} height={120} /></clipPath>
          <g fill={K} stroke={K} strokeWidth={(W - 2) * 2} strokeLinejoin="round" clipPath="url(#mao-abaixo-pulso)">{forma(-12)}</g>
          <g fill={skin}>{forma(-28)}</g>
          {/* separação dos dedos (da ponta até a base) e vincos da palma */}
          <path d="M-15,16 L-17,30 M0,16 L0,30 M15,16 L17,30" stroke={K} strokeWidth={3} strokeLinecap="round" />
          <path d="M-18,6 Q-2,12 16,6 M-10,-6 Q-17,3 -15,12" fill="none" stroke={K} strokeWidth={2.2} strokeLinecap="round" opacity={0.3} />
        </g>
      );
    }
    case 'point':
      // indicador inequívoco (regra de gestos, anexo da Bíblia): punho com os dedos dobrados à mostra,
      // o INDICADOR saindo da LATERAL do punho (nunca do centro) e o polegar visível do outro lado.
      return (
        <g transform={`rotate(${-angle})`}>
          <rect x={2} y={8} width={17} height={56} rx={8.5} fill={skin} stroke={K} strokeWidth={W - 2} />
          <rect x={-25} y={-24} width={48} height={46} rx={15} fill={skin} stroke={K} strokeWidth={W - 1} />
          <path d="M-19,2 L-3,2 M-19,11 L-3,11" stroke={K} strokeWidth={3.5} strokeLinecap="round" />
          <ellipse cx={-20} cy={-6} rx={9} ry={15} transform="rotate(-25 -20 -6)" fill={skin} stroke={K} strokeWidth={W - 2} />
        </g>
      );
    case 'thumbs_up':
      // joinha inequívoco (como no logo): punho deitado com os dedos dobrados à mostra
      // e o polegar largo saindo DE LADO, inclinado. Nunca um dedo reto no centro (evita gesto obsceno).
      return (
        <g>
          <path d="M-22,-14 C-30,-40 -26,-62 -10,-66 C4,-69 10,-56 6,-40 L2,-14 Z" fill={skin} stroke={K} strokeWidth={W - 1} strokeLinejoin="round" />
          <rect x={-26} y={-18} width={56} height={54} rx={18} fill={skin} stroke={K} strokeWidth={W - 1} />
          <path d="M6,-4 L28,-4 M6,9 L28,9 M6,22 L26,22" stroke={K} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'hold':
      return (
        <g>
          {held}
          {fist(angle)}
        </g>
      );
    case 'grip':
      // mão segurando o CELULAR (anatomia da mão direita, pedido do criador): o público vê o VERSO do aparelho,
      // então os 4 dedos aparecem abraçando a borda de fora e um pouco do verso; o polegar fica do lado da tela
      // (escondido atrás). Palma e polegar são desenhados ANTES do celular; os dedos, DEPOIS.
      return (
        <g>
          <g transform="scale(-1,1)">
            <ellipse cx={-6} cy={6} rx={25} ry={29} fill={skin} stroke={K} strokeWidth={W - 1} />
            <g transform="translate(6,-10) rotate(-28)"><rect x={-10} y={-32} width={20} height={44} rx={10} fill={skin} stroke={K} strokeWidth={W - 2} /></g>
          </g>
          <g transform={`translate(${-gripW / 2 + 4},${Math.min(14, gripW * 0.15)})`}>{held}</g>
          <g transform="scale(-1,1)">
            {[-24, -8, 8, 24].map((y, i) => (
              <g key={i} transform={`translate(${-3 + i * 1.5},${y})`}>
                <rect x={-19} y={-8.5} width={32} height={17} rx={8.5} fill={skin} stroke={K} strokeWidth={W - 2.5} />
                <path d={`M${-6},-6 Q${-10},0 ${-6},6`} fill="none" stroke={K} strokeWidth={2.4} strokeLinecap="round" opacity={0.5} />
              </g>
            ))}
          </g>
        </g>
      );
    default:
      // punho v3: dedos dobrados aparecendo como gomos + polegar
      return (
        <g>
          {fist(angle)}
        </g>
      );
  }
};

const Arm: React.FC<{arm: ArmRig; s: 1 | -1; held?: React.ReactNode; gripW?: number}> = ({arm, s, held, gripW}) => {
  const d = `M${arm.shoulder.x},${arm.shoulder.y} L${arm.elbow.x},${arm.elbow.y} L${arm.wrist.x},${arm.wrist.y}`;
  const handPos = add(arm.wrist, dir(arm.foreAngle, 12));
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={48 + W * 2} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.pele} strokeWidth={48} strokeLinejoin="round" strokeLinecap="round" />
      <SleeveFill arm={arm} color={C.camiseta} s={s} />
      <g transform={`translate(${handPos.x},${handPos.y}) scale(${s},1)`}>
        <Hand shape={arm.hand} angle={arm.foreAngle * s} gripW={gripW} held={held ? <g transform={`scale(${s},1)`}>{held}</g> : undefined} />
      </g>
    </g>
  );
};

const Body: React.FC<{rig: ZeRig}> = ({rig}) => {
  const hem = ZE_DIM.hemY + rig.bodyY;
  const sx = 1 + rig.chest * 0.04;
  const sy = 1 + rig.breath * 0.012;
  return (
    <g transform={`translate(${rig.shakeX + rig.faceTurn * 12},${hem}) scale(${sx * (1 - 0.14 * rig.faceTurn)},${sy}) translate(0,${-ZE_DIM.hemY})`}>
      {/* tronco macio em cápsula: ombros redondos, barriguinha leve e barra arredondada */}
      <path d="M-56,-334 Q0,-342 56,-334 C92,-328 106,-306 106,-276 C108,-240 120,-210 116,-190 C112,-164 92,-154 66,-154 L-66,-154 C-92,-154 -112,-164 -116,-190 C-120,-210 -108,-240 -106,-276 C-106,-306 -92,-328 -56,-334 Z" fill={C.camiseta} stroke={K} strokeWidth={W} strokeLinejoin="round" />
      <BodyShade torso="M-56,-334 Q0,-342 56,-334 C92,-328 106,-306 106,-276 C108,-240 120,-210 116,-190 C112,-164 92,-154 66,-154 L-66,-154 C-92,-154 -112,-164 -116,-190 C-120,-210 -108,-240 -106,-276 C-106,-306 -92,-328 -56,-334 Z" color={C.camiseta} />
      <path d="M-34,-337 Q0,-300 34,-337 Z" transform={`translate(${rig.faceTurn * 46},0) scale(${1 - 0.3 * rig.faceTurn},1)`} fill={C.pele} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
    </g>
  );
};

export const ZeRaiz: React.FC<ZeRaizProps> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (p.visible === false) return null;
  if (p.startFrame !== undefined && frame < p.startFrame) return null;
  if (p.endFrame !== undefined && frame > p.endFrame) return null;
  const {v4} = useContext(MotionContext);
  const {rig, local, placement} = resolve(p, frame, fps, v4);
  // movimento secundário: o boné "atrasa" em relação à cabeça (velocidade dos últimos quadros)
  const prev = v4 ? resolve(p, Math.max(0, frame - Math.max(2, Math.round(fps / 15))), fps, v4).rig : rig;
  const walkDrag = v4 && (p.animation ?? 'idle') === 'walk' ? -6 : 0;
  const lag = {x: Math.max(-20, Math.min(20, -(rig.headCenter.x - prev.headCenter.x) * 1.6 + walkDrag)), y: Math.max(-20, Math.min(20, -(rig.headCenter.y - prev.headCenter.y) * 1.6))};
  const face = ZE_EXPRESSIONS[p.expression ?? 'neutral'];
  const g = p.accessoryState?.glasses;
  const glasses = typeof g === 'number' ? g : g ? 1 : 0;
  const blink = (p.animation ?? 'idle') !== 'none' && isBlinking(local, fps, p.seed ?? 3);
  const t = local / fps;
  const s = placement.scale;
  return (
    <g transform={`translate(${placement.x},${placement.y}) rotate(${placement.rotation}) scale(${s * placement.facing},${s})`} opacity={p.opacity ?? 1}>
      {p.shadow !== false ? <ellipse cx={0} cy={2} rx={128} ry={18} fill={K} opacity={0.18} /> : null}
      <g transform={rig.lean ? `rotate(${rig.lean})` : undefined}>
        {rig.arms.left.behind ? <Arm arm={rig.arms.left} s={-1} held={p.held?.left} gripW={p.heldSize?.left} /> : null}
        {rig.arms.right.behind ? <Arm arm={rig.arms.right} s={1} held={p.held?.right} gripW={p.heldSize?.right} /> : null}
        <Pelvis rig={rig} layer="outline" />
        <Leg leg={rig.legs.left} s={-1} />
        <Leg leg={rig.legs.right} s={1} />
        <Pelvis rig={rig} layer="fill" />
        <SleeveOutline arm={rig.arms.left} />
        <SleeveOutline arm={rig.arms.right} />
        <Body rig={rig} />
        <g transform={`translate(${rig.headCenter.x},${rig.headCenter.y}) rotate(${rig.headTilt + face.headTilt},0,${ZE_DIM.headR})`}>
          <ZeHead face={face} blink={blink} glasses={glasses} cap={p.accessoryState?.cap !== false} hat={p.accessoryState?.hat} t={t} turn={rig.faceTurn} lag={lag} lookOverride={p.look ?? {x: face.look.x + (0.65 - face.look.x) * rig.faceTurn + rig.gaze.x, y: face.look.y + rig.gaze.y}} />
        </g>
        {!rig.arms.left.behind ? <Arm arm={rig.arms.left} s={-1} held={p.held?.left} gripW={p.heldSize?.left} /> : null}
        {!rig.arms.right.behind ? <Arm arm={rig.arms.right} s={1} held={p.held?.right} gripW={p.heldSize?.right} /> : null}
      </g>
    </g>
  );
};
