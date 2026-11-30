// Thumbnail do EP005 (15.24) — composição escolhida pelo criador: o Zé grande em choque (com a touca de Natal),
// um presente de onde sai a fita de parcelas JAN → OUT (OUT em destaque), o Jureco sentado no presente e o selo
// "10× SEM JUROS". Fundo azul de noite de Natal (raios dourados + neve) para a touca vermelha não se perder.
// Texto: "NATAL ATÉ OUTUBRO?".
import {MAOS_NO_ROSTO} from './poses';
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
          <stop offset="0" stopColor="#4F86E8" />
          <stop offset="0.55" stopColor="#1F4AA8" />
          <stop offset="1" stopColor="#0B1D52" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill="url(#ep5-bg)" />
      {Array.from({length: 20}).map((_, i) => {
        const a0 = (i / 20) * Math.PI * 2, a1 = a0 + Math.PI / 20;
        return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} L${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`} fill="#FFD447" opacity={0.12} />;
      })}
      {Array.from({length: 46}).map((_, i) => (
        <circle key={i} cx={(i * 397) % w} cy={(i * 233 + (i % 7) * 61) % h} r={3 + (i % 4) * 2} fill={PALETTE.branco} opacity={0.6} />
      ))}
    </g>
  );
};

// Presente verde com laço dourado
const Presente: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={150} rx={170} ry={22} fill={K} opacity={0.25} />
    <rect x={-150} y={-60} width={300} height={210} rx={12} fill={PALETTE.verde} stroke={K} strokeWidth={8} />
    <rect x={-170} y={-120} width={340} height={70} rx={12} fill="#1FA466" stroke={K} strokeWidth={8} />
    <rect x={-24} y={-120} width={48} height={270} fill={PALETTE.amarelo} stroke={K} strokeWidth={6} />
    <path d="M0,-120 C-40,-190 -130,-190 -110,-140 C-95,-110 -40,-118 0,-120 C40,-118 95,-110 110,-140 C130,-190 40,-190 0,-120 Z" fill={PALETTE.amarelo} stroke={K} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

// Fita de parcelas: cartões de mês ao longo de uma linha; o OUT maior. `from` = ponto de saída (no presente).
const Fita: React.FC<{pts: {x: number; y: number}[]; card: number; from?: {x: number; y: number}}> = ({pts, card, from}) => {
  const all = from ? [from, ...pts] : pts;
  return (
    <g>
      <path d={`M${all.map((p) => `${p.x},${p.y}`).join(' L')}`} fill="none" stroke={PALETTE.branco} strokeWidth={card * 0.16} strokeLinecap="round" strokeLinejoin="round" />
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
};

const Selo: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s}) rotate(-10)`}>
    <rect x={-215} y={-52} width={430} height={104} rx={18} fill={PALETTE.amarelo} stroke={K} strokeWidth={8} />
    <text y={19} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.vermelho}>10× SEM JUROS</text>
  </g>
);

const ZE = {expression: 'scared', pose: 'hands_on_head', animation: 'none', accessoryState: {hat: 'natal'}, armOverride: MAOS_NO_ROSTO} as const;

export const EP005Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  if (vertical) {
    // Zé embaixo à esquerda; presente + Jureco embaixo à direita; a fita sai do presente e sobe em zigue-zague até o OUT
    const pts = [
      {x: 670, y: 1225}, {x: 790, y: 1165}, {x: 905, y: 1100}, {x: 760, y: 1030}, {x: 620, y: 975},
      {x: 500, y: 895}, {x: 640, y: 830}, {x: 780, y: 780}, {x: 920, y: 710}, {x: 760, y: 585},
    ];
    return (
      <AbsoluteFill>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Fundo w={width} h={height} cx={560} cy={1150} />
          <Fita pts={pts} card={130} from={{x: 800, y: 1560}} />
          <g transform="translate(830,1700)"><Presente s={1.0} /></g>
          <Jureco positionX={840} positionY={1585} scale={1.1} debtState={1.4} expression="greedy" animation="none" shadow={false} />
          <ZeRaiz positionX={300} positionY={2150} scale={1.5} {...ZE} />
          <g transform="translate(300,570)"><Selo s={0.9} /></g>
          <Title x={540} y={230} size={132} lines={['NATAL ATÉ', 'OUTUBRO?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  const pts = [
    {x: 690, y: 655}, {x: 745, y: 590}, {x: 830, y: 625}, {x: 915, y: 670}, {x: 1000, y: 640},
    {x: 1070, y: 580}, {x: 1010, y: 510}, {x: 930, y: 490}, {x: 1015, y: 420}, {x: 1135, y: 470},
  ];
  return (
    <AbsoluteFill>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Fundo w={width} h={height} cx={430} cy={420} />
        <g transform="translate(600,610)"><Presente s={0.62} /></g>
        <Fita pts={pts} card={84} from={{x: 640, y: 640}} />
        <Jureco positionX={610} positionY={540} scale={0.62} debtState={1.4} expression="greedy" animation="none" shadow={false} />
        <ZeRaiz positionX={250} positionY={1040} scale={1.18} {...ZE} />
        <Title x={920} y={140} size={96} lines={['NATAL ATÉ', 'OUTUBRO?']} />
        <g transform="translate(470,125)"><Selo s={0.6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
