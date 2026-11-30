// Props do HISTORIA02 "Tulipas, 1720 e 1929": bolha de sabão que cresce e ESTOURA (com respingos e "POP!"), bulbo de
// tulipa que cresce até o tamanho de uma casa e murcha, e o gráfico "montanha-russa" com as três bolhas lado a lado
// (cada curva sobe e despenca; rótulos grandes). Valores do gráfico = forma ilustrativa das três histórias.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Bolha de sabão: `cresce` 0..1 (raio aumenta, brilho girando); `estoura` 0..1 (some com respingos e "POP!"). */
export const BolhaSabao: React.FC<{cresce: number; estoura?: number; t: number; r?: number; rotulo?: string}> = ({cresce, estoura = 0, t, r = 260, rotulo}) => {
  const rr = r * interpolate(cresce, [0, 1], [0.15, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const id = React.useId().replace(/:/g, '');
  if (estoura >= 1) return null;
  if (estoura > 0) {
    const k = estoura;
    return (
      <g>
        {Array.from({length: 14}).map((_, i) => {
          const a = (i / 14) * Math.PI * 2, d = rr * (0.8 + k * 0.9);
          return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={14 * (1 - k)} fill="#BFE6FA" stroke={K} strokeWidth={3} opacity={1 - k} />;
        })}
        <text y={30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={140 * (0.8 + k * 0.4)} fill="#FFFFFF" stroke={K} strokeWidth={10} paintOrder="stroke" opacity={1 - k * 0.6}>POP!</text>
      </g>
    );
  }
  const osc = 1 + Math.sin(t * 3) * 0.02;
  return (
    <g transform={`scale(${osc},${2 - osc})`}>
      <defs>
        <radialGradient id={`bs${id}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.55} />
          <stop offset="0.55" stopColor="#BFE6FA" stopOpacity={0.18} />
          <stop offset="0.85" stopColor="#E9B5F2" stopOpacity={0.3} />
          <stop offset="1" stopColor="#9BD8F5" stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <circle r={rr} fill={`url(#bs${id})`} stroke={K} strokeWidth={6} />
      <path d={`M${-rr * 0.55},${-rr * 0.35} A${rr * 0.7},${rr * 0.7} 0 0 1 ${-rr * 0.1},${-rr * 0.7}`} fill="none" stroke="#FFFFFF" strokeWidth={rr * 0.08} strokeLinecap="round" opacity={0.85} />
      <circle cx={rr * 0.45} cy={rr * 0.45} r={rr * 0.06} fill="#FFFFFF" opacity={0.7} />
      {rotulo && cresce > 0.6 ? <text y={rr * 0.12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={Math.max(40, rr * 0.28)} fill="#FFFFFF" stroke={K} strokeWidth={8} paintOrder="stroke">{rotulo}</text> : null}
    </g>
  );
};

/** Bulbo de tulipa que cresce até virar do tamanho de uma casa (casinha ao lado, para comparar) e depois murcha.
 *  `cresce` 0..1, `murcha` 0..1. */
export const BulboCasa: React.FC<{cresce: number; murcha?: number; s?: number}> = ({cresce, murcha = 0, s = 1}) => {
  const g = interpolate(cresce, [0, 1], [0.25, 1], {...clamp, easing: Easing.out(Easing.back(1.3))}) * (1 - murcha * 0.7);
  return (
    <g transform={`scale(${s})`}>
      {/* casinha de comparação */}
      <g transform="translate(330,0)">
        <rect x={-150} y={-260} width={300} height={260} fill="#C97B4A" stroke={K} strokeWidth={8} />
        <path d="M-180,-260 L0,-420 L180,-260 Z" fill="#8E4A33" stroke={K} strokeWidth={8} strokeLinejoin="round" />
        <rect x={-40} y={-120} width={80} height={120} fill="#5A3A22" stroke={K} strokeWidth={6} />
        <rect x={-120} y={-210} width={60} height={60} fill="#FFE7A8" stroke={K} strokeWidth={5} />
        <rect x={60} y={-210} width={60} height={60} fill="#FFE7A8" stroke={K} strokeWidth={5} />
      </g>
      {/* bulbo + broto + flor (pende quando murcha) */}
      <g transform={`translate(-220,0) scale(${g})`}>
        <ellipse cx={0} cy={-170} rx={150} ry={170} fill="#C8925A" stroke={K} strokeWidth={10 / Math.max(g, 0.3)} />
        <path d="M-60,-300 Q0,-280 60,-300 M-90,-200 Q0,-180 90,-200" fill="none" stroke="#9C6B3E" strokeWidth={10} />
        <g transform={`rotate(${murcha * 70},0,-330)`}>
          <path d="M0,-330 L0,-560" stroke="#2E8B57" strokeWidth={18} />
          <path d="M0,-420 Q90,-450 110,-540" fill="none" stroke="#2E8B57" strokeWidth={16} />
          <path d="M-80,-560 Q-90,-680 -30,-650 L0,-720 L30,-650 Q90,-680 80,-560 Q0,-520 -80,-560 Z" fill={murcha > 0.5 ? '#9E5A5A' : '#E63946'} stroke={K} strokeWidth={10} />
          <path d="M-24,-650 L-14,-560 M24,-650 L14,-560" stroke="#FFFFFF" strokeWidth={10} opacity={murcha > 0.5 ? 0.3 : 0.9} />
        </g>
      </g>
      <text x={60} y={90} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill={K}>{murcha > 0.5 ? '1 bulbo = quase nada' : '1 bulbo = 1 casa'}</text>
    </g>
  );
};

/** Gráfico "montanha-russa": três bolhas lado a lado. `p` 0..1 desenha as curvas (cada uma sobe e despenca). */
export const MontanhaRussa: React.FC<{p: number; w?: number; h?: number}> = ({p, w = 1500, h = 620}) => {
  const series = [
    {nome: 'Tulipas', ano: '1637', cor: '#E63946'},
    {nome: 'Mares do Sul', ano: '1720', cor: '#3A86FF'},
    {nome: 'Bolsa de NY', ano: '1929', cor: '#2E8B57'},
  ];
  const sw = w / 3;
  const curva = (i: number) => {
    const x0 = i * sw + 40, x1 = (i + 1) * sw - 40, bw = x1 - x0;
    return `M${x0},${h - 60} C${x0 + bw * 0.35},${h - 70} ${x0 + bw * 0.45},${h - 120} ${x0 + bw * 0.55},60 C${x0 + bw * 0.62},40 ${x0 + bw * 0.66},${h - 200} ${x0 + bw * 0.75},${h - 90} L${x1},${h - 80}`;
  };
  return (
    <g>
      <rect x={-40} y={-120} width={w + 80} height={h + 260} rx={30} fill="#FFFFFF" stroke={K} strokeWidth={8} />
      <path d={`M0,${h} L${w},${h}`} stroke={K} strokeWidth={6} />
      <path d={`M0,${h} L0,0`} stroke={K} strokeWidth={6} />
      <text x={20} y={-50} fontFamily={T} fontWeight={800} fontSize={48} fill={K}>Preço</text>
      {series.map((sr, i) => {
        const vis = interpolate(p, [i / 3, (i + 0.9) / 3], [0, 1], clamp);
        return (
          <g key={sr.nome}>
            <path d={curva(i)} fill="none" stroke={sr.cor} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - vis} />
            <text x={i * sw + sw / 2} y={h + 60} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={46} fill={sr.cor}>{sr.nome}</text>
            <text x={i * sw + sw / 2} y={h + 112} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill="#6B7280">{sr.ano}</text>
            {vis > 0.95 ? <text x={i * sw + sw * 0.72} y={h - 220} textAnchor="middle" fontSize={70} fill={PALETTE.vermelho}>▼</text> : null}
          </g>
        );
      })}
    </g>
  );
};
