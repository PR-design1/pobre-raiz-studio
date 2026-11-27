// Fatura / boleto (10.18). Valores sempre recebidos como dados (10.25).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';
import {formatBRL, type Cents} from '../utils/money';

export const Bill: React.FC<{title?: string; amount?: Cents; width?: number; rotation?: number; accent?: string}> = ({title = 'FATURA', amount, width = 220, rotation = 0, accent = PALETTE.vermelho}) => {
  const h = width * 1.3;
  return (
    <g transform={`rotate(${rotation})`}>
      <path d={`M${-width / 2},${-h / 2} L${width / 2},${-h / 2} L${width / 2},${h / 2 - 12} l-${width / 8},12 l-${width / 8},-12 l-${width / 8},12 l-${width / 8},-12 l-${width / 8},12 l-${width / 8},-12 l-${width / 8},12 l-${width / 8},-12 Z`} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto - 1} strokeLinejoin="round" />
      <rect x={-width / 2} y={-h / 2} width={width} height={h * 0.18} fill={accent} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto - 1} />
      <text y={-h / 2 + h * 0.13} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={width * 0.13} fill={PALETTE.branco}>{title}</text>
      {[0.32, 0.44, 0.56].map((k) => <rect key={k} x={-width * 0.38} y={-h / 2 + h * k} width={width * (k === 0.44 ? 0.5 : 0.76)} height={6} rx={3} fill="#D9D2C3" />)}
      {amount !== undefined ? <text y={h * 0.2} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={width * 0.14} fill={PALETTE.preto}>{formatBRL(amount)}</text> : null}
      <g>{Array.from({length: 22}).map((_, i) => <rect key={i} x={-width * 0.38 + i * width * 0.035} y={h * 0.3} width={i % 3 === 0 ? 4 : 2} height={h * 0.08} fill={PALETTE.preto} />)}</g>
    </g>
  );
};
