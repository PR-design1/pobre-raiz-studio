// casa_mae_ze (D17 · LONGO02, padrão v3 · D28 + guia): casa simples da mãe do Zé no interior, noite de Natal.
// Luz quente das lâmpadas e do varal de luzinhas; céu estrelado. Camadas: 0.25 céu com estrelas e lua · 0.45 morros e
// casinhas com janelas acesas ao longe · 0.85 casa com varanda (telhado colonial, janelas, porta aberta com luz,
// guirlanda, vasos) e pé de manga · 1.0 quintal de terra batida/grama, MESA DA CEIA comprida (toalha, cadeiras) ·
// 1.0 vaga-lumes · 1.12 primeiro plano (vaso de planta inteiro).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {OUTLINE, PALETTE} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';
import {VasoPlanta} from '../../props/VasoPlanta';

export const CASA_MAE = {width: 3400, height: 1920, floorY: 1380, characterY: 1700, mesa: {x: 1700, y: 1560}} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const SOMBRA = '#1E1A2E';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Ceu: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="cm-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#151C3F" />
        <stop offset="1" stopColor="#3B3F72" />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-800} width={5800} height={2300} fill="url(#cm-ceu)" />
    {Array.from({length: 60}).map((_, i) => {
      const x = ((i * 397) % 5600) - 1100, y = ((i * 211) % 800) - 300;
      return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="#FFF6D6" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />;
    })}
    <circle cx={2900} cy={80} r={90} fill="#FFF3C4" stroke={K} strokeWidth={O - 2} />
    <circle cx={2930} cy={60} r={86} fill="#2A3060" opacity={0.0} />
  </g>
);

/** Morros ao longe + CASAS DOS VIZINHOS (bem reconhecíveis: telhado, porta com luz, janelas acesas, cerca,
 *  luzinhas de Natal no beiral). */
const Vizinha: React.FC<{x: number; y: number; s: number; cor: string; t: number}> = ({x, y, s, cor, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-200} width={340} height={200} fill={cor} stroke={K} strokeWidth={6} />
    <path d="M-200,-200 L0,-320 L200,-200 Z" fill="#8E3A24" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-30} y={-110} width={60} height={110} fill="#FFD86B" stroke={K} strokeWidth={5} />
    {[-110, 110].map((wx) => <g key={wx}><rect x={wx - 36} y={-160} width={72} height={60} fill="#FFD86B" stroke={K} strokeWidth={5} /><path d={`M${wx},-160 l0,60 M${wx - 36},-130 l72,0`} stroke={K} strokeWidth={3} /></g>)}
    <path d="M-170,-196 Q0,-170 170,-196" fill="none" stroke={K} strokeWidth={3} />
    {Array.from({length: 8}).map((_, i) => <circle key={i} cx={-150 + i * 43} cy={-188 + Math.sin((i / 7) * Math.PI) * 12} r={7} fill={['#E63946', '#F2C14E', '#2E8B57', '#3A86FF'][i % 4]} opacity={Math.floor(t * 2 + i) % 3 ? 1 : 0.4} />)}
    <ellipse cx={0} cy={10} rx={150} ry={20} fill="#FFE9A8" opacity={0.25} />
    {/* cerca */}
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={-220 + i * 55} y={-50} width={14} height={60} fill="#C8925A" stroke={K} strokeWidth={3} />)}
    <path d="M-220,-30 L230,-30" stroke="#C8925A" strokeWidth={8} />
  </g>
);

const Morros: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-1200,800 Q-300,620 600,760 Q1500,600 2400,740 Q3300,620 4600,780 L4600,1400 L-1200,1400 Z" fill="#2E3A5E" stroke={K} strokeWidth={O - 2} />
    <Vizinha x={-420} y={1010} s={0.85} cor="#E8C6D6" t={t} />
    <Vizinha x={3450} y={1000} s={0.8} cor="#CFE3C2" t={t} />
  </g>
);

const Casa: React.FC<{t: number}> = ({t}) => {
  const cores = ['#E63946', '#F2C14E', '#2E8B57', '#3A86FF'];
  return (
    <g>
      {/* pé de manga atrás à direita */}
      <g transform="translate(2900,0)">
        <path d="M-40,1380 Q-50,1100 -16,900 L26,900 Q56,1100 46,1380 Z" fill="#5A3A22" stroke={K} strokeWidth={O - 1} />
        {[[-220, 760, 180], [0, 660, 210], [210, 760, 180], [-100, 860, 150], [120, 860, 150]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#2E5E3A' : '#264F31'} stroke={K} strokeWidth={O - 1} />
        ))}
      </g>
      {/* casa */}
      <rect x={180} y={620} width={2100} height={760} fill="#F2D8A6" stroke={K} strokeWidth={O} />
      <path d="M100,640 L1230,330 L2360,640 Z" fill="#B5523B" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      {Array.from({length: 15}).map((_, i) => <path key={i} d={`M${120 + i * 150},642 q75,26 150,0`} fill="none" stroke="#8E3A24" strokeWidth={5} />)}
      {/* varanda: telhadinho sobre pilares */}
      <rect x={180} y={820} width={2100} height={40} fill="#8E6136" stroke={K} strokeWidth={O - 2} />
      {[260, 900, 1560, 2200].map((x) => <rect key={x} x={x - 20} y={860} width={40} height={520} fill="#A87142" stroke={K} strokeWidth={6} />)}
      {/* janelas acesas e porta aberta */}
      {[480, 1960].map((x) => (
        <g key={x}>
          <rect x={x - 150} y={940} width={300} height={240} fill="#FFD86B" stroke={K} strokeWidth={O} />
          <path d={`M${x},940 L${x},1180 M${x - 150},1060 L${x + 150},1060`} stroke={K} strokeWidth={6} />
          <path d={`M${x - 150},940 L${x - 210},960 L${x - 210},1160 L${x - 150},1180 Z M${x + 150},940 L${x + 210},960 L${x + 210},1160 L${x + 150},1180 Z`} fill="#2E6B4E" stroke={K} strokeWidth={5} />
          <ellipse cx={x} cy={1060} rx={260} ry={200} fill="#FFE9A8" opacity={0.12} />
        </g>
      ))}
      <rect x={1100} y={920} width={260} height={460} fill="#FFE08A" stroke={K} strokeWidth={O} />
      <path d="M1100,920 L1010,950 L1010,1380 L1100,1380 Z" fill="#7A4E2D" stroke={K} strokeWidth={6} />
      <path d={`M1100,1380 L960,1600 L1500,1600 L1360,1380 Z`} fill="#FFE08A" opacity={0.2} />
      {/* guirlanda na porta */}
      <circle cx={1230} cy={1010} r={50} fill="none" stroke="#2E8B57" strokeWidth={22} />
      <path d="M1230,1060 l-18,30 M1230,1060 l18,30" stroke="#E63946" strokeWidth={10} strokeLinecap="round" />
      {/* varal de luzinhas na varanda */}
      <path d="M200,880 Q750,960 1230,880 Q1700,960 2260,880" fill="none" stroke={K} strokeWidth={4} />
      {Array.from({length: 26}).map((_, i) => {
        const x = 200 + (i / 25) * 2060, seg = x < 1230 ? (x - 200) / 1030 : (x - 1230) / 1030;
        const y = 880 + Math.sin(seg * Math.PI) * 60;
        const on = Math.floor(t * 2.5 + i) % 3 !== 0;
        return <g key={i}>{on ? <circle cx={x} cy={y + 16} r={24} fill={cores[i % 4]} opacity={0.25} /> : null}<ellipse cx={x} cy={y + 16} rx={9} ry={14} fill={cores[i % 4]} stroke={K} strokeWidth={3} opacity={on ? 1 : 0.4} /></g>;
      })}
      {/* sombra na base e chão */}
      <rect x={180} y={1340} width={2100} height={40} fill={SOMBRA} opacity={0.2} />
    </g>
  );
};

const Quintal: React.FC = () => (
  <g>
    <rect x={-1200} y={CASA_MAE.floorY} width={5800} height={1600} fill="#6E8C4E" stroke={K} strokeWidth={O} />
    <path d={`M-1200,${CASA_MAE.floorY} L4600,${CASA_MAE.floorY} L4600,${CASA_MAE.floorY + 70} L-1200,${CASA_MAE.floorY + 70} Z`} fill="#A0805A" />
    {Array.from({length: 50}).map((_, i) => <path key={i} d={`M${-1100 + i * 115},${CASA_MAE.floorY + 120 + (i % 4) * 90} l10,-30 l10,30`} fill="#4E6A38" stroke={K} strokeWidth={2} />)}
    {/* luz quente vinda da casa no chão */}
    <ellipse cx={1500} cy={CASA_MAE.floorY + 300} rx={1500} ry={300} fill="#FFD58A" opacity={0.24} />
  </g>
);

/** Mesa da ceia comprida. `montagem` 0..1 faz os pratos aparecerem um a um (cada família trazendo o seu). */
export const MesaCeia: React.FC<{montagem: number}> = ({montagem}) => {
  const {x, y} = CASA_MAE.mesa;
  const pratos: {dx: number; tipo: string}[] = [
    {dx: -560, tipo: 'arroz'}, {dx: -330, tipo: 'farofa'}, {dx: -60, tipo: 'frango'}, {dx: 230, tipo: 'salada'},
    {dx: 440, tipo: 'pave'}, {dx: 620, tipo: 'refri'},
  ];
  const Prato: React.FC<{tipo: string}> = ({tipo}) => {
    switch (tipo) {
      case 'frango': return (
        <g><ellipse cx={0} cy={0} rx={150} ry={36} fill="#FFFFFF" stroke={K} strokeWidth={5} />
          <path d="M-90,-6 Q-100,-90 0,-96 Q100,-90 90,-6 Z" fill="#C8783A" stroke={K} strokeWidth={6} />
          <path d="M-60,-56 Q0,-80 60,-56" stroke="#E9A25A" strokeWidth={10} fill="none" />
          {[-110, 110].map((cx) => <circle key={cx} cx={cx} cy={-10} r={16} fill="#E63946" stroke={K} strokeWidth={3} />)}</g>);
      case 'arroz': return (<g><ellipse cx={0} cy={0} rx={110} ry={30} fill="#FFFFFF" stroke={K} strokeWidth={5} /><path d="M-80,-4 Q0,-70 80,-4 Z" fill="#F6F0E0" stroke={K} strokeWidth={5} />{[-30, 0, 30].map((cx) => <circle key={cx} cx={cx} cy={-26} r={6} fill="#F2C14E" />)}</g>);
      case 'farofa': return (<g><ellipse cx={0} cy={0} rx={100} ry={28} fill="#F2E3C6" stroke={K} strokeWidth={5} /><path d="M-70,-4 Q0,-50 70,-4 Z" fill="#E9C46A" stroke={K} strokeWidth={5} /></g>);
      case 'salada': return (<g><ellipse cx={0} cy={0} rx={100} ry={30} fill="#FFFFFF" stroke={K} strokeWidth={5} />{[-40, -10, 20, 45].map((cx, i) => <circle key={cx} cx={cx} cy={-18} r={18} fill={i % 2 ? '#E63946' : '#5FB563'} stroke={K} strokeWidth={3} />)}</g>);
      case 'pave': return (<g><rect x={-80} y={-70} width={160} height={70} rx={10} fill="#BFE6FA" fillOpacity={0.5} stroke={K} strokeWidth={5} />{[-56, -36, -16].map((yy, i) => <rect key={yy} x={-76} y={yy} width={152} height={18} fill={['#F6E2C0', '#8E5A30', '#F6E2C0'][i]} />)}</g>);
      default: return (<g><rect x={-24} y={-150} width={48} height={150} rx={12} fill="#5C2E1E" stroke={K} strokeWidth={5} opacity={0.92} /><rect x={-28} y={-160} width={56} height={22} rx={4} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} /></g>);
    }
  };
  return (
    <g>
      <ellipse cx={x + 30} cy={y + 170} rx={820} ry={36} fill={SOMBRA} opacity={0.25} />
      {/* cadeiras de trás */}
      {[-560, -280, 0, 280, 560].map((dx) => (
        <path key={dx} d={`M${x + dx - 70},${y - 120} Q${x + dx},${y - 170} ${x + dx + 70},${y - 120} L${x + dx + 70},${y} L${x + dx - 70},${y} Z`} fill="#F7F7F4" stroke={K} strokeWidth={6} />
      ))}
      {/* mesa e toalha vermelha com renda */}
      <path d={`M${x - 760},${y} L${x + 760},${y} L${x + 800},${y + 140} L${x - 800},${y + 140} Z`} fill="#C0392B" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      {Array.from({length: 28}).map((_, i) => <circle key={i} cx={x - 790 + i * 58} cy={y + 140} r={14} fill="#FFFFFF" stroke={K} strokeWidth={3} />)}
      <path d={`M${x - 740},${y + 154} L${x - 760},${y + 300} M${x + 740},${y + 154} L${x + 760},${y + 300}`} stroke="#5A3A22" strokeWidth={22} />
      {/* pratos chegando */}
      {pratos.map((p, i) => {
        const k = interpolate(montagem, [i / pratos.length, (i + 0.8) / pratos.length], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
        if (k <= 0) return null;
        return <g key={p.dx} transform={`translate(${x + p.dx},${y + 30 - (1 - k) * 160}) scale(${0.6 + 0.4 * k})`} opacity={Math.min(1, k * 2)}><Prato tipo={p.tipo} /></g>;
      })}
      <ellipse cx={x} cy={y + 20} rx={780} ry={120} fill="#FFE9A8" opacity={0.18} />
      {/* velas (sempre) */}
      {[-180, 340].map((dx) => (
        <g key={dx} transform={`translate(${x + dx},${y + 30})`}>
          <rect x={-10} y={-70} width={20} height={70} fill="#FFF6D6" stroke={K} strokeWidth={4} />
          <path d="M0,-74 Q10,-90 0,-104 Q-10,-90 0,-74 Z" fill="#FFB347" />
          <circle cx={0} cy={-90} r={30} fill="#FFE9A8" opacity={0.3} />
        </g>
      ))}
    </g>
  );
};

const VagaLumes: React.FC<{t: number}> = ({t}) => (
  <g>
    {Array.from({length: 14}).map((_, i) => {
      const x = (i * 347) % 3400 + Math.sin(t * 0.8 + i) * 80, y = 1100 + (i * 131) % 400 + Math.cos(t * 0.7 + i) * 40;
      const on = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i * 1.3));
      return <g key={i} opacity={on}><circle cx={x} cy={y} r={14} fill="#F7F3A0" opacity={0.35} /><circle cx={x} cy={y} r={5} fill="#FFFBC8" /></g>;
    })}
  </g>
);

const PrimeiroPlano: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(240,1880)"><VasoPlanta tipo="flores" cor="#B5523B" faixa="#F2E3C6" t={t} s={1.2} /></g>
);

export const casaMaeLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'cm-00-ceu', parallax: 0.25, node: <Ceu t={t} />},
      {id: 'cm-01-morros', parallax: 0.45, node: <Morros t={t} />},
      {id: 'cm-02-casa', parallax: 0.85, node: <Casa t={t} />},
      {id: 'cm-03-quintal', parallax: 1, node: <Quintal />},
    ],
    foreground: [
      {id: 'cm-07-vagalumes', parallax: 1.03, node: <VagaLumes t={t} />},
      {id: 'cm-08-frente', parallax: 1.12, node: <PrimeiroPlano t={t} />},
      {id: 'cm-09-luz', parallax: 1, node: <rect x={-1200} y={-800} width={5800} height={3800} fill="#FFB86B" opacity={0.06} />},
    ],
  };
};
