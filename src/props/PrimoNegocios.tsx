// Props do CAUSOS003 "Todo mundo tem um primo assim": cartaz de negócio que troca (linha do tempo dos negócios),
// pirâmide de bonequinhos que cresce e desmorona, placas de alerta que caem do céu, pasta de "negócios".
// Tudo genérico e fictício (sem marcas, sem moedas reais).
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type Negocio = 'perfume' | 'curso' | 'moeda' | 'bichos';
const NEG: Record<Negocio, {titulo: string; sub: string; cor: string}> = {
  perfume: {titulo: 'PERFUMES', sub: 'revenda e fique rico!', cor: '#E78FB3'},
  curso: {titulo: 'CURSO FIQUE RICO', sub: 'em 7 dias!', cor: '#F2C14E'},
  moeda: {titulo: 'MOEDA QUE SÓ SOBE', sub: '10% por semana!', cor: '#4CC38A'},
  bichos: {titulo: 'FAZENDA DE BICHOS', sub: 'lucro garantido!', cor: '#F4A261'},
};

/** Cartaz de papelão que o Primo segura; `flip` 0..1 gira o cartaz ao trocar de negócio (meia volta). */
export const CartazNegocio: React.FC<{n: Negocio; flip?: number; s?: number}> = ({n, flip = 0, s = 1}) => {
  const d = NEG[n];
  const sx = Math.abs(Math.cos(flip * Math.PI)) * 0.98 + 0.02;
  return (
    <g transform={`scale(${s * sx},${s})`}>
      <path d="M0,40 L0,260" stroke="#8B5A2B" strokeWidth={16} strokeLinecap="round" />
      <rect x={-190} y={-150} width={380} height={200} rx={10} fill="#F3E3C3" stroke={K} strokeWidth={7} />
      <rect x={-176} y={-136} width={352} height={172} rx={8} fill={d.cor} stroke={K} strokeWidth={4} />
      <text y={-62} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={d.titulo.length > 14 ? 34 : 44} fill={PALETTE.branco} stroke={K} strokeWidth={7} paintOrder="stroke">{d.titulo}</text>
      <text y={4} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill={K}>{d.sub}</text>
      {n === 'moeda' ? <path d="M120,10 L150,-20 M150,-20 L132,-20 M150,-20 L150,-2" fill="none" stroke={K} strokeWidth={6} strokeLinecap="round" /> : null}
    </g>
  );
};

/** Bonequinho simples da pirâmide (cabeça + corpo), com cor e rosto. */
const Boneco: React.FC<{x: number; y: number; cor: string; triste?: boolean}> = ({x, y, cor, triste}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-22,0 Q-24,-34 0,-36 Q24,-34 22,0 Z" fill={cor} stroke={K} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={0} cy={-52} r={18} fill="#F2CFAE" stroke={K} strokeWidth={4} />
    <circle cx={-6} cy={-54} r={2.6} fill={K} /><circle cx={6} cy={-54} r={2.6} fill={K} />
    <path d={triste ? 'M-6,-43 Q0,-48 6,-43' : 'M-6,-46 Q0,-40 6,-46'} fill="none" stroke={K} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);

/** Pirâmide de bonequinhos: `cresce` 0..1 (linhas surgindo de cima para baixo: quem entra depois fica embaixo),
 *  `queda` 0..1 (desmorona; os da base ficam com o "PREJUÍZO"). As setas de dinheiro sobem da base para o topo. */
export const PiramideBonecos: React.FC<{cresce: number; queda?: number; t: number}> = ({cresce, queda = 0, t}) => {
  const linhas = 5;
  const cores = ['#E63946', '#F2C14E', '#3A86FF', '#2E8B57', '#9B5DE5'];
  const els: React.ReactNode[] = [];
  for (let r = 0; r < linhas; r++) {
    const vis = interpolate(cresce, [r / linhas, (r + 0.8) / linhas], [0, 1], clamp);
    if (vis <= 0) continue;
    const n = r + 1;
    for (let i = 0; i < n; i++) {
      const bx = (i - (n - 1) / 2) * 62, by = r * 78;
      // queda: base escorrega primeiro; tudo cai e gira
      const atraso = (linhas - 1 - r) * 0.08;
      const q = interpolate(queda, [atraso, atraso + 0.5], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
      const dx = q * (bx * 1.6 + Math.sin(i * 7 + r) * 60), dy = q * (linhas * 78 - by + 40), rot = q * (i % 2 ? 70 : -70);
      els.push(
        <g key={`${r}-${i}`} opacity={vis} transform={`translate(${dx},${dy}) rotate(${rot} ${bx} ${by})`}>
          <Boneco x={bx} y={by + (1 - vis) * -30} cor={cores[(r + i) % 5]} triste={queda > 0.3 && r === linhas - 1} />
        </g>,
      );
    }
  }
  const setas = queda < 0.05 && cresce > 0.9;
  return (
    <g>
      {setas ? [0, 1, 2].map((k) => {
        const u = (t * 0.8 + k / 3) % 1;
        return <text key={k} x={-150 + k * 150} y={360 - u * 300} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill="#2E8B57" stroke={K} strokeWidth={5} paintOrder="stroke" opacity={1 - u}>R$↑</text>;
      }) : null}
      {els}
      {queda > 0.55 ? (
        <g transform={`translate(0,${linhas * 78 + 60}) scale(${interpolate(queda, [0.55, 0.75], [0.4, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}>
          <rect x={-170} y={-40} width={340} height={70} rx={12} fill={PALETTE.vermelho} stroke={K} strokeWidth={6} />
          <text y={10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill={PALETTE.branco}>PREJUÍZO</text>
        </g>
      ) : null}
    </g>
  );
};

/** Placa de alerta que cai do céu e quica no chão. `p` 0..1. */
export const PlacaAlerta: React.FC<{texto: string; p: number; cor?: string}> = ({texto, p, cor = PALETTE.amarelo}) => {
  const y = interpolate(p, [0, 0.55, 0.75, 1], [-900, 0, -40, 0], {...clamp, easing: Easing.inOut(Easing.quad)});
  const rot = interpolate(p, [0, 0.55, 0.75, 1], [-14, 4, -2, 0], clamp);
  return (
    <g transform={`translate(0,${y}) rotate(${rot})`}>
      <path d="M0,0 L0,190" stroke="#8B5A2B" strokeWidth={16} strokeLinecap="round" />
      <path d="M0,-170 L150,0 L0,30 L-150,0 Z" fill="none" />
      <rect x={-200} y={-150} width={400} height={150} rx={16} fill={cor} stroke={K} strokeWidth={8} />
      <path d="M-170,-120 L-140,-150 M140,-150 L170,-120" stroke={K} strokeWidth={4} opacity={0.3} />
      <text y={-60} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={texto.length > 14 ? 38 : 46} fill={K}>{texto}</text>
      <text y={-14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill={PALETTE.vermelho}>⚠ alerta</text>
    </g>
  );
};
