// ponto_onibus (D17 · EP009): ponto de ônibus no fim da tarde, o Zé voltando do trabalho. Abrigo de metal com teto de
// acrílico, banco, painel de propaganda genérico, placa do ponto com linhas fictícias, lixeira laranja, poste com a
// luz acendendo, calçada com guia, asfalto com faixa de pedestres, prédios com janelas acesas e céu de entardecer.
// Um ônibus genérico (sem marca, sem empresa real) pode passar (prop `Onibus`). Tudo genérico.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const PONTO = {
  width: 3600,
  height: 1920,
  calcadaY: 1420,
  characterY: 1700,
  abrigo: {x: 1650},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);

const Ceu: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="ponto-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3D4C8C" />
        <stop offset="0.55" stopColor="#C65F8E" />
        <stop offset="1" stopColor="#F6A55A" />
      </linearGradient>
    </defs>
    <rect x={-800} y={-600} width={PONTO.width + 1600} height={PONTO.calcadaY + 600} fill="url(#ponto-ceu)" />
    <circle cx={2900} cy={760} r={110} fill="#FFC36B" opacity={0.9} />
    {[[300, 200, 1.2], [1400, 120, 1], [2500, 260, 0.9]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x + ((t * 8) % 200)},${y}) scale(${s})`} opacity={0.55}>
        <ellipse rx={160} ry={40} fill="#F8C9D6" /><ellipse cx={-90} cy={10} rx={90} ry={30} fill="#F8C9D6" /><ellipse cx={100} cy={12} rx={100} ry={30} fill="#F8C9D6" />
      </g>
    ))}
  </g>
);

const Predios: React.FC<{t: number}> = ({t}) => {
  const ps = [
    {x: -300, w: 520, h: 900, c: '#5B4A7A'}, {x: 260, w: 420, h: 1150, c: '#4A4E7E'}, {x: 720, w: 560, h: 820, c: '#6A5287'},
    {x: 1320, w: 380, h: 1050, c: '#4F5B8C'}, {x: 1740, w: 600, h: 760, c: '#5E4B80'}, {x: 2380, w: 460, h: 1100, c: '#495582'},
    {x: 2880, w: 540, h: 880, c: '#5A4C7E'}, {x: 3460, w: 480, h: 1000, c: '#4B5585'},
  ];
  return (
    <g>
      {ps.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={PONTO.calcadaY - p.h} width={p.w} height={p.h} fill={p.c} stroke="#2E2B4A" strokeWidth={6} />
          <rect x={p.x} y={PONTO.calcadaY - p.h - 24} width={p.w} height={24} fill="#2E2B4A" />
          {Array.from({length: Math.floor(p.h / 110)}).map((_, r) => Array.from({length: Math.floor(p.w / 90)}).map((__, c) => {
            const on = Math.sin(i * 7 + r * 3.1 + c * 1.7) > -0.1;
            const flick = Math.sin(t * 0.8 + i + r + c) > 0.97 ? 0.5 : 1;
            return <rect key={`${r}-${c}`} x={p.x + 30 + c * 90} y={PONTO.calcadaY - p.h + 40 + r * 110} width={44} height={60} rx={4} fill={on ? '#FFE08A' : '#3B3A5C'} opacity={on ? 0.9 * flick : 1} />;
          }))}
        </g>
      ))}
    </g>
  );
};

const Rua: React.FC = () => {
  const y = PONTO.calcadaY;
  return (
    <g>
      {/* calçada de concreto com placas */}
      <rect x={-800} y={y} width={PONTO.width + 1600} height={330} fill="#CFC8BD" stroke={K} strokeWidth={O} />
      {Array.from({length: 30}).map((_, i) => <path key={i} d={`M${-800 + i * 200},${y} l-30,330`} stroke="#B9B1A5" strokeWidth={5} />)}
      <path d={`M-800,${y + 165} L${PONTO.width + 800},${y + 165}`} stroke="#B9B1A5" strokeWidth={4} />
      {/* guia amarela e asfalto */}
      <rect x={-800} y={y + 330} width={PONTO.width + 1600} height={40} fill="#F2C94C" stroke={K} strokeWidth={O} />
      <rect x={-800} y={y + 370} width={PONTO.width + 1600} height={2000} fill="#4A4E58" />
      {/* faixa de pedestres */}
      {Array.from({length: 8}).map((_, i) => <rect key={i} x={2700 + i * 70} y={y + 420} width={40} height={460} fill="#F4F4F4" opacity={0.9} />)}
      <path d={`M-800,${y + 640} L2650,${y + 640} M3300,${y + 640} L${PONTO.width + 800},${y + 640}`} stroke="#F2E28A" strokeWidth={14} strokeDasharray="120 90" />
    </g>
  );
};

/** abrigo do ponto (metal + teto de acrílico + painel de propaganda genérico + banco) */
const Abrigo: React.FC<{x: number}> = ({x}) => {
  const y = PONTO.calcadaY + 160;
  return (
    <g transform={`translate(${x},${y})`}>
      {/* painel de fundo com propaganda genérica */}
      <rect x={-520} y={-760} width={1040} height={600} rx={8} fill="#BFE3F5" opacity={0.35} stroke="#6E7681" strokeWidth={10} />
      <g transform="translate(-260,-470)">
        <rect x={-200} y={-250} width={400} height={500} rx={10} fill="#FFF3C4" stroke={K} strokeWidth={6} />
        <text y={-150} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.vermelho}>ANUNCIE</text>
        <text y={-90} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.vermelho}>AQUI</text>
        <rect x={-130} y={-30} width={260} height={180} rx={14} fill="#F6B7C3" stroke={K} strokeWidth={4} />
        <circle cx={0} cy={60} r={50} fill="#FFFFFF" stroke={K} strokeWidth={4} />
        <text y={210} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={30} fill="#6B7A8C">(00) 0000-0000</text>
      </g>
      {/* colunas */}
      {[-520, 520].map((cx) => <rect key={cx} x={cx - 16} y={-820} width={32} height={820} fill="#8E98A3" stroke={K} strokeWidth={6} />)}
      {/* teto inclinado de acrílico */}
      <path d="M-600,-830 L620,-860 L620,-800 L-600,-780 Z" fill="#A8D8F0" opacity={0.6} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M-600,-830 L620,-860" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
      {/* banco */}
      <rect x={-420} y={-270} width={840} height={40} rx={10} fill="#8E5A3A" stroke={K} strokeWidth={6} />
      <rect x={-420} y={-330} width={840} height={30} rx={10} fill="#A06A44" stroke={K} strokeWidth={5} />
      {[-360, 360].map((bx) => <rect key={bx} x={bx - 10} y={-230} width={20} height={230} fill="#6E7681" stroke={K} strokeWidth={4} />)}
    </g>
  );
};

/** placa do ponto com linhas fictícias */
const PlacaPonto: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x},${PONTO.calcadaY + 160})`}>
    <rect x={-10} y={-900} width={20} height={900} fill="#6E7681" stroke={K} strokeWidth={5} />
    <rect x={-110} y={-960} width={220} height={160} rx={16} fill="#2A6FB0" stroke={K} strokeWidth={6} />
    <g transform="translate(0,-905)">
      <rect x={-60} y={-34} width={120} height={64} rx={14} fill={PALETTE.branco} />
      <rect x={-50} y={-26} width={100} height={30} rx={6} fill="#2A6FB0" />
      <circle cx={-34} cy={22} r={9} fill={K} /><circle cx={34} cy={22} r={9} fill={K} />
    </g>
    <text y={-822} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill={PALETTE.branco}>PONTO</text>
    <rect x={-110} y={-780} width={220} height={130} rx={10} fill={PALETTE.branco} stroke={K} strokeWidth={5} />
    {['101', '205', '310'].map((l, i) => <text key={l} y={-740 + i * 40} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill="#2A6FB0">linha {l}</text>)}
  </g>
);

const Lixeira: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x},${PONTO.calcadaY + 160})`}>
    <rect x={-8} y={-300} width={16} height={300} fill="#6E7681" stroke={K} strokeWidth={4} />
    <path d="M-60,-330 L60,-330 L50,-180 L-50,-180 Z" fill="#F28C28" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-66} y={-345} width={132} height={22} rx={8} fill="#D9731A" stroke={K} strokeWidth={5} />
  </g>
);

const Poste: React.FC<{x: number; t: number}> = ({x, t}) => {
  const on = Math.min(1, Math.max(0, (t - 1) / 3));
  return (
    <g transform={`translate(${x},${PONTO.calcadaY + 160})`}>
      <rect x={-14} y={-1240} width={28} height={1240} fill="#5A6577" stroke={K} strokeWidth={5} />
      <path d="M0,-1230 Q0,-1300 120,-1300 L200,-1300" fill="none" stroke="#5A6577" strokeWidth={22} />
      <path d="M160,-1310 L260,-1310 L240,-1270 L180,-1270 Z" fill="#3A3F47" stroke={K} strokeWidth={5} />
      <ellipse cx={210} cy={-1266} rx={30} ry={8} fill="#FFE9A8" opacity={0.4 + 0.6 * on} />
      <path d="M180,-1266 L40,-160 L380,-160 L240,-1266 Z" fill="#FFE9A8" opacity={0.1 * on} />
    </g>
  );
};

/** ônibus urbano genérico (lado), frente para a esquerda */
export const Onibus: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-700} y={-520} width={1400} height={460} rx={40} fill="#2A9D8F" stroke={K} strokeWidth={8} />
    <rect x={-700} y={-180} width={1400} height={50} fill="#F2B705" />
    {Array.from({length: 6}).map((_, i) => <rect key={i} x={-560 + i * 200} y={-470} width={170} height={170} rx={12} fill="#BFE3F5" stroke={K} strokeWidth={6} />)}
    <rect x={-680} y={-470} width={100} height={330} rx={10} fill="#BFE3F5" stroke={K} strokeWidth={6} />
    <rect x={-660} y={-560} width={260} height={50} rx={8} fill="#1F2A44" stroke={K} strokeWidth={5} />
    <text x={-530} y={-524} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill="#FFB347">205 CENTRO</text>
    {[-480, 480].map((wx) => (
      <g key={wx} transform={`translate(${wx},-60)`}>
        <circle r={80} fill="#22252B" stroke={K} strokeWidth={6} />
        <circle r={36} fill="#9AA4AE" stroke={K} strokeWidth={4} />
      </g>
    ))}
    <rect x={-710} y={-130} width={30} height={40} rx={6} fill="#FFE08A" stroke={K} strokeWidth={4} />
  </g>
);

export const pontoLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'pto-01-ceu', parallax: 0.5, node: <Ceu t={t} />},
      {id: 'pto-02-predios', parallax: 0.75, node: <Predios t={t} />},
      {id: 'pto-03-rua', parallax: 1, node: <g><Rua /><Poste x={600} t={t} /><Abrigo x={PONTO.abrigo.x} /><PlacaPonto x={2460} /><Lixeira x={2700} /></g>},
    ],
    foreground: [{id: 'pto-07-tarde', parallax: 1, node: <rect x={-800} y={-600} width={PONTO.width + 1600} height={3200} fill="#FF9A6B" opacity={0.06} />}],
  };
};
