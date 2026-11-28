// Folha de revisão (D17): corredor dos meses. A etiqueta "NATAL n/10" anda com a câmera de JAN a OUT;
// outras parcelas entram no comboio e empilham; em OUT o Jureco nasce em cima da pilha.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {calendarioLayers, CALENDARIO, ContaPapel, gateX, ParcelaTag} from '../../backgrounds/calendario_metaforico/CalendarioMetaforico';
import {Jureco} from '../../characters/Jureco';
import {PALETTE} from '../../config/brand';

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => (v < 0.5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2);
// entra no comboio ao chegar no mês m
const OUTRAS = [{m: 1, color: PALETTE.roxo, label: 'CELULAR'}, {m: 3, color: PALETTE.azulEscuro, label: 'TV'}, {m: 5, color: '#B05A9E', label: 'ROUPA'}];

export const CalendarioTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const prog = ease(clamp((t - 0.8) / 7.5)) * 9; // 0..9 (JAN..OUT)
  const walking = t > 0.8 && t < 8.3 ? 1 : 0;
  const Y = CALENDARIO.floorY + 175;
  const x0 = gateX(0) + prog * CALENDARIO.spacing;
  const n = Math.min(10, Math.floor(prog + 0.5) + 1);
  const birth = clamp((t - 8.6) / 0.9);
  const world: SceneLayer = {
    id: 'cal-personagens',
    node: (
      <g>
        {['IPVA', 'IPTU', 'ESCOLA'].map((l, k) => <g key={l} transform={`translate(${gateX(0) - 150 + k * 150},${CALENDARIO.floorY - 40 - k * 12}) rotate(${-6 + k * 6})`}><ContaPapel label={l} width={190} /></g>)}
        {OUTRAS.map((o, k) => {
          const join = clamp((prog - o.m + 0.5) / 0.6);
          if (join <= 0) return null;
          const tx = x0 + 70 - 30 * k + (1 - join) * 500;
          const ty = Y - 175 * (k + 1) * join;
          return <g key={k} transform={`translate(${tx},${ty})`}><ParcelaTag label={o.label} sub="parcela" color={o.color} t={t} walk={join < 1 ? 1 : 0} width={230} seed={k * 2} /></g>;
        })}
        <g transform={`translate(${x0},${Y})`}><ParcelaTag label="NATAL" sub={`${n}/10`} t={t} walk={walking} width={270} /></g>
        {birth > 0 ? <Jureco positionX={x0 + 40} positionY={Y - 175 * 4 + 20} scale={1.7} debtState={1} spawn={birth} expression="mischievous" animation="idle" shadow={false} /> : null}
      </g>
    ),
  };
  const {background} = calendarioLayers({t, active: prog});
  const cam = {x: x0 + 60, y: 1080, zoom: 1.35};
  return <AbsoluteFill><SceneView camera={cam} base={cam} layers={[...background, world]} /></AbsoluteFill>;
};
