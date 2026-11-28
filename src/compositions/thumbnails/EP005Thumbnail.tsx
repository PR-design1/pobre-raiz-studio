// Thumbnail do EP005 (15.24): o Zé preocupado com o cartão na mão; ao lado, a pilha de parcelas
// (NATAL 10/10 embaixo) com o Jureco em cima, diante do portal OUT. Texto: "NATAL ATÉ OUTUBRO?".
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {CreditCard} from '../../props/CreditCard';
import {MonthGate, ParcelaTag, gateX, CALENDARIO} from '../../backgrounds/calendario_metaforico/CalendarioMetaforico';
import {PALETTE} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';

const Pilha: React.FC = () => (
  <g>
    <g transform={`translate(${-gateX(9)},${-CALENDARIO.floorY})`}><MonthGate i={9} t={0} active={1} /></g>
    {[{l: 'ROUPA', c: '#B05A9E'}, {l: 'TV', c: PALETTE.azulEscuro}, {l: 'CELULAR', c: PALETTE.roxo}].map((o, k) => (
      <g key={o.l} transform={`translate(${20 - 20 * k},${-190 * (3 - k)})`}><ParcelaTag label={o.l} sub="parcela" color={o.c} t={0} width={240} /></g>
    ))}
    <g transform="translate(0,0)"><ParcelaTag label="NATAL" sub="10/10" t={0} width={290} /></g>
    <Jureco positionX={20} positionY={-190 * 3 - 150} scale={1.5} debtState={1.4} expression="greedy" animation="none" shadow={false} />
  </g>
);

export const EP005Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const bg = 'radial-gradient(circle at 50% 55%, #F4FFF7 0%, #CFF0DA 55%, #7FCB9C 100%)';
  const card = <g transform="rotate(-14)"><CreditCard width={170} label="CRÉDITO" /></g>;
  if (vertical) {
    return (
      <AbsoluteFill style={{background: bg}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1150} r={1500} n={22} />
          <g transform="translate(770,1330) scale(0.95)"><Pilha /></g>
          <ZeRaiz positionX={290} positionY={1980} scale={1.5} expression="worried" pose="holding_phone" animation="none" held={{right: card}} />
          <Title x={540} y={240} size={124} lines={['NATAL ATÉ', 'OUTUBRO?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={420} cy={420} r={1200} />
        <ZeRaiz positionX={270} positionY={820} scale={0.9} expression="worried" pose="holding_phone" animation="none" held={{right: card}} />
        <g transform="translate(640,620) scale(0.5)"><Pilha /></g>
        <Title x={985} y={290} size={92} lines={['NATAL ATÉ', 'OUTUBRO?']} />
      </svg>
    </AbsoluteFill>
  );
};
