// Thumbnail do CAUSOS002 "Tipos de pessoa quando o 13º cai": as vitrines do museu com os tipos (a da Dona Cida
// dourada) e o título "QUAL TIPO É VOCÊ?" + selo "o 13º caiu!". Fundo verde-petróleo do museu com raios dourados.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {VitrineFundo, VitrineVidro, Plaquinha, MUSEU} from '../../backgrounds/museu_dos_tipos/MuseuDosTipos';
import {TAVINHO_CASUAL} from '../episodes/CAUSOS001';
import {MAGICO, DONA_CIDA, PAPAI_NOEL, SURPRESO} from '../episodes/CAUSOS002';
import {CoelhoPelucia} from '../../props/CausosTipos';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const BG = 'radial-gradient(circle at 50% 65%, #2F7486 0%, #1F4E5A 55%, #12313A 100%)';
type Tipo = {look: FiguranteLook; titulo: string; expr: 'confident' | 'excited' | 'surprised' | 'scared' | 'happy'; pose: 'hands_on_hips' | 'celebrating' | 'checking_pockets' | 'hands_on_head' | 'thumbs_up'; ouro?: boolean};
const TIPOS: Tipo[] = [
  {look: TAVINHO_CASUAL, titulo: 'O ADIANTADO', expr: 'confident', pose: 'hands_on_hips'},
  {look: PAPAI_NOEL, titulo: 'O PAPAI NOEL', expr: 'excited', pose: 'celebrating'},
  {look: MAGICO, titulo: 'O MÁGICO', expr: 'surprised', pose: 'checking_pockets'},
  {look: SURPRESO, titulo: 'O SURPRESO', expr: 'scared', pose: 'hands_on_head'},
  {look: DONA_CIDA, titulo: 'DONA CIDA', expr: 'happy', pose: 'thumbs_up', ouro: true},
];

// uma vitrine com o personagem, desenhada em coordenadas próprias (pés no y=0)
const Vitrine: React.FC<{tipo: Tipo; x: number; y: number; s: number}> = ({tipo, x, y, s}) => {
  const top = MUSEU.pedestalTop;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) translate(0,${-top})`}>
      <VitrineFundo x={0} lit={1} ouro={tipo.ouro} />
      <Figurante look={tipo.look} positionX={0} positionY={MUSEU.characterY} scale={0.95} expression={tipo.expr} pose={tipo.pose} animation="none" shadow={false} />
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
          <Vitrine tipo={TIPOS[4]} x={540} y={1800} s={0.8} />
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
        {TIPOS.map((tp, i) => <Vitrine key={i} tipo={tp} x={150 + i * 245} y={tp.ouro ? 650 : 640} s={tp.ouro ? 0.4 : 0.35} />)}
        <Title x={640} y={110} size={86} lines={['QUAL TIPO É VOCÊ?']} />
        <g transform="translate(640,200) rotate(-3)">
          <rect x={-170} y={-34} width={340} height={68} rx={16} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
          <text textAnchor="middle" y={13} fontFamily={T} fontWeight={800} fontSize={38} fill={PALETTE.branco}>o 13º caiu!</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
