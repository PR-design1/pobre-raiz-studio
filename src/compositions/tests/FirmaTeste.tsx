// Teste (EP008): confraternização da firma — Juninho com o presente gigante, Zé com o presente pequeno, pote do
// sorteio, cartaz do valor, meias e a fila de parcelas seguindo o Juninho.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {firmaLayers, FIRMA} from '../../backgrounds/firma_confraternizacao/FirmaConfraternizacao';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Juninho} from '../../characters/Elenco/FamiliaRaiz';
import {ColegasFirma} from '../../characters/Elenco/ColegasFirma';
import {CartazAmigoSecreto, FilaParcelas, ParDeMeias, PoteSorteio, PresenteGigante} from '../../props/AmigoSecreto';

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const FirmaTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <ColegasFirma t={t} />
        <g transform="translate(830,990)"><PoteSorteio sorteio={interpolate(t, [0.3, 2], [0, 1], c)} nome="JUNINHO" s={0.45} /></g>
        <g transform="translate(1150,700)"><CartazAmigoSecreto s={0.8} /></g>
        <Juninho positionX={2380} positionY={FIRMA.characterY} scale={1} expression="excited" pose="hands_on_hips" seed={71} />
        <g transform={`translate(2820,${FIRMA.characterY})`}><PresenteGigante peso={interpolate(t, [1, 1.6], [0, 1], c)} t={t} s={0.75} /></g>
        <g transform={`translate(2380,${FIRMA.characterY})`}><FilaParcelas pagas={interpolate(t, [2, 5], [1, 4], c)} t={t} s={0.9} /></g>
        <ZeRaiz positionX={1720} positionY={FIRMA.characterY + 20} scale={1} expression="happy" pose="standing" />
        <g transform="translate(1530,1060)"><ParDeMeias s={0.45} /></g>
      </g>
    ),
  };
  const l = firmaLayers({t});
  const u = Math.min(1, t / 5);
  const cam = vertical ? {x: 2150, y: 1180, zoom: 0.78} : {x: 1650 + u * 240, y: 1010, zoom: 0.56 + u * 0.03};
  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={{x: 1700, y: 1100}} layers={[...l.background, world, ...l.foreground]} />
    </AbsoluteFill>
  );
};
