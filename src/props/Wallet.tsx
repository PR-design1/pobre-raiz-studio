// Carteira reutilizável (10.18): fechada ou aberta.
import React from 'react';
import {OUTLINE, PALETTE} from '../config/brand';

export const Wallet: React.FC<{open?: number; width?: number}> = ({open = 0, width = 96}) => {
  const h = width * 0.66;
  const o = Math.max(0, Math.min(1, open));
  return (
    <g>
      <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={10} fill={PALETTE.marrom} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
      <path d={`M${-width / 2 + 8},${-h / 2 + 10} L${width / 2 - 8},${-h / 2 + 10}`} stroke="#6E4A2F" strokeWidth={4} strokeDasharray="6 5" />
      {o > 0 ? (
        <g transform={`translate(0,${-h / 2}) scale(1,${-o})`}>
          <rect x={-width / 2} y={0} width={width} height={h * 0.9} rx={10} fill="#A0714D" stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
        </g>
      ) : null}
      <rect x={width / 2 - 26} y={-10} width={26} height={20} rx={6} fill="#6E4A2F" stroke={PALETTE.preto} strokeWidth={4} />
    </g>
  );
};
