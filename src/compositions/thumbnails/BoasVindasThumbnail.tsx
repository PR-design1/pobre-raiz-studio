// Thumbnail das BOAS-VINDAS (15.24): a turma apresentada — o Zé grande fazendo joinha (estilo da logo), o Jureco
// e o Sr. Juros ao lado, a logo circular e o título "BEM-VINDO AO POBRE RAIZ!". Fundo de palco dourado com raios.
import React from 'react';
import {AbsoluteFill, staticFile, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {SrJuros} from '../../characters/SrJuros';
import {PALETTE} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';

export const BoasVindasThumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const bg = 'radial-gradient(circle at 35% 55%, #FFF6D6 0%, #FFD35C 45%, #F29E2E 100%)';
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={420} cy={430} r={1300} n={22} />
        <SrJuros positionX={1105} positionY={800} scale={0.6} facing={-1} expression="simpatia" pose="bow" animation="none" />
        <Jureco positionX={660} positionY={705} scale={0.95} debtState={1.6} expression="mischievous" animation="none" shadow={false} />
        <ZeRaiz positionX={300} positionY={960} scale={1.02} expression="laughing" pose="thumbs_up" animation="none" />
        <g transform="translate(1135,120)">
          <circle r={92} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={6} />
          <image href={staticFile('logos/oficial/logo_pobre_raiz_v1_circulo.png')} x={-86} y={-86} width={172} height={172} />
        </g>
        <Title x={820} y={300} size={78} lines={['BEM-VINDO AO', 'POBRE RAIZ!']} />
      </svg>
    </AbsoluteFill>
  );
};
