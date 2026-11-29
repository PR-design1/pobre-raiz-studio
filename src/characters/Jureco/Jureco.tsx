// Componente oficial do Jureco (Cap. 08 / 13.14). Retorna um <g> SVG.
// Origem nos pés: cresce a partir da base (8.17). Contorno com espessura constante em qualquer escala.
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {breath, isBlinking, walkPhase} from '../../animations/cycles';
import {CHARACTER_COLORS, FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {add, dir, toWorld, type Placement} from '../../utils/geometry';
import {JURECO_EXPRESSIONS, type JArmPose, type JEffect, type JEye, type JMouth, type JurecoExpression} from './expressions';
import {heightFactor, ZE_HEIGHT_UNITS} from './sizes';
import {shade} from '../../utils/color';

const J = CHARACTER_COLORS.jureco;
const K = PALETTE.preto;
const W = OUTLINE.personagem;
const MOUTH_IN = '#2A0504'; // variação (interior da boca)
const TONGUE = '#FF8A80'; // variação clara do vermelho, para contrastar com o corpo
const HORN_STRIPE = '#E0B23A'; // variação do amarelo
const H0 = 500; // altura de referência do desenho, em unidades locais

export type JurecoAnimation = 'none' | 'idle' | 'walk' | 'run' | 'jump' | 'happy' | 'scared' | 'sleep' | 'eat';

export type JurecoProps = {
  positionX: number;
  positionY: number;
  scale?: number; // mesma escala de personagem usada para o Zé na cena
  debtState: number; // 0..4 (contínuo durante transições)
  giantFactor?: number; // 1,8..3,0 (padrão 2,2)
  debtAmount?: number; // informativo (centavos); não define o tamanho sozinho (8.6)
  facing?: 1 | -1;
  rotation?: number;
  opacity?: number;
  visible?: boolean;
  expression?: JurecoExpression;
  pose?: JArmPose;
  animation?: JurecoAnimation;
  animationSpeed?: number;
  animationIntensity?: number;
  bellyScale?: number;
  tailRotation?: number;
  hunger?: number; // 0..1 abre a boca
  squash?: number; // deformação elástica (-0,2..0,2)
  spawn?: number; // 0..1 surgimento
  disappear?: number; // 0..1 desaparecimento ("puf")
  look?: {x: number; y: number};
  startFrame?: number;
  endFrame?: number;
  seed?: number;
  shadow?: boolean; // sombra no chão (padrão: sim)
};

const ARM = {shoulderX: 168, shoulderY: -220, upper: 66, fore: 60, width: 46};
const ARM_POSES: Record<JArmPose, {raise: number; bend: number}> = {
  hands_on_hips: {raise: 40, bend: -92},
  arms_down: {raise: 14, bend: 0},
  arms_up: {raise: 150, bend: 12},
  hands_on_head: {raise: 160, bend: 48},
  hands_on_belly: {raise: 22, bend: -106},
  rub_hands: {raise: 18, bend: -122},
  tense: {raise: 30, bend: -20},
};

const Eye: React.FC<{type: JEye; s: 1 | -1; pupil: number; look: {x: number; y: number}; blink: boolean; sw: number}> = ({type, s, pupil, look, blink, sw}) => {
  const cx = s * 64, cy = -318;
  const rx = type === 'wide' ? 56 : 50, ry = type === 'wide' ? 64 : 58;
  if (type === 'closed' || blink) return <path d={`M${cx - 38},${cy + 6} Q${cx},${cy - (type === 'closed' ? 26 : 0)} ${cx + 38},${cy + 6}`} fill="none" stroke={K} strokeWidth={sw * 1.4} strokeLinecap="round" />;
  const pr = 20 * pupil;
  const asymScale = type === 'asym' && s > 0 ? 0.75 : 1;
  const px = cx + look.x * (rx - pr - 8), py = cy + look.y * (ry - pr - 8);
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx * asymScale} ry={ry * asymScale} fill={J.olhos} stroke={K} strokeWidth={sw} />
      <circle cx={px} cy={py} r={pr * asymScale} fill={K} />
      <circle cx={px + pr * 0.35} cy={py - pr * 0.4} r={pr * 0.32} fill={PALETTE.branco} />
      <circle cx={px - pr * 0.35} cy={py + pr * 0.42} r={pr * 0.14} fill={PALETTE.branco} />
      <path d={`M${cx - rx * 0.7},${cy + ry * 0.62} Q${cx},${cy + ry * 1.0} ${cx + rx * 0.7},${cy + ry * 0.62}`} fill="none" stroke="#E7DCCB" strokeWidth={sw * 0.9} strokeLinecap="round" opacity={0.8} />
      {type === 'half' ? <path d={`M${cx - rx - 4},${cy} A${rx + 4},${ry + 4} 0 0 1 ${cx + rx + 4},${cy} Z`} fill={J.corpo} stroke={K} strokeWidth={sw} strokeLinejoin="round" /> : null}
      {type === 'angry' ? <path d={`M${cx - s * (rx + 6)},${cy - ry - 6} L${cx + s * (rx + 6)},${cy - ry - 6} L${cx + s * (rx + 6)},${cy - 6} L${cx - s * (rx + 6)},${cy - ry + 14}Z`} fill={J.corpo} /> : null}
      {type === 'sad' ? <path d={`M${cx - s * (rx + 6)},${cy - ry - 6} L${cx + s * (rx + 6)},${cy - ry - 6} L${cx + s * (rx + 6)},${cy - ry + 18} L${cx - s * (rx + 6)},${cy - 10}Z`} fill={J.corpo} /> : null}
      {type === 'angry' || type === 'sad' ? <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={K} strokeWidth={sw} /> : null}
    </g>
  );
};

const Mouth: React.FC<{type: JMouth; open: number; sw: number}> = ({type, open, sw}) => {
  const o = Math.max(0, Math.min(1, open));
  const teethTop = (y: number) => [-82, -40, 40, 82].map((x) => <path key={x} d={`M${x - 14},${y} L${x},${y + 28} L${x + 14},${y}Z`} fill={J.dentes} stroke={K} strokeWidth={sw * 0.5} strokeLinejoin="round" />);
  switch (type) {
    case 'grin':
    case 'tongue':
    case 'scream': {
      const bottom = type === 'scream' ? -100 : -128 + o * 20;
      const top = -228;
      return (
        <g>
          <path d={`M-118,${top} Q0,${top + 24} 118,${top} Q104,${bottom} 0,${bottom} Q-104,${bottom} -118,${top}Z`} fill={MOUTH_IN} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
          {teethTop(top + 6)}
          {[-46, 46].map((x) => <path key={x} d={`M${x - 13},${bottom + 4} L${x},${bottom - 22} L${x + 13},${bottom + 4}Z`} fill={J.dentes} stroke={K} strokeWidth={sw * 0.5} strokeLinejoin="round" />)}
          {type === 'tongue' ? (
            <path d={`M-40,${bottom - 10} Q0,${bottom - 40} 40,${bottom - 10} L36,${bottom + 50} Q0,${bottom + 80} -36,${bottom + 50}Z`} fill={TONGUE} stroke={K} strokeWidth={sw * 0.8} />
          ) : (
            <ellipse cx={0} cy={bottom - 26} rx={52} ry={22} fill={TONGUE} />
          )}
        </g>
      );
    }
    case 'smirk':
      return (
        <g>
          <path d="M-90,-200 Q10,-160 110,-232" fill="none" stroke={K} strokeWidth={sw * 1.3} strokeLinecap="round" />
          <path d="M60,-205 L74,-180 L88,-212Z" fill={J.dentes} stroke={K} strokeWidth={sw * 0.5} />
        </g>
      );
    case 'calm':
      return <path d="M-70,-200 Q0,-160 70,-200" fill="none" stroke={K} strokeWidth={sw * 1.3} strokeLinecap="round" />;
    case 'o':
      return <ellipse cx={0} cy={-180} rx={34} ry={40} fill={MOUTH_IN} stroke={K} strokeWidth={sw} />;
    case 'frown':
      return <path d="M-60,-160 Q0,-200 60,-160" fill="none" stroke={K} strokeWidth={sw * 1.3} strokeLinecap="round" />;
    case 'clenched':
      return (
        <g>
          <rect x={-96} y={-222} width={192} height={64} rx={18} fill={J.dentes} stroke={K} strokeWidth={sw} />
          <path d="M-96,-190 L96,-190 M-48,-222 L-48,-158 M0,-222 L0,-158 M48,-222 L48,-158" stroke={K} strokeWidth={sw * 0.6} />
        </g>
      );
    case 'wavy':
      return (
        <g>
          <path d="M-90,-200 q15,-16 30,0 q15,16 30,0 q15,-16 30,0 q15,16 30,0 q15,-16 30,0 q15,16 30,0 L84,-140 Q0,-120 -84,-140Z" fill={MOUTH_IN} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
          <ellipse cx={0} cy={-150} rx={40} ry={14} fill={TONGUE} />
        </g>
      );
  }
};

const Effects: React.FC<{effects: JEffect[]; t: number; sw: number}> = ({effects, t, sw}) => (
  <g>
    {effects.map((e) => {
      switch (e) {
        case 'sweat': {
          const k = (t * 0.9) % 1;
          return <g key={e}>{[-1, 1].map((s) => <path key={s} transform={`translate(${s * 205},${-360 + k * 40})`} d="M0,-30 Q16,-4 0,14 Q-16,-4 0,-30Z" fill={PALETTE.azulClaro} stroke={K} strokeWidth={sw * 0.7} opacity={1 - k * 0.6} />)}</g>;
        }
        case 'tears':
          return <g key={e} fill={PALETTE.azulClaro} stroke={K} strokeWidth={sw * 0.6}>{[-1, 1].map((s) => <path key={s} d={`M${s * 64 - 14},-250 Q${s * 64 - 20},-200 ${s * 64 - 6},-160 Q${s * 64 + 8},-200 ${s * 64 + 4},-250Z`} />)}</g>;
        case 'zzz':
          return <g key={e}>{[0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return <text key={i} x={170 + k * 90} y={-420 - k * 160} fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={50 + i * 14} fill={PALETTE.azulEscuro} opacity={1 - k}>Z</text>; })}</g>;
        case 'anger':
          return <g key={e} transform="translate(150,-410)" stroke={PALETTE.amarelo} strokeWidth={sw * 1.3} strokeLinecap="round" fill="none"><path d="M-22,-8 Q-8,-8 -8,-22 M8,-22 Q8,-8 22,-8 M22,8 Q8,8 8,22 M-8,22 Q-8,8 -22,8" /></g>;
        case 'question':
          return <text key={e} x={190} y={-430} fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={130} fill={PALETTE.amarelo} stroke={K} strokeWidth={sw * 1.2} paintOrder="stroke">?</text>;
        case 'sparkles':
          return <g key={e} fill={PALETTE.amarelo} stroke={K} strokeWidth={sw * 0.5}>{[[-230, -330, 0], [230, -280, 2], [190, -470, 4]].map(([x, y, ph]) => { const k = 0.6 + 0.4 * Math.sin(t * 6 + ph); return <path key={x} transform={`translate(${x},${y}) scale(${k * 1.4})`} d="M0,-20 Q4,-4 20,0 Q4,4 0,20 Q-4,4 -20,0 Q-4,-4 0,-20Z" />; })}</g>;
        default:
          return null;
      }
    })}
  </g>
);

// Nuvenzinha de surgimento/desaparecimento (8.6 / 8.7)
const Puff: React.FC<{k: number; sw: number}> = ({k, sw}) => {
  if (k <= 0 || k >= 1) return null;
  const r = 130 + k * 320; // nuvem maior que o corpo, visível mesmo no estado 1
  return (
    <g opacity={1 - k}>
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i * 1.05) * r * 0.7} cy={-200 + Math.sin(i * 1.05) * r * 0.5} r={r * 0.45} fill={PALETTE.branco} stroke={K} strokeWidth={sw} />)}
    </g>
  );
};

const resolveScale = (p: JurecoProps) => {
  const charScale = p.scale ?? 1;
  const target = heightFactor(p.debtState, p.giantFactor) * ZE_HEIGHT_UNITS * charScale;
  return {charScale, k: target / H0};
};

// Âncoras do Jureco no quadro (boca para alimentação simbólica, topo, pés)
export const getJurecoAnchors = (p: JurecoProps) => {
  const {k} = resolveScale(p);
  const pl: Placement = {x: p.positionX, y: p.positionY, scale: k, facing: p.facing ?? 1, rotation: p.rotation ?? 0};
  return {mouthAnchor: toWorld({x: 0, y: -206}, pl), headAnchor: toWorld({x: 0, y: -520}, pl), feetAnchor: toWorld({x: 0, y: 0}, pl), heightPx: H0 * k};
};

export const Jureco: React.FC<JurecoProps> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const uid = React.useId().replace(/:/g, '');
  if (p.visible === false) return null;
  if (p.startFrame !== undefined && frame < p.startFrame) return null;
  if (p.endFrame !== undefined && frame > p.endFrame) return null;
  if (p.debtState <= 0 && (p.disappear ?? 0) <= 0) return null;
  const local = Math.max(0, frame - (p.startFrame ?? 0));
  const t = (local / fps) * (p.animationSpeed ?? 1);
  const I = p.animationIntensity ?? 1;
  const anim = p.animation ?? 'idle';
  const face = JURECO_EXPRESSIONS[p.expression ?? 'mischievous'];
  const {charScale, k} = resolveScale({...p, debtState: Math.max(p.debtState, p.disappear ? 1 : 0)});
  if (k <= 0) return null;
  const sw = (W * charScale) / k; // contorno constante na tela (8.17)

  // movimento
  const br = anim === 'none' ? 0 : breath(local * (anim === 'sleep' ? 0.5 : 1), fps, p.seed ?? 7) * I;
  let bounceY = 0, rot = 0, sx = 1, sy = 1, shakeX = 0;
  const ph = walkPhase(local * (p.animationSpeed ?? 1), fps, anim === 'run' ? 3.5 : 2.2);
  if (anim === 'walk' || anim === 'run') {
    bounceY = -Math.abs(Math.sin(ph)) * (anim === 'run' ? 30 : 18) * I;
    rot = Math.sin(ph) * (anim === 'run' ? 7 : 4) * I;
  }
  if (anim === 'jump' || anim === 'happy') {
    const c = t * (anim === 'happy' ? 1.6 : 1.1);
    const f = c - Math.floor(c);
    if (f < 0.18) { const q = Math.sin((f / 0.18) * Math.PI); sy -= 0.14 * q * I; sx += 0.1 * q * I; }
    else { const q = Math.sin(((f - 0.18) / 0.82) * Math.PI); bounceY = -q * (anim === 'happy' ? 90 : 200) * I; sy += 0.08 * q * I; sx -= 0.05 * q * I; }
  }
  if (anim === 'scared') shakeX = Math.sin(local * 2.4) * 6 * I;
  sy *= 1 + br * 0.025 - face.shrink + (p.squash ?? 0);
  sx *= 1 - br * 0.015 + face.shrink * 0.4 - (p.squash ?? 0) * 0.6;

  // surgimento e desaparecimento (elásticos, com antecipação)
  let appear = 1;
  const sp = p.spawn ?? 1;
  if (sp < 1) appear = sp <= 0 ? 0 : 1 + Math.sin(sp * Math.PI * 2.5) * (1 - sp) * 0.35 - (1 - sp) * (1 - sp);
  const dp = p.disappear ?? 0;
  if (dp > 0) appear *= dp < 0.3 ? 1 + 0.15 * Math.sin((dp / 0.3) * Math.PI / 2) : Math.max(0, 1.15 * (1 - (dp - 0.3) / 0.45));
  appear = Math.max(0, appear);

  const blink = anim !== 'none' && anim !== 'sleep' && isBlinking(local, fps, p.seed ?? 7);
  const eyes: JEye = anim === 'sleep' ? 'closed' : face.eyes;
  const mouthOpen = anim === 'eat' ? (Math.sin(t * Math.PI * 4) + 1) / 2 : p.hunger ?? 0;
  const mouth: JMouth = anim === 'eat' ? (mouthOpen > 0.5 ? 'tongue' : 'calm') : anim === 'sleep' ? 'calm' : face.mouth;
  const effects: JEffect[] = anim === 'sleep' ? ['zzz'] : face.effects;
  const look = p.look ?? face.look;
  const armPose = ARM_POSES[p.pose ?? face.pose];
  const rub = (p.pose ?? face.pose) === 'rub_hands' ? Math.sin(t * 12) * 10 : 0;
  const tail = (p.tailRotation ?? 0) + face.tail + Math.sin(t * (anim === 'happy' ? 7 : 2.4)) * 10 * I;
  const belly = (p.bellyScale ?? 1) * face.belly;

  const arm = (s: 1 | -1) => {
    const sh = {x: s * ARM.shoulderX, y: ARM.shoulderY};
    const ua = s * (armPose.raise + rub * 0.3);
    const fa = ua + s * (armPose.bend + rub);
    const el = add(sh, dir(ua, ARM.upper));
    const wr = add(el, dir(fa, ARM.fore));
    const d = `M${sh.x},${sh.y} L${el.x},${el.y} L${wr.x},${wr.y}`;
    return (
      <g key={s}>
        <path d={d} fill="none" stroke={K} strokeWidth={ARM.width + sw * 2} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={J.corpo} strokeWidth={ARM.width} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={wr.x} cy={wr.y} r={30} fill={J.corpo} stroke={K} strokeWidth={sw} />
        <path d={`M${wr.x - 12},${wr.y + 6} q12,10 24,0`} fill="none" stroke={K} strokeWidth={sw * 0.6} strokeLinecap="round" />
      </g>
    );
  };

  const leg = (s: 1 | -1) => {
    const lift = anim === 'walk' || anim === 'run' ? Math.max(0, Math.sin(ph + (s > 0 ? Math.PI : 0))) * 26 * I : 0;
    return (
      <g key={s} transform={`translate(${s * 72},${-lift})`}>
        <rect x={-38} y={-100} width={76} height={80} rx={26} fill={J.corpo} stroke={K} strokeWidth={sw} />
        <path d="M-50,0 Q-56,-34 -30,-34 L30,-34 Q56,-34 50,0 Z" fill={J.corpo} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M-16,-2 L-16,-16 M16,-2 L16,-16" stroke={K} strokeWidth={sw * 0.7} strokeLinecap="round" />
      </g>
    );
  };

  return (
    <g transform={`translate(${p.positionX + shakeX * k},${p.positionY}) rotate(${p.rotation ?? 0}) scale(${(p.facing ?? 1) * k},${k})`} opacity={p.opacity ?? 1}>
      {p.shadow !== false ? <ellipse cx={0} cy={4} rx={200} ry={26} fill={K} opacity={0.18 * Math.min(1, appear)} /> : null}
      <g transform={`translate(0,${bounceY}) rotate(${rot + face.tilt},0,0) scale(${sx * appear},${sy * appear})`}>
        {/* cauda (atrás do corpo), com movimento independente */}
        <g transform={`rotate(${-tail},110,-90)`}>
          <path d="M110,-90 C210,-60 300,-50 300,-150" fill="none" stroke={K} strokeWidth={30 + sw * 2} strokeLinecap="round" />
          <path d="M110,-90 C210,-60 300,-50 300,-150" fill="none" stroke={J.corpo} strokeWidth={30} strokeLinecap="round" />
          <path d="M300,-150 L262,-138 L300,-214 L338,-138 Z" fill={J.corpo} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
        </g>
        {leg(-1)}
        {leg(1)}
        {/* chifres e tufo (atrás do contorno superior do corpo) */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 112},-392) scale(${s},1)`}>
            <path d="M-38,14 C-42,-34 -6,-70 40,-82 C20,-58 24,-26 38,14 Z" fill={J.chifres} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
            <path d="M-34,-6 Q0,-16 34,-8 M-22,-36 Q4,-44 26,-38" fill="none" stroke={HORN_STRIPE} strokeWidth={sw * 0.9} />
          </g>
        ))}
        <path d="M-44,-418 Q-62,-458 -36,-486 Q-36,-462 -16,-452 Q-20,-494 10,-506 Q2,-478 18,-460 Q30,-488 58,-482 Q40,-462 46,-420 Z" fill={J.corpo} stroke={K} strokeWidth={sw} strokeLinejoin="round" />
        {/* corpo */}
        <path d="M0,-432 C116,-432 190,-344 190,-236 C190,-112 124,-52 0,-52 C-124,-52 -190,-112 -190,-236 C-190,-344 -116,-432 0,-432 Z" fill={J.corpo} stroke={K} strokeWidth={sw * 1.15} />
        {/* v3: volume (sombra em meia-lua + brilho) recortado no corpo */}
        <clipPath id={`jb${uid}`}><path d="M0,-432 C116,-432 190,-344 190,-236 C190,-112 124,-52 0,-52 C-124,-52 -190,-112 -190,-236 C-190,-344 -116,-432 0,-432 Z" /></clipPath>
        <g clipPath={`url(#jb${uid})`}>
          <ellipse cx={-30} cy={-260} rx={230} ry={230} fill="none" stroke={shade(J.corpo, 0.16)} strokeWidth={70} transform="translate(36,26)" />
          <ellipse cx={-96} cy={-356} rx={44} ry={22} transform="rotate(-38 -96 -356)" fill="#FFFFFF" opacity={0.3} />
        </g>
        <ellipse cx={0} cy={-122} rx={100 * belly} ry={70 * belly} fill={J.barriga} />
        <ellipse cx={-22 * belly} cy={-140} rx={42 * belly} ry={20 * belly} fill="#FFFFFF" opacity={0.3} />
        <path d={`M${-80 * belly},${-90} Q0,${-122 + 80 * belly} ${80 * belly},${-90}`} fill="none" stroke={shade(J.barriga, 0.14)} strokeWidth={sw * 1.2} strokeLinecap="round" opacity={0.8} />
        {[-1, 1].map((s) => <ellipse key={s} cx={s * 126} cy={-232} rx={30} ry={15} fill="#FF9AA6" opacity={0.45} />)}
        {[[-150, -250, 12], [-132, -214, 9], [-164, -210, 7], [150, -250, 12], [132, -214, 9], [164, -210, 7]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={J.manchas} />)}
        {/* rosto */}
        <g transform={`translate(${look.x * 8},${look.y * 5})`}>
          {[-1, 1].map((s) => <path key={s} d={`M${s * 100},${-396 + face.brows.outer} Q${s * 64},${-416 + (face.brows.inner + face.brows.outer) / 2} ${s * 28},${-398 + face.brows.inner}`} fill="none" stroke={K} strokeWidth={sw * 1.6} strokeLinecap="round" />)}
          <Eye type={eyes} s={-1} pupil={face.pupil} look={look} blink={blink} sw={sw} />
          <Eye type={eyes} s={1} pupil={face.pupil} look={look} blink={blink} sw={sw} />
          <g transform="translate(0,-26)"><Mouth type={mouth} open={mouthOpen} sw={sw} /></g>
        </g>
        {arm(-1)}
        {arm(1)}
        <Effects effects={effects} t={t} sw={sw} />
      </g>
      <Puff k={sp < 1 ? sp * 1.6 : dp > 0.55 ? (dp - 0.55) / 0.45 : 0} sw={sw} />
    </g>
  );
};
