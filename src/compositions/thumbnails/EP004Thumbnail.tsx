// Thumbnail do EP004 (15.24): o app com o "saldo disponível" separado em saldo próprio e limite,
// Zé assustado, Sr. Juros com o pincel. Texto: "ESSE DINHEIRO É SEU?". Valores de financial_data.json.
import {MAOS_NO_ROSTO} from './poses';
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {SrJuros} from '../../characters/SrJuros';
import {BalanceScreen, PhoneCloseUp} from '../../backgrounds/ambiente_digital/BankApp';
import {Burst, Title} from './EP001Thumbnail';
import data from '../../../episodes/EP004/financial_data.json';

const V = data.valores;

export const EP004Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const bg = `radial-gradient(circle at 50% 55%, #FFF1F1 0%, #FFD3D3 60%, #F59A9A 100%)`;
  const phone = (s: number) => <g transform={`scale(${s}) rotate(6)`}><PhoneCloseUp><BalanceScreen available={V.saldoDisponivel} own={V.saldoProprio} limit={V.limiteChequeEspecial} split={1} /></PhoneCloseUp></g>;
  if (vertical) {
    return (
      <AbsoluteFill style={{background: bg}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1200} r={1500} n={22} />
          <SrJuros positionX={860} positionY={1500} scale={1.1} facing={-1} expression="ganancia" pose="rubbing_hands" animation="none" />
          <g transform="translate(560,960)">{phone(0.62)}</g>
          <ZeRaiz positionX={260} positionY={2000} scale={1.55} expression="scared" pose="hands_on_head" armOverride={MAOS_NO_ROSTO} animation="none" />
          <Title x={540} y={240} size={128} lines={['ESSE DINHEIRO', 'É SEU?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={380} cy={420} r={1200} />
        <ZeRaiz positionX={190} positionY={930} scale={0.98} expression="scared" pose="hands_on_head" armOverride={MAOS_NO_ROSTO} animation="none" />
        <g transform="translate(560,400)">{phone(0.4)}</g>
        <SrJuros positionX={1110} positionY={770} scale={0.6} facing={-1} expression="ganancia" pose="rubbing_hands" animation="none" />
        <Title x={950} y={170} size={84} lines={['ESSE DINHEIRO', 'É SEU?']} />
      </svg>
    </AbsoluteFill>
  );
};
