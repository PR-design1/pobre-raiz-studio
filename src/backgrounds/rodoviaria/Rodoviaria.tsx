// rodoviaria (D17 · LONGO02, padrão de cenário v3 · D28 + guia): rodoviária de cidade em dezembro, fim de tarde.
// Camadas: 0.35 plataforma ao fundo com ônibus estacionados e janelões · 0.85 saguão: painel de horários
// (letreiro com destinos genéricos), guichês de passagem com fila, relógio grande, faixa de Natal
// · 1.0 piso em perspectiva, bancos de espera · 1.12 primeiro plano (vaso de planta inteiro, carrinho de malas).
// Empresas de ônibus genéricas (sem marcas).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const RODOVIARIA = {width: 3400, height: 1920, floorY: 1380, characterY: 1700, guiche: {x: 2550}, horizonte: 980, fugaX: 1700} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#3A2A22';

const Onibus: React.FC<{x: number; cor: string; dest: string}> = ({x, cor, dest}) => (
  <g transform={`translate(${x},90)`}>
    <rect x={-300} y={640} width={600} height={360} rx={40} fill={cor} stroke={K} strokeWidth={O} />
    <rect x={-270} y={670} width={540} height={150} rx={20} fill="#BFE3F2" stroke={K} strokeWidth={6} />
    <rect x={-200} y={600} width={400} height={50} rx={10} fill="#1E1E22" stroke={K} strokeWidth={5} />
    <text y={638} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={34} fill="#FFB347">{dest}</text>
    <path d="M-300,900 L300,900" stroke="#FFFFFF" strokeWidth={14} opacity={0.6} />
    {[-180, 180].map((wx) => <circle key={wx} cx={wx} cy={1000} r={56} fill="#2B2B2E" stroke={K} strokeWidth={6} />)}
    {[-220, 220].map((lx) => <circle key={lx} cx={lx} cy={950} r={20} fill="#FFE08A" stroke={K} strokeWidth={4} />)}
  </g>
);

const Plataforma: React.FC = () => (
  <g>
    <rect x={-1200} y={-800} width={5800} height={2300} fill="#F4C995" />
    <rect x={-1200} y={1000} width={5800} height={400} fill="#8C8C94" />
    <Onibus x={200} cor="#2E8B57" dest="INTERIOR · 17:30" />
    <Onibus x={1500} cor="#3A86FF" dest="LITORAL · 18:00" />
    <Onibus x={2800} cor="#E76F51" dest="CAPITAL · 18:15" />
  </g>
);

const Saguao: React.FC<{t: number}> = ({t}) => (
  <g>
    {/* parede com janelões (o vão mostra a plataforma de trás) */}
    <mask id="rd-janelas"><rect x={-2000} y={-2000} width={8000} height={6000} fill="white" />{[-400, 700, 1800, 2900].map((x) => <rect key={x} x={x} y={520} width={900} height={560} rx={16} fill="black" />)}</mask>
    <g mask="url(#rd-janelas)">
      <rect x={-1200} y={-800} width={5800} height={2200} fill="#E9E1CF" stroke={K} strokeWidth={O} />
      <rect x={-1200} y={-800} width={5800} height={300} fill="#D6CCB4" />
      {[-400, 700, 1800, 2900].map((x) => <rect key={x} x={x - 20} y={500} width={940} height={600} rx={20} fill="#C9BFA9" stroke={K} strokeWidth={6} />)}
    </g>
    {[-400, 700, 1800, 2900].map((x) => (
      <g key={x}>
        <rect x={x} y={520} width={900} height={560} rx={16} fill="none" stroke={K} strokeWidth={O} />
        <path d={`M${x + 450},520 L${x + 450},1080`} stroke="#8C8C94" strokeWidth={10} />
        <path d={`M${x + 60},560 L${x + 220},720 M${x + 100},560 L${x + 260},720`} stroke="#FFFFFF" strokeWidth={10} opacity={0.4} />
      </g>
    ))}
    {/* faixa de Natal e relógio */}
    <path d="M-600,-120 Q1700,40 4000,-120" fill="none" stroke="#2E8B57" strokeWidth={50} strokeLinecap="round" />
    {Array.from({length: 18}).map((_, i) => <circle key={i} cx={-500 + i * 260} cy={-100 + Math.sin((i / 17) * Math.PI) * 120 + 40} r={20} fill={['#E63946', '#F2C14E', '#3A86FF'][i % 3]} stroke={K} strokeWidth={4} opacity={Math.floor(t * 2 + i) % 3 ? 1 : 0.5} />)}
    <g transform="translate(1700,140)">
      <circle r={110} fill="#FFFFFF" stroke={K} strokeWidth={O + 2} />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={-4} y={-96} width={8} height={18} fill={K} transform={`rotate(${i * 30})`} />)}
      <rect x={-6} y={-60} width={12} height={64} rx={6} fill={K} transform="rotate(165)" />
      <rect x={-4} y={-86} width={8} height={90} rx={4} fill={K} transform={`rotate(${(t * 6) % 360})`} />
    </g>
    {/* painel de horários */}
    <g transform="translate(400,260)">
      <rect x={-380} y={-150} width={760} height={330} rx={16} fill="#1E1E22" stroke={K} strokeWidth={O} />
      <text x={0} y={-96} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#FFFFFF">PARTIDAS</text>
      {[['17:30', 'INTERIOR', 'PLAT 1'], ['18:00', 'LITORAL', 'PLAT 2'], ['18:15', 'CAPITAL', 'PLAT 3']].map(([h, d, p], i) => (
        <g key={h}>
          <text x={-340} y={-30 + i * 70} fontFamily={N} fontWeight={900} fontSize={48} fill="#FFB347">{h}</text>
          <text x={-170} y={-30 + i * 70} fontFamily={N} fontWeight={900} fontSize={48} fill="#FFFFFF">{d}</text>
          <text x={340} y={-30 + i * 70} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={40} fill="#6CFF8E">{p}</text>
        </g>
      ))}
    </g>
  </g>
);

/** Guichês de passagem (3 janelinhas com atendentes em silhueta clara e placa "PASSAGENS"). */
export const Guiches: React.FC = () => (
  <g transform={`translate(${RODOVIARIA.guiche.x},0)`}>
    <ellipse cx={30} cy={RODOVIARIA.floorY + 10} rx={680} ry={24} fill={SOMBRA} opacity={0.16} />
    <rect x={-640} y={820} width={1280} height={560} fill="#B98552" stroke={K} strokeWidth={O} />
    <rect x={-660} y={760} width={1320} height={80} rx={10} fill="#2E6B4E" stroke={K} strokeWidth={O} />
    <text y={818} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill="#FFFFFF">PASSAGENS</text>
    {[-420, 0, 420].map((gx, i) => (
      <g key={gx}>
        <rect x={gx - 170} y={880} width={340} height={260} rx={14} fill="#DDEFF7" stroke={K} strokeWidth={6} />
        <circle cx={gx} cy={990} r={44} fill={['#F2C9A0', '#8D5A3B', '#E3B58C'][i]} stroke={K} strokeWidth={5} opacity={0.9} />
        <rect x={gx - 60} y={1034} width={120} height={106} rx={30} fill={['#3A86FF', '#E76F51', '#2E8B57'][i]} stroke={K} strokeWidth={5} opacity={0.9} />
        <rect x={gx - 180} y={1140} width={360} height={40} fill="#8E6136" stroke={K} strokeWidth={5} />
        <rect x={gx - 54} y={890} width={108} height={36} rx={6} fill="#FFFFFF" stroke={K} strokeWidth={3} />
        <text x={gx} y={917} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={26} fill={K}>{i + 1}</text>
      </g>
    ))}
  </g>
);

const Piso: React.FC = () => {
  const y0 = RODOVIARIA.floorY, H = RODOVIARIA.horizonte, VX = RODOVIARIA.fugaX, yb = 2900;
  const fiadas: number[] = [];
  for (let k = 1; k < 12; k++) { const y = H + (y0 - H) * Math.pow(1.3, k); if (y > yb) break; fiadas.push(y); }
  return (
    <g>
      <rect x={-1200} y={y0} width={5800} height={yb - y0} fill="#D9D2C4" stroke={K} strokeWidth={O} />
      {Array.from({length: 30}).map((_, i) => {
        const x0 = VX + (i - 15) * 200, xb = VX + ((x0 - VX) * (yb - H)) / (y0 - H);
        return <path key={i} d={`M${x0},${y0} L${xb},${yb}`} stroke="#C2BAA9" strokeWidth={4} />;
      })}
      {fiadas.map((y) => <path key={y} d={`M-1200,${y} L4600,${y}`} stroke="#C2BAA9" strokeWidth={4} />)}
      <path d={`M-1200,${y0 + 200} L4600,${y0 + 200}`} stroke="#F2C14E" strokeWidth={14} strokeDasharray="60 30" opacity={0.8} />
    </g>
  );
};

const Bancos: React.FC = () => (
  <g>
    {[600, 1150].map((x) => (
      <g key={x} transform={`translate(${x},${RODOVIARIA.floorY})`}>
        <ellipse cx={20} cy={8} rx={240} ry={16} fill={SOMBRA} opacity={0.16} />
        {[-150, -50, 50, 150].map((sx, i) => <path key={sx} d={`M${sx - 44},-110 Q${sx},-170 ${sx + 44},-110 L${sx + 44},-60 L${sx - 44},-60 Z`} fill={['#3A86FF', '#E63946', '#F2C14E', '#2E8B57'][i]} stroke={K} strokeWidth={5} />)}
        <rect x={-210} y={-64} width={420} height={20} fill="#9E9E9E" stroke={K} strokeWidth={5} />
        <path d="M-180,-44 L-180,0 M180,-44 L180,0" stroke="#7A7A7A" strokeWidth={14} />
      </g>
    ))}
  </g>
);

const PrimeiroPlano: React.FC = () => (
  <g>
    <g transform="translate(380,1830) scale(0.9)">
      <ellipse cx={30} cy={40} rx={120} ry={16} fill={SOMBRA} opacity={0.2} />
      {[-60, -25, 15, 50].map((a, i) => <path key={i} transform={`rotate(${a})`} d="M0,-40 Q-60,-160 0,-280 Q60,-160 0,-40 Z" fill={i % 2 ? '#3E9A52' : '#2E8B57'} stroke={K} strokeWidth={6} />)}
      <path d="M-80,-40 L80,-40 L62,40 L-62,40 Z" fill="#E9E1CF" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    </g>
  </g>
);

export const rodoviariaLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'rd-00-plataforma', parallax: 0.35, node: <Plataforma />},
      {id: 'rd-01-saguao', parallax: 0.85, node: <Saguao t={t} />},
      {id: 'rd-02-area', parallax: 1, node: <g><Piso /><Guiches /><Bancos /></g>},
    ],
    foreground: [
      {id: 'rd-08-frente', parallax: 1.12, node: <PrimeiroPlano />},
      {id: 'rd-09-luz', parallax: 1, node: <rect x={-1200} y={-800} width={5800} height={3800} fill="#FFD58A" opacity={0.07} />},
    ],
  };
};
