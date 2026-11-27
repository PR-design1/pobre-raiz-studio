// Nota e moeda estilizadas (10.18). Desenho genérico, propositalmente diferente das cédulas reais.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';

export const Banknote: React.FC<{width?: number; value?: string; rotation?: number}> = ({width = 200, value = 'R$', rotation = 0}) => {
  const h = width * 0.48;
  return (
    <g transform={`rotate(${rotation})`}>
      <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={8} fill="#6CC08E" stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto - 1} />
      <rect x={-width / 2 + 10} y={-h / 2 + 10} width={width - 20} height={h - 20} rx={6} fill="none" stroke={PALETTE.verde} strokeWidth={3} />
      <circle cx={0} cy={0} r={h * 0.3} fill={PALETTE.verde} opacity={0.35} />
      <text x={0} y={h * 0.12} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={h * 0.36} fill={PALETTE.verde}>{value}</text>
    </g>
  );
};

export const Coin: React.FC<{r?: number; spin?: number}> = ({r = 34, spin = 0}) => {
  const sx = Math.max(Math.abs(Math.cos((spin * Math.PI) / 180)), 0.12);
  return (
    <g transform={`scale(${sx},1)`}>
      <circle r={r} fill={PALETTE.amarelo} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto - 2} />
      <circle r={r * 0.74} fill="none" stroke="#C99A18" strokeWidth={3} />
      <text y={r * 0.34} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={r * 0.9} fill="#8A5D0C">$</text>
    </g>
  );
};
