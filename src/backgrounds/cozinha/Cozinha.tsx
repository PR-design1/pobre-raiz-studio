// cozinha (Cap. 10, ordem D17 · EP006): a cozinha da casa do Zé à noite. Azulejos, armários, pia, fogão, janela com lua,
// luz de teto quente e a GELADEIRA (prop separado `Geladeira`, para animar o defeito: painel piscando e apagando,
// gotinhas escorrendo, poça no chão e fumacinha atrás).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const COZINHA = {
  width: 3400,
  height: 1920,
  floorY: 1380,
  characterY: 1700,
  fridge: {x: 2250, w: 520, h: 1100},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const N = fontFamily(FONTS.numeros);

const Parede: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-400} width={COZINHA.width + 1200} height={COZINHA.floorY + 400} fill="#F4E6C8" />
    {/* azulejos na faixa da pia */}
    {Array.from({length: 46}).map((_, i) => Array.from({length: 4}).map((__, r) => (
      <rect key={`${i}-${r}`} x={-600 + i * 100} y={760 + r * 100} width={96} height={96} fill={(i + r) % 2 ? '#DDEFE9' : '#CDE6DE'} />
    )))}
    {/* janela com lua (noite quente) */}
    <g transform="translate(900,380)">
      <rect x={-260} y={-200} width={520} height={360} rx={16} fill="#22305A" stroke={K} strokeWidth={O} />
      <circle cx={120} cy={-80} r={56} fill="#FFF1B8" />
      <circle cx={146} cy={-96} r={48} fill="#22305A" />
      {[[-150, -120], [-60, -40], [-180, 40], [40, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (Math.sin(t * 3 + i) > 0 ? 2 : 0)} fill="#FFF1B8" />)}
      <path d="M0,-200 L0,160 M-260,-20 L260,-20" stroke={K} strokeWidth={10} />
    </g>
    {/* luminária de teto */}
    <path d="M1700,-400 L1700,120" stroke="#444" strokeWidth={6} />
    <path d="M1580,200 Q1700,90 1820,200 Z" fill="#F2C14E" stroke={K} strokeWidth={O} />
    <path d="M1580,200 L1400,1380 L2000,1380 L1820,200 Z" fill="#FFE7A0" opacity={0.1} />
  </g>
);

const Bancada: React.FC = () => (
  <g>
    {/* armários de cima */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={1180 + i * 230} y={240} width={220} height={360} rx={12} fill="#7FB8A4" stroke={K} strokeWidth={O} />
        <circle cx={1180 + i * 230 + (i % 2 ? 30 : 190)} cy={540} r={10} fill="#E8D6A8" stroke={K} strokeWidth={3} />
      </g>
    ))}
    {/* bancada com pia e fogão */}
    <rect x={160} y={1000} width={1900} height={380} fill="#7FB8A4" stroke={K} strokeWidth={O} />
    <rect x={130} y={960} width={1960} height={50} rx={10} fill="#E8E2D6" stroke={K} strokeWidth={O} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={200 + i * 310} y={1040} width={280} height={300} rx={10} fill="#8CC4B0" stroke={K} strokeWidth={4} />)}
    <g transform="translate(560,960)">
      <rect x={-200} y={-12} width={400} height={24} rx={10} fill="#B9C3CC" stroke={K} strokeWidth={4} />
      <path d="M60,-10 L60,-140 Q60,-170 20,-170 L-30,-170" fill="none" stroke="#9AA5AF" strokeWidth={16} strokeLinecap="round" />
    </g>
    <g transform="translate(1500,960)">
      <rect x={-230} y={-16} width={460} height={20} rx={6} fill="#3A3F4B" />
      {[-120, 120].map((x) => <ellipse key={x} cx={x} cy={-18} rx={70} ry={10} fill="#222" />)}
      <g transform="translate(-120,-70)"><ellipse rx={90} ry={22} fill="#C8553D" stroke={K} strokeWidth={5} /><rect x={-90} y={-60} width={180} height={60} fill="#C8553D" stroke={K} strokeWidth={5} /><path d="M90,-40 L170,-50" stroke={K} strokeWidth={12} strokeLinecap="round" /></g>
    </g>
  </g>
);

const Piso: React.FC = () => (
  <g>
    <rect x={-600} y={COZINHA.floorY} width={COZINHA.width + 1200} height={2000} fill="#D9C39A" />
    {Array.from({length: 24}).map((_, i) => Array.from({length: 4}).map((__, r) => (
      <rect key={`${i}${r}`} x={-600 + i * 200 + (r % 2) * 100} y={COZINHA.floorY + r * 120} width={196} height={116} fill={(i + r) % 2 ? '#E5D2AC' : '#D2BB8E'} />
    )))}
  </g>
);

// Geladeira: broken 0..1 (painel pisca e apaga), drip 0..1 (gotas/poça), smoke 0..1
export const Geladeira: React.FC<{t: number; broken?: number; drip?: number; smoke?: number}> = ({t, broken = 0, drip = 0, smoke = 0}) => {
  const {w, h} = COZINHA.fridge;
  const flick = broken > 0 && broken < 1 ? (Math.sin(t * 40) > 0 ? 1 : 0.2) : broken >= 1 ? 0 : 1;
  return (
    <g>
      <ellipse cx={0} cy={6} rx={w * 0.62} ry={26} fill={K} opacity={0.18} />
      {drip > 0 ? <ellipse cx={-40} cy={20} rx={60 + 150 * drip} ry={14 + 16 * drip} fill="#8FD3F0" opacity={0.75} stroke={K} strokeWidth={3} /> : null}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={40} fill="#EEF2F5" stroke={K} strokeWidth={O} />
      <path d={`M${-w / 2},${-h * 0.62} L${w / 2},${-h * 0.62}`} stroke={K} strokeWidth={O} />
      <rect x={w / 2 - 70} y={-h + 80} width={26} height={180} rx={13} fill="#B9C3CC" stroke={K} strokeWidth={4} />
      <rect x={w / 2 - 70} y={-h * 0.62 + 70} width={26} height={260} rx={13} fill="#B9C3CC" stroke={K} strokeWidth={4} />
      {/* painel de temperatura */}
      <rect x={-130} y={-h + 120} width={190} height={90} rx={12} fill="#1F2A3A" stroke={K} strokeWidth={4} />
      <text x={-35} y={-h + 182} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={54} fill={broken >= 1 ? '#E63946' : '#7FE3FF'} opacity={broken >= 1 ? (Math.sin(t * 6) > 0 ? 1 : 0.3) : flick}>{broken >= 1 ? '--' : '4°'}</text>
      {/* ímãs */}
      <circle cx={-150} cy={-h * 0.45} r={22} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} />
      <rect x={-60} y={-h * 0.5} width={110} height={80} rx={6} fill={PALETTE.branco} stroke={K} strokeWidth={4} transform="rotate(-6)" />
      {/* gotinhas de suor escorrendo */}
      {drip > 0 ? [0, 1, 2, 3].map((i) => {
        const ph = ((t * 0.8 + i * 0.27) % 1);
        return <path key={i} transform={`translate(${-w / 2 + 70 + i * 120},${-h * 0.55 + ph * h * 0.5})`} d="M0,-18 Q14,4 0,12 Q-14,4 0,-18 Z" fill="#8FD3F0" stroke={K} strokeWidth={3} opacity={drip} />;
      }) : null}
      {/* fumacinha atrás, no alto */}
      {smoke > 0 ? [0, 1, 2].map((i) => {
        const ph = ((t * 0.6 + i * 0.33) % 1);
        return <circle key={i} cx={w / 2 - 40 + Math.sin(ph * 6 + i) * 30} cy={-h - 20 - ph * 260} r={30 + ph * 50} fill="#9AA0A6" opacity={smoke * (1 - ph) * 0.8} />;
      }) : null}
    </g>
  );
};

export const cozinhaLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'coz-01-parede', parallax: 0.85, node: <Parede t={t} />},
      {id: 'coz-02-bancada', parallax: 0.95, node: <Bancada />},
      {id: 'coz-03-piso', parallax: 1, node: <Piso />},
    ],
    foreground: [{id: 'coz-07-noite', parallax: 1, node: <rect x={-600} y={-400} width={COZINHA.width + 1200} height={2600} fill="#1B2550" opacity={0.12} />}],
  };
};
