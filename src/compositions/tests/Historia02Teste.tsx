// Teste (HISTORIA02): Holanda 1637 com o Pieter (vendedor de tulipas), o quadro de preços subindo e gente passando.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {londresLayers, LONDRES, LousaAcoes} from '../../backgrounds/londres_1720/Londres1720';
import {novaYorkLayers, NOVA_YORK} from '../../backgrounds/nova_york_1929/NovaYork1929';
import {holandaLayers, HOLANDA, QuadroPrecos} from '../../backgrounds/holanda_1637/Holanda1637';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const PIETER: FiguranteLook = {pele: '#F2C9A0', camisa: '#2B3A67', calca: '#3A2A1E', cabelo: '#C98A4B', hair: 'curto', chapeuAba: '#1E1E22', bigode: '#C98A4B', social: true, sapato: '#2B1B12'};
const BURGUESA: FiguranteLook = {pele: '#F5D7B8', camisa: '#7A2E3A', calca: '#2B2B2E', saia: true, cabelo: '#5A3A22', hair: 'coque', avental: '#F3E7CC', sapato: '#2B1B12'};
const BURGUES: FiguranteLook = {pele: '#E3B58C', camisa: '#1E1E22', calca: '#1E1E22', cabelo: '#3B2A1E', hair: 'curto', chapeuAba: '#3B2A1E', social: true, sapato: '#111'};
const MOCO: FiguranteLook = {pele: '#D9A57C', camisa: '#6E8B3D', calca: '#5A3A22', cabelo: '#2A1A12', hair: 'topete', sapato: '#2B1B12'};

const Tulipa: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M0,40 L0,-60" stroke="#2E8B57" strokeWidth={10} />
    <path d="M0,0 Q30,-10 36,-40" fill="none" stroke="#2E8B57" strokeWidth={10} />
    <path d="M-34,-60 Q-40,-110 -14,-100 L0,-130 L14,-100 Q40,-110 34,-60 Q0,-40 -34,-60 Z" fill="#E63946" stroke="#1E1E1E" strokeWidth={6} />
    <path d="M-10,-104 L-6,-60 M10,-104 L6,-60" stroke="#FFFFFF" strokeWidth={6} />
  </g>
);

export const HolandaTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const Y = HOLANDA.characterY;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(${HOLANDA.quadro.x},${HOLANDA.quadro.y + 260})`}><QuadroPrecos subida={interpolate(t, [0.5, 4], [0, 1], c)} crash={interpolate(t, [4.6, 5], [0, 1], c)} s={0.9} /></g>
        <Figurante look={BURGUESA} positionX={500 + ((t * 110) % 2400)} positionY={Y - 140} scale={0.62} facing={1} expression="happy" pose="standing" animation="walk" walkDistance={(t * 110) / 0.62} seed={111} />
        <Figurante look={BURGUES} positionX={3000 - ((t * 90) % 2400)} positionY={Y - 150} scale={0.6} facing={-1} expression="neutral" pose="standing" animation="walk" walkDistance={(t * 90) / 0.6} seed={112} />
        <Figurante look={MOCO} positionX={1150} positionY={Y - 120} scale={0.66} expression="excited" pose="celebrating" seed={113} />
        <Figurante look={PIETER} positionX={1700} positionY={Y} scale={1} expression="excited" pose="presenting" armOverride={{right: {raise: 130, bend: 20, hand: 'hold'}}} held={{right: <Tulipa s={1.3} />}} heldSize={{right: 60}} seed={110} />
      </g>
    ),
  };
  const l = holandaLayers({t});
  const u = Math.min(1, t / 6);
  const cam = vertical ? {x: 2050, y: 1180, zoom: 0.78} : {x: 1650 + u * 300, y: 1020, zoom: 0.56};
  return <AbsoluteFill><SceneView camera={cam} base={{x: 1700, y: 1100}} layers={[...l.background, world, ...l.foreground]} /></AbsoluteFill>;
};

/* ───────── Londres 1720 ───────── */

export const LORDE_ASHBY: FiguranteLook = {pele: '#F2C9A0', camisa: '#7A2E3A', calca: '#2B2B2E', cabelo: '#EDEDED', hair: 'curto', peruca: '#F4F4F2', tricornio: '#1E1E22', social: true, relogio: true, sapato: '#111'};
const LONDRINO: FiguranteLook = {pele: '#E3B58C', camisa: '#2B3A67', calca: '#3A2A1E', cabelo: '#EDEDED', hair: 'curto', peruca: '#F4F4F2', tricornio: '#3B2A20', social: true, sapato: '#111'};
const DAMA: FiguranteLook = {pele: '#F5D7B8', camisa: '#4E8C6E', calca: '#4E8C6E', saia: true, cabelo: '#C98A4B', hair: 'coque', sapato: '#2B1B12'};
const ENTREGADOR: FiguranteLook = {pele: '#8D5A3B', camisa: '#C9B48F', calca: '#5A3A22', cabelo: '#161616', hair: 'curto', chapeuAba: '#5A3A22', sapato: '#2B1B12'};

/** Newton: visto DE COSTAS (sem rosto — regra de pessoas reais): peruca longa cacheada, casaco de época com abas,
 *  meias brancas, sapatos de fivela e a luneta na mão; cores sóbrias com contorno, para ler como pessoa. */
const NewtonCostas: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const K2 = '#1E1E1E';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={20} cy={6} rx={140} ry={16} fill="#000" opacity={0.18} />
      {/* pernas com meias brancas e sapatos */}
      {[-34, 34].map((dx) => (
        <g key={dx}>
          <rect x={dx - 22} y={-170} width={44} height={150} rx={18} fill="#F3EFE6" stroke={K2} strokeWidth={7} />
          <path d={`M${dx - 32},-20 L${dx + 30},-20 Q${dx + 40},0 ${dx + 20},6 L${dx - 34},6 Z`} fill="#2B1B14" stroke={K2} strokeWidth={6} />
          <rect x={dx - 10} y={-18} width={20} height={12} fill="#C9A24B" stroke={K2} strokeWidth={3} />
        </g>
      ))}
      {/* casaco longo com abas (costas) */}
      <path d="M-100,-150 L-80,-400 Q0,-430 80,-400 L100,-150 Q60,-120 0,-150 Q-60,-120 -100,-150 Z" fill="#3B3F5C" stroke={K2} strokeWidth={8} strokeLinejoin="round" />
      <path d="M0,-150 L0,-300" stroke={K2} strokeWidth={5} />
      {[-20, 20].map((dx) => <circle key={dx} cx={dx} cy={-290} r={8} fill="#C9A24B" stroke={K2} strokeWidth={3} />)}
      {/* braço esquerdo solto, braço direito erguendo a luneta */}
      <path d="M-80,-380 Q-120,-300 -110,-220" fill="none" stroke={K2} strokeWidth={50} strokeLinecap="round" />
      <path d="M-80,-380 Q-120,-300 -110,-220" fill="none" stroke="#3B3F5C" strokeWidth={36} strokeLinecap="round" />
      <path d="M80,-380 Q150,-380 170,-440" fill="none" stroke={K2} strokeWidth={50} strokeLinecap="round" />
      <path d="M80,-380 Q150,-380 170,-440" fill="none" stroke="#3B3F5C" strokeWidth={36} strokeLinecap="round" />
      <g transform="translate(176,-456) rotate(-35)">
        <rect x={-20} y={-14} width={150} height={28} rx={8} fill="#C9A24B" stroke={K2} strokeWidth={6} />
        <rect x={110} y={-20} width={40} height={40} rx={8} fill="#8E6136" stroke={K2} strokeWidth={6} />
      </g>
      {/* cabeça de costas com peruca longa cacheada */}
      <circle cx={0} cy={-470} r={80} fill="#EDEAE2" stroke={K2} strokeWidth={8} />
      {[-1, 1].map((d) => [0, 1, 2].map((k) => <ellipse key={`${d}${k}`} cx={d * 62} cy={-450 + k * 46} rx={34} ry={28} fill="#EDEAE2" stroke={K2} strokeWidth={6} />))}
      <path d="M-30,-430 Q0,-400 30,-430" fill="none" stroke="#C9C3B5" strokeWidth={6} />
      <path d="M-50,-520 Q0,-545 50,-520" fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
    </g>
  );
};

export const LondresTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const Y = LONDRES.characterY;
  const valor = t < 3 ? interpolate(t, [0.3, 3], [128, 1000], c) : interpolate(t, [3.6, 5], [1000, 150], c);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <NewtonCostas x={2330} y={Y - 90} s={0.85} />
        <Figurante look={DAMA} positionX={300 + ((t * 100) % 2800)} positionY={Y - 150} scale={0.6} facing={1} expression="happy" pose="standing" animation="walk" walkDistance={(t * 100) / 0.6} seed={121} />
        <Figurante look={ENTREGADOR} positionX={3100 - ((t * 120) % 2800)} positionY={Y - 140} scale={0.6} facing={-1} expression="neutral" pose="standing" animation="walk" walkDistance={(t * 120) / 0.6} seed={122} />
        <g transform={`translate(3000,${Y - 60})`}><LousaAcoes valor={valor} subindo={t < 3.3} s={0.75} /></g>
        <Figurante look={LONDRINO} positionX={1050} positionY={Y - 100} scale={0.68} expression="excited" pose="celebrating" seed={123} />
        <Figurante look={LORDE_ASHBY} positionX={1700} positionY={Y} scale={1} expression={t < 3.5 ? 'confident' : 'scared'} pose={t < 3.5 ? 'presenting' : 'hands_on_head'} seed={120} />
      </g>
    ),
  };
  const l = londresLayers({t});
  const u = Math.min(1, t / 6);
  const cam = vertical ? {x: 2050, y: 1180, zoom: 0.78} : {x: 1700 + u * 250, y: 1000, zoom: 0.56};
  return <AbsoluteFill><SceneView camera={cam} base={{x: 1700, y: 1100}} layers={[...l.background, world, ...l.foreground]} /></AbsoluteFill>;
};

/* ───────── Nova York 1929 ───────── */
export const JOE: FiguranteLook = {pele: '#7A4E2D', camisa: '#C9B48F', calca: '#4A3B2A', cabelo: '#161616', hair: 'curto', bone: '#5A4A3A', sapato: '#2B1B12'};
const EXECUTIVO: FiguranteLook = {pele: '#F2C9A0', camisa: '#2B2B33', calca: '#2B2B33', cabelo: '#3B2A1E', hair: 'curto', chapeuAba: '#3B3B44', social: true, gravataBorboleta: '#7A2E3A', sapato: '#111'};
const MOCA20: FiguranteLook = {pele: '#E3B58C', camisa: '#2E8B8B', calca: '#2E8B8B', saia: true, cabelo: '#1E1512', hair: 'curto', brincos: '#E9C46A', sapato: '#7A2E3A'};
const SENHOR20: FiguranteLook = {pele: '#C98B5E', camisa: '#6E5A3A', calca: '#3A3A2A', cabelo: '#BDBDBD', hair: 'careca', chapeuAba: '#4A3B2A', bigode: '#BDBDBD', social: true, sapato: '#111'};

export const NovaYorkTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const Y = NOVA_YORK.characterY;
  const crash = interpolate(t, [3.2, 3.6], [0, 1], c);
  const panico = crash > 0.5;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={MOCA20} positionX={400 + ((t * (panico ? 260 : 110)) % 2600)} positionY={Y - 150} scale={0.6} facing={1} expression={panico ? 'scared' : 'happy'} pose={panico ? 'hands_on_head' : 'standing'} animation="walk" walkDistance={(t * 110) / 0.6} seed={131} />
        <Figurante look={SENHOR20} positionX={3000 - ((t * (panico ? 240 : 90)) % 2600)} positionY={Y - 140} scale={0.6} facing={-1} expression={panico ? 'scared' : 'neutral'} pose="holding_phone" animation="walk" walkDistance={(t * 90) / 0.6} seed={132} />
        {[
          {x: 700, y: Y - 260, s: 0.46, look: {...EXECUTIVO, gravataBorboleta: undefined}, f: 1 as const, seed: 141},
          {x: 980, y: Y - 280, s: 0.44, look: MOCA20, f: -1 as const, seed: 142},
          {x: 1750, y: Y - 290, s: 0.44, look: SENHOR20, f: 1 as const, seed: 143},
          {x: 2650, y: Y - 270, s: 0.45, look: {...JOE, bone: '#2B3A67', camisa: '#E9E1CF'}, f: -1 as const, seed: 144},
          {x: 2950, y: Y - 250, s: 0.46, look: {...EXECUTIVO, chapeuAba: '#6B5E44', camisa: '#6B5E44', calca: '#6B5E44'}, f: -1 as const, seed: 145},
        ].map((p, i) => {
          const anda = i % 2 === 0;
          const v = panico ? 180 : 60;
          const x = anda ? p.x + p.f * ((t * v) % 900) : p.x;
          return <Figurante key={p.seed} look={p.look} positionX={x} positionY={p.y} scale={p.s} facing={p.f} expression={panico ? 'scared' : 'happy'} pose={panico ? 'hands_on_head' : 'standing'} animation={anda ? 'walk' : 'idle'} walkDistance={anda ? (t * v) / p.s : undefined} seed={p.seed} />;
        })}
        <Figurante look={EXECUTIVO} positionX={1300} positionY={Y - 60} scale={0.8} expression={panico ? 'scared' : 'excited'} pose={panico ? 'hands_on_head' : 'celebrating'} seed={133} />
        <Figurante look={JOE} positionX={2150} positionY={Y} scale={1} facing={-1} expression={panico ? 'surprised' : 'excited'} pose={panico ? 'standing' : 'pointing'} seed={130} />
      </g>
    ),
  };
  const l = novaYorkLayers({t, crash});
  const u = Math.min(1, t / 6);
  const cam = vertical ? {x: 2050, y: 1180, zoom: 0.78} : {x: 1700 + u * 200, y: 980, zoom: 0.55};
  return <AbsoluteFill><SceneView camera={cam} base={{x: 1700, y: 1100}} layers={[...l.background, world, ...l.foreground]} /></AbsoluteFill>;
};
