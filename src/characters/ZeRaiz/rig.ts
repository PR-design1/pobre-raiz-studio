// Esqueleto (rig) de Zé Raiz: articulações de pescoço, ombros, cotovelos, punhos,
// quadril, joelhos e tornozelos (13.6). Coordenadas locais: origem no chão,
// entre os pés; y negativo para cima. Altura total ≈ 650 unidades.
import {breath} from '../../animations/cycles';
import {easeOutBack, easeOutCubic, anticipate, gaze, weightShift, clamp01} from '../../animations/life';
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
  walkDistance?: number; // distância andada (unidades locais): sincroniza os passos com o deslocamento (pé não patina)
  v4?: boolean; // motor de movimento v4 (padrão: ligado)
  turn?: number; // giro do rosto e do tronco: 0 frente, 1 = 3/4, 2 = perfil
};

export type ArmRig = {shoulder: Vec; elbow: Vec; wrist: Vec; foreAngle: number; hand: HandShape; behind?: boolean};
export type LegRig = {hip: Vec; knee: Vec; ankle: Vec; lift: number};
export type ZeRig = {
  bodyY: number; // deslocamento vertical do corpo inteiro (pulo, balanço)
  breath: number; // -1..1
  chest: number;
  headCenter: Vec;
  headTilt: number;
  shakeX: number;
  lean: number; // inclinação do corpo (graus, + = para a frente)
  faceTurn: number; // 0..1 rosto virado para a frente da caminhada (3/4)
  gaze: {x: number; y: number}; // olhar que passeia (v4)
  arms: {left: ArmRig; right: ArmRig};
  legs: {left: LegRig; right: LegRig};
};

// Parâmetros da caminhada (v2). 1 ciclo = 2 passos = 4 × stride de deslocamento.
export const WALK = {stride: 56, lift: 30, armSwing: 26, lean: 4, cyclesPerSecond: 1.1} as const;
const frac = (x: number) => x - Math.floor(x);

const blendArm = (a: ArmPose, b: ArmPose, t: number): ArmPose => ({
  raise: lerp(a.raise, b.raise, t),
  bend: lerp(a.bend, b.bend, t),
  hand: t < 0.5 ? a.hand : b.hand,
});

export const computeZeRig = (inp: RigInput): ZeRig => {
  const t = Math.max(0, Math.min(1, inp.poseTransition ?? 1));
  const v4 = inp.v4 !== false;
  const table: Record<string, PoseDef> = {...ZE_POSES, ...(inp.poseTable ?? {})};
  const to = table[inp.pose] ?? ZE_POSES.standing;
  const from = table[inp.previousPose ?? inp.pose] ?? to;
  // v4: corpo/cabeça lideram (saída suave), braços vêm logo depois e passam um pouco do ponto (ação sobreposta + exagero)
  const changing = (inp.previousPose ?? inp.pose) !== inp.pose && t > 0 && t < 1;
  const tBody = v4 ? easeOutCubic(t / 0.75) : t;
  const tArm = v4 ? easeOutBack(clamp01((t - 0.12) / 0.88), 1.4) : t;
  const pose = {
    left: blendArm(from.left, to.left, tArm),
    right: blendArm(from.right, to.right, tArm),
    chest: lerp(('chest' in from ? from.chest : 0) ?? 0, ('chest' in to ? to.chest : 0) ?? 0, tBody),
    headTilt: lerp(('headTilt' in from ? from.headTilt : 0) ?? 0, ('headTilt' in to ? to.headTilt : 0) ?? 0, tBody),
    crouch: lerp(('crouch' in from ? from.crouch : 0) ?? 0, ('crouch' in to ? to.crouch : 0) ?? 0, tBody),
  };
  const I = inp.intensity;
  const f = inp.frame * inp.speed;
  const br = inp.animation === 'none' ? 0 : breath(f, inp.fps, inp.seed) * I;

  let bodyY = pose.crouch;
  let shakeX = 0;
  // v4: antecipação (agacha um pouco antes de mudar de pose) e vida em pose parada
  if (v4 && changing) bodyY += -anticipate(t, 1) * 10;
  const idleLife = v4 && inp.animation === 'idle';
  const ws = idleLife ? weightShift(f, inp.fps, inp.seed) : {x: 0, tilt: 0};
  // ---- caminhada (v2): passada sincronizada, pé plantado no chão, joelho dobrando, braços frente/trás ----
  const walking = inp.animation === 'walk';
  const WA = WALK.stride * I; // meia passada
  const q = walking ? (inp.walkDistance !== undefined ? inp.walkDistance / (4 * WALK.stride) : (f / inp.fps) * WALK.cyclesPerSecond) : 0;
  const footAt = (s: 1 | -1) => {
    if (!walking) return {dx: 0, lift: 0, stance: true};
    const qs = frac(q + (s > 0 ? 0.5 : 0));
    if (qs < 0.5) return {dx: WA * (1 - 4 * qs), lift: 0, stance: true};
    const u = (qs - 0.5) / 0.5;
    const e = u * u * (3 - 2 * u);
    return {dx: -WA + 2 * WA * e, lift: Math.sin(u * Math.PI) * WALK.lift * I, stance: false};
  };
  const feet = {left: footAt(-1), right: footAt(1)};
  let lean = 0;
  if (walking) {
    // o quadril desce no contato (pernas abertas) e sobe na passagem
    const L = (ZE_DIM.thigh + ZE_DIM.shin) * 0.985;
    const planted = [feet.left, feet.right].filter((x) => x.stance);
    const dx = Math.max(0, ...planted.map((x) => Math.abs(x.dx)));
    bodyY += (ZE_DIM.thigh + ZE_DIM.shin) - Math.sqrt(Math.max(0, L * L - dx * dx));
    lean = WALK.lean * I + Math.sin(q * Math.PI * 4) * 0.8 * I;
  }
  // -1..1: + = braço à frente (oposto à perna do mesmo lado)
  // giro: 0 = frente, 1 = 3/4, 2 = perfil (o rosto usa o valor inteiro; corpo, braços e pernas usam até 3/4)
  const turnFull = inp.turn !== undefined ? Math.max(0, Math.min(2, inp.turn)) : walking ? Math.min(1, I) : 0;
  const turn = Math.min(1, turnFull);
  const swingOf = (s: 1 | -1) => (walking ? (-(s > 0 ? feet.right.dx : feet.left.dx) / Math.max(1, WA)) * Math.min(1, I) : 0);
  if (inp.animation === 'jump') {
    const c = (f / inp.fps) * 1.25; // pulos por segundo
    const ph = c - Math.floor(c);
    bodyY += ph < 0.15 ? Math.sin((ph / 0.15) * Math.PI) * 14 * I : -Math.sin(((ph - 0.15) / 0.85) * Math.PI) * 90 * I;
  }
  if (inp.animation === 'shake') shakeX = Math.sin(f * 2.2) * 5 * I;

  const D = ZE_DIM;
  const mkArm = (s: 1 | -1, a: ArmPose): ArmRig => {
    const ov = s > 0 ? inp.armOverride?.right : inp.armOverride?.left;
    const idleSway = inp.animation === 'idle' ? Math.sin((f / inp.fps) * 1.7 + s) * 1.5 * I : 0;
    const raise = (ov?.raise ?? a.raise) + idleSway;
    const bend = ov?.bend ?? a.bend;
    // balanço em PROFUNDIDADE (corpo de frente): o braço da frente dobra e a mão cruza diante da barriga;
    // o de trás encurta e passa por trás do tronco. Nada de abrir e fechar para os lados.
    const relaxed = Math.abs(raise) < 25 && Math.abs(bend) < 25;
    // giro 3/4: os dois braços balançam no plano da tela (frente = +x, trás = -x), em fases opostas.
    // - de perto (s < 0, direito): sempre na frente do tronco;
    // - de longe (s > 0, esquerdo): atrás do tronco; o ombro (manga) aparece na borda do peito, o braço e a mão
    //   surgem à frente do peito quando ele vai para a frente e somem atrás das costas quando vai para trás.
    const far = s > 0 && turn > 0;
    const near = s < 0 && turn > 0;
    const w = swingOf(s) * (relaxed ? 1 : 0.25);
    const depth = 1 - turn; // modelo de profundidade só quando de frente
    const fw = Math.max(0, w) * depth, bw = Math.max(0, -w) * depth;
    const planar = turn > 0 ? w * WALK.armSwing * (w > 0 ? 1.2 : 0.85) * turn * (far ? 1.1 : 1) : 0;
    const upperAngle = s * (raise - 10 * fw - 4 * bw) + planar;
    const foreAngle = upperAngle + s * (bend - WALK.armSwing * 1.6 * fw) + Math.max(0, planar) * 0.7;
    const farK = far ? 1 - 0.08 * turn : 1;
    const shoulder = {x: s * D.shoulder.x * (s > 0 ? 1 - 0.2 * turn : 1 - 0.06 * turn) + turn * 12, y: D.shoulder.y - br * 2 + bodyY - (s > 0 ? 4 * turn : 0)};
    const elbow = add(shoulder, dir(upperAngle, D.upperArm * (1 - 0.2 * bw) * farK));
    const wrist = add(elbow, dir(foreAngle, D.foreArm * (1 - 0.3 * bw) * farK));
    return {shoulder, elbow, wrist, foreAngle, hand: ov?.hand ?? a.hand, behind: (w < -0.35 && !near && !far) || (far && turn > 0.3)};
  };

  const mkLeg = (s: 1 | -1): LegRig => {
    const hip = {x: s * D.hip.x * (s > 0 ? 1 - 0.45 * turn : 1) + turn * 10, y: D.hip.y + bodyY};
    let ankle = {x: s * (D.hip.x + 6), y: -D.shoeH};
    let lift = 0;
    if (walking) {
      const ft = s > 0 ? feet.right : feet.left;
      lift = ft.lift;
      ankle = {x: ankle.x + ft.dx, y: ankle.y - lift};
    }
    if (inp.animation === 'jump' && bodyY < 0) ankle = {x: ankle.x, y: ankle.y + bodyY};
    let knee = {x: (hip.x + ankle.x) / 2 + s * 4, y: (hip.y + ankle.y) / 2 - lift * 0.3};
    if (walking) {
      // IK de 2 ossos: o joelho dobra sempre para a frente da caminhada
      const vx = ankle.x - hip.x, vy = ankle.y - hip.y;
      const d = Math.min(Math.hypot(vx, vy), D.thigh + D.shin - 0.01);
      const ux = vx / Math.hypot(vx, vy), uy = vy / Math.hypot(vx, vy);
      const cosA = Math.max(-1, Math.min(1, (D.thigh * D.thigh + d * d - D.shin * D.shin) / (2 * D.thigh * d)));
      const sinA = Math.sqrt(1 - cosA * cosA);
      const nx = uy, ny = -ux; // perpendicular com x > 0 (para a frente)
      knee = {x: hip.x + D.thigh * (ux * cosA + nx * sinA), y: hip.y + D.thigh * (uy * cosA + ny * sinA)};
    }
    return {hip, knee, ankle, lift};
  };

  return {
    bodyY,
    breath: br,
    chest: pose.chest,
    headCenter: {x: D.headCenter.x + shakeX + turn * 16 + ws.x * 0.6, y: D.headCenter.y + bodyY - br * 3},
    headTilt: pose.headTilt + (walking ? Math.sin(q * Math.PI * 4 + 0.6) * 1.6 * I : 0) + ws.tilt,
    shakeX: shakeX + ws.x * 0.35,
    lean,
    faceTurn: turnFull,
    gaze: idleLife ? gaze(f, inp.fps, inp.seed) : {x: 0, y: 0},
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
