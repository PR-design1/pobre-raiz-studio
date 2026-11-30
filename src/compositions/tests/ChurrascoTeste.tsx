// Teste (CAUSOS003): quintal do churrasco com o Primo Nando (novo), o Tavinho e a Dona Cida.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {churrascoLayers, CHURRASCO} from '../../backgrounds/churrasco_familia/ChurrascoFamilia';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {DONA_CIDA} from '../episodes/CAUSOS002';
import {PALETTE} from '../../config/brand';
import {CartazNegocio, PiramideBonecos, PlacaAlerta} from '../../props/PrimoNegocios';

/** Primo Nando: uns 30 anos, camisa social roxa brilhante, topete com gel, relógio dourado, sorriso de vendedor. */
export const PRIMO_NANDO: FiguranteLook = {pele: '#D9A57C', camisa: '#7A3FC4', calca: '#2B2B33', sapato: '#5A3A22', cabelo: '#1B1512', hair: 'topete', social: true, relogio: true};
const TAVINHO: FiguranteLook = {pele: '#D9A07A', camisa: '#3E7CC9', calca: '#1F2A44', cabelo: '#2A1A12', hair: 'topete'};

/** pasta de "negócios" (segurada pela alça) */
export const PastaNegocios: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-30,-70 Q-30,-96 0,-96 Q30,-96 30,-70" fill="none" stroke={PALETTE.preto} strokeWidth={10} />
    <rect x={-90} y={-72} width={180} height={130} rx={14} fill="#6B3E26" stroke={PALETTE.preto} strokeWidth={7} />
    <rect x={-14} y={-40} width={28} height={18} rx={4} fill="#F2C14E" stroke={PALETTE.preto} strokeWidth={4} />
    <path d="M-90,-30 L90,-30" stroke={PALETTE.preto} strokeWidth={5} />
  </g>
);

export const ChurrascoTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={DONA_CIDA} positionX={1150} positionY={CHURRASCO.characterY} scale={0.95} expression="thinking" pose="arms_crossed" seed={31} />
        <Figurante look={TAVINHO} positionX={2050} positionY={CHURRASCO.characterY + 40} scale={0.95} expression="surprised" pose="standing" seed={13} />
        <Figurante look={PRIMO_NANDO} positionX={1650} positionY={CHURRASCO.characterY + 80} scale={1.02} expression="excited" pose="presenting" armOverride={{left: {raise: 8, bend: 4, hand: 'hold'}}} held={{left: <g transform="translate(0,70)"><PastaNegocios s={0.75} /></g>}} heldSize={{left: 80}} seed={41} />
      </g>
    ),
  };
  const l = churrascoLayers({t});
  return (
    <AbsoluteFill>
      <SceneView camera={vertical ? {x: 1640, y: 1180, zoom: 0.8} : {x: 1860 + Math.min(1, t / 4) * 260, y: 1110, zoom: 0.57 + Math.min(1, t / 4) * 0.03}} base={{x: 1700, y: 1150}} layers={[...l.background, world, ...l.foreground]} />
    </AbsoluteFill>
  );
};

/** Folha dos props do CAUSOS003 (linha do tempo dos negócios, pirâmide crescendo/desmoronando, placas). */
export const PrimoPropsTeste: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={1920} height={1080}>
        {(['perfume', 'curso', 'moeda', 'bichos'] as const).map((n, i) => <g key={n} transform={`translate(${250 + i * 470},210)`}><CartazNegocio n={n} s={0.9} /></g>)}
        <g transform="translate(330,560)"><PiramideBonecos cresce={1} t={t} /></g>
        <g transform="translate(880,560)"><PiramideBonecos cresce={1} queda={0.7} t={t} /></g>
        {['LUCRO GARANTIDO', 'ENTRA HOJE!', 'TRAGA AMIGOS'].map((x, i) => <g key={x} transform={`translate(${1300 + i * 0}, ${640 + i * 160}) scale(0.62)`}><PlacaAlerta texto={x} p={1} cor={i === 1 ? '#FF9F1C' : undefined} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
