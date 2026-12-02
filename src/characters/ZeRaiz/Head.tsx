// Cabeça de Zé Raiz: rosto, boné, óculos e efeitos emocionais (3.2, 3.15).
// Coordenadas relativas ao centro da cabeça (raio 145).
import React from 'react';
import {CHARACTER_COLORS, OUTLINE, PALETTE, FONTS, fontFamily} from '../../config/brand';
import {ZE_DIM} from './rig';
import {HeadShade, Blush} from '../style/Shading';
import type {Effect, EyeType, FaceDef, MouthType} from './expressions';

const C = CHARACTER_COLORS.ze_raiz;
const K = PALETTE.preto;
const W = OUTLINE.personagem;
const R = ZE_DIM.headR;
const MOUTH_IN = '#580101'; // variação (D1)
const IRIS = '#6B4226'; // íris castanha (estilo v3)
const TEAR = PALETTE.azulClaro;
const CAP_SEAM = '#0F6A41'; // variação escura do verde, só para as costuras

// skin: cor da pálpebra = cor da pele de QUEM pisca (antes era sempre a do Zé e aparecia como um quadrado em outras peles)
export const Eye: React.FC<{type: EyeType; cx: number; s: 1 | -1; look: {x: number; y: number}; blink: boolean; skin?: string}> = ({type, cx, s, look, blink, skin = C.pele}) => {
  const cy = 12;
  if (blink && type !== 'closed_happy' && type !== 'closed_relaxed') {
    return <path d={`M${cx - 24},${cy} L${cx + 24},${cy}`} stroke={K} strokeWidth={7} strokeLinecap="round" />;
  }
  if (type === 'closed_happy') return (
    <g>
      <path d={`M${cx - 26},${cy + 8} Q${cx},${cy - 20} ${cx + 26},${cy + 8}`} fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" />
      {/* bochecha empurrando o olho (sorriso de verdade) */}
      <path d={`M${cx - 18},${cy + 24} Q${cx},${cy + 16} ${cx + 18},${cy + 24}`} fill="none" stroke={K} strokeWidth={3.5} strokeLinecap="round" opacity={0.45} />
    </g>
  );
  if (type === 'closed_relaxed') return <path d={`M${cx - 22},${cy} Q${cx},${cy + 14} ${cx + 22},${cy}`} fill="none" stroke={K} strokeWidth={7} strokeLinecap="round" />;
  const r = type === 'wide' ? 37 : 31; // v3: olhos maiores
  const pr = type === 'wide' ? 9 : 12.5;
  const px = cx + look.x * (r - pr - 4);
  const py = cy + look.y * (r - pr - 4);
  let lid: React.ReactNode = null;
  if (type === 'half') lid = <path d={`M${cx - r - 2},${cy} A${r + 2},${r + 2} 0 0 1 ${cx + r + 2},${cy} Z`} fill={skin} stroke={K} strokeWidth={5} strokeLinejoin="round" />;
  // raiva: pálpebra inclinada descendo para o centro; tristeza: descendo para fora
  if (type === 'angry') lid = <path d={`M${cx - s * (r + 4)},${cy - r - 4} L${cx + s * (r + 4)},${cy - r - 4} L${cx + s * (r + 4)},${cy - 2} L${cx - s * (r + 4)},${cy - r + 6} Z`} fill={skin} />;
  if (type === 'sad') lid = <path d={`M${cx - s * (r + 4)},${cy - r - 4} L${cx + s * (r + 4)},${cy - r - 4} L${cx + s * (r + 4)},${cy - r + 8} L${cx - s * (r + 4)},${cy - 4} Z`} fill={skin} />;
  // olho v3: íris colorida, pupila, 2 brilhos, sombra da pálpebra no branco e linha superior mais grossa
  const ir = pr * 1.5;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PALETTE.branco} stroke={K} strokeWidth={6} />
      <path d={`M${cx - r + 4},${cy - r * 0.35} Q${cx},${cy - r * 0.95} ${cx + r - 4},${cy - r * 0.35} Q${cx},${cy - r * 0.62} ${cx - r + 4},${cy - r * 0.35} Z`} fill="#DCE3EE" />
      {/* íris com anel escuro, miolo mais claro e raios; pupila; brilho grande + brilho pequeno */}
      <circle cx={px} cy={py} r={Math.min(ir, r - 5)} fill="#3E2716" />
      <circle cx={px} cy={py} r={Math.min(ir, r - 5) * 0.82} fill={IRIS} />
      <circle cx={px} cy={py + Math.min(ir, r - 5) * 0.25} r={Math.min(ir, r - 5) * 0.5} fill="#9C6A3E" opacity={0.7} />
      {Array.from({length: 8}).map((_, i) => {
        const a = (i / 8) * Math.PI * 2, ri = Math.min(ir, r - 5);
        return <path key={i} d={`M${px + Math.cos(a) * pr},${py + Math.sin(a) * pr} L${px + Math.cos(a) * ri * 0.78},${py + Math.sin(a) * ri * 0.78}`} stroke="#4A2C16" strokeWidth={1.6} opacity={0.55} />;
      })}
      <circle cx={px} cy={py} r={pr * 0.92} fill={K} />
      <ellipse cx={px + pr * 0.6} cy={py - pr * 0.62} rx={pr * 0.5} ry={pr * 0.42} fill={PALETTE.branco} transform={`rotate(-25 ${px + pr * 0.6} ${py - pr * 0.62})`} />
      <circle cx={px - pr * 0.6} cy={py + pr * 0.6} r={pr * 0.22} fill={PALETTE.branco} opacity={0.9} />
      {/* sombra suave no branco do olho, embaixo */}
      <path d={`M${cx - r + 6},${cy + r * 0.45} Q${cx},${cy + r * 1.05} ${cx + r - 6},${cy + r * 0.45}`} fill="none" stroke="#C9D3E0" strokeWidth={4} opacity={0.8} />
      {type === 'wide' ? <path d={`M${cx - r * 0.7},${cy + r + 10} Q${cx},${cy + r + 18} ${cx + r * 0.7},${cy + r + 10}`} fill="none" stroke={K} strokeWidth={3.5} strokeLinecap="round" opacity={0.5} /> : null}
      {/* linha superior mais grossa, SEM o tracinho de cílio no canto (pedido do criador) */}
      <path d={`M${cx - r - 1},${cy - 2} A${r + 1},${r + 1} 0 0 1 ${cx + r + 1},${cy - 2}`} fill="none" stroke={K} strokeWidth={7} strokeLinecap="round" />
      {type === 'sparkle' ? <path d={`M${px},${py - 9} L${px + 3},${py - 3} L${px + 9},${py} L${px + 3},${py + 3} L${px},${py + 9} L${px - 3},${py + 3} L${px - 9},${py} L${px - 3},${py - 3}Z`} fill={PALETTE.amarelo} /> : null}
      {lid}
      {type === 'angry' || type === 'sad' ? <circle cx={cx} cy={cy} r={r} fill="none" stroke={K} strokeWidth={6} /> : null}
    </g>
  );
};

export const Brow: React.FC<{s: 1 | -1; inner: number; outer: number; wave?: boolean; width?: number}> = ({s, inner, outer, wave, width = 13}) => {
  const y = -40;
  const ox = s * 78, ix = s * 24;
  const d = wave
    ? `M${ox},${y + outer} q${-s * 14},${-10} ${-s * 27},0 q${-s * 13},${10} ${-s * 27},${inner - outer}`
    : `M${ox},${y + outer} Q${(ox + ix) / 2},${y + (inner + outer) / 2 - 8} ${ix},${y + inner}`;
  if (wave) return <path d={d} fill="none" stroke={K} strokeWidth={width} strokeLinecap="round" />;
  // v3: sobrancelha cheia, grossa perto do nariz e fina na ponta
  const mx = (ox + ix) / 2, my = y + (inner + outer) / 2 - 8;
  const th = width * 0.95;
  const shape = `M${ox},${y + outer} Q${mx},${my - th * 0.55} ${ix},${y + inner - th * 0.7} Q${ix - s * 6},${y + inner} ${ix},${y + inner + th * 0.7} Q${mx},${my + th * 0.6} ${ox},${y + outer} Z`;
  return <path d={shape} fill={K} stroke={K} strokeWidth={3} strokeLinejoin="round" />;
};

export const Mouth: React.FC<{type: MouthType}> = ({type}) => {
  const sw = 8;
  switch (type) {
    case 'grin':
      // sorriso aberto v3.1: céu da boca escuro, dentes de cima com separações, dentes de baixo, língua com brilho,
      // lábio inferior com brilho e covinhas
      return (
        <g>
          <clipPath id="boca-grin"><path d="M-58,50 Q0,60 58,50 Q50,120 0,120 Q-50,120 -58,50 Z" /></clipPath>
          <path d="M-58,50 Q0,60 58,50 Q50,120 0,120 Q-50,120 -58,50 Z" fill={MOUTH_IN} />
          <g clipPath="url(#boca-grin)">
            <ellipse cx={0} cy={82} rx={40} ry={18} fill="#2A0000" opacity={0.6} />
            <path d="M-60,48 Q0,60 60,48 L60,72 Q0,82 -60,72 Z" fill={PALETTE.branco} />
            {[-30, -10, 10, 30].map((x) => <path key={x} d={`M${x},60 L${x},${74 - Math.abs(x) * 0.08}`} stroke="#C9CED6" strokeWidth={2.5} />)}
            <path d="M-40,122 Q0,104 40,122 L40,130 L-40,130 Z" fill={PALETTE.branco} />
            <path d="M-30,118 Q0,86 30,118 Q0,128 -30,118 Z" fill="#E5484D" />
            <path d="M-6,100 Q0,108 6,100" fill="none" stroke="#B3122E" strokeWidth={3} />
            <ellipse cx={-12} cy={100} rx={8} ry={4} fill="#FFFFFF" opacity={0.35} />
          </g>
          <path d="M-58,50 Q0,60 58,50 Q50,120 0,120 Q-50,120 -58,50 Z" fill="none" stroke={K} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-22,128 Q0,134 22,128" fill="none" stroke={K} strokeWidth={3.5} strokeLinecap="round" opacity={0.35} />
          <path d="M-66,44 q-8,8 -2,16 M66,44 q8,8 2,16" fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case 'smile':
      return (
        <g>
          <path d="M-36,60 Q0,90 36,60" fill="none" stroke={K} strokeWidth={sw} strokeLinecap="round" />
          <path d="M-42,54 q-6,6 -1,12 M42,54 q6,6 1,12" fill="none" stroke={K} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      );
    case 'frown':
      return (
        <g>
          <path d="M-30,88 Q0,62 30,88" fill="none" stroke={K} strokeWidth={sw} strokeLinecap="round" />
          <path d="M-12,104 Q0,108 12,104" fill="none" stroke={K} strokeWidth={3.5} strokeLinecap="round" opacity={0.4} />
        </g>
      );
    case 'o':
      return (
        <g>
          <ellipse cx={0} cy={78} rx={18} ry={24} fill={MOUTH_IN} stroke={K} strokeWidth={6} />
          <ellipse cx={0} cy={70} rx={11} ry={10} fill="#2A0000" opacity={0.6} />
          <ellipse cx={0} cy={90} rx={10} ry={7} fill="#E5484D" />
          <path d="M-8,58 Q0,55 8,58" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.4} strokeLinecap="round" />
        </g>
      );
    case 'clenched':
      return (
        <g>
          <rect x={-46} y={56} width={92} height={38} rx={12} fill={PALETTE.branco} stroke={K} strokeWidth={6} />
          <path d="M-46,75 L46,75 M-23,56 L-23,94 M0,56 L0,94 M23,56 L23,94" stroke={K} strokeWidth={4} />
        </g>
      );
    case 'scream':
      // grito v3.1: boca grande trêmula, garganta escura, úvula, dentes de cima e de baixo, língua com brilho
      return (
        <g>
          <clipPath id="boca-grito"><path d="M-54,58 q13,-12 27,0 q13,12 27,0 q13,-12 27,0 q13,12 27,0 L48,118 Q0,134 -48,118 Z" /></clipPath>
          <path d="M-54,58 q13,-12 27,0 q13,12 27,0 q13,-12 27,0 q13,12 27,0 L48,118 Q0,134 -48,118 Z" fill={MOUTH_IN} />
          <g clipPath="url(#boca-grito)">
            <ellipse cx={0} cy={84} rx={34} ry={22} fill="#1A0000" />
            <path d="M-6,62 Q0,84 6,62 Z" fill="#B3122E" />
            <circle cx={0} cy={80} r={6} fill="#B3122E" />
            <path d="M-60,50 L60,50 L60,66 Q0,74 -60,66 Z" fill={PALETTE.branco} />
            <path d="M-40,130 Q0,116 40,130 L40,140 L-40,140 Z" fill={PALETTE.branco} />
            <path d="M-32,124 Q0,92 32,124 Q0,134 -32,124 Z" fill="#E5484D" />
            <ellipse cx={-10} cy={110} rx={8} ry={4} fill="#FFFFFF" opacity={0.35} />
          </g>
          <path d="M-54,58 q13,-12 27,0 q13,12 27,0 q13,-12 27,0 q13,12 27,0 L48,118 Q0,134 -48,118 Z" fill="none" stroke={K} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-60,96 q-8,10 -4,20 M60,96 q8,10 4,20" fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
        </g>
      );
    case 'wobble':
      return (
        <g>
          <path d="M-34,74 q8.5,-10 17,0 q8.5,10 17,0 q8.5,-10 17,0 q8.5,10 17,0" fill="none" stroke={K} strokeWidth={7} strokeLinecap="round" />
          <path d="M-42,68 q-6,6 -2,12 M42,68 q6,6 2,12" fill="none" stroke={K} strokeWidth={3.5} strokeLinecap="round" opacity={0.45} />
        </g>
      );
    case 'smirk':
      return <path d="M-30,72 Q10,88 44,58" fill="none" stroke={K} strokeWidth={sw} strokeLinecap="round" />;
    case 'flat':
      return <path d="M-26,74 L26,74" stroke={K} strokeWidth={sw} strokeLinecap="round" />;
    case 'flat_down':
      return <path d="M-28,80 Q0,70 28,80" fill="none" stroke={K} strokeWidth={sw} strokeLinecap="round" />;
  }
};

const Glasses: React.FC = () => (
  <g>
    <path d="M-12,4 L12,4" stroke={K} strokeWidth={9} />
    <rect x={-96} y={-14} width={84} height={54} rx={13} fill={C.oculos} stroke={K} strokeWidth={6} />
    <rect x={12} y={-14} width={84} height={54} rx={13} fill={C.oculos} stroke={K} strokeWidth={6} />
    <path d="M-82,0 L-58,0 M26,0 L50,0" stroke={PALETTE.branco} strokeWidth={7} strokeLinecap="round" opacity={0.6} />
  </g>
);

export const Effects: React.FC<{effects: Effect[]; t: number; turn?: number}> = ({effects, t, turn = 0}) => {
  // giro (0 frente → 2 perfil): efeitos do rosto acompanham os traços; o lado de lá some atrás da cabeça
  const t1 = Math.min(1, turn), t2 = Math.max(0, turn - 1);
  const dx = t1 * 30 - t2 * 8, sx = 1 - 0.15 * t1 - 0.35 * t2;
  const farO = (side: number) => (side < 0 ? Math.max(0, 1 - t2 * 1.6) : 1);
  const rosto = `translate(${dx},0) scale(${sx},1)`;
  return (
  <g>
    {effects.map((e) => {
      switch (e) {
        case 'tears': {
          const k = (t * 1.4) % 1;
          return (
            <g key={e} fill={TEAR} stroke={K} strokeWidth={4}>
              {[-1, 1].map((s) => (
                <g key={s} transform={rosto} opacity={farO(s)}>
                  <path d={`M${s * 50 - 12},38 Q${s * 50 - 16},70 ${s * 50 - 8},96 Q${s * 50 + 2},70 ${s * 50 + 2},38 Z`} />
                  <path d={`M${s * 50 - 6},${100 + k * 50} q-9,14 0,20 q9,-6 0,-20Z`} opacity={1 - k} />
                </g>
              ))}
            </g>
          );
        }
        case 'sweat':
        case 'sweat_both': {
          const k = (t * 0.8) % 1;
          const sides = e === 'sweat' ? [1] : [-1, 1];
          return (
            <g key={e}>
              {sides.map((s) => (
                <g key={s} transform={`translate(${s * 128 + (s < 0 ? t2 * 40 : -t2 * 14)},${-20 + k * 24})`} opacity={(1 - k * 0.6) * farO(s)}>
                  <path d="M0,-28 Q16,-2 0,14 Q-16,-2 0,-28Z" fill={TEAR} stroke={K} strokeWidth={4} />
                  <path d="M-4,-10 Q-6,-2 -2,4" fill="none" stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" />
                </g>
              ))}
            </g>
          );
        }
        case 'gloom':
          // linhas de pavor (mangá) descendo pela testa
          return (
            <g key={e} opacity={0.5} transform={rosto}>
              {/* sombra azulada na testa + linhas verticais entre olhos e testa */}
              <path d="M-90,-30 Q0,-70 90,-30 L90,-12 Q0,-46 -90,-12 Z" fill="#5B6FB5" opacity={0.35} />
              <g stroke="#3F4F94" strokeWidth={4} strokeLinecap="round">
                {[-54, -34, -14, 14, 34, 54].map((x, i) => <path key={x} d={`M${x},${-46 + (i % 2) * 4} L${x},${-22 - (i % 3) * 4}`} />)}
              </g>
            </g>
          );
        case 'forehead':
          // rugas de tensão na testa
          return (
            <g key={e} fill="none" stroke={K} strokeWidth={3.5} strokeLinecap="round" opacity={0.4} transform={rosto}>
              <path d="M-26,-50 Q0,-58 26,-50" />
              <path d="M-16,-38 Q0,-43 16,-38" />
            </g>
          );
        case 'anger':
          return (
            <g key={e} transform="translate(92,-118)" stroke={PALETTE.vermelho} strokeWidth={8} strokeLinecap="round" fill="none">
              <path d="M-18,-6 Q-6,-6 -6,-18 M6,-18 Q6,-6 18,-6 M18,6 Q6,6 6,18 M-6,18 Q-6,6 -18,6" />
            </g>
          );
        case 'surprise_lines':
          return (
            <g key={e} stroke={K} strokeWidth={5} fill={PALETTE.amarelo} strokeLinejoin="round">
              <path d="M128,-150 l14,-44 l14,6 l-20,42Z" />
              <path d="M150,-120 l38,-28 l9,12 l-38,24Z" />
              <path d="M158,-86 l44,-4 l1,14 l-44,2Z" />
            </g>
          );
        case 'question':
          return (
            <text key={e} x={150} y={-150} fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={90} fill={PALETTE.amarelo} stroke={K} strokeWidth={8} paintOrder="stroke">?</text>
          );
        case 'sparkles':
          return (
            <g key={e} fill={PALETTE.amarelo} stroke={K} strokeWidth={3}>
              {[[-170, -90, 0], [175, -40, 1.7], [150, -190, 3.1]].map(([x, y, ph]) => {
                const k = 0.6 + 0.4 * Math.sin(t * 6 + ph);
                return <path key={`${x}`} transform={`translate(${x},${y}) scale(${k})`} d="M0,-20 Q4,-4 20,0 Q4,4 0,20 Q-4,4 -20,0 Q-4,-4 0,-20Z" />;
              })}
            </g>
          );
        default:
          return null;
      }
    })}
  </g>
  );
};

// Touca de Natal (acessório sazonal, substitui o boné). Silhueta ÚNICA e lisa (cúpula + ponta caída num só
// contorno), faixa branca curva acompanhando a testa com pontas arredondadas (sem quinas), pompom na ponta.
// A ponta cai para o lado +x (à direita do personagem na tela; acompanha o facing).
export const TocaNatal: React.FC<{t: number; turn?: number; cor?: string}> = ({t, turn = 0, cor = '#D62828'}) => {
  const sw = Math.sin(t * 2.2) * 4;
  const tip = {x: 196 + sw - turn * 10, y: -64 + Math.abs(sw)};
  const body = `M-150,-50 C-158,-150 -92,-214 4,-214 C104,-214 172,-170 ${tip.x + 4},${tip.y - 22} Q${tip.x - 34},${tip.y - 6} 150,-50 Z`;
  const band = 'M-152,-46 Q0,-92 152,-46';
  return (
    <g>
      <path d={body} fill={cor} stroke={K} strokeWidth={W + 2} strokeLinejoin="round" />
      <path d="M-70,-190 Q-30,-205 20,-204" fill="none" stroke="#F25C5C" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      <path d={band} fill="none" stroke={K} strokeWidth={58 + (W + 1) * 2} strokeLinecap="round" />
      <path d={band} fill="none" stroke={PALETTE.branco} strokeWidth={58} strokeLinecap="round" />
      {[-110, -55, 0, 55, 110].map((x) => <circle key={x} cx={x} cy={-58 - (1 - (x / 152) ** 2) * 18} r={5} fill="#E3E3E3" />)}
      <circle cx={tip.x} cy={tip.y} r={30} fill={PALETTE.branco} stroke={K} strokeWidth={W} />
    </g>
  );
};

/** Chapéu de palha (cenas de fazenda/roça): aba larga, copa arredondada, faixa e textura trançada. Origem = centro da cabeça. */
export const ChapeuPalha: React.FC<{turn?: number; faixa?: string}> = ({turn = 0, faixa = '#B5482B'}) => {
  const PALHA = '#E9C46A', PALHA_E = '#C99A3E';
  const dx = turn * 18;
  return (
    <g>
      {/* aba */}
      <ellipse cx={dx * 0.4} cy={-62} rx={214} ry={40} fill={PALHA} stroke={K} strokeWidth={W + 1} />
      <ellipse cx={dx * 0.4} cy={-58} rx={180} ry={26} fill="none" stroke={PALHA_E} strokeWidth={5} opacity={0.8} />
      {/* copa */}
      <path d={`M${-112 + dx},-70 C${-118 + dx},-160 ${-70 + dx},-204 ${dx},-204 C${70 + dx},-204 ${118 + dx},-160 ${112 + dx},-70 Z`} fill={PALHA} stroke={K} strokeWidth={W + 1} strokeLinejoin="round" />
      {/* trançado */}
      {[-150, -125, -100].map((y) => <path key={y} d={`M${-100 + dx},${y} Q${dx},${y - 14} ${100 + dx},${y}`} fill="none" stroke={PALHA_E} strokeWidth={4} opacity={0.8} />)}
      {[-60, -20, 20, 60].map((x) => <path key={x} d={`M${x + dx},-196 L${x * 1.3 + dx},-90`} stroke={PALHA_E} strokeWidth={3} opacity={0.6} />)}
      {/* faixa */}
      <path d={`M${-112 + dx},-92 Q${dx},-112 ${112 + dx},-92 L${112 + dx},-70 Q${dx},-90 ${-112 + dx},-70 Z`} fill={faixa} stroke={K} strokeWidth={W - 1} strokeLinejoin="round" />
      <path d={`M${-70 + dx},-186 Q${-40 + dx},-200 ${-10 + dx},-200`} fill="none" stroke="#FFF3C4" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

export type HeadProps = {face: FaceDef; blink: boolean; glasses: number; cap: boolean; t: number; lookOverride?: {x: number; y: number}; turn?: number; hat?: 'natal' | 'palha'; lag?: {x: number; y: number}};

export const ZeHead: React.FC<HeadProps> = ({face, blink, glasses, cap, t, lookOverride, turn = 0, hat, lag = {x: 0, y: 0}}) => {
  const aba = Math.max(-9, Math.min(9, lag.y * 0.45 + lag.x * 0.15)); // a aba do boné balança atrasada
  const look = lookOverride ?? face.look;
  const fx = look.x * 10, fy = look.y * 6; // o rosto acompanha levemente o olhar
  const asym = face.brows.asym ?? 0;
  return (
    <g>
      <circle r={R} fill={C.pele} stroke={K} strokeWidth={W + 2} />
      <HeadShade r={R} skin={C.pele} turn={turn} />
      <circle r={R} fill="none" stroke={K} strokeWidth={W + 2} />
      {(() => {
        // giro contínuo: 0 frente → 1 (3/4) → 2 (perfil). Os traços deslizam para a frente da esfera; o olho e a
        // sobrancelha do lado de lá encolhem e somem atrás da curva; a orelha vem para o meio da cabeça.
        const t1 = Math.min(1, turn), t2 = Math.max(0, turn - 1);
        const off = fx + t1 * 30 - t2 * 8;
        const farS = Math.max(0.05, 1 - 0.3 * t1 - 0.7 * t2), farO = Math.max(0, 1 - t2 * 1.6), farDx = t2 * 30;
        const nearS = 1 - 0.08 * t1 - 0.3 * t2;
        const at = (cx: number, sx: number) => `translate(${cx},0) scale(${sx},1) translate(${-cx},0)`;
        const earX = -R + 6 + t2 * R * 0.72; // 3/4: orelha do lado de lá na borda; perfil: orelha no meio da cabeça
        return (
          <g>
            {turn > 0.05 ? (
              <g opacity={Math.min(1, Math.max(0, turn - 0.35) * 2)} transform={`translate(${earX},18)`}>
                <ellipse rx={20 + t2 * 6} ry={30 + t2 * 4} fill={C.pele} stroke={K} strokeWidth={W - 1} />
                <path d="M-4,-14 Q8,0 -4,14" fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" />
                <path d="M4,-8 Q-6,0 4,8" fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
              </g>
            ) : null}
            <clipPath id="ze-rosto"><circle r={R - 2} /></clipPath>
            <g clipPath="url(#ze-rosto)">
              <g transform={`translate(${off},${fy})`}>
                <g transform={`translate(${farDx},0) ${at(-50, farS)}`} opacity={farO}>
                  <Brow s={-1} inner={face.brows.inner} outer={face.brows.outer} wave={face.brows.wave} />
                  {glasses < 0.98 ? <g opacity={1 - glasses}><Eye type={face.eyes} cx={-50} s={-1} look={look} blink={blink} /></g> : null}
                </g>
                <g transform={`translate(${-t2 * 22},0) ${at(50, nearS)}`}>
                  <Brow s={1} inner={face.brows.inner + asym} outer={face.brows.outer + asym} wave={face.brows.wave} />
                  {glasses < 0.98 ? <g opacity={1 - glasses}><Eye type={face.eyes} cx={50} s={1} look={look} blink={blink} /></g> : null}
                </g>
                <Blush turn={turn} />
                <g transform={`translate(${t1 * 6 + t2 * 30},0) ${at(0, 1 - 0.22 * t1 - 0.3 * t2)}`}><Mouth type={face.mouth} /></g>
                {glasses > 0.02 ? (
                  <g transform={`translate(${t2 * 20},${(1 - glasses) * -70}) ${at(0, 1 - 0.2 * t1 - 0.3 * t2)}`} opacity={Math.min(1, glasses * 1.5)}>
                    <Glasses />
                  </g>
                ) : null}
              </g>
            </g>
          </g>
        );
      })()}
      {hat === 'palha' ? <ChapeuPalha turn={turn} /> : hat === 'natal' ? <TocaNatal t={t} turn={turn} /> : cap ? (
        <g>
          <path d="M-146,-30 C-150,-122 -92,-174 0,-174 C92,-174 150,-122 146,-30 Q0,-52 -146,-30 Z" fill={C.bone} stroke={K} strokeWidth={W + 2} strokeLinejoin="round" />
          <g transform={`translate(${turn * 40},0) scale(${1 - 0.25 * turn},1)`}><path d="M-48,-170 Q-66,-100 -58,-42 M48,-170 Q66,-100 58,-42" fill="none" stroke={CAP_SEAM} strokeWidth={4} /></g>
          <circle cx={turn * 30} cy={-178} r={14} fill={C.bone} stroke={K} strokeWidth={W} />
          <path d="M44,-44 Q150,-84 232,-38 Q160,-18 56,-28 Z" transform={`translate(${turn * 22},${-turn * 4}) rotate(${aba},56,-36)`} fill={C.bone} stroke={K} strokeWidth={W + 1} strokeLinejoin="round" />
        </g>
      ) : null}
      <Effects effects={face.effects} t={t} turn={turn} />
    </g>
  );
};
