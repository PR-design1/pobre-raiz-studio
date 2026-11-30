// Teste: giro do Zé de frente (0) → 3/4 (1) → perfil (2), em várias expressões.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Episodio60} from '../../scenes/Episodio60';
import {ZeRaiz, type ZeExpression} from '../../characters/ZeRaiz';
import {PALETTE} from '../../config/brand';

const TURNS = [0, 0.5, 1, 1.5, 2];
const EXP: ZeExpression[] = ['happy', 'surprised', 'scared'];
export const GiroTeste: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      {EXP.map((e, r) => TURNS.map((tu, i) => <ZeRaiz key={`${e}${tu}`} positionX={220 + i * 370} positionY={380 + r * 340} scale={0.4} expression={e} pose="standing" animation="none" turn={tu} />))}
    </svg>
  </AbsoluteFill>
);

/** D25: Zé girando em movimento (60 qps): frente → 3/4 → perfil → 3/4 → frente, trocando de expressão. */
const KEYS: [number, number][] = [[0, 0], [0.8, 0], [1.5, 1], [2.3, 1], [3.0, 2], [3.9, 2], [4.6, 1], [5.2, 0], [6, 0]];
const EXPS: [number, ZeExpression][] = [[0, 'happy'], [1.6, 'surprised'], [3.2, 'scared'], [4.8, 'happy']];
const suave = (x: number) => x * x * (3 - 2 * x);
export const GiroAnim: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  let turn = 0;
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [a, va] = KEYS[i], [b, vb] = KEYS[i + 1];
    if (t >= a && t <= b) turn = va + (vb - va) * suave((t - a) / (b - a));
  }
  const exp = [...EXPS].reverse().find(([s]) => t >= s)![1];
  return (
    <Episodio60>
      <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
        <svg width={1920} height={1080}>
          <rect x={0} y={860} width={1920} height={220} fill="#E9D9B8" />
          <ZeRaiz positionX={960} positionY={900} scale={1.1} expression={exp} pose="standing" animation="idle" turn={turn} />
        </svg>
      </AbsoluteFill>
    </Episodio60>
  );
};
