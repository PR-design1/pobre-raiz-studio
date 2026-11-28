// palco_destaque (cenário metafórico, 10.x "ambiente_metaforico"): palco com canhão de luz para as
// explicações e momentos dramáticos dos VÍDEOS LONGOS (pedido do criador: cenários mais elaborados,
// como no primeiro vídeo). Fundo escuro de uso PONTUAL (02.3). Mundo de 3400 × 1920; chão em y = 1500.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import {hash} from '../../utils/geometry';
import type {SceneLayer} from '../../camera/Camera';

export const PALCO = {width: 3400, height: 1920, floorY: 1500, characterY: 1640, center: 1700} as const;

export type PalcoMood = 'ouro' | 'vermelho' | 'verde' | 'azul';

const MOOD: Record<PalcoMood, {bgIn: string; bgOut: string; beam: string; floor: string}> = {
  ouro: {bgIn: '#24525F', bgOut: '#071419', beam: '#FFE7A8', floor: '#FFE7A8'},
  vermelho: {bgIn: '#5A1A22', bgOut: '#12060A', beam: '#FF6B5E', floor: '#FF8A7A'},
  verde: {bgIn: '#1E5A3E', bgOut: '#06150E', beam: '#B6F5C8', floor: '#B6F5C8'},
  azul: {bgIn: '#2B3F78', bgOut: '#0A1026', beam: '#CFE3FF', floor: '#CFE3FF'},
};

const K = PALETTE.preto;

const Back: React.FC<{m: PalcoMood; t: number}> = ({m, t}) => {
  const c = MOOD[m];
  return (
    <g>
      <defs>
        <radialGradient id={`palco-bg-${m}`} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0" stopColor={c.bgIn} />
          <stop offset="1" stopColor={c.bgOut} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-300} width={4200} height={2600} fill={`url(#palco-bg-${m})`} />
      {/* painéis de luz ao fundo (bokeh) */}
      {Array.from({length: 14}).map((_, i) => (
        <circle key={i} cx={200 + hash(i + 3) * 3000} cy={150 + hash(i + 9) * 800} r={40 + hash(i + 1) * 90} fill={c.beam} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + i)} />
      ))}
    </g>
  );
};

const Curtains: React.FC<{t: number}> = ({t}) => {
  const sw = Math.sin(t * 0.7) * 10;
  const side = (x: number, s: 1 | -1) => (
    <g>
      <path d={`M${x},-300 Q${x + s * (160 + sw)},700 ${x + s * 60},1560 L${x + s * 380},1560 Q${x + s * (300 + sw)},700 ${x + s * 420},-300 Z`} fill="#8E1B2A" stroke={K} strokeWidth={OUTLINE.cenario} />
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${x + s * 420 * k},-300 Q${x + s * (420 * k + 60 + sw)},700 ${x + s * (60 + 300 * k)},1560`} fill="none" stroke="#5E0F1B" strokeWidth={10} opacity={0.7} />)}
    </g>
  );
  return (
    <g>
      {side(-100, 1)}
      {side(3500, -1)}
      <path d="M-200,-300 L3600,-300 L3600,40 Q3200,140 2800,40 Q2400,140 2000,40 Q1600,140 1200,40 Q800,140 400,40 Q0,140 -200,40 Z" fill="#A3263A" stroke={K} strokeWidth={OUTLINE.cenario} />
      <path d="M-200,30 L3600,30" stroke="#E8B923" strokeWidth={14} />
    </g>
  );
};

const Stage: React.FC<{m: PalcoMood; t: number; beams: number}> = ({m, t, beams}) => {
  const c = MOOD[m];
  const cx = PALCO.center;
  return (
    <g>
      <defs>
        <linearGradient id={`palco-beam-${m}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.beam} stopOpacity={0.55} />
          <stop offset="1" stopColor={c.beam} stopOpacity={0} />
        </linearGradient>
        <linearGradient id="palco-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A1A12" />
          <stop offset="1" stopColor="#0E0805" />
        </linearGradient>
      </defs>
      {/* piso de madeira do palco */}
      <rect x={-400} y={PALCO.floorY} width={4200} height={900} fill="url(#palco-floor)" />
      {Array.from({length: 18}).map((_, i) => <path key={i} d={`M${-400 + i * 260},${PALCO.floorY} L${-900 + i * 340},2400`} stroke="#4A2E1E" strokeWidth={5} opacity={0.6} />)}
      <path d={`M-400,${PALCO.floorY} L3800,${PALCO.floorY}`} stroke="#E8B923" strokeWidth={10} />
      {/* canhões de luz */}
      {Array.from({length: beams}).map((_, i) => {
        const bx = beams === 1 ? cx : cx + (i - (beams - 1) / 2) * 900;
        const sway = Math.sin(t * 0.6 + i * 2) * 30;
        return (
          <g key={i}>
            <polygon points={`${bx - 160 + sway},-300 ${bx + 160 + sway},-300 ${bx + 520},${PALCO.floorY + 60} ${bx - 520},${PALCO.floorY + 60}`} fill={`url(#palco-beam-${m})`} />
            <ellipse cx={bx} cy={PALCO.floorY + 70} rx={560} ry={110} fill={c.floor} opacity={0.2} />
          </g>
        );
      })}
    </g>
  );
};

// poeira brilhando no ar (partículas determinísticas)
const Dust: React.FC<{t: number; color: string}> = ({t, color}) => (
  <g>
    {Array.from({length: 46}).map((_, i) => {
      const x = 400 + hash(i + 11) * 2600;
      const y = ((hash(i + 23) * 1500 - t * (20 + hash(i) * 30)) % 1500 + 1500) % 1500;
      return <circle key={i} cx={x + Math.sin(t + i) * 12} cy={y} r={2.5 + hash(i + 5) * 4} fill={color} opacity={0.25 + 0.25 * Math.sin(t * 2 + i)} />;
    })}
  </g>
);

export type PalcoProps = {t?: number; mood?: PalcoMood; beams?: number; curtains?: boolean};

export const palcoDestaqueLayers = (p: PalcoProps): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  const m = p.mood ?? 'ouro';
  return {
    background: [
      {id: 'palco-01-fundo', parallax: 0.6, node: <Back m={m} t={t} />},
      {id: 'palco-02-palco', parallax: 0.95, node: <Stage m={m} t={t} beams={p.beams ?? 1} />},
    ],
    foreground: [
      {id: 'palco-07-poeira', parallax: 1.02, node: <Dust t={t} color={MOOD[m].beam} />},
      ...(p.curtains !== false ? [{id: 'palco-08-cortinas', parallax: 1.05, node: <Curtains t={t} />}] : []),
    ],
  };
};

// Roleta do rotativo: gira com o tempo, cédulas presas nos raios, % no centro
export const RoletaRotativo: React.FC<{r?: number; angle: number; bills?: number}> = ({r = 360, angle, bills = 8}) => (
  <g>
    <defs>
      <radialGradient id="roleta-glow"><stop offset="0" stopColor="#FF5A4F" stopOpacity={0.85} /><stop offset="1" stopColor="#E5383B" stopOpacity={0} /></radialGradient>
      <linearGradient id="roleta-ouro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE490" /><stop offset="0.5" stopColor="#E0B23A" /><stop offset="1" stopColor="#A8781C" /></linearGradient>
      <path id="roleta-texto" d={`M0,${-(r - 40)} A${r - 40},${r - 40} 0 1 1 -0.1,${-(r - 40)}`} />
    </defs>
    <circle r={r * 1.3} fill="url(#roleta-glow)" opacity={0.45} />
    {/* pé da roleta */}
    <path d={`M0,0 L${-r * 0.45},${r * 2.2} M0,0 L${r * 0.45},${r * 2.2}`} stroke="#3B2A1E" strokeWidth={30} strokeLinecap="round" />
    <g transform={`rotate(${angle})`}>
      <circle r={r} fill="#2A0F12" stroke="#E5383B" strokeWidth={18} />
      <circle r={r - 76} fill="#3A1418" stroke="#7A1D24" strokeWidth={6} />
      <text fontFamily="'Fredoka', sans-serif" fontWeight={700} fontSize={48} fill="#FFD43B" letterSpacing={10}><textPath href="#roleta-texto">ROTATIVO • ROTATIVO • ROTATIVO • </textPath></text>
      {Array.from({length: 8}).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * Math.PI / 4) * (r - 76)} y2={Math.sin(i * Math.PI / 4) * (r - 76)} stroke="#C9A46A" strokeWidth={14} />)}
      {Array.from({length: bills}).map((_, i) => (
        <g key={i} transform={`rotate(${(i / 8) * 360 + 22.5}) translate(0,${-(r - 150)})`}>
          <rect x={-46} y={-26} width={92} height={52} rx={6} fill="#6CC08E" stroke={K} strokeWidth={4} />
          <circle r={14} fill={PALETTE.verde} opacity={0.5} />
        </g>
      ))}
      <circle r={62} fill="url(#roleta-ouro)" stroke={K} strokeWidth={6} />
      <text y={24} textAnchor="middle" fontFamily="'Nunito', sans-serif" fontWeight={900} fontSize={66} fill="#8A1D24">%</text>
    </g>
    {/* ponteiro */}
    <path d={`M-26,${-r - 40} L26,${-r - 40} L0,${-r + 20} Z`} fill="url(#roleta-ouro)" stroke={K} strokeWidth={6} />
  </g>
);

// Vinheta cinematográfica (sobreposição de tela): bordas escurecidas suaves
export const Vignette: React.FC<{width: number; height: number; strength?: number}> = ({width, height, strength = 0.45}) => (
  <svg width={width} height={height} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <defs>
      <radialGradient id="vinheta" cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#000" stopOpacity={strength} />
      </radialGradient>
    </defs>
    <rect width={width} height={height} fill="url(#vinheta)" />
  </svg>
);
