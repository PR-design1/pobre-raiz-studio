// Etiquetadora manual (a "maquininha de remarcar preço" dos anos 80/90) e a pilha de etiquetas coladas umas por
// cima das outras (animação nova do HISTORIA01). Genéricas, sem marca. Preços ILUSTRATIVOS em cruzeiros reais.
import React from 'react';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const N = fontFamily(FONTS.numeros);
const T = fontFamily(FONTS.titulo);

/** etiquetadora vista de lado, bico para a direita; aperto 0..1 (gatilho) solta uma etiqueta */
export const Etiquetadora: React.FC<{s?: number; aperto?: number}> = ({s = 1, aperto = 0}) => (
  <g transform={`scale(${s})`}>
    {/* rolo de etiquetas em cima */}
    <circle cx={-10} cy={-96} r={44} fill="#F4F1EA" stroke={K} strokeWidth={5} />
    <circle cx={-10} cy={-96} r={16} fill="#C9CED6" stroke={K} strokeWidth={4} />
    <path d="M30,-80 Q70,-66 86,-40" fill="none" stroke="#F4F1EA" strokeWidth={12} />
    {/* corpo */}
    <path d="M-80,-50 L90,-50 Q118,-48 118,-22 L118,6 L-60,6 Q-86,6 -86,-20 Z" fill="#E63946" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-40} y={-42} width={96} height={30} rx={6} fill="#2F3337" stroke={K} strokeWidth={4} />
    {['1', '2', '5', '0'].map((d, i) => <text key={i} x={-28 + i * 22} y={-20} fontFamily={N} fontWeight={900} fontSize={22} fill="#F4F1EA">{d}</text>)}
    {/* cabo e gatilho */}
    <path d="M-60,6 L-70,110 Q-70,126 -52,126 L-24,126 Q-10,126 -12,110 L-4,6 Z" fill="#B02A35" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M4,6 Q${30 - aperto * 14},40 ${10 - aperto * 10},86`} fill="none" stroke="#2F3337" strokeWidth={12} strokeLinecap="round" />
    {/* bico + etiqueta saindo */}
    <rect x={110} y={-10} width={26} height={18} rx={4} fill="#2F3337" stroke={K} strokeWidth={4} />
    {aperto > 0.3 ? <rect x={136} y={-12} width={44 * aperto} height={22} rx={3} fill="#FFFFFF" stroke={K} strokeWidth={3} /> : null}
    <path d="M-60,-44 L60,-44" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
  </g>
);

/** pilha de etiquetas: cada nova cobre a anterior, um pouco torta; n pode ser fracionário (a última entra com "plim") */
export const PilhaEtiquetas: React.FC<{precos: string[]; n: number; w?: number}> = ({precos, n, w = 200}) => {
  const k = Math.min(precos.length, Math.ceil(n));
  return (
    <g>
      {precos.slice(0, k).map((p, i) => {
        const frac = i < Math.floor(n) ? 1 : n - Math.floor(n);
        const rot = Math.sin(i * 2.1) * 7;
        const dx = Math.sin(i * 1.3) * w * 0.05, dy = -i * 3;
        const sc = 1.25 - 0.25 * Math.min(1, frac * 1.4);
        const novo = i === k - 1;
        return (
          <g key={i} transform={`translate(${dx},${dy}) rotate(${rot}) scale(${sc})`} opacity={Math.min(1, frac * 2)}>
            <rect x={-w / 2} y={-w * 0.3} width={w} height={w * 0.6} rx={6} fill={novo ? '#FFFFFF' : '#F6F1E3'} stroke={K} strokeWidth={4} />
            <text y={-w * 0.1} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={w * 0.12} fill="#6B7A8C">CR$</text>
            <text y={w * 0.18} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={w * 0.24} fill={novo ? PALETTE.vermelho : '#3A3F47'}>{p}</text>
          </g>
        );
      })}
    </g>
  );
};
