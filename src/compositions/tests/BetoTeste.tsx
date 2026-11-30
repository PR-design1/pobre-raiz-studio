// Teste (CAUSOS004): o Beto e o Tavinho no ponto de ônibus + calendário que folheia, sinal sumindo, combinado e Pix.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {pontoLayers, PONTO} from '../../backgrounds/ponto_onibus/PontoOnibus';
import {Figurante} from '../../characters/Elenco/Figurante';
import {TAVINHO_CASUAL} from '../episodes/CAUSOS001';
import {BETO, CalendarioFolheia, CelularSinal, MensagemCombinado, NotificacaoPix} from '../../props/DepoisEuTePago';
import {PALETTE} from '../../config/brand';

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BetoTeste: React.FC = () => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={TAVINHO_CASUAL} positionX={1500} positionY={PONTO.characterY} scale={1} expression="worried" pose="arms_crossed" seed={13} />
        <Figurante look={BETO} positionX={2000} positionY={PONTO.characterY} scale={1} expression="happy" pose="holding_phone" seed={61} />
      </g>
    ),
  };
  const l = pontoLayers({t});
  return (
    <AbsoluteFill>
      <SceneView camera={{x: 1750, y: 1100, zoom: 0.6}} base={{x: 1700, y: 1100}} layers={[...l.background, world, ...l.foreground]} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <rect width={1920} height={1080} fill={PALETTE.creme} opacity={0} />
        <g transform="translate(300,330)"><CalendarioFolheia p={interpolate(t, [0, 4], [0, 1], c)} s={0.75} /></g>
        <g transform="translate(1660,300)"><CelularSinal sinal={interpolate(t, [0.5, 2.5], [1, 0], c)} t={t} s={0.9} /></g>
        <g transform="translate(1480,880)"><MensagemCombinado ok={interpolate(t, [2.5, 3.2], [0, 1], c)} s={0.65} /></g>
        <g transform="translate(960,120)"><NotificacaoPix p={interpolate(t, [3.5, 4.2], [0, 1], c)} s={0.8} /></g>
      </svg>
    </AbsoluteFill>
  );
};
