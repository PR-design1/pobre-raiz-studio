// Props do EP010 "Quando a renda muda todo mês": barras de faturamento por semana (números grandes), bomba de
// combustível que "bebe" parte da barra, linha do mês fraco e o colchão que guarda a sobra e amortece o Zé.
// Valores ilustrativos.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#3E2A22';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type Semana = {rotulo: string; valor: number};
export const SEMANAS_ZE: Semana[] = [
  {rotulo: 'Sem 1', valor: 900}, {rotulo: 'Sem 2', valor: 300}, {rotulo: 'Sem 3', valor: 650}, {rotulo: 'Sem 4', valor: 480},
];

/** Gráfico de barras semanal. `cresce` 0..1 (barras sobem uma a uma); `bebe` 0..1 a bomba tira a parte do carro
 *  (fração `custoCarro` de cada barra fica cinza com ícone de combustível); `linhaFraca` desenha o mês fraco. */
export const BarrasSemana: React.FC<{cresce: number; bebe?: number; custoCarro?: number; linhaFraca?: number; semanas?: Semana[]; s?: number}> = ({cresce, bebe = 0, custoCarro = 0.3, linhaFraca = 0, semanas = SEMANAS_ZE, s = 1}) => {
  const max = 1000, H = 560, W = 170, gap = 70;
  const total = semanas.length * (W + gap) - gap;
  const fraco = Math.min(...semanas.map((x) => x.valor)) * (1 - custoCarro);
  return (
    <g transform={`scale(${s})`}>
      <rect x={-60} y={-H - 90} width={total + 120} height={H + 190} rx={24} fill="#FFFFFF" opacity={0.94} stroke={K} strokeWidth={7} />
      <path d={`M-20,10 L${total + 20},10`} stroke={K} strokeWidth={6} />
      {semanas.map((sm, i) => {
        const vis = interpolate(cresce, [i / semanas.length, (i + 0.8) / semanas.length], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
        const h = (sm.valor / max) * H * vis, x = i * (W + gap);
        const hc = h * custoCarro * interpolate(bebe, [0, 1], [0, 1], clamp);
        const bom = sm.valor >= 600;
        return (
          <g key={sm.rotulo}>
            <rect x={x + 10} y={10 - h + 10} width={W} height={h} rx={12} fill={SOMBRA} opacity={0.12} />
            <rect x={x} y={10 - h} width={W} height={h} rx={12} fill={bom ? PALETTE.verde : '#F4A261'} stroke={K} strokeWidth={6} />
            {hc > 0 ? <rect x={x} y={10 - h} width={W} height={hc} rx={12} fill="#9AA3AD" stroke={K} strokeWidth={6} /> : null}
            {hc > 44 ? <text x={x + W / 2} y={10 - h + hc / 2 + 12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={32} fill="#FFFFFF" stroke={K} strokeWidth={4} paintOrder="stroke">CARRO</text> : null}
            {vis > 0.5 ? <text x={x + W / 2} y={-h - 18} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={52} fill={K}>R$ {sm.valor}</text> : null}
            <text x={x + W / 2} y={66} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill="#2B3A67">{sm.rotulo}</text>
          </g>
        );
      })}
      {linhaFraca > 0 ? (
        <g opacity={linhaFraca}>
          <path d={`M-40,${10 - (fraco / max) * H} L${(total + 40) * linhaFraca},${10 - (fraco / max) * H}`} stroke={PALETTE.vermelho} strokeWidth={8} strokeDasharray="24 14" />
          <rect x={-30} y={10 - (fraco / max) * H + 18} width={290} height={62} rx={12} fill={PALETTE.vermelho} stroke={K} strokeWidth={5} />
          <text x={115} y={10 - (fraco / max) * H + 62} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill="#FFFFFF">MÊS FRACO</text>
        </g>
      ) : null}
    </g>
  );
};

/** Bomba de combustível com mangueira; `bebendo` 0..1 faz o visor girar e gotas subirem pela mangueira. */
export const BombaCombustivel: React.FC<{bebendo: number; t: number; s?: number}> = ({bebendo, t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={20} cy={10} rx={150} ry={18} fill={SOMBRA} opacity={0.18} />
    <rect x={-110} y={-520} width={220} height={520} rx={22} fill={PALETTE.vermelho} stroke={K} strokeWidth={9} />
    <rect x={-80} y={-470} width={160} height={110} rx={12} fill="#FFFFFF" stroke={K} strokeWidth={6} />
    <text y={-400} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={44} fill={K}>{bebendo > 0 ? `R$ ${Math.round(bebendo * 270)}` : 'R$ 0'}</text>
    {/* gota de combustível (desenho, grande) */}
    <path d="M0,-330 Q-60,-250 -60,-210 Q-60,-150 0,-150 Q60,-150 60,-210 Q60,-250 0,-330 Z" fill="#F2C14E" stroke={K} strokeWidth={7} />
    <path d="M-28,-215 Q-28,-185 -6,-178" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    <path d="M110,-320 Q240,-300 230,-120 Q220,-40 280,-30" fill="none" stroke={K} strokeWidth={30} strokeLinecap="round" />
    <path d="M110,-320 Q240,-300 230,-120 Q220,-40 280,-30" fill="none" stroke="#2B2B2E" strokeWidth={20} strokeLinecap="round" />
    {bebendo > 0 ? [0, 1, 2].map((k) => {
      const u = (t * 1.5 + k / 3) % 1;
      return <circle key={k} cx={280 - u * 60} cy={-30 - u * 250} r={10} fill="#F2C14E" stroke={K} strokeWidth={3} opacity={1 - u} />;
    }) : null}
  </g>
);

/** Colchão fofinho (o "colchão" financeiro). `moedas` 0..1 enche de moedas; `quica` 0..1 afunda e volta (impacto). */
export const Colchao: React.FC<{moedas: number; quica?: number; t: number; s?: number}> = ({moedas, quica = 0, t, s = 1}) => {
  const af = Math.sin(Math.min(1, quica) * Math.PI) * 40;
  const n = Math.round(moedas * 12);
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={30} cy={20} rx={420} ry={30} fill={SOMBRA} opacity={0.2} />
      <g transform={`translate(0,${af * 0.3}) scale(1,${1 - af / 400})`}>
        <path d="M-400,-170 Q-420,-200 -380,-210 L380,-210 Q420,-200 400,-170 L400,-10 Q400,20 370,20 L-370,20 Q-400,20 -400,-10 Z" fill="#BDE3FF" stroke={K} strokeWidth={9} />
        {[-260, -90, 90, 260].map((x) => <circle key={x} cx={x} cy={-100} r={10} fill="#8CC4EA" stroke={K} strokeWidth={4} />)}
        <path d="M-380,-180 L380,-180" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />
        <path d="M-400,-60 L400,-60" stroke="#8CC4EA" strokeWidth={6} />
        {Array.from({length: n}).map((_, i) => (
          <g key={i} transform={`translate(${-300 + (i % 6) * 120},${-230 - Math.floor(i / 6) * 34})`}>
            <ellipse rx={44} ry={16} fill="#F2C14E" stroke={K} strokeWidth={5} />
            <text y={8} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={22} fill={K}>R$</text>
          </g>
        ))}
      </g>
      <text y={110} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={K} stroke="#FFFFFF" strokeWidth={8} paintOrder="stroke">COLCHÃO</text>
      {moedas > 0 && moedas < 1 ? <g transform={`translate(${Math.sin(t * 3) * 60},${-420 + ((t * 300) % 180)})`}><ellipse rx={44} ry={16} fill="#F2C14E" stroke={K} strokeWidth={5} /></g> : null}
    </g>
  );
};
