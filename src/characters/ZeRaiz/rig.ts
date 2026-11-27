// Esqueleto (rig) de Zé Raiz: articulações de pescoço, ombros, cotovelos, punhos,
// quadril, joelhos e tornozelos (13.6). Coordenadas locais: origem no chão,
// entre os pés; y negativo para cima. Altura total ≈ 650 unidades.
import {breath, walkPhase} from '../../animations/cycles';
import {add, dir, lerp, type Vec} from '../../utils/geometry';
import {ZE_POSES, type ArmPose, type HandShape, type PoseDef, type ZePose} from './poses';

export const ZE_DIM = {
  headCenter: {x: 0, y: -470},
  headR: 145,
  shoulder: {x: 95, y: -312},
  upperArm: 78,
  foreArm: 72,
  hip: {x: 46, y: -168},
  thigh: 66,
  shin: 62,
  shoeH: 40,
  hemY: -160,
  neckY: -325,
} as const;

export type ZeAnimation = 'none' | 'idle' | 'walk' | 'jump' | 'shake';

export type RigInput = {
  pose: ZePose | string;
  previousPose?: ZePose | string;
  poseTable?: Record<string, PoseDef>; // poses de outro personagem que usa o mesmo esqueleto
  poseTransition?: number; // 0 = previousPose, 1 = pose
  animation: ZeAnimation;
  frame: number; // quadro local da animação
  fps: number;
  speed: number;
  intensity: number;
  seed: number;
  armOverride?: {left?: Partial<ArmPose>; right?: Partial<ArmPose>};
};

export type ArmRig = {shoulder: Vec; elbow: Vec; wrist: Vec; foreAngle: number; hand: HandShape};
export type LegRig = {hip: Vec; knee: Vec; ankle: Vec; lift: number};
export type ZeRig = {
  bodyY: number; // deslocamento vertical do corpo inteiro (pulo, balanço)
  breath: number; // -1..1
  chest: number;
  headCenter: Vec;
  headTilt: number;
  shakeX: number;
  arms: {left: ArmRig; right: ArmRig};
  legs: {left: LegRig; right: LegRig};
};

const blendArm = (a: ArmPose, b: ArmPose, t: number): ArmPose => ({
  raise: lerp(a.raise, b.raise, t),
  bend: lerp(a.bend, b.bend, t),
  hand: t < 0.5 ? a.hand : b.hand,
});

export const computeZeRig = (inp: RigInput): ZeRig => {
  const t = Math.max(0, Math.min(1, inp.poseTransition ?? 1));
  const table: Record<string, PoseDef> = {...ZE_POSES, ...(inp.poseTable ?? {})};
  const to = table[inp.pose] ?? ZE_POSES.standing;
  const from = table[inp.previousPose ?? inp.pose] ?? to;
  const pose = {
    left: blendArm(from.left, to.left, t),
    right: blendArm(from.right, to.right, t),
    chest: lerp(('chest' in from ? from.chest : 0) ?? 0, ('chest' in to ? to.chest : 0) ?? 0, t),
    headTilt: lerp(('headTilt' in from ? from.headTilt : 0) ?? 0, ('headTilt' in to ? to.headTilt : 0) ?? 0, t),
    crouch: lerp(('crouch' in from ? from.crouch : 0) ?? 0, ('crouch' in to ? to.crouch : 0) ?? 0, t),
  };
  const I = inp.intensity;
  const f = inp.frame * inp.speed;
  const br = inp.animation === 'none' ? 0 : breath(f, inp.fps, inp.seed) * I;

  let bodyY = pose.crouch;
  let shakeX = 0;
  const p = walkPhase(f, inp.fps, 2);
  let swing = 0;
  if (inp.animation === 'walk') {
    bodyY += -Math.abs(Math.sin(p)) * 8 * I;
    swing = Math.sin(p) * 14 * I;
  }
  if (inp.animation === 'jump') {
    const c = (f / inp.fps) * 1.25; // pulos por segundo
    const ph = c - Math.floor(c);
    bodyY += ph < 0.15 ? Math.sin((ph / 0.15) * Math.PI) * 14 * I : -Math.sin(((ph - 0.15) / 0.85) * Math.PI) * 90 * I;
  }
  if (inp.animation === 'shake') shakeX = Math.sin(f * 2.2) * 5 * I;

  const D = ZE_DIM;
  const mkArm = (s: 1 | -1, a: ArmPose): ArmRig => {
    const ov = s > 0 ? inp.armOverride?.right : inp.armOverride?.left;
    const walkSwing = inp.animation === 'walk' ? swing * s : 0; // braços alternados, opostos às pernas
    const idleSway = inp.animation === 'idle' ? Math.sin((f / inp.fps) * 1.7 + s) * 1.5 * I : 0;
    const raise = (ov?.raise ?? a.raise) + walkSwing + idleSway;
    const bend = ov?.bend ?? a.bend;
    const upperAngle = s * raise;
    const foreAngle = upperAngle + s * bend;
    const shoulder = {x: s * D.shoulder.x, y: D.shoulder.y - br * 2 + bodyY};
    const elbow = add(shoulder, dir(upperAngle, D.upperArm));
    const wrist = add(elbow, dir(foreAngle, D.foreArm));
    return {shoulder, elbow, wrist, foreAngle, hand: ov?.hand ?? a.hand};
  };

  const mkLeg = (s: 1 | -1): LegRig => {
    const hip = {x: s * D.hip.x, y: D.hip.y + bodyY};
    let ankle = {x: s * (D.hip.x + 6), y: -D.shoeH};
    let lift = 0;
    if (inp.animation === 'walk') {
      const ph = p + (s > 0 ? Math.PI : 0);
      lift = Math.max(0, Math.sin(ph)) * 26 * I;
      ankle = {x: ankle.x + Math.cos(ph) * 20 * I, y: ankle.y - lift};
    }
    if (inp.animation === 'jump' && bodyY < 0) ankle = {x: ankle.x, y: ankle.y + bodyY};
    // joelho: ponto médio empurrado levemente para fora e, ao levantar, para cima
    const knee = {x: (hip.x + ankle.x) / 2 + s * 4, y: (hip.y + ankle.y) / 2 - lift * 0.3};
    return {hip, knee, ankle, lift};
  };

  return {
    bodyY,
    breath: br,
    chest: pose.chest,
    headCenter: {x: D.headCenter.x + shakeX, y: D.headCenter.y + bodyY - br * 3},
    headTilt: pose.headTilt,
    shakeX,
    arms: {left: mkArm(-1, pose.left), right: mkArm(1, pose.right)},
    legs: {left: mkLeg(-1), right: mkLeg(1)},
  };
};

// Pontos de ancoragem (13.15) em coordenadas locais; use toWorld() para levar ao quadro.
export type Anchor = {x: number; y: number; rotation: number};
export const zeAnchors = (rig: ZeRig) => {
  const hand = (a: ArmRig): Anchor => ({x: a.wrist.x, y: a.wrist.y, rotation: -a.foreAngle});
  return {
    leftHandAnchor: hand(rig.arms.left),
    rightHandAnchor: hand(rig.arms.right),
    headAnchor: {x: rig.headCenter.x, y: rig.headCenter.y - ZE_DIM.headR - 40, rotation: rig.headTilt},
    shoulderAnchor: {x: ZE_DIM.shoulder.x, y: ZE_DIM.shoulder.y + rig.bodyY, rotation: 0},
    feetAnchor: {x: 0, y: 0, rotation: 0},
  };
};
