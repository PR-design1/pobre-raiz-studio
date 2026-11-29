// Thumbnail do CAUSOS001 "Dublê de rico": o Tavinho no "modo rico" (camisa social, óculos escuros, relógio)
// todo confiante na frente do SUV alugado, enquanto a FATURA gigante cai do céu atrás dele.
// Texto: "DUBLÊ DE RICO" + carimbo "ALUGADO ATÉ 00h". Fundo: fim de tarde roxo/rosa com raios dourados.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Figurante} from '../../characters/Elenco/Figurante';
import {Carro} from '../../props/Carro';
import {Bill} from '../../props/Bill';
import {TAVINHO_RICO} from '../episodes/CAUSOS001';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const BG = 'linear-gradient(180deg, #5B3C8C 0%, #C25B8E 55%, #F4A259 100%)';

const Carimbo: React.FC<{x: number; y: number; s: number; rot: number}> = ({x, y, s, rot}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-46} width={500} height={92} rx={14} fill={PALETTE.branco} stroke="#7A1FA2" strokeWidth={9} />
    <text y={20} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill="#7A1FA2">ALUGADO ATÉ 00h</text>
  </g>
);

const Fatura: React.FC<{x: number; y: number; w: number; rot: number}> = ({x, y, w, rot}) => (
  <g transform={`translate(${x},${y})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-w * 0.3 + i * w * 0.3},${-w * 0.95} l0,${-w * 0.35}`} stroke={PALETTE.branco} strokeWidth={w * 0.03} strokeLinecap="round" opacity={0.6} />)}
    <Bill title="FATURA" width={w} rotation={rot} />
  </g>
);

export const CAUSOS001Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  if (vertical) {
    return (
      <AbsoluteFill style={{background: BG}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1250} r={1600} n={22} />
          <rect x={0} y={1500} width={width} height={420} fill="#5B5F6B" />
          <rect x={0} y={1480} width={width} height={36} fill="#D8CFC4" stroke={K} strokeWidth={6} />
          <Fatura x={800} y={880} w={360} rot={14} />
          <g transform="translate(780,1530)"><Carro s={0.95} faroisOn={1} /></g>
          <Figurante look={TAVINHO_RICO} positionX={290} positionY={1740} scale={1.6} expression="confident" pose="thumbs_up" animation="none" />
          <Title x={540} y={250} size={142} lines={['DUBLÊ', 'DE RICO']} />
          <Carimbo x={540} y={500} s={1} rot={-4} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: BG}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={260} cy={460} r={1400} n={22} />
        <rect x={0} y={610} width={width} height={120} fill="#5B5F6B" />
        <rect x={0} y={596} width={width} height={22} fill="#D8CFC4" stroke={K} strokeWidth={5} />
        <g transform="translate(700,640)"><Carro s={0.6} faroisOn={1} /></g>
        <Figurante look={TAVINHO_RICO} positionX={230} positionY={700} scale={0.62} expression="confident" pose="thumbs_up" animation="none" />
        <Fatura x={1140} y={300} w={200} rot={14} />
        <Title x={700} y={120} size={92} lines={['DUBLÊ', 'DE RICO']} />
        <Carimbo x={720} y={318} s={0.66} rot={-4} />
      </svg>
    </AbsoluteFill>
  );
};
