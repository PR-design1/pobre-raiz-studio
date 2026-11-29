// Thumbnail do EP006 (15.24): o Zé confiante ao lado de uma parede de tijolos com o tijolo dourado na base;
// a geladeira "pifada" com raio de alerta ao fundo; o Jureco escorregando (sem conseguir nascer).
// Texto: "O PRIMEIRO TIJOLO". Fundo céu azul de obra, raios dourados.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {Tijolo} from '../../backgrounds/canteiro_metaforico/Canteiro';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';
import {Burst, Title} from './EP001Thumbnail';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);

const Parede: React.FC<{s?: number}> = ({s = 1}) => {
  const rows = [
    ['13º', 'JAN', 'FEV', 'MAR'],
    ['ABR', 'MAI', 'JUN'],
    ['JUL', 'AGO'],
  ];
  return (
    <g transform={`scale(${s})`}>
      {rows.map((r, ri) => r.map((m, ci) => (
        <g key={`${ri}${ci}`} transform={`translate(${(ci - (r.length - 1) / 2) * 158},${-40 - ri * 78})`}>
          {m === '13º' ? <ellipse rx={110} ry={60} fill="#FFE38A" opacity={0.6} /> : null}
          <Tijolo gold={m === '13º'} label={m} />
        </g>
      )))}
    </g>
  );
};

export const EP006Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const bg = 'radial-gradient(circle at 60% 60%, #E9F7FF 0%, #8FD0F2 50%, #3A8FC4 100%)';
  if (vertical) {
    return (
      <AbsoluteFill style={{background: bg}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={620} cy={1250} r={1500} n={22} />
          <rect x={0} y={1180} width={width} height={740} fill="#C9A06A" />
          <g transform="translate(560,1180)"><Parede s={1.65} /></g>
          <Jureco positionX={880} positionY={1560} scale={1.6} debtState={1} expression="scared" animation="none" shadow={false} rotation={18} opacity={0.9} />
          <ZeRaiz positionX={290} positionY={2280} scale={1.3} expression="confident" pose="thumbs_up" animation="none" />
          <Title x={540} y={260} size={132} lines={['O PRIMEIRO', 'TIJOLO']} />
          <g transform="translate(540,520) rotate(-4)">
            <rect x={-290} y={-46} width={580} height={92} rx={20} fill={PALETTE.verde} stroke={K} strokeWidth={6} />
            <text textAnchor="middle" y={18} fontFamily={T} fontWeight={800} fontSize={50} fill={PALETTE.branco}>R$ 50 por mês</text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={420} cy={420} r={1300} n={22} />
        <rect x={0} y={600} width={width} height={120} fill="#C9A06A" />
        <g transform="translate(720,600)"><Parede s={0.95} /></g>
        <Jureco positionX={1160} positionY={650} scale={0.72} debtState={1} expression="scared" animation="none" shadow={false} rotation={18} />
        <ZeRaiz positionX={215} positionY={1010} scale={0.95} expression="confident" pose="thumbs_up" animation="none" />
        <Title x={880} y={150} size={86} lines={['O PRIMEIRO', 'TIJOLO']} />
        <g transform="translate(880,300) rotate(-3)">
          <rect x={-200} y={-34} width={400} height={68} rx={16} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
          <text textAnchor="middle" y={13} fontFamily={T} fontWeight={800} fontSize={38} fill={PALETTE.branco}>R$ 50 por mês</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
