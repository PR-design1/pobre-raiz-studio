// Folha de revisão (D17): rua do bairro ao entardecer, o Zé voltando do trabalho (caminhada v2) e postes acendendo.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {ZeRaiz} from '../../characters/ZeRaiz';

export const RuaTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const zx = 900 + t * 250;
  const rua = ruaBairroLayers({t, lights: Math.min(1, Math.max(0, (t - 3) / 2))});
  const world: SceneLayer = {id: 'ze', node: <ZeRaiz positionX={zx} positionY={RUA.characterY} scale={RUA.characterScale} animation="walk" walkDistance={t * 250} expression="happy" />};
  const cam = frame === 0 && zx < 0 ? {x: 0, y: 0, zoom: 1} : {x: zx + 300, y: 1150, zoom: 0.85};
  return <AbsoluteFill><SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...rua.background, world, ...rua.foreground]} /></AbsoluteFill>;
};

// visão geral da rua inteira (revisão)
export const RuaOverview: React.FC = () => {
  const rua = ruaBairroLayers({t: 0, lights: 1});
  const cam = {x: RUA.width / 2, y: 1100, zoom: 0.33};
  return <AbsoluteFill><SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...rua.background, {id: 'ze', node: <ZeRaiz positionX={2000} positionY={RUA.characterY} scale={RUA.characterScale} expression="happy" />}, ...rua.foreground]} /></AbsoluteFill>;
};
