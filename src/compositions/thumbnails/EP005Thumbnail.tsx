// Thumbnail do EP005 (15.24) v2: leitura em 1 segundo no celular.
// Fundo vermelho de Natal com raios e neve; o Zé GRANDE em choque; um presente de onde sai uma fita de
// parcelas mês a mês (JAN → OUT, o OUT em destaque); o Jureco sentado no presente; selo "10× SEM JUROS".
// Texto: "NATAL ATÉ OUTUBRO?" (branco + amarelo, contorno grosso).
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {MESES} from '../../backgrounds/calendario_metaforico/CalendarioMetaforico';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import {Title} from './EP001Thumbnail';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const CORES = ['#EF3434', '#7952B3', '#168A55', '#FF902F', '#69C5E8', '#E8A33A', '#2C67A3', '#B05A9E', '#168A55', '#E2681E'];

const Fundo: React.FC<{w: number; h: number; cx: number; cy: number}> = ({w, h, cx, cy}) => {
  const r = Math.hypot(w, h);
  return (
    <g>
      <defs>
        <radialGradient id="ep5-bg" cx={cx / w} cy={cy / h} r="0.85">
          <stop offset="0" stopColor="#3FCB84" />
          <stop offset="0.55" stopColor="#13824A" />
          <stop offset="1" stopColor="#063D22" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill="url(#ep5-bg)" />
      {Array.from({length: 20}).map((_, i) => {
        const a0 = (i / 20) * Math.PI * 2, a1 = a0 + Math.PI / 20;
        return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} L${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`} fill="#FFD447" opacity={0.12} />;
      })}
      {Array.from({length: 46}).map((_, i) => (
        <circle key={i} cx={(i * 397) % w} cy={(i * 233 + (i % 7) * 61) % h} r={3 + (i % 4) * 2} fill={PALETTE.branco} opacity={0.55} />
      ))}
    </g>
  );
};

// Presente com laço dourado
const Presente: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={150} rx={170} ry={22} fill={K} opacity={0.25} />
    <rect x={-150} y={-60} width={300} height={210} rx={12} fill="#D62828" stroke={K} strokeWidth={8} />
    <rect x={-170} y={-120} width={340} height={70} rx={12} fill="#EF3B3B" stroke={K} strokeWidth={8} />
    <rect x={-24} y={-120} width={48} height={270} fill={PALETTE.amarelo} stroke={K} strokeWidth={6} />
    <path d="M0,-120 C-40,-190 -130,-190 -110,-140 C-95,-110 -40,-118 0,-120 C40,-118 95,-110 110,-140 C130,-190 40,-190 0,-120 Z" fill={PALETTE.amarelo} stroke={K} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

// Fita de parcelas saindo do presente: cartões de mês ao longo de uma curva; o OUT maior, com selo
const Fita: React.FC<{pts: {x: number; y: number}[]; card: number}> = ({pts, card}) => (
  <g>
    <path d={`M${pts.map((p) => `${p.x},${p.y}`).join(' L')}`} fill="none" stroke={PALETTE.branco} strokeWidth={card * 0.16} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${pts.map((p) => `${p.x},${p.y}`).join(' L')}`} fill="none" stroke={K} strokeWidth={card * 0.16 + 10} strokeLinecap="round" strokeLinejoin="round" opacity={0} />
    {MESES.map((m, i) => {
      const p = pts[i];
      const last = i === MESES.length - 1;
      const c = last ? card * 1.55 : card;
      const rot = ((i * 37) % 17) - 8;
      return (
        <g key={m} transform={`translate(${p.x},${p.y}) rotate(${last ? -6 : rot})`}>
          <rect x={-c / 2} y={-c * 0.42} width={c} height={c * 0.84} rx={c * 0.1} fill={PALETTE.branco} stroke={K} strokeWidth={last ? 8 : 6} />
          <rect x={-c / 2} y={-c * 0.42} width={c} height={c * 0.36} rx={c * 0.1} fill={CORES[i]} stroke={K} strokeWidth={last ? 8 : 6} />
          <text y={-c * 0.13} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={c * 0.25} fill={PALETTE.branco}>{m}</text>
          <text y={c * 0.3} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={c * 0.26} fill={last ? PALETTE.vermelho : PALETTE.azulEscuro}>{i + 1}/10</text>
        </g>
      );
    })}
  </g>
);

const Selo: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s}) rotate(-10)`}>
    <rect x={-210} y={-52} width={420} height={104} rx={18} fill={PALETTE.amarelo} stroke={K} strokeWidth={8} />
    <text y={19} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.vermelho}>10× SEM JUROS</text>
  </g>
);

export const EP005Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  if (vertical) {
    // fita sai do presente (embaixo, à direita), sobe pela direita e termina no OUT; o Jureco nasce em cima do OUT
    const pts = [
      {x: 975, y: 1620}, {x: 965, y: 1500}, {x: 955, y: 1395}, {x: 940, y: 1275}, {x: 920, y: 1160},
      {x: 885, y: 1045}, {x: 805, y: 945}, {x: 685, y: 875}, {x: 545, y: 825}, {x: 330, y: 770},
    ];
    return (
      <AbsoluteFill>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Fundo w={width} h={height} cx={540} cy={1100} />
          <Fita pts={pts} card={140} />
          <Jureco positionX={330} positionY={672} scale={0.95} debtState={1.4} expression="greedy" animation="none" shadow={false} />
          <g transform="translate(800,1850)"><Presente s={0.95} /></g>
          <ZeRaiz positionX={300} positionY={2160} scale={1.8} expression="scared" pose="hands_on_head" animation="none" accessoryState={{hat: 'natal'}} />
          <g transform="translate(800,560)"><Selo s={0.78} /></g>
          <Title x={540} y={210} size={132} lines={['NATAL ATÉ', 'OUTUBRO?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  // fita: fileira de baixo saindo do presente (JAN→MAI), sobe à direita e volta para a esquerda até o OUT
  const pts = [
    {x: 730, y: 650}, {x: 820, y: 660}, {x: 910, y: 650}, {x: 1000, y: 660}, {x: 1090, y: 645},
    {x: 1175, y: 565}, {x: 1085, y: 500}, {x: 990, y: 470}, {x: 895, y: 440}, {x: 760, y: 375},
  ];
  return (
    <AbsoluteFill>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Fundo w={width} h={height} cx={430} cy={420} />
        <Fita pts={pts} card={84} />
        <g transform="translate(575,610)"><Presente s={0.62} /></g>
        <Jureco positionX={585} positionY={540} scale={0.62} debtState={1.4} expression="greedy" animation="none" shadow={false} />
        <ZeRaiz positionX={275} positionY={1050} scale={1.15} expression="scared" pose="hands_on_head" animation="none" accessoryState={{hat: 'natal'}} />
        <Title x={930} y={135} size={96} lines={['NATAL ATÉ', 'OUTUBRO?']} />
        <g transform="translate(230,80)"><Selo s={0.6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
