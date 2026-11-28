// Envelope com etiqueta e sacola de compras (EP003). Desenhos genéricos, sem marcas.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const O = OUTLINE.objeto;

// Envelope com dinheiro aparecendo; fill 0..1 mostra as notas saindo pela boca
export const Envelope: React.FC<{label: string; pct?: string; color?: string; width?: number; fill?: number}> = ({label, pct, color = PALETTE.amarelo, width = 260, fill = 1}) => {
  const k = width / 260;
  return (
    <g transform={`scale(${k})`}>
      {fill > 0 ? (
        <g transform={`translate(0,${(1 - fill) * 60})`}>
          <rect x={-90} y={-120} width={180} height={90} rx={8} fill="#6CC08E" stroke={K} strokeWidth={O - 1} transform="rotate(-6)" />
          <rect x={-80} y={-110} width={170} height={84} rx={8} fill="#7FD3A0" stroke={K} strokeWidth={O - 1} transform="rotate(5)" />
        </g>
      ) : null}
      <rect x={-130} y={-80} width={260} height={170} rx={14} fill={color} stroke={K} strokeWidth={O} />
      <path d="M-130,-80 L0,10 L130,-80" fill="none" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
      <rect x={-110} y={24} width={220} height={52} rx={10} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
      <text y={60} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={label.length > 14 ? 26 : 32} fill={K}>{label}</text>
      {pct ? (
        <g transform="translate(108,-70)">
          <circle r={38} fill={PALETTE.branco} stroke={K} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={30} fill={K}>{pct}</text>
        </g>
      ) : null}
    </g>
  );
};

// Sacola de compras com um objeto aparecendo
export const ShoppingBag: React.FC<{width?: number; color?: string; tag?: string}> = ({width = 140, color = PALETTE.laranja, tag}) => {
  const k = width / 140;
  return (
    <g transform={`scale(${k})`}>
      <path d="M-34,-70 Q-34,-112 0,-112 Q34,-112 34,-70" fill="none" stroke={K} strokeWidth={O} strokeLinecap="round" />
      <path d="M-62,-70 L62,-70 L70,70 L-70,70 Z" fill={color} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      {tag ? (
        <g transform="translate(0,4) rotate(-8)">
          <rect x={-58} y={-22} width={116} height={44} rx={8} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
          <text y={10} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={tag.length > 5 ? 20 : 28} fill={PALETTE.vermelho}>{tag}</text>
        </g>
      ) : null}
    </g>
  );
};
