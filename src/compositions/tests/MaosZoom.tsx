// Close nas mãos (para revisar anatomia): braço + mão em ângulos comuns, grande.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Hand} from '../../characters/ZeRaiz/ZeRaiz';
import type {HandShape} from '../../characters/ZeRaiz/poses';
import {PALETTE} from '../../config/brand';

const K = '#161616';
const SH: HandShape[] = ['fist', 'open', 'hold', 'point', 'thumbs_up'];
const ANG = [0, 60, 100];
export const MaosZoom: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      {SH.map((sh, r) => ANG.map((a, c) => {
        const x = 200 + (r * 3 + c) % 8 * 220, y = 230 + Math.floor((r * 3 + c) / 8) * 420;
        const rad = (a * Math.PI) / 180, dx = Math.sin(rad), dy = Math.cos(rad);
        // antebraço vindo de cima, apontando na direção do ângulo
        const ax = x - dx * 120, ay = y - dy * 120;
        return (
          <g key={`${sh}${a}`} transform="scale(1)">
            <g transform={`translate(${x},${y}) scale(2.2) translate(${-x},${-y})`}>
              <path d={`M${ax},${ay} L${x},${y}`} stroke={K} strokeWidth={48 + 14} strokeLinecap="round" />
              <path d={`M${ax},${ay} L${x},${y}`} stroke="#F6E7D2" strokeWidth={48} strokeLinecap="round" />
              <g transform={`translate(${x + dx * 12},${y + dy * 12})`}><Hand shape={sh} angle={a} skin="#F6E7D2" /></g>
            </g>
          </g>
        );
      }))}
    </svg>
  </AbsoluteFill>
);
