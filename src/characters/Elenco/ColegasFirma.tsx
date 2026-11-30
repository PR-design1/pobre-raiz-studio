// Colegas da firma (figurantes sem fala) para a confraternização do EP008 / LONGO02: ficam no plano de trás, menores
// (profundidade), com roupas, cabelos e tons de pele variados, segurando copinhos, celular ou salgadinho.
// Nunca cobrem os personagens principais; a vida em pose parada (motor v4) faz cada um mexer um pouco.
import React from 'react';
import {Figurante, type FiguranteLook} from './Figurante';
import type {ZePose} from '../ZeRaiz/poses';
import type {ZeExpression} from '../ZeRaiz/expressions';
import {PALETTE} from '../../config/brand';

const K = PALETTE.preto;

/** Copinho de plástico com refrigerante. */
export const Copinho: React.FC<{cor?: string; s?: number}> = ({cor = '#8E3B2A', s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-22,-50 L22,-50 L16,20 L-16,20 Z" fill="#FFFFFF" stroke={K} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-20,-34 L20,-34 L16,14 L-16,14 Z" fill={cor} opacity={0.85} />
  </g>
);

/** Salgadinho num guardanapo. */
export const Salgadinho: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-30,-10 L30,-10 L20,20 L-20,20 Z" fill="#FFFFFF" stroke={K} strokeWidth={4} />
    <circle cx={0} cy={-20} r={18} fill="#D98C4A" stroke={K} strokeWidth={4} />
  </g>
);

/** Celular genérico (verso), para quem tira foto. */
export const CelularFoto: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-30} y={-56} width={60} height={112} rx={10} fill="#2B2B2E" stroke={K} strokeWidth={5} />
    <circle cx={-12} cy={-38} r={7} fill="#555" stroke={K} strokeWidth={2} />
  </g>
);

type Colega = {
  look: FiguranteLook; x: number; y: number; s: number; facing?: 1 | -1; pose: ZePose; expression: ZeExpression;
  held?: 'copo' | 'salgado' | 'celular'; seed: number;
};

const L = {
  ana: {pele: '#8D5A3B', camisa: '#E76F51', calca: '#2C3E50', cabelo: '#161616', hair: 'cacheado', brincos: '#E9C46A', saia: true, sapato: '#222'},
  rui: {pele: '#F2C9A0', camisa: '#F7F7F2', calca: '#3A4A63', cabelo: '#7A4A20', hair: 'curto', social: true, cracha: 'TI', sapato: '#3A2A1A'},
  bia: {pele: '#E3B58C', camisa: '#9B5DE5', calca: '#1F2A44', cabelo: '#C9A24B', hair: 'longo', sapato: '#5A3A22'},
  seu: {pele: '#C98B5E', camisa: '#2E8B57', calca: '#3A3F4B', cabelo: '#D9D9D9', hair: 'careca', bigode: '#D9D9D9', gorro: PALETTE.vermelho, sapato: '#222'},
  leo: {pele: '#5E3A24', camisa: '#3A86FF', estampa: 'listras', estampaCor: '#FFFFFF', calca: '#2B2B2E', cabelo: '#161616', hair: 'curto', sapato: '#111'},
  mari: {pele: '#F5D7B8', camisa: '#F2C14E', calca: '#6E4BB0', cabelo: '#3B2A1E', hair: 'coque', oculos: true, saia: true, sapato: '#5A3A22'},
  dani: {pele: '#B07A55', camisa: '#E8A0B4', calca: '#243B53', cabelo: '#2A1A12', hair: 'puffs', elastico: '#F2C14E', sapato: '#3A3A3A'},
  ze2: {pele: '#D9A57C', camisa: '#7A3F2B', calca: '#2F3E4E', cabelo: '#2A1A12', hair: 'topete', sapato: '#222'},
} satisfies Record<string, FiguranteLook>;

/** Distribuição padrão na firma (coordenadas do cenário firma_confraternizacao). */
export const COLEGAS_FIRMA: Colega[] = [
  {look: L.seu, x: 420, y: 1500, s: 0.62, facing: 1, pose: 'holding_phone', expression: 'happy', held: 'copo', seed: 81},
  {look: L.ana, x: 640, y: 1515, s: 0.64, facing: -1, pose: 'holding_phone', expression: 'excited', held: 'copo', seed: 82},
  {look: L.mari, x: 1000, y: 1460, s: 0.58, facing: 1, pose: 'holding_phone', expression: 'happy', held: 'salgado', seed: 83},
  {look: L.rui, x: 1300, y: 1470, s: 0.6, facing: -1, pose: 'standing', expression: 'happy', seed: 84},
  {look: L.bia, x: 2050, y: 1460, s: 0.58, facing: 1, pose: 'holding_phone', expression: 'surprised', held: 'celular', seed: 85},
  {look: L.leo, x: 2640, y: 1480, s: 0.6, facing: -1, pose: 'holding_phone', expression: 'excited', held: 'copo', seed: 86},
  {look: L.dani, x: 3080, y: 1500, s: 0.62, facing: -1, pose: 'celebrating', expression: 'excited', seed: 87},
  {look: L.ze2, x: 3330, y: 1520, s: 0.64, facing: -1, pose: 'holding_phone', expression: 'happy', held: 'copo', seed: 88},
];

export const ColegasFirma: React.FC<{colegas?: Colega[]}> = ({colegas = COLEGAS_FIRMA}) => (
  <g>
    {[...colegas].sort((a, b) => a.y - b.y).map((c) => {
      const held = c.held === 'copo' ? <Copinho s={0.8} cor={c.seed % 2 ? '#8E3B2A' : '#F2C14E'} /> : c.held === 'salgado' ? <Salgadinho s={0.8} /> : c.held === 'celular' ? <CelularFoto s={0.9} /> : undefined;
      return (
        <Figurante key={c.seed} look={c.look} positionX={c.x} positionY={c.y} scale={c.s} facing={c.facing} pose={c.pose} expression={c.expression}
          held={held ? {right: held} : undefined} heldSize={held ? {right: 50} : undefined} seed={c.seed} />
      );
    })}
  </g>
);
