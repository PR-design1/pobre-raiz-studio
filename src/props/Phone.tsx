// Celular reutilizável (10.18). Conteúdo da tela é independente (13.16).
import React from 'react';
import {OUTLINE, PALETTE} from '../config/brand';

export type PhoneProps = {width?: number; screen?: React.ReactNode; screenColor?: string; rotation?: number};

export const Phone: React.FC<PhoneProps> = ({width = 74, screen, screenColor = PALETTE.azulEscuro, rotation = 0}) => {
  const h = width * 1.9;
  return (
    <g transform={`rotate(${rotation})`}>
      <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={width * 0.16} fill={PALETTE.preto} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
      <rect x={-width / 2 + 6} y={-h / 2 + 10} width={width - 12} height={h - 20} rx={width * 0.1} fill={screenColor} />
      <g transform={`translate(0,0)`}>{screen}</g>
      <rect x={-width * 0.14} y={-h / 2 + 4} width={width * 0.28} height={4} rx={2} fill="#333" />
    </g>
  );
};
