// Thumbnail do EP005 (15.24) v3 — composição aprovada da v1 com cores de Natal:
// o Zé preocupado (touca de Natal) com o cartão; ao lado, a pilha de parcelas no portal OUT (NATAL 10/10
// embaixo) com o Jureco em cima. Fundo verde-natalino com raios e neve. Texto: "NATAL ATÉ OUTUBRO?".
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {CreditCard} from '../../props/CreditCard';
import {MonthGate, ParcelaTag, gateX, CALENDARIO} from '../../backgrounds/calendario_metaforico/CalendarioMetaforico';
import {PALETTE} from '../../config/brand';
import {Title} from './EP001Thumbnail';

const Fundo: React.FC<{w: number; h: number; cx: number; cy: number}> = ({w, h, cx, cy}) => {
  const r = Math.hypot(w, h);
  return (
    <g>
      <defs>
        <radialGradient id="ep5-bg" cx={cx / w} cy={cy / h} r="0.85">
          <stop offset="0" stopColor="#43C987" />
          <stop offset="0.55" stopColor="#168A55" />
          <stop offset="1" stopColor="#0A4A2B" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill="url(#ep5-bg)" />
      {Array.from({length: 20}).map((_, i) => {
        const a0 = (i / 20) * Math.PI * 2, a1 = a0 + Math.PI / 20;
        return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} L${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`} fill="#FFD447" opacity={0.1} />;
      })}
      {Array.from({length: 40}).map((_, i) => (
        <circle key={i} cx={(i * 397) % w} cy={(i * 233 + (i % 7) * 61) % h} r={3 + (i % 4) * 2} fill={PALETTE.branco} opacity={0.5} />
      ))}
    </g>
  );
};

const Pilha: React.FC = () => (
  <g>
    <g transform={`translate(${-gateX(9)},${-CALENDARIO.floorY})`}><MonthGate i={9} t={0} active={0} /></g>
    {[{l: 'ROUPA', c: '#B05A9E'}, {l: 'TV', c: PALETTE.azulEscuro}, {l: 'CELULAR', c: PALETTE.roxo}].map((o, k) => (
      <g key={o.l} transform={`translate(${20 - 20 * k},${-190 * (3 - k)})`}><ParcelaTag label={o.l} sub="parcela" color={o.c} t={0} width={240} /></g>
    ))}
    <ParcelaTag label="NATAL" sub="10/10" t={0} width={290} />
    <Jureco positionX={10} positionY={CALENDARIO.gateTop - CALENDARIO.floorY - 30} scale={1.35} debtState={1.4} expression="greedy" animation="none" shadow={false} />
  </g>
);

export const EP005Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const card = <g transform="rotate(-14)"><CreditCard width={170} label="CRÉDITO" /></g>;
  const ze = {expression: 'worried', pose: 'holding_phone', animation: 'none', held: {right: card}, accessoryState: {hat: 'natal'}} as const;
  if (vertical) {
    return (
      <AbsoluteFill>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Fundo w={width} h={height} cx={540} cy={1150} />
          <g transform="translate(790,1540) scale(0.95)"><Pilha /></g>
          <ZeRaiz positionX={330} positionY={1990} scale={1.45} {...ze} />
          <Title x={540} y={240} size={124} lines={['NATAL ATÉ', 'OUTUBRO?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Fundo w={width} h={height} cx={420} cy={420} />
        <ZeRaiz positionX={270} positionY={840} scale={0.88} {...ze} />
        <g transform="translate(640,620) scale(0.5)"><Pilha /></g>
        <Title x={985} y={290} size={92} lines={['NATAL ATÉ', 'OUTUBRO?']} />
      </svg>
    </AbsoluteFill>
  );
};
