// Televisão com tela independente (13.16): o conteúdo da tela é passado como filho.
import React from 'react';
import {OUTLINE, PALETTE} from '../config/brand';

export const Tv: React.FC<{width?: number; on?: number; children?: React.ReactNode}> = ({width = 520, on = 0, children}) => {
  const h = width * 0.58;
  const id = `tvclip-${Math.round(width)}`;
  return (
    <g>
      <defs><clipPath id={id}><rect x={-width / 2 + 14} y={-h / 2 + 14} width={width - 28} height={h - 28} rx={8} /></clipPath></defs>
      <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={18} fill={PALETTE.preto} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
      <rect x={-width / 2 + 14} y={-h / 2 + 14} width={width - 28} height={h - 28} rx={8} fill="#22303F" />
      <g clipPath={`url(#${id})`} opacity={on}>
        <rect x={-width / 2} y={-h / 2} width={width} height={h} fill={PALETTE.azulClaro} />
        {children}
      </g>
      <path d={`M${-width / 2 + 30},${-h / 2 + 22} L${-width / 2 + 120},${-h / 2 + 22} L${-width / 2 + 40},${h / 2 - 22} L${-width / 2 + 22},${h / 2 - 22}Z`} fill={PALETTE.branco} opacity={0.07} />
      <rect x={-width * 0.06} y={h / 2} width={width * 0.12} height={22} fill={PALETTE.preto} />
      <rect x={-width * 0.18} y={h / 2 + 18} width={width * 0.36} height={12} rx={6} fill={PALETTE.preto} />
    </g>
  );
};
