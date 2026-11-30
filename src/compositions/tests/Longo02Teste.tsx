// Teste (LONGO02): rodoviária cheia no Natal — Zé e Dona Raiz com malas, fila no guichê, gente andando cada um no
// seu trecho (vai e volta, sem sobrepor), e a calculadora da viagem.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {rodoviariaLayers, RODOVIARIA} from '../../backgrounds/rodoviaria/Rodoviaria';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {DonaRaiz} from '../../characters/Elenco/FamiliaRaiz';
import {PALETTE} from '../../config/brand';

const K = PALETTE.preto;
/** Mala de rodinhas (puxador alto). */
export const Mala: React.FC<{cor?: string; s?: number}> = ({cor = '#E63946', s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-30,-180 L-30,-300 L30,-300 L30,-180" fill="none" stroke="#7A7A7A" strokeWidth={10} />
    <rect x={-80} y={-190} width={160} height={190} rx={18} fill={cor} stroke={K} strokeWidth={7} />
    {[-40, 0, 40].map((x) => <path key={x} d={`M${x},-176 L${x},-14`} stroke="#00000033" strokeWidth={6} />)}
    {[-50, 50].map((x) => <circle key={x} cx={x} cy={6} r={14} fill="#2B2B2E" stroke={K} strokeWidth={4} />)}
  </g>
);

const vaiVolta = (t: number, a: number, b: number, v: number, fase = 0) => {
  const L = Math.max(1, b - a), d = (t * v + fase * L) % (2 * L);
  const ida = d < L;
  return {x: ida ? a + d : b - (d - L), facing: (ida ? 1 : -1) as 1 | -1, dist: t * v};
};

const POVO: FiguranteLook[] = [
  {pele: '#8D5A3B', camisa: '#E76F51', calca: '#2C3E50', cabelo: '#161616', hair: 'cacheado', saia: true, sapato: '#222'},
  {pele: '#F2C9A0', camisa: '#3A86FF', calca: '#4A3B2A', cabelo: '#7A4A20', hair: 'curto', bone: '#F2C14E', sapato: '#3A2A1A'},
  {pele: '#C98B5E', camisa: '#F4A6B7', calca: '#7B4F9E', cabelo: '#C9C3BA', hair: 'coque', oculos: true, saia: true, sapato: '#5A3A22'},
  {pele: '#5E3A24', camisa: '#2E8B57', calca: '#2B2B2E', cabelo: '#161616', hair: 'curto', gorro: '#C0392B', sapato: '#111'},
  {pele: '#E3B58C', camisa: '#9B5DE5', calca: '#1F2A44', cabelo: '#C9A24B', hair: 'longo', sapato: '#5A3A22'},
  {pele: '#B07A55', camisa: '#F2C14E', calca: '#3A3F4B', cabelo: '#2A1A12', hair: 'puffs', elastico: '#E63946', sapato: '#222'},
];

export const RodoviariaTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const Y = RODOVIARIA.characterY;
  const fila = [2130, 2550, 2970]; // uma pessoa em cada guichê
  const andantes = [
    {look: POVO[1], a: 300, b: 820, y: Y - 230, s: 0.5, mala: '#3A86FF'},
    {look: POVO[3], a: 3250, b: 3550, y: Y - 230, s: 0.5, mala: '#F2C14E'},
  ];
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {fila.map((x, i) => <Figurante key={x} look={POVO[[0, 2, 5][i]]} positionX={x} positionY={Y - 300} scale={0.46} facing={1} expression="neutral" pose="standing" seed={150 + i} />)}
        {andantes.map((p, i) => {
          const m = vaiVolta(t, p.a, p.b, 90, i * 0.4);
          return (
            <g key={i}>
              <Figurante look={p.look} positionX={m.x} positionY={p.y} scale={p.s} facing={m.facing} expression="happy" pose="standing" animation="walk" walkDistance={m.dist / p.s} seed={160 + i} />
              {p.mala ? <g transform={`translate(${m.x - m.facing * 70},${p.y})`}><Mala cor={p.mala} s={p.s * 0.9} /></g> : null}
            </g>
          );
        })}
        <g transform={`translate(1450,${Y})`}><Mala cor="#E63946" s={0.95} /></g>
        <g transform={`translate(2020,${Y})`}><Mala cor="#2E8B57" s={0.85} /></g>
        <ZeRaiz positionX={1250} positionY={Y} scale={1} expression="happy" pose="holding_phone" />
        <DonaRaiz positionX={1800} positionY={Y} scale={1} expression="happy" pose="hands_on_hips" seed={51} />
      </g>
    ),
  };
  const l = rodoviariaLayers({t});
  const u = Math.min(1, t / 6);
  const cam = vertical ? {x: 1550, y: 1180, zoom: 0.8} : {x: 1650 + u * 200, y: 930, zoom: 0.5};
  return <AbsoluteFill><SceneView camera={cam} base={{x: 1700, y: 1100}} layers={[...l.background, world, ...l.foreground]} /></AbsoluteFill>;
};
