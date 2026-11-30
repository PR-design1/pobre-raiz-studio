// Teste (HISTORIA02): Holanda 1637 com o Pieter (vendedor de tulipas), o quadro de preços subindo e gente passando.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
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
