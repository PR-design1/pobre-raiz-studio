// Props do EP007 "A lista que salvou o Natal do Zé" (e reaproveitados no LONGO02): lista de papel que desenrola com
// nomes e valores, selo do teto, barra do teto (termômetro que enche e muda de cor), arvorezinha de Natal da sala e
// filtro de flashback em sépia. Valores ilustrativos.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#5A2E1A';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const brl = (v: number) => `R$ ${v.toLocaleString('pt-BR')}`;

export type ItemLista = {nome: string; valor: number};
export const LISTA_RAIZ: ItemLista[] = [
  {nome: 'Mãe do Zé', valor: 80},
  {nome: 'Mãe da Dona Raiz', valor: 80},
  {nome: 'Amigo secreto', valor: 50},
  {nome: 'Sobrinhos', valor: 90},
  {nome: 'Juninho', valor: 40},
  {nome: 'Um mimo pros dois', valor: 60},
];

/** Lista de papel que desenrola de cima para baixo (`abre` 0..1); os itens aparecem um a um (`itens` 0..1);
 *  `teto` mostra o selo no topo; a soma aparece no rodapé quando todos os itens estão visíveis. */
export const ListaPapel: React.FC<{abre: number; itens?: number; teto?: number; lista?: ItemLista[]; s?: number}> = ({abre, itens = 1, teto = 400, lista = LISTA_RAIZ, s = 1}) => {
  const W = 520, linha = 64, H = 200 + lista.length * linha + 110;
  const h = interpolate(abre, [0, 1], [40, H], {...clamp, easing: Easing.out(Easing.cubic)});
  const soma = lista.reduce((a, b) => a + b.valor, 0);
  const nVis = Math.floor(itens * lista.length + 0.001);
  return (
    <g transform={`scale(${s})`}>
      <rect x={-W / 2 + 14} y={14} width={W} height={h} rx={10} fill={SOMBRA} opacity={0.15} />
      <clipPath id="lista-papel"><rect x={-W / 2} y={0} width={W} height={h} /></clipPath>
      <g clipPath="url(#lista-papel)">
        <rect x={-W / 2} y={0} width={W} height={H} fill="#FFFBEF" stroke={K} strokeWidth={6} />
        {Array.from({length: lista.length + 3}).map((_, i) => <path key={i} d={`M${-W / 2 + 20},${170 + i * linha} L${W / 2 - 20},${170 + i * linha}`} stroke="#BFD8EE" strokeWidth={3} />)}
        <path d={`M${-W / 2 + 60},0 L${-W / 2 + 60},${H}`} stroke="#F4A3A3" strokeWidth={3} />
        <text x={0} y={60} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill={K}>Presentes de Natal</text>
        {/* selo do teto */}
        <g transform="translate(0,118) rotate(-3)">
          <rect x={-150} y={-34} width={300} height={62} rx={10} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={36} fill={PALETTE.branco}>TETO: {brl(teto)}</text>
        </g>
        {lista.map((it, i) => (
          <g key={it.nome} opacity={i < nVis ? 1 : 0}>
            <text x={-W / 2 + 74} y={210 + i * linha} fontFamily={T} fontWeight={700} fontSize={30} fill="#2B3A67">{it.nome}</text>
            <text x={W / 2 - 26} y={210 + i * linha} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={30} fill="#2B3A67">{brl(it.valor)}</text>
          </g>
        ))}
        {nVis >= lista.length ? (
          <g>
            <path d={`M${-W / 2 + 40},${H - 100} L${W / 2 - 40},${H - 100}`} stroke={K} strokeWidth={4} />
            <text x={-W / 2 + 74} y={H - 52} fontFamily={T} fontWeight={800} fontSize={34} fill={K}>Total</text>
            <text x={W / 2 - 26} y={H - 52} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={36} fill={soma <= teto ? PALETTE.verde : PALETTE.vermelho}>{brl(soma)} ✔</text>
          </g>
        ) : null}
      </g>
      {/* rolinho de papel na ponta que desenrola */}
      <g transform={`translate(0,${h})`}>
        <rect x={-W / 2 - 10} y={-18} width={W + 20} height={36} rx={18} fill="#F3E7CC" stroke={K} strokeWidth={6} />
        <path d={`M${-W / 2 + 10},-6 L${W / 2 - 10},-6`} stroke="#FFFFFF" strokeWidth={5} opacity={0.7} />
      </g>
    </g>
  );
};

/** Barra do teto (termômetro): `valor` gasto até agora, `teto`; verde → amarelo (≥70%) → vermelho (≥95%); com
 *  "ACABOU" carimbado quando chega no teto. */
export const BarraTeto: React.FC<{valor: number; teto?: number; s?: number}> = ({valor, teto = 400, s = 1}) => {
  const f = Math.max(0, Math.min(1, valor / teto));
  const cor = f >= 0.95 ? PALETTE.vermelho : f >= 0.7 ? PALETTE.amarelo : PALETTE.verde;
  const H = 520, W = 90;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-W / 2 + 12} y={-H + 12} width={W} height={H} rx={W / 2} fill={SOMBRA} opacity={0.15} />
      <rect x={-W / 2} y={-H} width={W} height={H} rx={W / 2} fill="#FFFFFF" stroke={K} strokeWidth={7} />
      <clipPath id="barra-teto"><rect x={-W / 2 + 10} y={-H + 10} width={W - 20} height={H - 20} rx={(W - 20) / 2} /></clipPath>
      <g clipPath="url(#barra-teto)">
        <rect x={-W / 2} y={-10 - (H - 20) * f} width={W} height={(H - 20) * f + 10} fill={cor} />
        <rect x={-W / 2 + 18} y={-H + 20} width={12} height={H - 40} rx={6} fill="#FFFFFF" opacity={0.45} />
      </g>
      <circle cx={0} cy={36} r={62} fill={cor} stroke={K} strokeWidth={7} />
      {[0.25, 0.5, 0.75].map((m) => <path key={m} d={`M${W / 2},${-10 - (H - 20) * m} l26,0`} stroke={K} strokeWidth={5} />)}
      <text x={W / 2 + 34} y={-H + 26} fontFamily={N} fontWeight={900} fontSize={34} fill={K}>{brl(teto)}</text>
      <text x={0} y={50} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={30} fill={PALETTE.branco} stroke={K} strokeWidth={4} paintOrder="stroke">{Math.round(valor)}</text>
      {f >= 1 ? (
        <g transform={`translate(${W / 2 + 190},${-H * 0.55}) rotate(-14)`}>
          <rect x={-150} y={-46} width={300} height={92} rx={12} fill={PALETTE.branco} stroke={PALETTE.vermelho} strokeWidth={10} />
          <text y={24} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={62} fill={PALETTE.vermelho}>ACABOU</text>
        </g>
      ) : null}
    </g>
  );
};

/** Arvorezinha de Natal da sala (pequena, num vaso), com pisca-pisca e estrela. */
export const ArvorezinhaNatal: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const cores = ['#E63946', '#F2C14E', '#3A86FF', '#FFFFFF'];
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={30} cy={8} rx={170} ry={18} fill={SOMBRA} opacity={0.16} />
      <path d="M-80,-120 L80,-120 L64,0 L-64,0 Z" fill="#C0392B" stroke={K} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-90} y={-134} width={180} height={24} rx={6} fill="#A93226" stroke={K} strokeWidth={6} />
      <rect x={-18} y={-190} width={36} height={60} fill="#7A4E2D" stroke={K} strokeWidth={6} />
      {[[0, -560, 100], [0, -440, 150], [0, -320, 190]].map(([cx, cy, w], i) => (
        <path key={i} d={`M${cx},${cy - 110} L${cx + w},${cy + 120} Q${cx},${cy + 150} ${cx - w},${cy + 120} Z`} fill={i % 2 ? '#2E8B57' : '#3FA05A'} stroke={K} strokeWidth={7} strokeLinejoin="round" />
      ))}
      <path d="M20,-670 L190,-200 L60,-190 Z" fill={SOMBRA} opacity={0.1} />
      {Array.from({length: 12}).map((_, i) => {
        const yy = -600 + (i % 4) * 110 + Math.floor(i / 4) * 30, half = 60 + ((yy + 600) / 400) * 120;
        const xx = (((i * 61) % 200) / 100 - 1) * half * 0.75;
        const on = Math.floor(t * 3 + i) % 3 !== 0;
        return i % 2
          ? <circle key={i} cx={xx} cy={yy} r={15} fill={cores[i % 4]} stroke={K} strokeWidth={3} />
          : <g key={i}>{on ? <circle cx={xx} cy={yy} r={15} fill="#FFE9A8" opacity={0.4} /> : null}<circle cx={xx} cy={yy} r={6} fill="#FFF3B0" stroke={K} strokeWidth={2} /></g>;
      })}
      <g transform="translate(0,-690)">
        <circle r={44} fill="#FFE9A8" opacity={0.3 + Math.sin(t * 4) * 0.1} />
        <path d="M0,-40 L11,-12 L40,-12 L16,6 L25,36 L0,18 L-25,36 L-16,6 L-40,-12 L-11,-12 Z" fill="#F2C14E" stroke={K} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/** Filtro de flashback (sépia + vinheta), para o "no ano passado". Use como `<Flashback amount={0..1}>…</Flashback>`. */
export const Flashback: React.FC<{amount: number; children: React.ReactNode}> = ({amount, children}) => (
  <div style={{position: 'absolute', inset: 0, filter: `sepia(${amount * 0.85}) saturate(${1 - amount * 0.3}) contrast(${1 - amount * 0.05})`}}>
    {children}
    {amount > 0 ? <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(60,30,10,0.45) 100%)', opacity: amount}} /> : null}
  </div>
);
