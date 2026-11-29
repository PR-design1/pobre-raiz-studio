// Thumbnail do EP009 "O boleto que não era do banco": o Zé desconfiado com a lupa sobre o boleto falso (beneficiário
// estranho em vermelho), a silhueta do golpista ao fundo e o título "BOLETO FALSO?". Vertical (principal) e horizontal.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {BoletoConta, Lupa, Golpista} from '../../props/GolpeBoleto';
import {Burst, Title} from './EP001Thumbnail';

const BG = 'radial-gradient(circle at 50% 60%, #3B4A7A 0%, #1F2A44 60%, #11141B 100%)';
const K1 = 820 / 520;

const BoletoComLupa: React.FC<{s: number}> = ({s}) => (
  <g transform={`scale(${s})`}>
    <BoletoConta falso peel={1} w={820} />
    <g transform={`translate(${-142 * K1},${-40 * K1})`}><Lupa r={170}><g transform={`scale(1.7) translate(${142 * K1},${40 * K1})`}><BoletoConta falso peel={1} w={820} /></g></Lupa></g>
  </g>
);

export const EP009Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  if (vertical) {
    return (
      <AbsoluteFill style={{background: BG}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1000} r={1600} n={22} />
          <g transform="translate(800,1880) scale(0.85)" opacity={0.95}><Golpista t={0.3} rub={1} /></g>
          <g transform="translate(540,960) rotate(-4)"><BoletoComLupa s={1.05} /></g>
          <ZeRaiz positionX={330} positionY={2120} scale={1.45} expression="thinking" pose="standing" animation="none" />
          <Title x={540} y={260} size={150} lines={['BOLETO', 'FALSO?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: BG}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={700} cy={420} r={1300} n={22} />
        <g transform="translate(1110,560) scale(0.55)" opacity={0.9}><Golpista t={0.3} rub={1} /></g>
        <g transform="translate(760,440) rotate(-4)"><BoletoComLupa s={0.62} /></g>
        <ZeRaiz positionX={180} positionY={860} scale={0.68} expression="thinking" pose="standing" animation="none" />
        <Title x={760} y={120} size={96} lines={['BOLETO FALSO?']} />
      </svg>
    </AbsoluteFill>
  );
};
