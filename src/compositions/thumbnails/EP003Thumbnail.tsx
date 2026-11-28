// Thumbnail do EP003 (15.24): Zé feliz com os 3 envelopes do 13º (50/30/20, exemplo) e o cofrinho.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Envelope} from '../../props/Envelope';
import {PiggyBank} from '../../props/LoanProps';
import {PALETTE} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';
import data from '../../../episodes/EP003/financial_data.json';

const D = data.divisaoExemplo;
const ENVS = [
  {label: 'Contas de janeiro', pct: `${D.contasJaneiro}%`, color: PALETTE.laranja},
  {label: 'Reserva', pct: `${D.reserva}%`, color: PALETTE.verde},
  {label: 'Festas', pct: `${D.festas}%`, color: PALETTE.azulClaro},
];

export const EP003Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const bg = `radial-gradient(circle at 40% 55%, #FFF6D9 0%, #FBE7B5 60%, #F2C76A 100%)`;
  if (vertical) {
    return (
      <AbsoluteFill style={{background: bg}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1250} r={1500} n={22} />
          {ENVS.map((e, i) => <g key={e.label} transform={`translate(${200 + i * 340},${720 + (i === 1 ? -50 : 0)}) rotate(${(i - 1) * 8}) scale(1.05)`}><Envelope label={e.label} pct={e.pct} color={e.color} width={300} /></g>)}
          <ZeRaiz positionX={480} positionY={2000} scale={1.6} expression="laughing" pose="thumbs_up" animation="none" />
          <g transform="translate(870,1700)"><PiggyBank width={300} fill={0.6} /></g>
          <Title x={540} y={250} size={150} lines={['PRA ONDE VAI', 'SEU 13º?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={300} cy={420} r={1200} />
        <ZeRaiz positionX={250} positionY={930} scale={1.0} expression="laughing" pose="thumbs_up" animation="none" />
        {ENVS.map((e, i) => <g key={e.label} transform={`translate(${590 + i * 230},${560 + (i === 1 ? -30 : 0)}) rotate(${(i - 1) * 7}) scale(0.8)`}><Envelope label={e.label} pct={e.pct} color={e.color} width={260} /></g>)}
        <Title x={860} y={160} size={92} lines={['PRA ONDE VAI', 'SEU 13º?']} />
      </svg>
    </AbsoluteFill>
  );
};
