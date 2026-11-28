// Thumbnail do EP001 (15.24 + pacote de publicação): Zé assustado com o celular mostrando
// o pagamento mínimo de R$ 300, Jureco (estado 2) satisfeito por trás, texto "SÓ O MÍNIMO?".
// Valores vêm de financial_data.json (nenhum valor inventado).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {InvoiceScreen, PhoneCloseUp} from '../../backgrounds/ambiente_digital/BankApp';
import {Jureco} from '../../characters/Jureco';
import {ZeRaiz, getZeRaizAnchors, type ZeRaizProps} from '../../characters/ZeRaiz';
import {CHARACTER_COLORS, OUTLINE} from '../../config/brand';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import data from '../../../episodes/EP001/financial_data.json';

const V = data.valores;

export const Burst: React.FC<{cx: number; cy: number; r: number; n?: number}> = ({cx, cy, r, n = 18}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const a0 = (i / n) * Math.PI * 2, a1 = a0 + Math.PI / n;
      return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} L${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`} fill={PALETTE.amarelo} opacity={0.35} />;
    })}
  </g>
);

export const Title: React.FC<{x: number; y: number; size: number; lines: string[]; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, size, lines, anchor = 'middle'}) => (
  <g fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={size} textAnchor={anchor} strokeLinejoin="round" paintOrder="stroke">
    {lines.map((l, i) => (
      <g key={i}>
        <text x={x + size * 0.04} y={y + i * size * 1.0 + size * 0.06} fill={PALETTE.preto} stroke={PALETTE.preto} strokeWidth={size * 0.2}>{l}</text>
        <text x={x} y={y + i * size * 1.0} fill={i === lines.length - 1 ? PALETTE.amarelo : PALETTE.branco} stroke={PALETTE.preto} strokeWidth={size * 0.16}>{l}</text>
      </g>
    ))}
  </g>
);

// Celular segurado pela mão direita do Zé: a mão (punho + polegar) fica por cima da borda do aparelho.
const HeldPhone: React.FC<{ze: ZeRaizProps; scale: number; rotate: number; dx: number; dy: number; total: number; minimo: number}> = ({ze, scale, rotate, dx, dy, total, minimo}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const h = getZeRaizAnchors(ze, frame, fps).rightHandAnchor;
  const k = ze.scale ?? 1;
  return (
    <g>
      <g transform={`translate(${h.x + dx},${h.y + dy}) rotate(${rotate}) scale(${scale})`}>
        <PhoneCloseUp><InvoiceScreen total={total} minimum={minimo} highlightMinimum={1} /></PhoneCloseUp>
      </g>
      <g transform={`translate(${h.x},${h.y}) scale(${k})`}>
        <circle r={29} fill={CHARACTER_COLORS.ze_raiz.pele} stroke={PALETTE.preto} strokeWidth={OUTLINE.personagem} />
        <path d="M-6,-30 Q8,-44 20,-30" fill={CHARACTER_COLORS.ze_raiz.pele} stroke={PALETTE.preto} strokeWidth={OUTLINE.personagem - 2} strokeLinecap="round" />
      </g>
    </g>
  );
};

export const EP001Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const total = V.precoTv;
  const minimo = V.pagamentoMinimo;
  const base = {expression: 'scared', pose: 'standing', animation: 'none', accessoryState: {glasses: false}, armOverride: {right: {raise: 70, bend: 70, hand: 'fist'}}} as const;
  const zeV: ZeRaizProps = {...base, positionX: 330, positionY: 1960, scale: 1.7};
  const zeH: ZeRaizProps = {...base, positionX: 300, positionY: 1000, scale: 1.12};

  if (vertical) {
    return (
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, ${PALETTE.creme} 0%, #FFE2A8 70%, #FFC46B 100%)`}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Burst cx={540} cy={1150} r={1400} n={22} />
          <Jureco positionX={790} positionY={1010} scale={1.5} debtState={2} expression="mischievous" animation="none" shadow={false} />
          <ZeRaiz {...zeV} />
          <HeldPhone ze={zeV} scale={0.42} rotate={8} dx={150} dy={-170} total={total} minimo={minimo} />
          <Title x={540} y={300} size={190} lines={['SÓ O', 'MÍNIMO?']} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 30% 60%, ${PALETTE.creme} 0%, #FFE2A8 60%, #FFB860 100%)`}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Burst cx={330} cy={430} r={1100} />
        <Jureco positionX={1075} positionY={700} scale={1.15} debtState={2} expression="mischievous" animation="none" />
        <ZeRaiz {...zeH} />
        <HeldPhone ze={zeH} scale={0.34} rotate={8} dx={118} dy={-140} total={total} minimo={minimo} />
        <Title x={1000} y={150} size={118} lines={['SÓ O', 'MÍNIMO?']} />
      </svg>
    </AbsoluteFill>
  );
};
