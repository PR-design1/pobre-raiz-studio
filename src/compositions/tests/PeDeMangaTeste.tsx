// Teste (EP012): folha dos props do pé de manga + quintal com o Zé e o vizinho (cada um com sua muda).
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {fazendaLayers, FAZENDA} from '../../backgrounds/fazenda/Fazenda';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {MudaVaso, MangueiraCresce, FatiaPizza, BaldeMangas, CofrinhoBrota} from '../../props/PeDeManga';
import {PALETTE} from '../../config/brand';

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const VIZINHO_MANGA: FiguranteLook = {pele: '#C98B5E', camisa: '#E76F51', calca: '#2C3E50', cabelo: '#161616', hair: 'curto', chapeuPalha: true, sapato: '#2B1B12', sola: '#FFFFFF'};

export const PeDeMangaPropsTeste: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={1920} height={1080}>
        <g transform="translate(150,520)"><MudaVaso s={1.2} /></g>
        {[0, 0.35, 0.7, 1].map((k, i) => <g key={k} transform={`translate(${420 + i * 300},560) scale(0.42)`}><MangueiraCresce k={k} mangas={k === 1 ? interpolate(t, [0.5, 3], [0, 1], c) : 0} t={t} /></g>)}
        <g transform="translate(1600,300)"><FatiaPizza s={1.1} /></g>
        <g transform="translate(1600,560)"><BaldeMangas cheio={interpolate(t, [0.5, 3], [0, 1], c)} /></g>
        <g transform="translate(960,1040) scale(0.62)"><CofrinhoBrota k={interpolate(t, [0.3, 4], [0, 1], c)} t={t} /></g>
      </svg>
    </AbsoluteFill>
  );
};

export const PeDeMangaTeste: React.FC = () => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const Y = FAZENDA.characterY;
  const k = interpolate(t, [1, 5], [0, 1], c);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(${FAZENDA.canteiro.x},${FAZENDA.canteiro.y})`}><MangueiraCresce k={k} mangas={interpolate(t, [4.5, 5.8], [0, 1], c)} t={t} s={0.72} /></g>
        <Figurante look={VIZINHO_MANGA} positionX={1460} positionY={Y + 20} scale={0.95} facing={1} expression="excited" pose="standing"
          armOverride={{right: {raise: 40, bend: 95, hand: "hold"}}} held={{right: <g transform="translate(-8,-24)"><MudaVaso s={1.2} /></g>}} heldSize={{right: 110}} seed={71} />
        <ZeRaiz positionX={1880} positionY={Y + 40} scale={1.0} facing={1} expression="happy" pose="presenting" accessoryState={{hat: 'palha'}} />
      </g>
    ),
  };
  const l = fazendaLayers({t});
  return <AbsoluteFill><SceneView camera={{x: 1900, y: 1180, zoom: 0.8}} base={{x: 1900, y: 1180}} layers={[...l.background, world, ...l.foreground]} /></AbsoluteFill>;
};
