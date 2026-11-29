// Thumbnail do HISTORIA01 "Quando o preço mudava todo dia": a Dona Lurdes assustada no mercado de 1993, a pilha de
// etiquetas remarcadas ao lado e o título "O PREÇO MUDAVA TODO DIA" + selo "1993". Horizontal (principal) e vertical.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Figurante} from '../../characters/Elenco/Figurante';
import {PilhaEtiquetas} from '../../props/Etiquetadora';
import {Gondola, SUPER90} from '../../backgrounds/supermercado_anos90/Supermercado90';
import {DONA_LURDES} from '../episodes/HISTORIA01';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const BG = 'radial-gradient(circle at 70% 60%, #FFF1C9 0%, #F4A261 55%, #C2410C 100%)';

const Selo: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) rotate(-8) scale(${s})`}>
    <rect x={-130} y={-56} width={260} height={112} rx={16} fill="#2A6FB0" stroke={K} strokeWidth={7} />
    <text y={26} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={82} fill={PALETTE.branco}>1993</text>
  </g>
);

export const HISTORIA01Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const precos = ['1.250', '1.480', '1.730', '2.040', '2.390'];
  if (vertical) {
    return (
      <AbsoluteFill style={{background: BG}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1200} r={1600} n={22} />
          <g transform={`translate(540,${1960 - (SUPER90.floorY + 60) * 1.05}) scale(1.05)`}><Gondola x={0} seed={1} /></g>
          <Figurante look={DONA_LURDES} positionX={320} positionY={1900} scale={1.75} expression="surprised" pose="hands_on_head" animation="none" shadow={false} />
          <g transform="translate(790,1060) rotate(6)"><PilhaEtiquetas precos={precos} n={5} w={360} /></g>
          <Title x={540} y={250} size={128} lines={['O PREÇO', 'MUDAVA', 'TODO DIA']} />
          <Selo x={850} y={690} s={1} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: BG}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={300} cy={520} r={1300} n={22} />
        <g transform={`translate(260,${740 - (SUPER90.floorY + 60) * 0.6}) scale(0.6)`}><Gondola x={0} seed={1} /></g>
        <Figurante look={DONA_LURDES} positionX={250} positionY={780} scale={0.68} expression="surprised" pose="hands_on_head" animation="none" shadow={false} />
        <g transform="translate(1080,530) rotate(6)"><PilhaEtiquetas precos={precos} n={5} w={250} /></g>
        <Title x={800} y={150} size={92} lines={['O PREÇO MUDAVA', 'TODO DIA']} />
        <Selo x={1150} y={340} s={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
