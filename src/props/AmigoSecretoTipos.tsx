// CAUSOS005 "Amigo secreto: qual desses é você?": decoração de Natal do museu dos tipos (camada própria por cima
// do museu do CAUSOS002), personagens novos (o Repassador e a do Pix) e os props de cada tipo: kit de sabonete do
// Esquecido, etiqueta de preço que ESTICA do Estourado, caixa reembalada com cartão antigo do Repassador, QR code
// gigante piscando da do Pix e o presente caprichado da Combinada. Tudo genérico; o QR é desenho (não funciona).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';
import {MUSEU} from '../backgrounds/museu_dos_tipos/MuseuDosTipos';
import type {FiguranteLook} from '../characters/Elenco/Figurante';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#2A1E1A';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const REPASSADOR: FiguranteLook = {pele: '#E3B58C', camisa: '#8E6136', calca: '#3A3F4B', cabelo: '#D9D9D9', hair: 'careca', bigode: '#D9D9D9', oculos: true, social: true, sapato: '#3A2A1A'};
export const MOCA_DO_PIX: FiguranteLook = {pele: '#B07A55', camisa: '#3A86FF', calca: '#2B2B2E', cabelo: '#1E1512', hair: 'rabo', prendedor: '#F2C14E', brincos: '#E9C46A', sapato: '#222'};

/* ───────── decoração de Natal do museu (camada própria) ───────── */
export const DecoracaoNatalMuseu: React.FC<{t: number}> = ({t}) => {
  const cores = ['#E63946', '#F2C14E', '#3A86FF', '#FFFFFF'];
  return (
    <g>
      {/* guirlanda contínua no alto das vitrines, com laços e bolas balançando */}
      <path d={`M-200,260 ${MUSEU.vitrines.map((x) => `Q${x},380 ${x + 362},260`).join(' ')}`} fill="none" stroke="#2E8B57" strokeWidth={60} strokeLinecap="round" />
      <path d={`M-200,260 ${MUSEU.vitrines.map((x) => `Q${x},380 ${x + 362},260`).join(' ')}`} fill="none" stroke="#3FA05A" strokeWidth={32} strokeLinecap="round" strokeDasharray="26 22" />
      {MUSEU.vitrines.map((x, i) => (
        <g key={x} transform={`translate(${x},${318}) rotate(${Math.sin(t * 1.4 + i) * 4})`}>
          <path d="M0,0 L-26,80 M0,0 L26,80" stroke="#C0392B" strokeWidth={14} strokeLinecap="round" />
          <path d="M0,0 q-56,-44 -66,0 q22,28 66,0 q56,-44 66,0 q-22,28 -66,0" fill="#E63946" stroke={K} strokeWidth={6} />
          <circle cx={0} cy={4} r={12} fill="#C0392B" stroke={K} strokeWidth={4} />
        </g>
      ))}
      {Array.from({length: 12}).map((_, i) => {
        const x = -60 + i * 340, len = 90 + (i % 3) * 40;
        return (
          <g key={i} transform={`rotate(${Math.sin(t * 1.2 + i) * 5},${x},300)`}>
            <path d={`M${x},300 L${x},${300 + len}`} stroke={K} strokeWidth={3} />
            <circle cx={x} cy={300 + len + 24} r={24} fill={cores[i % 4]} stroke={K} strokeWidth={5} />
            <path d={`M${x - 10},${300 + len + 12} q6,-6 14,-6`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
          </g>
        );
      })}
      {/* neve de papel caindo devagar (poucos flocos, discretos) */}
      {Array.from({length: 22}).map((_, i) => {
        const x = (i * 211) % MUSEU.width, y = ((i * 137 + t * 60) % 1500) + 200;
        return <circle key={i} cx={x + Math.sin(t + i) * 20} cy={y} r={6 + (i % 3) * 3} fill="#FFFFFF" opacity={0.75} />;
      })}
    </g>
  );
};

/** Árvore de Natal do saguão (perto da entrada do museu). */
export const ArvoreSaguao: React.FC<{t: number}> = ({t}) => (
  <g>
    <ellipse cx={30} cy={10} rx={260} ry={24} fill={SOMBRA} opacity={0.2} />
    <rect x={-36} y={-130} width={72} height={130} fill="#7A4E2D" stroke={K} strokeWidth={7} />
    {[[0, -640, 150], [0, -470, 220], [0, -290, 290]].map(([cx, cy, w], i) => (
      <path key={i} d={`M${cx},${cy - 170} L${cx + w},${cy + 120} Q${cx},${cy + 160} ${cx - w},${cy + 120} Z`} fill={i % 2 ? '#2E8B57' : '#3FA05A'} stroke={K} strokeWidth={8} strokeLinejoin="round" />
    ))}
    {Array.from({length: 14}).map((_, i) => {
      const yy = -700 + (i % 5) * 130, half = 50 + ((yy + 700) / 600) * 200;
      const xx = (((i * 61) % 200) / 100 - 1) * half * 0.75;
      return <circle key={i} cx={xx} cy={yy} r={i % 2 ? 18 : 9} fill={i % 2 ? ['#E63946', '#F2C14E', '#3A86FF'][i % 3] : '#FFF3B0'} stroke={K} strokeWidth={i % 2 ? 4 : 2} opacity={i % 2 || Math.floor(t * 3 + i) % 3 ? 1 : 0.4} />;
    })}
    <path transform={`translate(0,-830) rotate(${Math.sin(t * 2) * 4})`} d="M0,-50 L14,-15 L50,-15 L20,8 L32,44 L0,22 L-32,44 L-20,8 L-50,-15 L-14,-15 Z" fill="#F2C14E" stroke={K} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/* ───────── props dos tipos ───────── */
/** Kit de sabonete de farmácia (o Esquecido). */
export const KitSabonete: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-90} y={-70} width={180} height={110} rx={12} fill="#BDE3FF" stroke={K} strokeWidth={6} />
    <path d="M-90,-70 L90,-70 L80,-110 L-80,-110 Z" fill="#E9F6FF" stroke={K} strokeWidth={6} strokeLinejoin="round" opacity={0.85} />
    {[-50, 0, 50].map((x, i) => <ellipse key={x} cx={x} cy={-24} rx={22} ry={16} fill={['#F4A6B7', '#C8F0C0', '#FFF3A0'][i]} stroke={K} strokeWidth={4} />)}
    <rect x={-60} y={6} width={120} height={22} rx={6} fill="#FFFFFF" stroke={K} strokeWidth={3} />
    <path d="M-40,-110 q40,-30 80,0" fill="none" stroke={PALETTE.vermelho} strokeWidth={6} />
  </g>
);

/** Presente enorme com a etiqueta de preço que ESTICA como chiclete (`estica` 0..1: R$ 50 → R$ 150 e "3x"). */
export const PresenteEtiquetaEstica: React.FC<{estica: number; t: number; s?: number}> = ({estica, t, s = 1}) => {
  const e = interpolate(estica, [0, 1], [0, 1], {...clamp, easing: Easing.out(Easing.elastic(1))});
  const valor = Math.round(50 + e * 100);
  const comp = 40 + e * 120;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-200} y={-320} width={400} height={320} rx={14} fill="#F2C14E" stroke={K} strokeWidth={9} />
      <rect x={-26} y={-320} width={52} height={320} fill="#E63946" stroke={K} strokeWidth={5} />
      <path d="M0,-320 q-90,-90 -120,-10 q40,32 120,10 q90,-90 120,-10 q-40,32 -120,10" fill="#E63946" stroke={K} strokeWidth={7} />
      {/* elástico + etiqueta */}
      <path d={`M150,-260 Q${135 + comp / 2},${-280 + Math.sin(t * 6) * 10 * e} ${120 + comp},-250`} fill="none" stroke="#F4A6B7" strokeWidth={14} strokeLinecap="round" />
      <g transform={`translate(${120 + comp},-250) rotate(${8 - e * 12}) scale(1.35)`}>
        <path d="M0,-50 L150,-50 Q170,-50 170,-30 L170,30 Q170,50 150,50 L0,50 L-30,0 Z" fill="#FFFFFF" stroke={K} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={-6} cy={0} r={9} fill="#F4A6B7" stroke={K} strokeWidth={3} />
        <text x={88} y={18} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={52} fill={e > 0.5 ? PALETTE.vermelho : K}>R$ {valor}</text>
      </g>
      {e > 0.6 ? (
        <g transform={`translate(${230 + comp},-110) rotate(-10) scale(1.3)`} opacity={interpolate(e, [0.6, 0.9], [0, 1], clamp)}>
          <rect x={-60} y={-40} width={120} height={80} rx={14} fill={PALETTE.vermelho} stroke={K} strokeWidth={6} />
          <text y={18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill="#FFFFFF">3x</text>
        </g>
      ) : null}
    </g>
  );
};

/** Caixa reembalada (fita torta, papel amassado) com o cartão antigo escorregando (`cartao` 0..1). */
export const CaixaReembalada: React.FC<{cartao: number; s?: number}> = ({cartao, s = 1}) => {
  const c = interpolate(cartao, [0, 1], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <g transform={`scale(${s})`}>
      {/* cartão antigo saindo por baixo */}
      <g transform={`translate(${60 + c * 160},${-60 + c * 40}) rotate(${-6 + c * 14})`}>
        <rect x={-120} y={-60} width={240} height={120} rx={10} fill="#FFF7E0" stroke={K} strokeWidth={6} />
        <text x={0} y={-12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill="#2B3A67">De: Tia Lurdes</text>
        <text x={0} y={32} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={38} fill={PALETTE.vermelho}>2019</text>
      </g>
      <path d="M-150,-220 L150,-230 L160,0 L-160,6 Z" fill="#9B5DE5" stroke={K} strokeWidth={8} strokeLinejoin="round" />
      {/* papel amassado: vincos */}
      <path d="M-120,-170 l40,20 l-20,40 M60,-200 l30,30 l-40,24 M-60,-60 l50,-10" fill="none" stroke="#7A3FC4" strokeWidth={5} />
      {/* fita torta e laço murcho */}
      <path d="M-40,-224 L-10,4 M-160,-110 L160,-130" stroke="#F2C14E" strokeWidth={22} />
      <path d="M-26,-226 q-60,-40 -70,10 q30,10 70,-10 q50,-60 70,-10 q-30,20 -70,10" fill="#F2C14E" stroke={K} strokeWidth={6} transform="rotate(-12 -26 -226)" />
      <rect x={60} y={-170} width={60} height={40} fill="#FFFFFF" stroke={K} strokeWidth={3} opacity={0.9} transform="rotate(8 90 -150)" />
    </g>
  );
};

/** QR code gigante (desenhado, não funcional) piscando, com "Me manda um Pix!". */
export const QrGigante: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const pisca = 0.7 + 0.3 * (Math.floor(t * 3) % 2);
  const mod = (r: number, c: number) => ((r * 7 + c * 13 + r * c) % 5) < 2;
  return (
    <g transform={`scale(${s})`}>
      <circle r={300} fill="#BDE3FF" opacity={0.25 * pisca} />
      <rect x={-210} y={-260} width={420} height={480} rx={26} fill="#FFFFFF" stroke={K} strokeWidth={10} />
      <g transform="translate(-160,-210)">
        {Array.from({length: 13}).map((_, r) => Array.from({length: 13}).map((__, c) => {
          const canto = (r < 3 && c < 3) || (r < 3 && c > 9) || (r > 9 && c < 3);
          return canto || mod(r, c) ? <rect key={`${r}-${c}`} x={c * 24.6} y={r * 24.6} width={24.6} height={24.6} fill={K} /> : null;
        }))}
        {[[0, 0], [0, 10], [10, 0]].map(([r, c]) => (
          <g key={`${r}${c}`}>
            <rect x={c * 24.6} y={r * 24.6} width={74} height={74} fill={K} />
            <rect x={c * 24.6 + 12} y={r * 24.6 + 12} width={50} height={50} fill="#FFFFFF" />
            <rect x={c * 24.6 + 24} y={r * 24.6 + 24} width={26} height={26} fill={K} />
          </g>
        ))}
      </g>
      <rect x={-210} y={130} width={420} height={90} rx={0} fill={PALETTE.verde} opacity={pisca} />
      <text y={190} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#FFFFFF">Me manda um Pix!</text>
    </g>
  );
};

/** Presente pequeno e caprichado da Combinada, com etiqueta "R$ 50 ✔". */
export const PresenteCombinado: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-100} y={-150} width={200} height={150} rx={10} fill="#2E8B57" stroke={K} strokeWidth={7} />
    <rect x={-16} y={-150} width={32} height={150} fill="#F2C14E" stroke={K} strokeWidth={4} />
    <rect x={-100} y={-90} width={200} height={28} fill="#F2C14E" stroke={K} strokeWidth={4} />
    <path d="M0,-150 q-60,-60 -80,-6 q26,20 80,6 q60,-60 80,-6 q-26,20 -80,6" fill="#F2C14E" stroke={K} strokeWidth={6} />
    <g transform="translate(150,-80) rotate(10)">
      <path d="M0,-34 L110,-34 Q124,-34 124,-20 L124,20 Q124,34 110,34 L0,34 L-22,0 Z" fill="#FFFFFF" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <text x={56} y={13} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={36} fill={PALETTE.verde}>R$ 50 ✔</text>
    </g>
  </g>
);
