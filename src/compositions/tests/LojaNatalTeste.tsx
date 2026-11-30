// Teste (EP007): loja de Natal (padrão v3) com o Zé e a Dona Raiz; horizontal e vertical, com câmera deslizando.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {lojaNatalLayers, LOJA_NATAL} from '../../backgrounds/loja_natal/LojaNatal';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {DonaRaiz} from '../../characters/Elenco/FamiliaRaiz';

export const LojaNatalTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const u = Math.min(1, t / 4);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <DonaRaiz positionX={1520} positionY={LOJA_NATAL.characterY} scale={1} expression="happy" pose="hands_on_hips" seed={51} />
        <ZeRaiz positionX={2050} positionY={LOJA_NATAL.characterY + 30} scale={1} expression="excited" pose="presenting" />
      </g>
    ),
  };
  const l = lojaNatalLayers({t});
  const cam = vertical ? {x: 1780 + u * 80, y: 1180, zoom: 0.8} : {x: 1600 + u * 260, y: 1010, zoom: 0.56 + u * 0.03};
  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={{x: 1700, y: 1100}} layers={[...l.background, world, ...l.foreground]} />
    </AbsoluteFill>
  );
};
