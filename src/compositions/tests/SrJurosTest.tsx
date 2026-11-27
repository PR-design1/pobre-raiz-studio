// Folhas de revisão do Sr. Juros (Fase 07): expressões, poses e comparação de altura com o Zé.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {SrJuros, SR_JUROS_EXPRESSION_NAMES, type SrJurosExpression, type SrJurosPose} from '../../characters/SrJuros';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={30} fill={PALETTE.azulEscuro}>{t}</text>
);

export const SrJurosExpressionSheet: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {SR_JUROS_EXPRESSION_NAMES.map((name, i) => {
          const cx = 140 + (i % 4) * 270;
          const cy = 330 + Math.floor(i / 4) * 440;
          return (
            <g key={name}>
              <SrJuros positionX={cx} positionY={cy + 120} scale={0.5} expression={name} animation="none" shadow={false} />
              <Label x={cx} y={cy + 170} t={name} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

const POSES: SrJurosPose[] = ['standing', 'rubbing_hands', 'adjusting_tie', 'bow', 'offering', 'presenting', 'pointing', 'hands_on_hips', 'arms_crossed', 'hands_on_head', 'defeated', 'celebrating'];
const POSE_EXPR: Partial<Record<SrJurosPose, SrJurosExpression>> = {rubbing_hands: 'satisfacao', bow: 'simpatia', offering: 'persuasao', hands_on_head: 'desespero', defeated: 'derrota', celebrating: 'ganancia', adjusting_tie: 'confianca'};

export const SrJurosPoseSheet: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {POSES.map((pose, i) => {
          const cx = 140 + (i % 4) * 270;
          const cy = 330 + Math.floor(i / 4) * 440;
          return (
            <g key={pose}>
              <SrJuros positionX={cx} positionY={cy + 120} scale={0.5} pose={pose} expression={POSE_EXPR[pose] ?? 'persuasao'} animation="none" shadow={false} />
              <Label x={cx} y={cy + 170} t={pose} />
            </g>
          );
        })}
        {/* comparação de altura e desmaio */}
        <ZeRaiz positionX={300} positionY={1830} scale={0.5} expression="confident" pose="arms_crossed" animation="none" />
        <SrJuros positionX={520} positionY={1830} scale={0.5} expression="persuasao" pose="offering" animation="none" />
        <SrJuros positionX={1010} positionY={1800} scale={0.5} rotation={-84} expression="desmaio" pose="defeated" animation="none" shadow={false} />
        <Label x={410} y={1880} t="Zé × Sr. Juros" />
        <Label x={860} y={1880} t="desmaio" />
      </svg>
    </AbsoluteFill>
  );
};
