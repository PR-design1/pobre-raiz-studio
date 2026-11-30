// Teste (EP010): o carro do Zé com passageira andando pela rua do bairro (câmera acompanha), de dia e de noite com
// chuva; + folha dos props da renda que varia.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {CarroApp} from '../../props/CarroApp';
import {Figurante} from '../../characters/Elenco/Figurante';
import {BarrasSemana, BombaCombustivel, Colchao} from '../../props/RendaVaria';
import {PALETTE} from '../../config/brand';

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Chuva: React.FC<{t: number; w: number; h: number}> = ({t, w, h}) => (
  <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
    <rect width={w} height={h} fill="#14203F" opacity={0.42} />
    {Array.from({length: 90}).map((_, i) => {
      const x = (i * 97) % w, y = ((i * 173) + t * 1400) % (h + 100) - 100;
      return <path key={i} d={`M${x},${y} l-10,46`} stroke="#BFD9F2" strokeWidth={3} opacity={0.6} strokeLinecap="round" />;
    })}
  </svg>
);

export const CarroAppTeste: React.FC<{noite: boolean}> = ({noite}) => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const x = interpolate(t, [0, 6], [4300, 1700], c);
  const roll = 4300 - x;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {/* pedestres na calçada (alguns andando) */}
        <Figurante look={{pele: '#8D5A3B', camisa: '#E76F51', calca: '#2C3E50', cabelo: '#161616', hair: 'cacheado', saia: true}} positionX={3600 - t * 140} positionY={RUA.characterY - 170} scale={0.46} facing={-1} expression="happy" pose="standing" animation="walk" walkDistance={t * 140 / 0.46} seed={96} />
        <Figurante look={{pele: '#F2C9A0', camisa: '#3A86FF', calca: '#4A3B2A', cabelo: '#7A4A20', hair: 'curto', bone: '#F2C14E'}} positionX={1900 + t * 120} positionY={RUA.characterY - 180} scale={0.45} facing={1} expression="neutral" pose="holding_phone" animation="walk" walkDistance={t * 120 / 0.45} seed={97} />
        <Figurante look={{pele: '#C98B5E', camisa: '#F4A6B7', calca: '#7B4F9E', cabelo: '#C9C3BA', hair: 'coque', oculos: true, saia: true}} positionX={2500} positionY={RUA.characterY - 190} scale={0.44} facing={1} expression="happy" pose="standing" seed={98} />
        <g transform={`translate(${x},${RUA.characterY + 230})`}><CarroApp roll={roll} t={t} s={1.05} expressao={noite ? 'worried' : 'happy'} faroisOn={noite ? 1 : 0} /></g>
      </g>
    ),
  };
  const l = ruaBairroLayers({t, lights: noite ? 1 : 0});
  const cam = vertical ? {x: x - 40, y: RUA.characterY - 160, zoom: 0.82} : {x: x - 120, y: RUA.characterY - 300, zoom: 0.68};
  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={{x: 2800, y: 1200}} layers={[...l.background, world, ...l.foreground]} />
      {noite ? <Chuva t={t} w={width} h={height} /> : null}
    </AbsoluteFill>
  );
};

export const RendaPropsTeste: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={1920} height={1080}>
        <g transform="translate(140,760)"><BarrasSemana cresce={interpolate(t, [0, 2], [0, 1], c)} bebe={interpolate(t, [2.2, 3.4], [0, 1], c)} linhaFraca={interpolate(t, [3.6, 4.4], [0, 1], c)} s={0.9} /></g>
        <g transform="translate(1180,780)"><BombaCombustivel bebendo={interpolate(t, [2.2, 3.4], [0, 1], c)} t={t} s={0.9} /></g>
        <g transform="translate(1600,980)"><Colchao moedas={interpolate(t, [3, 5], [0, 1], c)} quica={interpolate(t, [4.5, 5], [0, 1], c)} t={t} s={0.6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
