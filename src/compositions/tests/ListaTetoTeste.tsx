// Teste (EP007): sala da família Raiz com a arvorezinha, Dona Raiz mostrando a lista e a barra do teto enchendo.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {DonaRaiz} from '../../characters/Elenco/FamiliaRaiz';
import {ArvorezinhaNatal, BarraTeto, ListaPapel} from '../../props/ListaTeto';

export const ListaTetoTeste: React.FC = () => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const abre = interpolate(t, [0.3, 1.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const itens = interpolate(t, [1.5, 3.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const gasto = interpolate(t, [3.5, 5.5], [0, 400], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(1150,${SALA.characterY - 40})`}><ArvorezinhaNatal t={t} s={1.1} /></g>
        <ZeRaiz positionX={1650} positionY={SALA.characterY} scale={1} expression="surprised" pose="standing" />
        <DonaRaiz positionX={2150} positionY={SALA.characterY} scale={1} expression="happy" pose="presenting" seed={51} />
        <g transform="translate(2660,430)"><ListaPapel abre={abre} itens={itens} s={1.05} /></g>
        <g transform="translate(3150,1420)"><BarraTeto valor={gasto} s={0.95} /></g>
      </g>
    ),
  };
  const l = casaRaizSalaLayers({t, variant: 'tarde', calendar: {month: 'DEZ'}});
  return (
    <AbsoluteFill>
      <SceneView camera={{x: 2100, y: 1080, zoom: 0.56}} base={{x: 1700, y: 1000}} layers={[...l.background, world, ...l.foreground]} />
    </AbsoluteFill>
  );
};
