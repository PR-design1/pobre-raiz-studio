// Cartão de crédito fictício (10.18). Sem marca, bandeira ou banco real (5.10 / 14.34).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';

export const CreditCard: React.FC<{width?: number; color?: string; flipX?: number; label?: string}> = ({width = 240, color = PALETTE.azulEscuro, flipX = 1, label = 'CRÉDITO'}) => {
  const h = width / 1.586;
  const front = flipX >= 0;
  return (
    <g transform={`scale(${Math.max(Math.abs(flipX), 0.04)},1)`}>
      <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={width * 0.07} fill={color} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
      {front ? (
        <g>
          <path d={`M${-width / 2 + 6},${h * 0.05} Q0,${-h * 0.3} ${width / 2 - 6},${-h * 0.15}`} stroke={PALETTE.branco} strokeWidth={width * 0.03} fill="none" opacity={0.12} />
          <rect x={-width * 0.38} y={-h * 0.18} width={width * 0.17} height={h * 0.25} rx={width * 0.02} fill={PALETTE.amarelo} stroke={PALETTE.preto} strokeWidth={2} />
          <text x={-width * 0.38} y={h * 0.33} fontFamily={fontFamily(FONTS.numeros)} fontWeight={800} fontSize={width * 0.075} fill={PALETTE.branco}>•••• 4821</text>
          <text x={width * 0.4} y={-h * 0.27} textAnchor="end" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={width * 0.07} fill={PALETTE.amarelo}>{label}</text>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${width * (0.24 + i * 0.045)},${-h * 0.02 - width * 0.03} q${width * 0.025},${width * 0.03} 0,${width * 0.06}`} stroke={PALETTE.branco} strokeWidth={width * 0.012} fill="none" />
          ))}
        </g>
      ) : (
        <rect x={-width / 2} y={-h * 0.3} width={width} height={h * 0.16} fill={PALETTE.preto} />
      )}
    </g>
  );
};
