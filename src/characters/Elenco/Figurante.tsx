// Elenco de apoio (D17): figurantes configuráveis no esqueleto do Zé (rig compartilhado, 13.6).
// Pele, roupa, cabelo e acessórios por parâmetro; expressões e poses do Zé; mãos com a trava de gestos.
// Universo Pobre Raiz: NÃO falam. Causos: podem ter falas curtas (D13), animadas por fora (boca).
import React, {useContext} from 'react';
import {MotionContext} from '../../animations/life';
import type {Viseme} from '../../animations/visemes';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {isBlinking} from '../../animations/cycles';
import {OUTLINE, PALETTE} from '../../config/brand';
import {add, dir, toWorld, type Placement} from '../../utils/geometry';
import {Brow, Effects, Eye, Mouth, TocaNatal, ChapeuPalha} from '../ZeRaiz/Head';
import {Hand, Pelvis} from '../ZeRaiz/ZeRaiz';
import {HeadShade, Blush, BodyShade} from '../style/Shading';
import {shade} from '../../utils/color';
import {SleeveOutline, SleeveFill, ForearmOver} from '../style/Sleeve';
import {ZE_EXPRESSIONS, type ZeExpression} from '../ZeRaiz/expressions';
import type {ArmPose, ZePose} from '../ZeRaiz/poses';
import {computeZeRig, zeAnchors, ZE_DIM, type ArmRig, type LegRig, type ZeAnimation, type ZeRig} from '../ZeRaiz/rig';

const K = PALETTE.preto;
const W = OUTLINE.personagem;
const R = ZE_DIM.headR;

export type HairStyle = 'curto' | 'longo' | 'rabo' | 'rabo_alto' | 'coque' | 'careca' | 'cacheado' | 'topete' | 'puffs';
export type FiguranteLook = {
  pele: string;
  camisa: string;
  calca: string;
  sapato?: string;
  cabelo?: string;
  hair?: HairStyle;
  saia?: boolean; // parte de baixo como saia/vestido na cor da calça
  oculos?: boolean;
  oculosEscuros?: boolean; // óculos escuros (modo "rico")
  social?: boolean; // camisa social: colarinho e botões
  gravataBorboleta?: string; // cor da gravata-borboleta (garçom)
  relogio?: boolean; // relógio dourado no pulso esquerdo
  gorro?: string; // gorro de Natal ou touca (cor)
  bone?: string; // boné virado para trás (cor)
  cartola?: string; // cartola de mágico (cor; faixa vermelha)
  capa?: string; // capa de festa (cor de fora; forro vermelho)
  avental?: string; // avental de cozinha (cor)
  estampa?: 'bolinhas' | 'listras' | 'flores'; // estampa da blusa (cor em estampaCor)
  estampaCor?: string;
  brincos?: string; // brincos de argola (cor)
  faixa?: string; // faixa de cabelo (cor)
  bigode?: string; // bigode (cor)
  cracha?: string; // crachá de funcionário (texto)
  elastico?: string; // cor dos elásticos dos puffs
  prendedor?: string; // cor do prendedor do rabo de cavalo (rabo / rabo_alto)
  brincoTipo?: 'argola' | 'bolinha'; // formato dos brincos (padrão: argola)
  cilios?: boolean; // dois cílios curtos no canto de fora de cada olho
  corrente?: string; // corrente grossa no pescoço (cor)
  sola?: string; // tênis: cor da sola e da biqueira (o sapato vira tênis com cadarço)
  tricornio?: string; // chapéu de três pontas (cor) — época
  peruca?: string; // peruca de época: rolinhos dos lados + rabicho (cor, use com hair 'curto')
  chapeuAba?: string; // chapéu de aba larga (cor) — época
  chapeuPalha?: boolean; // chapéu de palha (fazenda/roça)
  boneAbertura?: boolean; // boné virado para trás mostrando a abertura da tira na testa, com o cabelo saindo
};

export type FiguranteProps = {
  look: FiguranteLook;
  positionX: number;
  positionY: number;
  scale?: number;
  facing?: 1 | -1;
  rotation?: number;
  opacity?: number;
  expression?: ZeExpression;
  pose?: ZePose;
  previousPose?: ZePose;
  poseTransition?: number;
  turn?: number; // giro parado: 0 frente, 1 = 3/4, 2 = perfil
  viseme?: Viseme; // formato da boca na fala (D13); com talking = abertura
  animation?: ZeAnimation;
  animationSpeed?: number;
  armOverride?: {left?: Partial<ArmPose>; right?: Partial<ArmPose>};
  held?: {left?: React.ReactNode; right?: React.ReactNode};
  heldSize?: {left?: number; right?: number};
  talking?: number; // 0..1 abertura da boca (falas curtas dos Causos, D13)
  seed?: number;
  shadow?: boolean;
  walkDistance?: number;
};

const resolve = (p: FiguranteProps, frame: number, fps: number, v4 = true) => {
  const rig = computeZeRig({pose: p.pose ?? 'standing', previousPose: p.previousPose, poseTransition: p.poseTransition, animation: p.animation ?? 'idle', frame, fps, speed: p.animationSpeed ?? 1, intensity: 1, seed: p.seed ?? 11, armOverride: p.armOverride, walkDistance: p.walkDistance !== undefined ? p.walkDistance / (p.scale ?? 1) : undefined, v4, turn: p.turn});
  const placement: Placement = {x: p.positionX, y: p.positionY, scale: p.scale ?? 1, facing: p.facing ?? 1, rotation: p.rotation ?? 0};
  return {rig, placement};
};

export const getFiguranteAnchors = (p: FiguranteProps, frame: number, fps: number) => {
  const {rig, placement} = resolve(p, frame, fps);
  const a = zeAnchors(rig);
  return {rightHandAnchor: toWorld(a.rightHandAnchor, placement), leftHandAnchor: toWorld(a.leftHandAnchor, placement), headAnchor: toWorld(a.headAnchor, placement)};
};

const Leg: React.FC<{leg: LegRig; s: 1 | -1; look: FiguranteLook}> = ({leg, s, look}) => {
  const d = `M${leg.hip.x},${leg.hip.y} L${leg.knee.x},${leg.knee.y} L${leg.ankle.x},${leg.ankle.y + 6}`;
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={64 + W * 2} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={look.saia ? look.pele : look.calca} strokeWidth={64} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} transform={`translate(${s * 15},0)`} fill="none" stroke={shade(look.saia ? look.pele : look.calca, 0.22)} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
      <g transform={`translate(${leg.ankle.x + s * 6},${leg.ankle.y}) rotate(${s * 5})`}>
        <path d="M-48,36 L50,36 Q58,36 56,22 Q52,-2 26,-6 L-28,-6 Q-56,-2 -56,22 Q-56,36 -48,36 Z" fill={look.sapato ?? K} stroke={K} strokeWidth={W} strokeLinejoin="round" />
        {look.sola ? (
          <g>
            {/* tênis: sola grossa + biqueira na cor da sola, cadarço */}
            <path d="M-55,22 L57,22 Q58,36 50,36 L-48,36 Q-57,36 -55,22 Z" fill={look.sola} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
            <path d="M-14,2 L6,-2 M-16,10 L8,6" stroke={look.sola} strokeWidth={5} strokeLinecap="round" />
          </g>
        ) : null}
      </g>
    </g>
  );
};

const Arm: React.FC<{arm: ArmRig; s: 1 | -1; look: FiguranteLook; held?: React.ReactNode; gripW?: number}> = ({arm, s, look, held, gripW}) => {
  const d = `M${arm.shoulder.x},${arm.shoulder.y} L${arm.elbow.x},${arm.elbow.y} L${arm.wrist.x},${arm.wrist.y}`;
  const handPos = add(arm.wrist, dir(arm.foreAngle, 12));
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={46 + W * 2} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={look.pele} strokeWidth={46} strokeLinejoin="round" strokeLinecap="round" />
      <SleeveFill arm={arm} color={look.camisa} s={s} long={look.social} />
      {look.social ? null : <ForearmOver arm={arm} skin={look.pele} width={46} />}
      {look.social ? <circle cx={arm.wrist.x} cy={arm.wrist.y} r={24} fill={PALETTE.branco} stroke={K} strokeWidth={W - 2} /> : null}
      {look.relogio && s < 0 ? (
        <g transform={`translate(${arm.wrist.x - Math.sin(arm.foreAngle * Math.PI / 180) * 18},${arm.wrist.y - Math.cos(arm.foreAngle * Math.PI / 180) * 18})`}>
          <circle r={20} fill="#F2C14E" stroke={K} strokeWidth={5} />
          <circle r={11} fill="#FFF6D6" stroke={K} strokeWidth={3} />
          <path d="M0,0 L0,-7 M0,0 L5,2" stroke={K} strokeWidth={2.5} strokeLinecap="round" />
        </g>
      ) : null}
      <g transform={`translate(${handPos.x},${handPos.y}) scale(${s},1)`}>
        <SkinHand shape={arm.hand} angle={arm.foreAngle * s} held={held ? <g transform={`scale(${s},1)`}>{held}</g> : undefined} skin={look.pele} gripW={gripW} />
      </g>
    </g>
  );
};

// mão do Zé com a pele do figurante (prop skin; antes era um <style> global que vazava entre personagens)
const SkinHand: React.FC<{shape: ArmPose['hand']; angle: number; held?: React.ReactNode; skin: string; gripW?: number}> = ({shape, angle, held, skin, gripW}) => (
  <Hand shape={shape} angle={angle} held={held} gripW={gripW} skin={skin} />
);

// estampa da blusa recortada no tronco (bolinhas, listras ou flores)
const Estampa: React.FC<{torso: string; tipo: 'bolinhas' | 'listras' | 'flores'; cor: string}> = ({torso, tipo, cor}) => {
  const id = React.useId().replace(/:/g, '');
  return (
    <g>
      <clipPath id={`es${id}`}><path d={torso} /></clipPath>
      <g clipPath={`url(#es${id})`} opacity={0.9}>
        {tipo === 'bolinhas' ? Array.from({length: 6}).map((_, r) => Array.from({length: 7}).map((__, c) => <circle key={`${r}${c}`} cx={-120 + c * 40 + (r % 2) * 20} cy={-330 + r * 34} r={8} fill={cor} />)) : null}
        {tipo === 'listras' ? Array.from({length: 7}).map((_, r) => <rect key={r} x={-130} y={-336 + r * 28} width={260} height={12} fill={cor} />) : null}
        {tipo === 'flores' ? Array.from({length: 4}).map((_, r) => Array.from({length: 4}).map((__, c) => (
          <g key={`${r}${c}`} transform={`translate(${-90 + c * 62 + (r % 2) * 30},${-312 + r * 46})`}>
            {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={Math.sin((a * Math.PI) / 180) * 9} r={7} fill={cor} />)}
            <circle r={5} fill="#F2B705" />
          </g>
        ))) : null}
      </g>
    </g>
  );
};

const Body: React.FC<{rig: ZeRig; look: FiguranteLook; facing?: number}> = ({rig: rig0, look, facing = 1}) => {
  const rig = {...rig0, faceTurn: Math.min(1, rig0.faceTurn)}; // o tronco já está de lado no 3/4
  const hem = ZE_DIM.hemY + rig.bodyY;
  return (
    <g transform={`translate(${rig.shakeX + rig.faceTurn * 12},${hem}) scale(${(1 + rig.chest * 0.04) * (1 - 0.14 * rig.faceTurn)},${1 + rig.breath * 0.012}) translate(0,${-ZE_DIM.hemY})`}>
      {look.saia ? <path d="M-104,-200 L104,-200 L130,-60 L-130,-60 Z" fill={look.calca} stroke={K} strokeWidth={W} strokeLinejoin="round" /> : null}
      <path d="M-56,-334 Q0,-342 56,-334 C92,-328 106,-306 106,-276 C108,-240 120,-210 116,-190 C112,-164 92,-154 66,-154 L-66,-154 C-92,-154 -112,-164 -116,-190 C-120,-210 -108,-240 -106,-276 C-106,-306 -92,-328 -56,-334 Z" fill={look.camisa} stroke={K} strokeWidth={W} strokeLinejoin="round" />
      {look.estampa ? <Estampa torso="M-56,-334 Q0,-342 56,-334 C92,-328 106,-306 106,-276 C108,-240 120,-210 116,-190 C112,-164 92,-154 66,-154 L-66,-154 C-92,-154 -112,-164 -116,-190 C-120,-210 -108,-240 -106,-276 C-106,-306 -92,-328 -56,-334 Z" tipo={look.estampa} cor={look.estampaCor ?? PALETTE.branco} /> : null}
      <BodyShade torso="M-56,-334 Q0,-342 56,-334 C92,-328 106,-306 106,-276 C108,-240 120,-210 116,-190 C112,-164 92,-154 66,-154 L-66,-154 C-92,-154 -112,-164 -116,-190 C-120,-210 -108,-240 -106,-276 C-106,-306 -92,-328 -56,-334 Z" color={look.camisa} />
      <path d="M-34,-337 Q0,-300 34,-337 Z" transform={`translate(${rig.faceTurn * 46},0) scale(${1 - 0.3 * rig.faceTurn},1)`} fill={look.pele} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
      {look.avental ? (
        <g transform={`translate(${rig.faceTurn * 36},0)`}>
          <path d="M-46,-300 L-32,-334 M46,-300 L32,-334" stroke={look.avental} strokeWidth={10} strokeLinecap="round" />
          <path d="M-62,-302 L62,-302 L80,-150 L-80,-150 Z" fill={look.avental} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
          <path d="M-100,-222 L100,-222" stroke={shade(look.avental, 0.2)} strokeWidth={9} />
          <path d="M-34,-206 L34,-206 L30,-170 L-30,-170 Z" fill={shade(look.avental, 0.08)} stroke={K} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-62,-296 L62,-296" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} />
        </g>
      ) : null}
      {look.cracha ? (
        <g transform={`translate(${52 + rig.faceTurn * 30},-262) rotate(-4)`}>
          <rect x={-36} y={-22} width={72} height={44} rx={6} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
          <rect x={-36} y={-22} width={72} height={12} rx={4} fill="#2A6FB0" />
          <text y={14} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={15} fill={K} transform={facing < 0 ? 'scale(-1,1)' : undefined}>{look.cracha}</text>
        </g>
      ) : null}
      {look.corrente ? (
        <g transform={`translate(${rig.faceTurn * 40},0)`}>
          {Array.from({length: 11}).map((_, i) => {
            const a = Math.PI * (0.08 + (i / 10) * 0.84);
            const x = Math.cos(a) * 46, y = -336 + Math.sin(a) * 40;
            return <ellipse key={i} cx={x} cy={y} rx={i % 2 ? 9 : 11} ry={i % 2 ? 11 : 8} transform={`rotate(${(a * 180) / Math.PI - 90} ${x} ${y})`} fill={look.corrente} stroke={K} strokeWidth={3.5} />;
          })}
        </g>
      ) : null}
      {look.social || look.gravataBorboleta ? (
        <g transform={`translate(${rig.faceTurn * 40},0)`}>
          <path d="M-40,-338 L-6,-300 L-26,-292 L-52,-326 Z M40,-338 L6,-300 L26,-292 L52,-326 Z" fill={PALETTE.branco} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
          {[-262, -226, -190].map((y) => <circle key={y} cx={0} cy={y} r={6} fill={PALETTE.branco} stroke={K} strokeWidth={2.5} />)}
          {look.gravataBorboleta ? <g transform="translate(0,-300)"><path d="M0,0 L-36,-18 L-36,18 Z M0,0 L36,-18 L36,18 Z" fill={look.gravataBorboleta} stroke={K} strokeWidth={4} strokeLinejoin="round" /><circle r={8} fill={look.gravataBorboleta} stroke={K} strokeWidth={3} /></g> : null}
        </g>
      ) : null}
    </g>
  );
};

// Cabelo em duas camadas: "back" (atrás do corpo inteiro, cai pelas costas) e frente (franja/topo).
// turn 0..1 = giro 3/4: o volume de trás vai para o lado de trás da cabeça; a risca da franja vai para a frente.
const Hair: React.FC<{look: FiguranteLook; back?: boolean; turn?: number}> = ({look, back, turn = 0}) => {
  const c = look.cabelo ?? '#3B2A1E';
  const c2 = c;
  const h = look.hair ?? 'curto';
  if (h === 'careca') return null;
  const sh = -turn * 34; // desloca o volume para trás no giro
  if (back) {
    if (h === 'longo') {
      // mecha que cai atrás dos ombros e termina arredondada um pouco abaixo deles
      return (
        <g transform={`translate(${sh},0)`}>
          {/* volume arredondado atrás da cabeça (sem quinas) + mecha que cai pelas costas */}
          <circle r={R + 6} fill={c} stroke={K} strokeWidth={W} />
          <path d={`M${-R - 6},0 C${-R - 14},70 ${-R - 6},${R + 70} ${-R + 40},${R + 120} Q0,${R + 150} ${R - 40},${R + 120} C${R + 6},${R + 70} ${R + 14},70 ${R + 6},0 Z`} fill={c} stroke={K} strokeWidth={W} strokeLinejoin="round" />
          <rect x={-R - 3} y={-10} width={2 * R + 6} height={30} fill={c} />
          <path d={`M${-R + 50},${R + 40} Q${-R + 60},${R + 90} ${-R + 80},${R + 118} M${R - 50},${R + 40} Q${R - 60},${R + 90} ${R - 80},${R + 118}`} fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" opacity={0.35} />
        </g>
      );
    }
    if (h === 'rabo_alto') return (
      // rabo de cavalo ALTO (Dona Raiz): sai do alto da cabeça, do lado esquerdo da tela, e cai em "S" até a altura do
      // ombro, com a ponta virada para dentro. No giro, o rabo vai para trás da cabeça.
      <g transform={`translate(${sh * 1.6},0)`}>
        <path d={`M${-R * 0.35},${-R * 0.92} C${-R - 40},${-R - 10} ${-R - 120},-40 ${-R - 70},70 C${-R - 50},120 ${-R - 70},${R + 40} ${-R - 20},${R + 46} C${-R + 10},${R + 50} ${-R + 14},${R + 18} ${-R - 6},${R + 12} C${-R - 30},${R} ${-R - 20},90 ${-R + 6},40 C${-R + 30},-10 ${-R * 0.4},${-R * 0.55} ${-R * 0.1},${-R * 0.7} Z`} fill={c} stroke={K} strokeWidth={W} strokeLinejoin="round" />
        <path d={`M${-R - 30},-30 C${-R - 70},20 ${-R - 50},80 ${-R - 40},${R}`} fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" opacity={0.3} />
        <path d={`M${-R - 6},0 C${-R - 30},50 ${-R - 26},100 ${-R - 10},${R + 10}`} fill="none" stroke={shade(c, 0.35)} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      </g>
    );
    if (h === 'rabo') return (
      <g transform={`translate(${sh},0)`}>
        <path d={`M${R - 30},-70 C${R + 70},-60 ${R + 80},30 ${R + 40},${R + 40} C${R + 30},${R + 70} ${R + 6},${R + 60} ${R + 10},${R + 20} C${R + 30},30 ${R + 10},-20 ${R - 40},-30 Z`} fill={c} stroke={K} strokeWidth={W} strokeLinejoin="round" />
        <ellipse cx={R - 6} cy={-48} rx={16} ry={22} transform={`rotate(-30 ${R - 6} -48)`} fill={look.prendedor ?? PALETTE.vermelho} stroke={K} strokeWidth={4} />
      </g>
    );
    if (h === 'cacheado') {
      // volume de cachos atrás da cabeça: nuvem que emoldura o rosto até a altura do queixo
      const cl = Array.from({length: 15}).map((_, i) => {
        const a = Math.PI * (0.78 + (i / 14) * 1.44);
        const lado = Math.cos(a) > 0 ? 1 - turn * 0.6 : 1;
        return {x: Math.cos(a) * (R + 22) * lado, y: Math.sin(a) * (R + 18) - 6, r: 52 + (i % 3) * 6};
      });
      return (
        <g transform={`translate(${sh * 1.1},0)`}>
          {cl.map((c2b, i) => <circle key={`o${i}`} cx={c2b.x} cy={c2b.y} r={c2b.r} fill={c} stroke={K} strokeWidth={W} />)}
          {cl.map((c2b, i) => <circle key={`f${i}`} cx={c2b.x} cy={c2b.y} r={c2b.r - W / 2} fill={c} />)}
          <circle r={R + 20} fill={c} />
          {cl.map((c2b, i) => <path key={`d${i}`} d={`M${c2b.x - 14},${c2b.y + 8} q14,-16 28,0`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.15} />)}
        </g>
      );
    }
    if (h === 'puffs') {
      // dois puffs de cachos no alto da cabeça (maria-chiquinha black), cada um uma nuvem de cachos
      return (
        <g transform={`translate(${sh},0)`}>
          {[-1, 1].map((d) => {
            const px = d * (R * 1.02) - turn * 20 * (d > 0 ? 1.6 : 0.6), py = -R * 0.92;
            const cl = Array.from({length: 9}).map((_, i) => {
              const a = (i / 9) * Math.PI * 2;
              return {x: px + Math.cos(a) * 54, y: py + Math.sin(a) * 50, r: 34 + (i % 3) * 6};
            });
            return (
              <g key={d}>
                {cl.map((q, i) => <circle key={`o${i}`} cx={q.x} cy={q.y} r={q.r} fill={c} stroke={K} strokeWidth={W} />)}
                {cl.map((q, i) => <circle key={`f${i}`} cx={q.x} cy={q.y} r={q.r - W / 2} fill={c} />)}
                <circle cx={px} cy={py} r={64} fill={c} />
                {cl.slice(0, 6).map((q, i) => <path key={`d${i}`} d={`M${q.x - 10},${q.y + 4} q10,-12 20,0`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.18} />)}
              </g>
            );
          })}
        </g>
      );
    }
    if (h === 'coque') return (
      <g transform={`translate(${sh * 0.8},0)`}>
        <circle cx={0} cy={-R - 34} r={54} fill={c} stroke={K} strokeWidth={W} />
        <path d={`M-30,${-R - 54} Q0,${-R - 74} 30,${-R - 54}`} fill="none" stroke={K} strokeWidth={3} opacity={0.35} />
        <rect x={-34} y={-R - 6} width={68} height={16} rx={8} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} />
      </g>
    );
    return null;
  }
  // base comum (v2): a calota do cabelo É o contorno da cabeça (raio R + 3) — nunca sobra pele no topo;
  // a linha do cabelo desce nas têmporas e faz uma franja suave; o giro 3/4 desloca a franja.
  const rr = R + 3;
  const ang = (-6 * Math.PI) / 180;
  const xL = -rr * Math.cos(ang), xR = rr * Math.cos(ang), yE = rr * Math.sin(ang);
  const fx = turn * 34;
  const hairline = `C${R - 16},-46 ${fx + 46},-78 ${fx},-80 C${fx - 46},-78 ${-R + 16},-46 ${xL},${yE}`;
  const cap = `M${xL},${yE} A${rr},${rr} 0 1 1 ${xR},${yE} ${hairline} Z`;
  if (h === 'rabo_alto') {
    // franja de lado (Dona Raiz): a risca fica à direita da tela e a franja varre a testa para a esquerda, descendo
    // sobre a têmpora; prendedor no alto, onde nasce o rabo.
    const capR = `M${xL},${yE} A${rr},${rr} 0 1 1 ${xR},${yE} C${R - 6},-60 ${fx + 70},-96 ${fx + 34},-104 C${fx - 10},-88 ${-R + 40},-70 ${xL + 6},${yE + 22} Z`;
    return (
      <g>
        <path d={capR} fill={c2} stroke={K} strokeWidth={W + 1} strokeLinejoin="round" />
        <path d={`M${fx + 30},-100 C${fx - 10},-84 ${-R + 50},-64 ${-R + 22},-26`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
        <path d={`M${fx + 40},-116 C${fx + 60},-130 ${fx + 70},-140 ${fx + 76},-150`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.3} />
        <path d={`M${-R + 30},-120 Q${-R + 60},-150 ${-10},-160`} fill="none" stroke={shade(c, 0.35)} strokeWidth={9} strokeLinecap="round" opacity={0.45} />
        <g transform={`translate(${-R * 0.66 - turn * 40},${-R * 0.74}) rotate(-55)`}>
          <ellipse rx={30} ry={17} fill={look.prendedor ?? PALETTE.amarelo} stroke={K} strokeWidth={W - 2} />
          <path d="M-14,-6 Q0,2 14,-6" fill="none" stroke={K} strokeWidth={2.5} opacity={0.4} />
        </g>
      </g>
    );
  }
  if (h === 'cacheado') {
    // no giro 3/4 (caminhada), os cachos do lado do rosto recuam e encolhem para não cobrir a face
    const curls = Array.from({length: 11}).map((_, i) => {
      const a2 = Math.PI * (1.12 + (i / 10) * 0.76);
      const x0 = Math.cos(a2) * (rr - 8), y0 = Math.sin(a2) * (rr - 8) - 4;
      const lado = Math.max(0, x0 / rr); // 0 = alto/trás, 1 = lado do rosto
      return {x: x0 - turn * lado * 60, y: y0 - turn * lado * 22, r: 30 * (1 - turn * lado * 0.45)};
    });
    return (
      <g transform={`translate(${-turn * 10},0)`}>
        {curls.map((c, i) => <circle key={`o${i}`} cx={c.x} cy={c.y} r={c.r} fill={c2} stroke={K} strokeWidth={W} />)}
        {curls.map((c, i) => <circle key={`f${i}`} cx={c.x} cy={c.y} r={c.r - W / 2} fill={c2} />)}
        <path d={cap} fill={c2} />
        <path d={`M${xR},${yE} ${hairline}`} fill="none" stroke={K} strokeWidth={W} strokeLinecap="round" />
        {curls.slice(2, 11).map((c, i) => <path key={`d${i}`} d={`M${c.x * 0.86 - 8},${c.y * 0.86 + 6} q8,-10 16,0`} fill="none" stroke={K} strokeWidth={3} opacity={0.35} />)}
      </g>
    );
  }
  const base = <path d={cap} fill={c2} stroke={K} strokeWidth={W + 1} strokeLinejoin="round" />;
  if (h === 'topete') return (
    <g>
      {base}
      {/* topete: a onda nasce da curva da cabeça (base em arco, sem degrau), sobe e cai para trás; brilho */}
      {(() => {
        const xa = fx - 92, xb = fx + 34;
        const ya = -Math.sqrt(rr * rr - xa * xa) + 6, yb = -Math.sqrt(rr * rr - xb * xb) + 6;
        return (
          <g>
            <path d={`M${xa},${ya} C${xa - 6},${ya - 80} ${fx + 70},${-R - 100} ${fx + 116},${-R - 34} C${fx + 86},${-R - 50} ${xb + 26},${yb - 46} ${xb},${yb} A${rr - 6},${rr - 6} 0 0 0 ${xa},${ya} Z`} fill={c2} stroke={K} strokeWidth={W} strokeLinejoin="round" />
            <path d={`M${xa + 2},${ya + 2} A${rr - 6},${rr - 6} 0 0 1 ${xb},${yb}`} fill="none" stroke={c2} strokeWidth={W + 3} />
            <path d={`M${fx - 44},${-R - 28} Q${fx + 6},${-R - 70} ${fx + 64},${-R - 54}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.25} />
          </g>
        );
      })()}
    </g>
  );
  if (h === 'puffs') return (
    <g>
      {base}
      {/* elásticos na base de cada puff (por cima da cabeça) */}
      {[-1, 1].map((d) => {
        const ang2 = Math.atan2(-0.92, d * 1.02);
        const ex = Math.cos(ang2) * (rr + 4) - turn * 14, ey = Math.sin(ang2) * (rr + 4);
        return (
          <g key={`el${d}`} transform={`translate(${ex},${ey}) rotate(${(ang2 * 180) / Math.PI + 90})`}>
            <rect x={-30} y={-11} width={60} height={22} rx={11} fill={look.elastico ?? '#F2B705'} stroke={K} strokeWidth={4} />
            <circle cx={0} cy={-2} r={11} fill={look.elastico ?? '#F2B705'} stroke={K} strokeWidth={3} />
          </g>
        );
      })}
      {/* risca no meio puxada para os dois lados + cachinhos nas têmporas */}
      <path d={`M${fx},${-rr + 6} L${fx},-84`} stroke={K} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      <path d={`M${fx - 8},-100 Q${fx - 60},-118 ${fx - 110},-92 M${fx + 8},-100 Q${fx + 60},-118 ${fx + 110},-92`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * (R - 14) + fx * 0.3},${-34})`}>
          <path d={`M0,0 q${d * 14},10 0,22 q${-d * 12},10 0,20`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />
          <path d={`M0,0 q${d * 14},10 0,22 q${-d * 12},10 0,20`} fill="none" stroke={K} strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
        </g>
      ))}
    </g>
  );
  if (h === 'curto' || h === 'rabo' || h === 'coque') return (
    <g>
      {base}
      <path d={`M${fx - 20},-82 Q${fx - 6},-108 ${fx + 18},-118`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
    </g>
  );
  if (h === 'longo') {
    // topo = o próprio contorno da cabeça (raio R + 2): encaixa perfeitamente; risca de lado; a linha do cabelo
    // desce nas laterais emoldurando o rosto
    const rr = R + 2;
    const ang = (12 * Math.PI) / 180; // pontas da linha do cabelo um pouco abaixo do meio da cabeça
    const xL = -rr * Math.cos(ang), xR = rr * Math.cos(ang), yE = rr * Math.sin(ang);
    const part = -26 + turn * 40;
    return (
      <g>
        <path d={`M${xL},${yE} A${rr},${rr} 0 1 1 ${xR},${yE} C${R - 24},-10 ${part + 70},-80 ${part},-88 C${part - 60},-74 ${-R + 22},-20 ${xL},${yE} Z`} fill={c} stroke={K} strokeWidth={W + 1} strokeLinejoin="round" />
        <path d={`M${part},${-rr + 4} Q${part + 8},-118 ${part},-88`} fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" opacity={0.45} />
      </g>
    );
  }
  return <path d={`M${-R - 4},-10 C${-R - 10},${-R - 20} ${R + 10},${-R - 20} ${R + 4},-10 C${R - 10},-60 ${R - 60},-86 0,-90 C${-R + 60},-86 ${-R + 10},-60 ${-R - 4},-10 Z`} fill={c} stroke={K} strokeWidth={W + 1} strokeLinejoin="round" />;
};

// boca falando por visema: A (aberta), E (larga), O (redonda), U (biquinho), M (lábios fechados), F (dente no lábio)
const BocaFala: React.FC<{v: Viseme; amp: number}> = ({v, amp}) => {
  const a = Math.max(0, Math.min(1, amp));
  const IN = '#580101', TG = '#E5484D';
  switch (v) {
    case 'M':
      return <path d="M-24,76 Q0,82 24,76" fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" />;
    case 'F':
      return (
        <g>
          <path d="M-26,72 Q0,66 26,72 Q24,90 0,92 Q-24,90 -26,72 Z" fill={IN} stroke={K} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-20,72 L20,72 L18,82 L-18,82 Z" fill={PALETTE.branco} />
        </g>
      );
    case 'O':
      return (
        <g>
          <ellipse cx={0} cy={78} rx={18} ry={14 + 12 * a} fill={IN} stroke={K} strokeWidth={6} />
          <ellipse cx={0} cy={86 + 6 * a} rx={9} ry={5} fill={TG} />
        </g>
      );
    case 'U':
      return <ellipse cx={0} cy={78} rx={12} ry={11 + 5 * a} fill={IN} stroke={K} strokeWidth={6} />;
    case 'E':
      return (
        <g>
          <path d={`M-36,72 Q0,66 36,72 Q30,${84 + 12 * a} 0,${86 + 12 * a} Q-30,${84 + 12 * a} -36,72 Z`} fill={IN} stroke={K} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-30,72 Q0,67 30,72 L28,79 Q0,75 -28,79 Z" fill={PALETTE.branco} />
        </g>
      );
    default: // A
      return (
        <g>
          <path d={`M-28,68 Q0,62 28,68 Q26,${92 + 22 * a} 0,${96 + 22 * a} Q-26,${92 + 22 * a} -28,68 Z`} fill={IN} stroke={K} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-24,68 Q0,63 24,68 L22,75 Q0,71 -22,75 Z" fill={PALETTE.branco} />
          <ellipse cx={0} cy={86 + 18 * a} rx={14} ry={6} fill={TG} />
        </g>
      );
  }
};

export const Figurante: React.FC<FiguranteProps> = (p) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {v4} = useContext(MotionContext);
  const {rig, placement} = resolve(p, frame, fps, v4);
  const prev = v4 ? resolve(p, Math.max(0, frame - Math.max(2, Math.round(fps / 15))), fps, v4).rig : rig;
  const walkDrag = v4 && (p.animation ?? 'idle') === 'walk' ? -8 : 0;
  const lag = {x: Math.max(-22, Math.min(22, -(rig.headCenter.x - prev.headCenter.x) * 1.8 + walkDrag)), y: Math.max(-22, Math.min(22, -(rig.headCenter.y - prev.headCenter.y) * 1.8))};
  const face = ZE_EXPRESSIONS[p.expression ?? 'neutral'];
  const blink = (p.animation ?? 'idle') !== 'none' && isBlinking(frame, fps, p.seed ?? 11);
  const t = frame / fps;
  const look = p.look;
  const s = placement.scale;
  const talk = p.talking ?? 0;
  const ft = rig.faceTurn, t1 = Math.min(1, ft), t2 = Math.max(0, ft - 1); // 0 frente → 1 (3/4) → 2 (perfil)
  const lookX = face.look.x + (0.65 - face.look.x) * t1 + rig.gaze.x;
  const at = (cx: number, sx: number) => `translate(${cx},0) scale(${sx},1) translate(${-cx},0)`;
  const earX = -R + 6 + t2 * R * 0.72;
  const clipId = `fig-rosto-${p.seed ?? 11}`;
  const lookY = face.look.y + rig.gaze.y;
  return (
    <g transform={`translate(${placement.x},${placement.y}) rotate(${placement.rotation}) scale(${s * placement.facing},${s})`} opacity={p.opacity ?? 1}>
      {p.shadow !== false ? <ellipse cx={0} cy={2} rx={120} ry={17} fill={K} opacity={0.18} /> : null}
      <g transform={rig.lean ? `rotate(${rig.lean})` : undefined}>
      {/* braço de trás: contorno da manga ANTES do braço (senão a manga comprida cobre o braço de preto) */}
      {rig.arms.left.behind ? <SleeveOutline arm={rig.arms.left} long={look.social} /> : null}
      {rig.arms.right.behind ? <SleeveOutline arm={rig.arms.right} long={look.social} /> : null}
      {rig.arms.left.behind ? <Arm arm={rig.arms.left} s={-1} look={look} held={p.held?.left} gripW={p.heldSize?.left} /> : null}
      {rig.arms.right.behind ? <Arm arm={rig.arms.right} s={1} look={look} held={p.held?.right} gripW={p.heldSize?.right} /> : null}
      <Pelvis rig={rig} layer="outline" width={68} />
      <Leg leg={rig.legs.left} s={-1} look={look} />
      <Leg leg={rig.legs.right} s={1} look={look} />
      <Pelvis rig={rig} layer="fill" width={68} color={look.saia ? look.calca : look.calca} />
      <g transform={`translate(${rig.headCenter.x},${rig.headCenter.y}) rotate(${rig.headTilt + face.headTilt},0,${R})`}><g transform={`translate(${lag.x * 0.5},${lag.y * 0.6})`}><Hair look={look} back turn={t1 + t2 * 0.4} /></g></g>
      {look.capa ? (
        <g transform={`translate(${rig.shakeX},${ZE_DIM.hemY + rig.bodyY}) translate(0,${-ZE_DIM.hemY})`}>
          <path d="M-112,-332 Q0,-350 112,-332 L196,-30 Q0,0 -196,-30 Z" fill={look.capa} stroke={K} strokeWidth={W} strokeLinejoin="round" />
          <path d="M-188,-40 Q0,-12 188,-40 L196,-30 Q0,0 -196,-30 Z" fill="#C0392B" />
          <path d="M150,-300 Q176,-180 186,-50" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.18} fill="none" />
          <path d="M-62,-336 L-118,-396 L-30,-344 Z M62,-336 L118,-396 L30,-344 Z" fill="#C0392B" stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
        </g>
      ) : null}
      {!rig.arms.left.behind ? <SleeveOutline arm={rig.arms.left} long={look.social} /> : null}
      {!rig.arms.right.behind ? <SleeveOutline arm={rig.arms.right} long={look.social} /> : null}
      <Body rig={rig} look={look} facing={placement.facing} />
      <g transform={`translate(${rig.headCenter.x},${rig.headCenter.y}) rotate(${rig.headTilt + face.headTilt},0,${R})`}>
        <circle r={R} fill={look.pele} stroke={K} strokeWidth={W + 2} />
        <HeadShade r={R} skin={look.pele} turn={ft} />
        <circle r={R} fill="none" stroke={K} strokeWidth={W + 2} />
        {ft > 0.05 ? (
          // orelha: no 3/4 aparece na borda de trás; no perfil vem para o meio da cabeça
          <g opacity={Math.min(1, Math.max(0, ft - 0.35) * 2)} transform={`translate(${earX},18)`}>
            <ellipse rx={20 + t2 * 6} ry={30 + t2 * 4} fill={look.pele} stroke={K} strokeWidth={W - 1} />
            <path d="M-4,-14 Q8,0 -4,14" fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" />
          </g>
        ) : null}
        <clipPath id={clipId}><circle r={R - 2} /></clipPath>
        <g clipPath={`url(#${clipId})`}>
        <g transform={`translate(${lookX * 10 + t1 * 52 - t2 * 8},${face.look.y * 6}) scale(${1 - 0.2 * t1},1)`}>
          <g transform={`translate(${t2 * 30},0) ${at(-50, Math.max(0.05, 1 - 0.7 * t2))}`} opacity={Math.max(0, 1 - t2 * 1.6)}>
            <Brow s={-1} inner={face.brows.inner} outer={face.brows.outer} />
            <Eye type={face.eyes} cx={-50} s={-1} look={{x: lookX, y: lookY}} blink={blink} skin={look.pele} />
            {look.cilios && !blink ? <path d="M-76,-12 l-13,-9 M-80,-1 l-14,-3" fill="none" stroke={K} strokeWidth={4.5} strokeLinecap="round" /> : null}
          </g>
          <g transform={`translate(${-t2 * 22},0) ${at(50, 1 - 0.3 * t2)}`}>
            <Brow s={1} inner={face.brows.inner} outer={face.brows.outer} />
            <Eye type={face.eyes} cx={50} s={1} look={{x: lookX, y: lookY}} blink={blink} skin={look.pele} />
            {look.cilios && !blink ? <path d="M76,-12 l13,-9 M80,-1 l14,-3" fill="none" stroke={K} strokeWidth={4.5} strokeLinecap="round" /> : null}
          </g>
          <Blush skin={look.pele} perfil={t2} />
          <g transform={`translate(${t2 * 30},0) ${at(0, 1 - 0.3 * t2)}`}>
          {talk > 0.05 || (p.viseme && p.viseme !== 'rest') ? <BocaFala v={p.viseme ?? 'A'} amp={Math.max(talk, p.viseme && p.viseme !== 'rest' ? 0.5 : 0)} /> : <Mouth type={face.mouth} />}
          {look.bigode ? <path d="M0,50 Q-26,34 -54,46 Q-62,58 -48,64 Q-22,62 0,56 Q22,62 48,64 Q62,58 54,46 Q26,34 0,50 Z" fill={look.bigode} stroke={K} strokeWidth={4} strokeLinejoin="round" /> : null}
          </g>
          {look.oculos ? (
            <g fill="none" stroke={K} strokeWidth={6}>
              <circle cx={-50 + t2 * 30} cy={12} r={34} transform={at(-50 + t2 * 30, Math.max(0.05, 1 - 0.7 * t2))} opacity={Math.max(0, 1 - t2 * 1.6)} />
              <circle cx={50 - t2 * 22} cy={12} r={34 + t2 * 6} transform={at(50 - t2 * 22, 1 - 0.18 * t2)} />
              <path d={`M${-16 + t2 * 20},10 L${16 - t2 * 22},10`} opacity={Math.max(0, 1 - t2 * 1.6)} />
              {t2 > 0.3 ? <path d={`M${50 - t2 * 22 - (34 + t2 * 6) * (1 - 0.18 * t2)},8 L${earX + 10},14`} opacity={Math.min(1, (t2 - 0.3) * 2)} /> : null}
            </g>
          ) : null}
          {look.oculosEscuros ? (
            <g>
              <path d="M-96,-10 Q-50,-16 -12,-8 Q-14,44 -54,44 Q-92,40 -96,-10 Z" transform={`translate(${t2 * 30},0) ${at(-50, Math.max(0.05, 1 - 0.7 * t2))}`} opacity={Math.max(0, 1 - t2 * 1.6)} fill="#1B1B1B" stroke={K} strokeWidth={5} />
              <g transform={`translate(${-t2 * 22},0) ${at(50, 1 - 0.3 * t2)}`}><path d="M96,-10 Q50,-16 12,-8 Q14,44 54,44 Q92,40 96,-10 Z" fill="#1B1B1B" stroke={K} strokeWidth={5} /><path d="M30,2 L54,-4" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} /></g>
              <path d="M-12,-6 L12,-6" stroke={K} strokeWidth={6} opacity={Math.max(0, 1 - t2 * 1.6)} />
            </g>
          ) : null}
        </g>
        </g>
        <Hair look={look} turn={t1 + t2 * 0.4} />
        {look.faixa ? (() => {
          // faixa acompanha o giro: a ponta do lado do rosto sobe e recua
          const tr = t1;
          const d = `M${-R + 8 - tr * 10},${-62 - tr * 10} Q${-tr * 30},${-R - 40} ${(R - 8) * (1 - tr * 0.35)},${-62 - tr * 40}`;
          return (
            <g>
              <path d={d} fill="none" stroke={look.faixa} strokeWidth={26} strokeLinecap="round" />
              <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.35} transform="translate(0,-6)" />
            </g>
          );
        })() : null}
        {look.brincos ? [-1, 1].map((d) => {
          // no giro, o brinco da frente some atrás do rosto e o de trás vai para a orelha visível
          const tr = t1;
          const cx = d < 0 ? -(R - 4) + tr * R * 0.42 + t2 * (earX + R - 4 - R * 0.42) : R - 4;
          const op = d < 0 ? 1 : Math.max(0, 1 - tr * 3);
          if (op <= 0) return null;
          return look.brincoTipo === 'bolinha'
            ? <circle key={d} cx={cx + lag.x * 0.2} cy={36} r={11} fill={look.brincos} stroke={K} strokeWidth={4} opacity={op} />
            : <circle key={d} cx={cx + lag.x * 0.7} cy={44 + Math.abs(lag.y) * 0.3} r={18} fill="none" stroke={look.brincos} strokeWidth={6} opacity={op} />;
        }) : null}
        {look.cartola ? (
          // cartola apoiada no alto da cabeça (aba encaixada na curva do crânio), levemente inclinada
          <g transform="translate(4,-118) rotate(-6)">
            <path d="M-136,6 Q0,-40 136,6 Q0,40 -136,6 Z" fill={look.cartola} stroke={K} strokeWidth={W} strokeLinejoin="round" />
            <path d="M-84,0 L-92,-196 Q0,-214 92,-196 L84,0 Q0,18 -84,0 Z" fill={look.cartola} stroke={K} strokeWidth={W} strokeLinejoin="round" />
            <path d="M-85,-26 Q0,-10 85,-26 L87,-66 Q0,-50 -87,-66 Z" fill="#C0392B" stroke={K} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-56,-180 L-52,-90" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.3} />
            <ellipse cx={0} cy={-198} rx={92} ry={16} fill={shade(look.cartola, -0.18)} stroke={K} strokeWidth={W - 2} />
            <path d="M-120,10 Q0,30 120,10" fill="none" stroke={shade(look.cartola, -0.25)} strokeWidth={5} strokeLinecap="round" />
          </g>
        ) : null}
        {look.bone ? (
          <g>
            {/* copa seguindo o crânio (arco de raio R+5): cobre todo o cabelo do topo */}
            <path d={`M${-R - 5},-30 A${R + 5},${R + 5} 0 0 1 ${R + 5},-30 Q0,-52 ${-R - 5},-30 Z`} fill={look.bone} stroke={K} strokeWidth={W + 1} strokeLinejoin="round" />
            <path d={`M${-R + 30},-44 Q${-R - 70},-70 ${-R - 96},-28 Q${-R - 40},-18 ${-R + 30},-28 Z`} fill={look.bone} stroke={K} strokeWidth={W} strokeLinejoin="round" />
            <circle cx={0} cy={-R - 10} r={12} fill={look.bone} stroke={K} strokeWidth={W - 1} />
            {look.boneAbertura ? (
              // boné virado: a abertura da tira aparece na testa, com o cabelo saindo por ela
              <g transform={`translate(${t1 * 30},0)`}>
                {/* abertura em arco logo acima da testa, com o topete saindo por ela */}
                <path d="M-40,-40 Q-42,-88 0,-90 Q42,-88 40,-40 Q0,-50 -40,-40 Z" fill={look.cabelo ?? K} stroke={K} strokeWidth={W - 2} strokeLinejoin="round" />
                <path d="M-30,-44 l6,-26 l9,20 l8,-30 l9,28 l9,-24 l8,30" fill={look.cabelo ?? K} stroke={K} strokeWidth={3} strokeLinejoin="round" />
                <path d="M-48,-100 Q0,-114 48,-100 L46,-86 Q0,-100 -46,-86 Z" fill={shade(look.bone ?? '#D62828', -0.12)} stroke={K} strokeWidth={W - 3} strokeLinejoin="round" />
                {[-27, -9, 9, 27].map((x) => <circle key={x} cx={x} cy={-97} r={3.5} fill={K} />)}
              </g>
            ) : null}
          </g>
        ) : null}
        {look.peruca ? (
          <g>
            {[-1, 1].map((d) => (
              <g key={d}>
                {/* ao virar (3/4 e perfil) os rolinhos do lado do rosto somem atrás da cabeça, sem cobrir os olhos (correção do criador 02/12) */}
                {[0, 1].map((k) => <ellipse key={k} cx={d * (R + 6)} cy={-6 + k * 52} rx={34} ry={26} fill={look.peruca} stroke={K} strokeWidth={W - 2} opacity={d > 0 ? Math.max(0, 1 - t1 * 2.5) : 1} />)}
              </g>
            ))}
          </g>
        ) : null}
        {look.tricornio ? (
          <g transform="translate(0,-172)">
            {/* copa */}
            <path d="M-110,10 Q-100,-110 0,-118 Q100,-110 110,10 Z" fill={look.tricornio} stroke={K} strokeWidth={W} strokeLinejoin="round" />
            {/* aba dobrada em três pontas (vista de frente: ponta no meio, duas nas laterais) */}
            <path d="M-200,-30 Q-120,40 0,24 Q120,40 200,-30 L170,40 Q80,70 0,90 Q-80,70 -170,40 Z" fill={look.tricornio} stroke={K} strokeWidth={W} strokeLinejoin="round" />
            <path d="M-170,40 Q-80,70 0,90 Q80,70 170,40" fill="none" stroke="#F2C14E" strokeWidth={8} />
            <path d="M-60,-80 Q-40,-100 -10,-104" fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.2} strokeLinecap="round" />
          </g>
        ) : null}
        {look.chapeuAba ? (
          <g transform="translate(0,-120)">
            <ellipse cx={0} cy={20} rx={170} ry={30} fill={look.chapeuAba} stroke={K} strokeWidth={W} />
            <path d="M-90,22 L-80,-100 Q0,-120 80,-100 L90,22 Z" fill={look.chapeuAba} stroke={K} strokeWidth={W} strokeLinejoin="round" />
            <path d="M-86,-6 L86,-6" stroke="#2B2B2E" strokeWidth={16} />
          </g>
        ) : null}
        {look.chapeuPalha ? <ChapeuPalha turn={t1} /> : null}
        {look.gorro ? <g transform="translate(0,-24)"><TocaNatal t={t} turn={t1} cor={look.gorro} /></g> : null}
        <Effects effects={face.effects} t={t} turn={ft} />
      </g>
      {!rig.arms.left.behind ? <Arm arm={rig.arms.left} s={-1} look={look} held={p.held?.left} gripW={p.heldSize?.left} /> : null}
      {!rig.arms.right.behind ? <Arm arm={rig.arms.right} s={1} look={look} held={p.held?.right} gripW={p.heldSize?.right} /> : null}
      </g>
    </g>
  );
};

// Elenco fixo de figurantes (para reaparecerem iguais entre episódios)
export const ELENCO = {
  vendedora: {pele: '#C98B5E', camisa: PALETTE.verde, calca: '#243B53', cabelo: '#2A1A12', hair: 'coque', gorro: PALETTE.vermelho} as FiguranteLook,
  clienteSacolas: {pele: '#F2C9A0', camisa: PALETTE.roxo, calca: '#3A4A63', cabelo: '#7A4A20', hair: 'longo'} as FiguranteLook,
  clienteApressado: {pele: '#8D5A3B', camisa: PALETTE.azulClaro, calca: '#2A2A2A', cabelo: '#161616', hair: 'cacheado'} as FiguranteLook,
  senhora: {pele: '#F5D7B8', camisa: '#E8A0B4', calca: '#6E4BB0', cabelo: '#D9D9D9', hair: 'coque', oculos: true, saia: true} as FiguranteLook,
};
