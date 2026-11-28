// Balão de pensamento/imaginação (decisão P8 do criador: permitido). Mostra o que o personagem IMAGINA.
// Nunca contém falas (só imagens e números). appear 0..1; tail aponta para (tailX, tailY) relativo ao centro.
import React from 'react';
import {OUTLINE, PALETTE} from '../config/brand';

export const ThoughtBubble: React.FC<{w: number; h: number; appear: number; tailX: number; tailY: number; children: React.ReactNode}> = ({w, h, appear, tailX, tailY, children}) => {
  if (appear <= 0) return null;
  const K = PALETTE.preto;
  const bumps = 14;
  const path = Array.from({length: bumps}).map((_, i) => {
    const a = (i / bumps) * Math.PI * 2;
    return {x: Math.cos(a) * w / 2, y: Math.sin(a) * h / 2};
  });
  return (
    <g transform={`scale(${appear})`} opacity={Math.min(1, appear * 1.5)}>
      {/* bolinhas até a cabeça */}
      {[0.55, 0.75, 0.9].map((k, i) => (
        <circle key={i} cx={tailX * k} cy={h / 2 * (1 - k) + tailY * k} r={22 - i * 6} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto - 1} />
      ))}
      {path.map((p, i) => <circle key={i} cx={p.x * 0.92} cy={p.y * 0.9} r={Math.min(w, h) * 0.2} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />)}
      <ellipse rx={w / 2} ry={h / 2} fill={PALETTE.branco} />
      <clipPath id="balao-clip"><ellipse rx={w / 2 - 14} ry={h / 2 - 14} /></clipPath>
      <g clipPath="url(#balao-clip)">{children}</g>
    </g>
  );
};

// Mini cenário de loja de tênis (genérica, sem marcas) para caber no balão
export const SneakerStore: React.FC<{price: string}> = ({price}) => {
  const K = PALETTE.preto;
  const sneaker = (x: number, y: number, c: string, s = 1) => (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-46,10 L-46,-12 Q-40,-26 -16,-24 L6,-6 Q30,-2 44,4 Q50,10 46,16 L-46,16 Z" fill={c} stroke={K} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-48} y={12} width={96} height={10} rx={5} fill={PALETTE.branco} stroke={K} strokeWidth={3} />
      <path d="M-20,-14 L-4,-14 M-14,-6 L2,-6" stroke={PALETTE.branco} strokeWidth={3} />
    </g>
  );
  return (
    <g>
      <rect x={-300} y={-200} width={600} height={400} fill="#FFE9C2" />
      {/* toldo listrado */}
      {Array.from({length: 10}).map((_, i) => <rect key={i} x={-300 + i * 60} y={-200} width={60} height={60} fill={i % 2 ? PALETTE.branco : PALETTE.vermelho} />)}
      <text y={-150} textAnchor="middle" fontFamily="'Fredoka', sans-serif" fontWeight={700} fontSize={40} fill={K} stroke={PALETTE.branco} strokeWidth={6} paintOrder="stroke">LOJA</text>
      {/* prateleiras */}
      {[-60, 40].map((y) => <rect key={y} x={-230} y={y} width={300} height={12} fill={PALETTE.marrom} stroke={K} strokeWidth={3} />)}
      {sneaker(-180, -78, PALETTE.azulClaro, 0.7)}{sneaker(-90, -78, PALETTE.verde, 0.7)}{sneaker(0, -78, PALETTE.amarelo, 0.7)}
      {sneaker(-180, 22, PALETTE.roxo, 0.7)}{sneaker(-90, 22, PALETTE.laranja, 0.7)}{sneaker(0, 22, PALETTE.azulEscuro, 0.7)}
      {/* o tênis dos sonhos, em destaque */}
      <ellipse cx={160} cy={110} rx={110} ry={26} fill={PALETTE.amarelo} opacity={0.5} />
      {sneaker(160, 70, PALETTE.vermelho, 1.6)}
      <g transform="translate(170,-60) rotate(8)">
        <rect x={-70} y={-30} width={140} height={60} rx={10} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
        <text y={12} textAnchor="middle" fontFamily="'Nunito', sans-serif" fontWeight={900} fontSize={34} fill={PALETTE.vermelho}>{price}</text>
      </g>
    </g>
  );
};
