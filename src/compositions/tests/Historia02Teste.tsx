// Teste (HISTORIA02): Holanda 1637 com o Pieter (vendedor de tulipas), o quadro de preços subindo e gente passando.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {londresLayers, LONDRES, LousaAcoes} from '../../backgrounds/londres_1720/Londres1720';
import {novaYorkLayers, NOVA_YORK} from '../../backgrounds/nova_york_1929/NovaYork1929';
import {BolhaSabao, BulboCasa, MontanhaRussa} from '../../props/Bolhas';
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

/** Newton: visto DE COSTAS (sem rosto — regra de pessoas reais). Versão detalhada: peruca longa de cachos com
 *  sombra e brilho, casaca de época com pregas, fenda, bolsos e botões dourados, punhos largos com renda, calções,
 *  meias brancas com sombra, sapatos de fivela e a luneta de latão na mão direita. */
export const NewtonCostas: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const K2 = '#1E1E1E';
  const CAS = '#3B3F5C', CAS_S = '#2C2F47', CAS_L = '#4C5175';
  const PELE = '#EAC39B', PERUCA = '#EDEAE2', PER_S = '#CFC9BB', OURO = '#D4AF37';
  const cacho = (cx: number, cy: number, rx = 34, ry = 28, k = 0) => (
    <g key={`${cx},${cy},${k}`}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={PERUCA} stroke={K2} strokeWidth={6} />
      <path d={`M${cx - rx * 0.5},${cy} q${rx * 0.5},${ry * 0.55} ${rx},0`} fill="none" stroke={PER_S} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={20} cy={6} rx={150} ry={18} fill="#000" opacity={0.2} />
      {/* pernas: meias brancas + sapatos de fivela */}
      {[-36, 36].map((dx) => (
        <g key={dx}>
          <rect x={dx - 22} y={-175} width={44} height={160} rx={18} fill="#F3EFE6" stroke={K2} strokeWidth={7} />
          <rect x={dx + 4} y={-170} width={12} height={150} rx={6} fill="#D9D3C6" />
          <path d={`M${dx - 34},-18 L${dx + 32},-18 Q${dx + 44},2 ${dx + 22},8 L${dx - 36},8 Z`} fill="#2B1B14" stroke={K2} strokeWidth={6} strokeLinejoin="round" />
          <rect x={dx - 13} y={-20} width={26} height={16} rx={3} fill={OURO} stroke={K2} strokeWidth={4} />
          <rect x={dx - 6} y={-15} width={12} height={6} fill="#2B1B14" />
        </g>
      ))}
      {/* calções (aparecem sob a casaca) */}
      <path d="M-66,-215 L66,-215 L62,-165 L-62,-165 Z" fill="#2B2B33" stroke={K2} strokeWidth={6} />
      {/* braço esquerdo solto (atrás do corpo) */}
      <path d="M-82,-385 Q-126,-300 -116,-210" fill="none" stroke={K2} strokeWidth={54} strokeLinecap="round" />
      <path d="M-82,-385 Q-126,-300 -116,-210" fill="none" stroke={CAS} strokeWidth={40} strokeLinecap="round" />
      <g transform="translate(-116,-214) rotate(8)">
        <rect x={-34} y={-30} width={68} height={42} rx={10} fill={CAS_L} stroke={K2} strokeWidth={6} />
        <path d="M-26,12 q8,16 16,0 q8,16 16,0 q8,16 16,0" fill="#FFFFFF" stroke={K2} strokeWidth={4} />
        <ellipse cx={0} cy={34} rx={18} ry={20} fill={PELE} stroke={K2} strokeWidth={5} />
      </g>
      {/* casaca longa com saia rodada */}
      <path d="M-104,-150 Q-116,-260 -84,-405 Q0,-438 84,-405 Q116,-260 104,-150 Q70,-128 30,-142 L0,-150 L-30,-142 Q-70,-128 -104,-150 Z" fill={CAS} stroke={K2} strokeWidth={8} strokeLinejoin="round" />
      <path d="M40,-400 Q70,-300 66,-150" fill="none" stroke={CAS_S} strokeWidth={14} opacity={0.7} />
      <path d="M-60,-395 Q-80,-300 -70,-160" fill="none" stroke={CAS_L} strokeWidth={8} opacity={0.6} />
      {/* costas lisas: só a costura do meio e as pregas da saia (sem botões, para não parecer a frente) */}
      <path d="M0,-330 L0,-150" stroke={CAS_S} strokeWidth={5} opacity={0.8} />
      <path d="M-40,-205 Q-36,-170 -30,-142 M40,-205 Q36,-170 30,-142" fill="none" stroke={CAS_S} strokeWidth={6} strokeLinecap="round" />
      {/* braço direito erguendo a luneta: ombro → cotovelo para o lado → antebraço para cima, punho largo com renda */}
      <path d="M70,-392 L168,-398 L214,-476" fill="none" stroke={K2} strokeWidth={56} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M70,-392 L168,-398 L214,-476" fill="none" stroke={CAS} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96,-380 L160,-384" stroke={CAS_S} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
      <path d="M158,-412 Q172,-404 176,-390" fill="none" stroke={CAS_S} strokeWidth={6} strokeLinecap="round" />
      {/* luneta (atrás da mão) apontando para cima e para a frente */}
      <g transform="translate(226,-500) rotate(-58)">
        <rect x={-30} y={-15} width={70} height={30} rx={6} fill="#8E6136" stroke={K2} strokeWidth={6} />
        <rect x={34} y={-19} width={96} height={38} rx={6} fill={OURO} stroke={K2} strokeWidth={6} />
        <rect x={124} y={-23} width={64} height={46} rx={6} fill={OURO} stroke={K2} strokeWidth={6} />
        <rect x={182} y={-27} width={20} height={54} rx={5} fill="#A8862A" stroke={K2} strokeWidth={5} />
        <path d="M44,-10 L120,-10" stroke="#FFF3B0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
      </g>
      {/* punho virado + renda + mão segurando */}
      <g transform="translate(212,-474) rotate(-58)">
        <rect x={-30} y={-30} width={42} height={60} rx={10} fill={CAS_L} stroke={K2} strokeWidth={6} />
        <path d="M12,-24 q12,6 0,12 q12,6 0,12 q12,6 0,12 q12,6 0,12" fill="#FFFFFF" stroke={K2} strokeWidth={4} strokeLinejoin="round" />
        <path d="M18,-22 Q50,-26 52,0 Q50,26 18,22 Z" fill={PELE} stroke={K2} strokeWidth={5} strokeLinejoin="round" />
        <path d="M30,-20 L30,20" stroke="#C99A72" strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* gola branca (gravata) aparecendo dos lados */}
      <path d="M-58,-410 Q0,-394 58,-410 L52,-392 Q0,-380 -52,-392 Z" fill="#FFFFFF" stroke={K2} strokeWidth={5} />
      {/* peruca longa cacheada, caindo nos ombros */}
      <path d="M-92,-430 Q-110,-360 -96,-330 L96,-330 Q110,-360 92,-430 Z" fill={PERUCA} stroke={K2} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={0} cy={-478} r={84} fill={PERUCA} stroke={K2} strokeWidth={8} />
      {[-1, 1].map((d) => [0, 1, 2, 3].map((k) => cacho(d * (64 + (k % 2) * 8), -456 + k * 40, 34, 26, k)))}
      {[-40, 0, 40].map((dx, k) => cacho(dx, -350 + Math.abs(dx) * 0.2, 30, 24, 10 + k))}
      <path d="M-50,-500 Q-20,-470 -40,-440 M10,-520 Q40,-490 20,-450 M50,-505 Q70,-480 56,-450" fill="none" stroke={PER_S} strokeWidth={6} strokeLinecap="round" />
      <path d="M-46,-536 Q0,-560 46,-536" fill="none" stroke="#FFFFFF" strokeWidth={9} opacity={0.75} strokeLinecap="round" />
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

/** Vai e volta dentro de um trecho [a,b] (sem atravessar a cena): posição, sentido e distância andada. */
const vaiVolta = (t: number, a: number, b: number, v: number, fase = 0) => {
  const L = b - a, d = (t * v + fase * L) % (2 * L);
  const ida = d < L;
  return {x: ida ? a + d : b - (d - L), facing: (ida ? 1 : -1) as 1 | -1, dist: t * v};
};

export const NovaYorkTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const Y = NOVA_YORK.characterY;
  const crash = interpolate(t, [3.2, 3.6], [0, 1], c);
  const panico = crash > 0.5;
  const v = panico ? 2.2 : 1;
  // cada pessoa no SEU trecho e na SUA faixa de profundidade (ninguém passa por cima de ninguém)
  const fundo = [
    {look: {...EXECUTIVO, gravataBorboleta: undefined}, trecho: [560, 780], y: Y - 290, s: 0.44, anda: true, seed: 141},
    {look: MOCA20, trecho: [1020, 1020], y: Y - 290, s: 0.44, anda: false, seed: 142},
    {look: SENHOR20, trecho: [1600, 1840], y: Y - 290, s: 0.44, anda: true, seed: 143},
    {look: {...EXECUTIVO, chapeuAba: '#6B5E44', camisa: '#6B5E44', calca: '#6B5E44'}, trecho: [2760, 3000], y: Y - 290, s: 0.44, anda: true, seed: 145},
  ];
  const meio = [
    {look: MOCA20, trecho: [140, 400], y: Y - 160, s: 0.58, seed: 131, fase: 0},
    {look: SENHOR20, trecho: [3260, 3260], y: Y - 160, s: 0.58, seed: 132, fase: 0.5},
  ];
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {fundo.map((p, i) => {
          const m = p.anda ? vaiVolta(t * v, p.trecho[0], p.trecho[1], 70, i * 0.3) : {x: p.trecho[0], facing: (i % 2 ? -1 : 1) as 1 | -1, dist: 0};
          return <Figurante key={p.seed} look={p.look} positionX={m.x} positionY={p.y} scale={p.s} facing={m.facing} expression={panico ? 'scared' : 'happy'} pose={panico ? 'hands_on_head' : 'standing'} animation={p.anda ? 'walk' : 'idle'} walkDistance={p.anda ? m.dist / p.s : undefined} seed={p.seed} />;
        })}
        {meio.map((p) => {
          const m = vaiVolta(t * v, p.trecho[0], p.trecho[1], 110, p.fase);
          return <Figurante key={p.seed} look={p.look} positionX={m.x} positionY={p.y} scale={p.s} facing={m.facing} expression={panico ? 'scared' : 'happy'} pose={panico ? 'hands_on_head' : 'standing'} animation="walk" walkDistance={m.dist / p.s} seed={p.seed} />;
        })}
        <Figurante look={EXECUTIVO} positionX={1350} positionY={Y - 60} scale={0.8} expression={panico ? 'scared' : 'excited'} pose={panico ? 'hands_on_head' : 'celebrating'} seed={133} />
        <Figurante look={JOE} positionX={2150} positionY={Y} scale={1} facing={-1} expression={panico ? 'surprised' : 'excited'} pose={panico ? 'standing' : 'pointing'} seed={130} />
      </g>
    ),
  };
  const l = novaYorkLayers({t, crash});
  const u = Math.min(1, t / 6);
  const cam = vertical ? {x: 2050, y: 1180, zoom: 0.78} : {x: 1700 + u * 200, y: 980, zoom: 0.55};
  return <AbsoluteFill><SceneView camera={cam} base={{x: 1700, y: 1100}} layers={[...l.background, world, ...l.foreground]} /></AbsoluteFill>;
};

/* ───────── props: bolha, bulbo-casa, montanha-russa ───────── */
export const BolhasPropsTeste: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill style={{backgroundColor: '#FFF4E0'}}>
      <svg width={1920} height={1080}>
        <g transform="translate(330,330)"><BolhaSabao cresce={interpolate(t, [0, 2.5], [0, 1], c)} estoura={interpolate(t, [3, 3.6], [0, 1], c)} t={t} r={230} rotulo="SÓ SOBE" /></g>
        <g transform="translate(330,960) scale(0.55)"><BulboCasa cresce={interpolate(t, [0, 2.5], [0, 1], c)} murcha={interpolate(t, [3.2, 4.4], [0, 1], c)} /></g>
        <g transform="translate(800,240) scale(0.68)"><MontanhaRussa p={interpolate(t, [0.3, 4.5], [0, 1], c)} /></g>
      </svg>
    </AbsoluteFill>
  );
};
