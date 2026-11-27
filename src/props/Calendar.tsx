// Calendário de parede (10.18) com virada de página animável (flip 0..1).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';

export const MONTHS_PT = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

const Page: React.FC<{label: string; w: number; h: number; mark?: number}> = ({label, w, h, mark}) => (
  <g>
    <rect x={-w / 2} y={0} width={w} height={h} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto - 2} />
    <text y={h * 0.28} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={w * 0.24} fill={PALETTE.azulEscuro}>{label}</text>
    {Array.from({length: 28}).map((_, i) => (
      <rect key={i} x={-w * 0.42 + (i % 7) * w * 0.12} y={h * 0.4 + Math.floor(i / 7) * h * 0.13} width={w * 0.09} height={h * 0.09} rx={3} fill={mark === i ? PALETTE.vermelho : '#E4DCCB'} />
    ))}
  </g>
);

export const Calendar: React.FC<{month: string; nextMonth?: string; flip?: number; width?: number; mark?: number}> = ({month, nextMonth, flip = 0, width = 200, mark}) => {
  const w = width, h = width * 1.05;
  const f = Math.max(0, Math.min(1, flip));
  return (
    <g>
      <rect x={-w / 2 - 8} y={-h * 0.18} width={w + 16} height={h * 1.2} rx={10} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto - 1} />
      <Page label={nextMonth ?? month} w={w} h={h} mark={mark} />
      {f < 1 ? (
        <g transform={`scale(1,${1 - f})`}>
          <Page label={month} w={w} h={h} mark={mark} />
        </g>
      ) : null}
      {[-1, 1].map((s) => <circle key={s} cx={s * w * 0.28} cy={-h * 0.08} r={w * 0.06} fill="#555" stroke={PALETTE.preto} strokeWidth={4} />)}
    </g>
  );
};
