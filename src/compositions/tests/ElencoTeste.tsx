// Vídeo teste (10 s) do estilo v3 com todo o elenco, para avaliação do criador. Sem narração.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {ZeRaiz, type ZeExpression, type ZePose} from '../../characters/ZeRaiz';
import {Jureco, type JurecoExpression} from '../../characters/Jureco';
import {SrJuros, type SrJurosExpression, type SrJurosPose} from '../../characters/SrJuros';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {FPS} from '../../config/video';

const kk = (t: number, a: number, b: number, easing = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const Y = RUA.characterY;
const TAVINHO: FiguranteLook = {pele: '#D9A07A', camisa: '#3E7CC9', calca: '#1F2A44', cabelo: '#2A1A12', hair: 'topete'};
const GARCOM: FiguranteLook = {pele: '#8D5A3B', camisa: '#F7F7F2', calca: '#151515', cabelo: '#161616', hair: 'curto', social: true, gravataBorboleta: '#151515'};

// linha do tempo de poses/expressões: [início (s), valor]
type Step<T> = [number, T];
const at = <T,>(steps: Step<T>[], t: number) => {
  let i = 0;
  while (i + 1 < steps.length && t >= steps[i + 1][0]) i++;
  return {cur: steps[i][1], prev: steps[Math.max(0, i - 1)][1], k: i === 0 ? 1 : kk(t, steps[i][0], steps[i][0] + 0.35)};
};

const ZE_X0 = 700, ZE_X1 = 1380, WALK_END = 3.0;

export const ElencoTeste: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const rua = ruaBairroLayers({t});
  const zx = ZE_X0 + (ZE_X1 - ZE_X0) * kk(t, 0, WALK_END, Easing.linear);
  const walking = t < WALK_END;

  const zeE = at<ZeExpression>([[0, 'happy'], [3.3, 'surprised'], [5.4, 'worried'], [7.4, 'laughing']], t).cur;
  const zeP = at<ZePose>([[0, 'standing'], [3.3, 'standing'], [5.4, 'hands_on_head'], [7.4, 'thumbs_up']], t);
  const tavE = at<ZeExpression>([[0, 'neutral'], [3.4, 'surprised'], [5.6, 'worried'], [7.6, 'excited']], t).cur;
  const tavP = at<ZePose>([[0, 'standing'], [3.4, 'standing'], [5.6, 'checking_pockets'], [7.6, 'celebrating']], t);
  const garE = at<ZeExpression>([[0, 'happy'], [3.5, 'surprised'], [5.8, 'worried'], [7.8, 'happy']], t).cur;
  const garP = at<ZePose>([[0, 'standing'], [7.8, 'presenting']], t);
  const srE = at<SrJurosExpression>([[0, 'persuasao'], [3.6, 'satisfacao'], [4.6, 'ganancia'], [7.4, 'frustracao']], t).cur;
  const srP = at<SrJurosPose>([[0, 'adjusting_tie'], [3.6, 'offering'], [4.6, 'rubbing_hands'], [7.4, 'standing']], t);
  const juE = at<JurecoExpression>([[0, 'mischievous'], [4.6, 'greedy'], [7.4, 'scared']], t).cur;
  const debt = 2.6 - 0.9 * kk(t, 7.4, 8.6);

  const world: SceneLayer = {
    id: 'elenco',
    node: (
      <g>
        <SrJuros positionX={2700} positionY={Y} facing={-1} expression={srE} pose={srP.cur} previousPose={srP.prev} poseTransition={srP.k} />
        <Jureco positionX={2290} positionY={Y} facing={-1} debtState={debt} expression={juE} spawn={kk(t, 3.0, 3.7, Easing.linear)} animation={t > 4.6 && t < 7.4 ? 'happy' : t >= 7.4 ? 'scared' : 'idle'} animationIntensity={0.5} />
        <Figurante look={GARCOM} positionX={3170} positionY={Y} facing={-1} expression={garE} pose={garP.cur} seed={21} />
        <Figurante look={TAVINHO} positionX={1800} positionY={Y} expression={tavE} pose={tavP.cur} seed={13} />
        <ZeRaiz positionX={zx} positionY={Y} expression={zeE} pose={zeP.cur} previousPose={zeP.prev} poseTransition={zeP.k} animation={walking ? 'walk' : 'idle'} walkDistance={walking ? zx - ZE_X0 : undefined} />
      </g>
    ),
  };
  const cam: CameraState = {x: interpolate(t, [0, 10], [2120, 2220]), y: 1290, zoom: interpolate(t, [0, 10], [0.78, 0.86])};
  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...rua.background, world, ...rua.foreground]} />
    </AbsoluteFill>
  );
};
