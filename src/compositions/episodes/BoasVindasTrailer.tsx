// Trailer do canal (~55 s, 16:9): trechos do vídeo de boas-vindas encadeados com clarão entre eles.
// Reaproveita a composição BOASVINDAS (mesma narração, legendas e efeitos), sem renderizar nada novo.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {BOASVINDAS} from './BOASVINDAS';
import {Flash} from '../../transitions/Transitions';
import {PALETTE} from '../../config/brand';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
// [início, fim] em segundos do vídeo de boas-vindas
export const TRAILER_CUTS: [number, number][] = [
  [0.0, 13.9], // "Sabe aquele mês…" → "Este é o Pobre Raiz. Finanças sem frescura."
  [37.0, 48.7], // o Zé
  [53.3, 66.6], // o Jureco
  [86.85, 94.65], // o Sr. Juros cobra caro (+ de 400% ao ano, Banco Central)
  [189.95, 194.05], // "Se você quer acompanhar o Zé… ative o sininho."
  [199.4, 206.5], // "Pobre Raiz. Finanças sem frescura! Siga nosso canal, curta e compartilhe." + tela final
];
export const TRAILER_FRAMES = TRAILER_CUTS.reduce((acc, [a, b]) => acc + F(b) - F(a), 0);

export const BoasVindasTrailer: React.FC = () => {
  const frame = useCurrentFrame();
  let cursor = 0;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      {TRAILER_CUTS.map(([a, b], i) => {
        const from = cursor;
        const len = F(b) - F(a);
        cursor += len;
        return (
          <Sequence key={i} from={from} durationInFrames={len}>
            <Sequence from={-F(a)}><BOASVINDAS /></Sequence>
            {i > 0 ? <Flash frame={frame} at={from} /> : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
