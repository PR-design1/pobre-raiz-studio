// Thumbnail do CAUSOS002 "Tipos de pessoa quando o 13º cai": as vitrines do museu com os tipos (a da Dona Cida
// dourada) e o título "QUAL TIPO É VOCÊ?" + selo "o 13º caiu!". Fundo verde-petróleo do museu com raios dourados.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Figurante, getFiguranteAnchors, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {ZE_DIM} from '../../characters/ZeRaiz/rig';
import {VitrineFundo, VitrineVidro, Plaquinha, MUSEU} from '../../backgrounds/museu_dos_tipos/MuseuDosTipos';
import {TAVINHO_CASUAL} from '../episodes/CAUSOS001';
import {MAGICO, DONA_CIDA, PAPAI_NOEL, SURPRESO} from '../episodes/CAUSOS002';
import {CoelhoPelucia} from '../../props/CausosTipos';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const BG = 'radial-gradient(circle at 50% 65%, #2F7486 0%, #1F4E5A 55%, #12313A 100%)';
type Tipo = {look: FiguranteLook; titulo: string; expr: 'confident' | 'excited' | 'surprised' | 'scared' | 'happy'; pose: 'hands_on_hips' | 'celebrating' | 'checking_pockets' | 'hands_on_head' | 'thumbs_up'; ouro?: boolean; barba?: boolean};
const TIPOS: Tipo[] = [
  {look: TAVINHO_CASUAL, titulo: 'O ADIANTADO', expr: 'confident', pose: 'hands_on_hips'},
  {look: PAPAI_NOEL, titulo: 'O PAPAI NOEL', expr: 'excited', pose: 'celebrating', barba: true},
  {look: MAGICO, titulo: 'O MÁGICO', expr: 'surprised', pose: 'checking_pockets'},
  {look: SURPRESO, titulo: 'O SURPRESO', expr: 'scared', pose: 'hands_on_head'},
  {look: DONA_CIDA, titulo: 'DONA CIDA', expr: 'happy', pose: 'thumbs_up', ouro: true},
];

// barba branca de Papai Noel (só na thumbnail, pedido do criador): nuvem de pelo com abertura na boca + bigode
const BarbaNoel: React.FC<{cx: number; cy: number; s: number}> = ({cx, cy, s}) => (
  <g transform={`translate(${cx},${cy}) scale(${s})`}>
    <path fillRule="evenodd" d="M-138,10 Q-150,90 -118,150 Q-112,196 -70,210 Q-40,250 0,240 Q40,250 70,210 Q112,196 118,150 Q150,90 138,10 Q120,40 92,40 Q60,22 0,26 Q-60,22 -92,40 Q-120,40 -138,10 Z M-60,72 Q0,150 60,72 Q40,58 0,60 Q-40,58 -60,72 Z" fill="#FFFFFF" stroke={PALETTE.preto} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-90,120 q10,20 0,40 M-40,190 q10,18 0,34 M40,190 q-10,18 0,34 M90,120 q-10,20 0,40" fill="none" stroke="#D5DCE3" strokeWidth={6} strokeLinecap="round" />
    <path d="M0,58 Q-30,30 -66,48 Q-84,60 -78,74 Q-46,82 0,66 Q46,82 78,74 Q84,60 66,48 Q30,30 0,58 Z" fill="#FFFFFF" stroke={PALETTE.preto} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

// uma vitrine com o personagem, desenhada em coordenadas próprias (pés no y=0)
const Vitrine: React.FC<{tipo: Tipo; x: number; y: number; s: number}> = ({tipo, x, y, s}) => {
  const top = MUSEU.pedestalTop;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) translate(0,${-top})`}>
      <VitrineFundo x={0} lit={1} ouro={tipo.ouro} />
      <Figurante look={tipo.look} positionX={0} positionY={MUSEU.characterY} scale={0.95} expression={tipo.expr} pose={tipo.pose} animation="none" shadow={false} />
      {tipo.barba ? (() => {
        const h = getFiguranteAnchors({look: tipo.look, positionX: 0, positionY: MUSEU.characterY, scale: 0.95, expression: tipo.expr, pose: tipo.pose, animation: 'none'}, 0, 30).headAnchor;
        return <BarbaNoel cx={h.x} cy={h.y + (ZE_DIM.headR + 40) * 0.95} s={0.95} />;
      })() : null}
      {tipo.look === MAGICO ? <g transform={`translate(10,${MUSEU.characterY - 720})`}><CoelhoPelucia s={0.8} /></g> : null}
      <VitrineVidro x={0} lit={1} />
      <Plaquinha x={0} titulo={tipo.titulo} flip={1} lit={1} ouro={tipo.ouro} />
    </g>
  );
};

export const CAUSOS002Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  if (vertical) {
    return (
      <AbsoluteFill style={{background: BG}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1250} r={1600} n={22} />
          <Vitrine tipo={TIPOS[0]} x={200} y={1090} s={0.56} />
          <Vitrine tipo={TIPOS[2]} x={880} y={1090} s={0.56} />
          <Vitrine tipo={TIPOS[1]} x={540} y={1800} s={0.8} />
          <Title x={540} y={210} size={128} lines={['QUAL TIPO', 'É VOCÊ?']} />
          <g transform="translate(540,440) rotate(-4)">
            <rect x={-250} y={-48} width={500} height={96} rx={20} fill={PALETTE.verde} stroke={K} strokeWidth={6} />
            <text textAnchor="middle" y={18} fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.branco}>o 13º caiu!</text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: BG}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={640} cy={560} r={1300} n={22} />
        {[TIPOS[0], TIPOS[4], TIPOS[2], TIPOS[3], TIPOS[1]].map((tp, i) => <Vitrine key={i} tipo={tp} x={150 + i * 245} y={i === 4 ? 650 : 640} s={i === 4 ? 0.4 : 0.35} />)}
        <Title x={640} y={110} size={86} lines={['QUAL TIPO É VOCÊ?']} />
        <g transform="translate(640,200) rotate(-3)">
          <rect x={-170} y={-34} width={340} height={68} rx={16} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
          <text textAnchor="middle" y={13} fontFamily={T} fontWeight={800} fontSize={38} fill={PALETTE.branco}>o 13º caiu!</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
