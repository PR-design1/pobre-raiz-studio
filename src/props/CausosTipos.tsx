// Animações novas do CAUSOS002 (D17): dinheiro que vira fumaça, pilha de presentes, chuva de boletos de janeiro,
// coelho de pelúcia da cartola e guarda-chuva pequeno demais. Tudo genérico, sem marcas.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';
import {Banknote} from './Money';
import {shade} from '../utils/color';

const K = PALETTE.preto;
const O = OUTLINE.objeto;
const T = fontFamily(FONTS.titulo);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** leque de notas que vira fumaça com "puf" (k 0..1: 0 = notas inteiras; 0,35 = puf; 1 = fumaça sumiu) */
export const DinheiroFumaca: React.FC<{k: number; width?: number}> = ({k, width = 180}) => {
  const notas = clamp01(1 - k / 0.35);
  const fum = k < 0.3 ? 0 : clamp01((k - 0.3) / 0.7);
  return (
    <g>
      {notas > 0 ? (
        <g opacity={notas} transform={`scale(${0.6 + 0.4 * notas})`}>
          {[-18, 0, 18].map((r, i) => <g key={r} transform={`rotate(${r}) translate(${(i - 1) * 16},0)`}><Banknote width={width} value="R$" /></g>)}
        </g>
      ) : null}
      {fum > 0 && fum < 1 ? (
        <g opacity={1 - fum * fum}>
          {Array.from({length: 7}).map((_, i) => {
            const a = (i / 7) * Math.PI * 2;
            const d = 40 + fum * 150;
            return <circle key={i} cx={Math.cos(a) * d * 0.9} cy={Math.sin(a) * d * 0.6 - fum * 120} r={50 + fum * 40 - (i % 3) * 8} fill="#E9ECEF" stroke={K} strokeWidth={5} />;
          })}
          <circle cx={0} cy={-fum * 120} r={70 + fum * 30} fill="#F4F6F8" stroke={K} strokeWidth={5} />
          {fum < 0.45 ? <text y={-fum * 120 + 22} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={64} fill={PALETTE.azulEscuro}>PUF!</text> : null}
        </g>
      ) : null}
    </g>
  );
};

const CORES_PRESENTE = ['#E63946', '#2A9D8F', '#F4A261', '#7952B3', '#E9C46A', '#3A86D6', '#D62F8C'];
/** um presente (caixa + laço) */
export const Presente: React.FC<{w: number; h: number; cor: string; laco?: string; etiqueta?: string}> = ({w, h, cor, laco = PALETTE.amarelo, etiqueta}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={cor} stroke={K} strokeWidth={O} />
    <rect x={-w / 2} y={-h} width={w} height={h * 0.22} fill={shade(cor, -0.15)} stroke={K} strokeWidth={O - 2} />
    <rect x={-w * 0.08} y={-h} width={w * 0.16} height={h} fill={laco} stroke={K} strokeWidth={3} />
    <path d={`M0,${-h} q${-w * 0.3},${-h * 0.35} ${-w * 0.32},0 Z M0,${-h} q${w * 0.3},${-h * 0.35} ${w * 0.32},0 Z`} fill={laco} stroke={K} strokeWidth={4} strokeLinejoin="round" />
    {etiqueta ? (
      <g transform={`translate(${w * 0.34},${-h * 0.45}) rotate(10)`}>
        <path d="M0,-34 L180,-34 L180,34 L0,34 L-26,0 Z" fill={PALETTE.branco} stroke={K} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={-8} cy={0} r={6} fill={K} />
        <text x={88} y={-4} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={22} fill={PALETTE.azulEscuro}>pro vizinho</text>
        <text x={88} y={22} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={22} fill={PALETTE.azulEscuro}>do vizinho</text>
      </g>
    ) : null}
  </g>
);

/** pilha de presentes que cresce (n presentes já empilhados; o próximo cai com quique) */
export const PilhaPresentes: React.FC<{n: number; width?: number}> = ({n, width = 620}) => {
  const items: React.ReactNode[] = [];
  let y = 0;
  const total = Math.ceil(n);
  for (let i = 0; i < total; i++) {
    const w = width * (0.9 - (i % 4) * 0.12 - Math.floor(i / 4) * 0.08);
    const h = 120 + (i % 3) * 26;
    const x = Math.sin(i * 2.3) * width * 0.08;
    const frac = i < Math.floor(n) ? 1 : n - Math.floor(n);
    const drop = (1 - frac) * 500;
    const sq = frac < 1 ? 1 : 1;
    items.push(
      <g key={i} transform={`translate(${x},${y - drop}) rotate(${Math.sin(i * 1.7) * 4}) scale(${sq})`} opacity={frac > 0 ? 1 : 0}>
        <Presente w={w} h={h} cor={CORES_PRESENTE[i % CORES_PRESENTE.length]} etiqueta={i === 7 ? 'x' : undefined} />
      </g>,
    );
    y -= h - 6;
  }
  return <g>{items}</g>;
};

const ROTULOS = ['IMPOSTO', 'MATRÍCULA', 'MATERIAL ESCOLAR', 'IMPOSTO', 'MATRÍCULA', 'MATERIAL ESCOLAR', 'CONTA', 'IMPOSTO', 'MATRÍCULA'];
/** boleto genérico (papel com faixa colorida, rótulo e código de barras) */
export const Boleto: React.FC<{rotulo: string; w?: number; cor?: string}> = ({rotulo, w = 240, cor = PALETTE.laranja}) => {
  const h = w * 0.62;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={PALETTE.branco} stroke={K} strokeWidth={O - 1} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.3} rx={6} fill={cor} stroke={K} strokeWidth={O - 2} />
      <text y={-h / 2 + h * 0.22} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={Math.min(w * 0.11, (w * 1.6) / rotulo.length)} fill={PALETTE.branco}>{rotulo}</text>
      {Array.from({length: 22}).map((_, i) => <rect key={i} x={-w * 0.4 + i * w * 0.037} y={h * 0.08} width={i % 3 ? 3 : 6} height={h * 0.3} fill={K} />)}
    </g>
  );
};

/** chuva de boletos a partir de t0 (segundos), em uma faixa de largura `spread` */
export const ChuvaBoletos: React.FC<{t: number; t0: number; spread?: number; height?: number}> = ({t, t0, spread = 900, height = 1300}) => (
  <g>
    {ROTULOS.map((r, i) => {
      const st = t0 + i * 0.22;
      const k = (t - st) / 1.6;
      if (k <= 0) return null;
      const kk = Math.min(1, k);
      const x = ((i * 0.37) % 1 - 0.5) * spread;
      const y = -height + kk * height * (1 + (i % 3) * 0.1);
      const rot = Math.sin(t * 3 + i) * 18;
      return <g key={i} transform={`translate(${x + Math.sin(t * 2 + i) * 30},${y}) rotate(${rot})`}><Boleto rotulo={r} cor={[PALETTE.laranja, PALETTE.vermelho, PALETTE.roxo][i % 3]} /></g>;
    })}
  </g>
);

/** coelho de pelúcia (sai da cartola do Mágico) */
export const CoelhoPelucia: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 26},-120) rotate(${d * 10})`}>
        <ellipse rx={20} ry={56} fill="#F4F1EA" stroke={K} strokeWidth={6} />
        <ellipse rx={9} ry={38} fill="#F6B7C3" />
      </g>
    ))}
    <circle cx={0} cy={-40} r={58} fill="#F4F1EA" stroke={K} strokeWidth={6} />
    <circle cx={-20} cy={-48} r={7} fill={K} />
    <circle cx={20} cy={-48} r={7} fill={K} />
    <path d="M-8,-30 L8,-30 L0,-20 Z" fill="#F6B7C3" stroke={K} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-14,-14 Q0,-6 14,-14" fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** guarda-chuva pequeno demais (abre com k 0..1) */
export const GuardaChuvaPequeno: React.FC<{k: number}> = ({k}) => (
  <g>
    <path d="M0,0 L0,150 q0,24 -22,24" fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" />
    <g transform={`scale(${0.2 + 0.8 * clamp01(k)},1)`}>
      <path d="M-90,0 Q-90,-70 0,-76 Q90,-70 90,0 Q60,-16 30,0 Q0,-16 -30,0 Q-60,-16 -90,0 Z" fill={PALETTE.amarelo} stroke={K} strokeWidth={6} strokeLinejoin="round" />
    </g>
  </g>
);
