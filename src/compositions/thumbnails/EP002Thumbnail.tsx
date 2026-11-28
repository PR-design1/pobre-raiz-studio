// Thumbnail do EP002 (15.24): Zé assustado com a calculadora mostrando o TOTAL (4.788),
// Sr. Juros com a plaquinha da parcela (12× R$ 399), texto "CABE NO BOLSO?". Valores de financial_data.json.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {SrJuros} from '../../characters/SrJuros';
import {Calculator, PriceSign} from '../../props/LoanProps';
import {formatBRL} from '../../utils/money';
import {Burst, Title} from './EP001Thumbnail';
import data from '../../../episodes/EP002/financial_data.json';

const V = data.valores;
const total = formatBRL(V.totalPago, {decimals: false}).replace('R$', '').trim();

export const EP002Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const sign = (k: number) => <g transform={`scale(${-k},${k})`}><PriceSign lines={[`${V.numParcelas}×`, formatBRL(V.parcela, {decimals: false})]} width={250} /></g>;
  const calc = <Calculator width={130} display={total} />;
  const bg = `radial-gradient(circle at 50% 60%, #F3EBFA 0%, #D9C6F0 60%, #A98BD6 100%)`;
  if (vertical) {
    return (
      <AbsoluteFill style={{background: bg}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1200} r={1500} n={22} />
          <SrJuros positionX={790} positionY={1880} scale={1.25} facing={-1} expression="persuasao" pose="standing" animation="none" armOverride={{right: {raise: 128, bend: 8, hand: 'hold'}}} held={{right: sign(1)}} />
          <ZeRaiz positionX={300} positionY={2020} scale={1.55} expression="scared" pose="holding_phone" animation="none" armOverride={{right: {raise: 24, bend: -105, hand: "hold"}}} held={{right: calc}} />
          <Title x={540} y={290} size={170} lines={['CABE NO', 'BOLSO?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={420} cy={460} r={1100} />
        <SrJuros positionX={640} positionY={930} scale={0.95} facing={-1} expression="persuasao" pose="standing" animation="none" armOverride={{right: {raise: 128, bend: 8, hand: 'hold'}}} held={{right: sign(1)}} />
        <ZeRaiz positionX={230} positionY={930} scale={1.0} expression="scared" pose="holding_phone" animation="none" armOverride={{right: {raise: 24, bend: -105, hand: "hold"}}} held={{right: calc}} />
        <Title x={1010} y={190} size={120} lines={['CABE NO', 'BOLSO?']} />
      </svg>
    </AbsoluteFill>
  );
};
