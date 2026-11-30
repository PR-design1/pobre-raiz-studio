// Teste do motor de movimento v4 (10 s): antes (30 fps, motor antigo) × depois (60 fps, motor v4 + desfoque de
// movimento). Zé chega andando, para, vira para a câmera, olha em volta; Tavinho fala com a boca por sílaba;
// Dona Lurdes passa ao fundo (cabelo e brincos balançando); o Zé reage com antecipação e exagero.
import React, {useContext} from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {ZeRaiz, type ZeExpression, type ZePose} from '../../characters/ZeRaiz';
import {Figurante} from '../../characters/Elenco/Figurante';
import {MotionContext} from '../../animations/life';
import {visemeAt} from '../../animations/visemes';
import {TAVINHO_CASUAL} from '../episodes/CAUSOS001';
import {DONA_LURDES} from '../episodes/HISTORIA01';

const FALA = [{w: 'Hoje', start: 0.0, end: 0.4}, {w: 'eu', start: 0.4, end: 0.62}, {w: 'sou', start: 0.62, end: 0.88}, {w: 'outra', start: 0.88, end: 1.32}, {w: 'pessoa', start: 1.32, end: 1.82}];
const FALA_AT = 5.0;
const kk = (t: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const Y = RUA.characterY;

// linha do tempo de pose: devolve pose atual, anterior e progresso (0..1) da transição de 0,45 s
const poseAt = (t: number, steps: [number, ZePose][]) => {
  let i = 0;
  while (i + 1 < steps.length && t >= steps[i + 1][0]) i++;
  return {pose: steps[i][1], previousPose: steps[Math.max(0, i - 1)][1], poseTransition: i === 0 ? 1 : Math.min(1, (t - steps[i][0]) / 0.45)};
};

const Cena: React.FC = () => {
  const {fps} = useVideoConfig();
  const {v4} = useContext(MotionContext);
  const t = useCurrentFrame() / fps;
  const rua = ruaBairroLayers({t});
  const X0 = 900, X1 = 1650;
  const andar = kk(t, 0, 3.0, Easing.linear);
  const zx = X0 + (X1 - X0) * andar;
  const walking = t < 3.0;
  const zeExpr: ZeExpression = t < 3.4 ? 'happy' : t < 7.2 ? 'neutral' : t < 8.6 ? 'surprised' : 'laughing';
  const zp = poseAt(t, [[0, 'standing'], [7.2, 'hands_on_head'], [8.6, 'thumbs_up']]);
  const turn = walking ? undefined : t < 4.2 ? 1 - kk(t, 3.0, 3.5) : t < 6.9 ? 0.55 * kk(t, 4.2, 4.6) : 0.55 * (1 - kk(t, 6.9, 7.3));
  const tp = poseAt(t, [[0, 'standing'], [4.9, 'presenting'], [7.0, 'celebrating']]);
  const tf = t - FALA_AT;
  const falando = tf >= 0 && tf < 2.0;
  const lurdesX = interpolate(t, [0, 6.5], [2900, 300], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={DONA_LURDES} positionX={lurdesX} positionY={Y - 210} scale={0.6} facing={-1} expression="happy" pose="standing" animation="walk" walkDistance={2900 - lurdesX} seed={81} />
        <Figurante look={TAVINHO_CASUAL} positionX={2250} positionY={Y} scale={1} facing={-1} expression={falando ? 'excited' : t < 7.0 ? 'happy' : 'laughing'} {...tp} turn={0.4} viseme={falando && v4 ? visemeAt(FALA, tf) : undefined} talking={falando && !v4 ? Math.abs(Math.sin(tf * 14)) : undefined} seed={21} />
        <ZeRaiz positionX={zx} positionY={Y} expression={zeExpr} {...zp} animation={walking ? 'walk' : 'idle'} walkDistance={walking ? zx - X0 : undefined} turn={turn} />
      </g>
    ),
  };
  const cam: CameraState = {x: interpolate(t, [0, 10], [1750, 1950]), y: 1230, zoom: interpolate(t, [0, 10], [0.86, 0.98])};
  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...rua.background, world, ...rua.foreground]} />
      <Sequence from={Math.round(FALA_AT * fps)} durationInFrames={Math.round(2.2 * fps)} layout="none"><Audio src={staticFile('episodes/CAUSOS001/CAUSOS001_fala1_tavinho.mp3')} /></Sequence>
    </AbsoluteFill>
  );
};

export const MotionTesteAntes: React.FC = () => (
  <MotionContext.Provider value={{v4: false}}><Cena /></MotionContext.Provider>
);
export const MotionTesteDepois: React.FC = () => (
  <MotionContext.Provider value={{v4: true}}>
    <CameraMotionBlur shutterAngle={180} samples={5}><Cena /></CameraMotionBlur>
  </MotionContext.Provider>
);
