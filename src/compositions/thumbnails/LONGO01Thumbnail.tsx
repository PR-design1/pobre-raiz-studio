// Thumbnail do LONGO 01 (vídeo longo, 1280×720): Zé com a fatura na mão, Jureco gigante atrás (8.x, Estado 4),
// texto "COMO SAIR DO ROTATIVO" e selo "R$ 1.013 a menos". Valores de financial_data.json.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {Bill} from '../../props/Bill';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';
import data from '../../../episodes/LONGO01/financial_data.json';

export const LONGO01Thumbnail: React.FC = () => {
  const V = data.valores;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 60%, #FFE3E3 0%, #FFB3B3 55%, #E86A6A 100%)'}}>
      <svg width={1280} height={720} viewBox="0 0 1280 720">
        <Burst cx={900} cy={420} r={1100} />
        <Jureco positionX={960} positionY={900} scale={0.62} debtState={4} giantFactor={1.8} expression="greedy" animation="none" shadow={false} />
        <ZeRaiz positionX={290} positionY={950} scale={0.98} expression="scared" pose="holding_phone" animation="none" armOverride={{right: {raise: 24, bend: -105, hand: "hold"}}} held={{right: <g transform="rotate(-10)"><Bill title="FATURA" amount={V.precoTv} width={150} /></g>}} />
        <Title x={420} y={130} size={82} lines={['COMO SAIR', 'DO ROTATIVO']} />
        <g transform="translate(1040,640) rotate(-4)">
          <rect x={-215} y={-62} width={430} height={124} rx={26} fill={PALETTE.verde} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
          <text y={-6} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={46} fill={PALETTE.branco}>+ de R$ 1.000</text>
          <text y={42} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={34} fill={PALETTE.branco}>economizados</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
