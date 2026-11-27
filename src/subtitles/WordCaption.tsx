// Legenda palavra por palavra (13.22): Fredoka, branco com contorno preto, palavras-chave em amarelo.
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';
import type {CaptionToken} from './captions';

export const WordCaption: React.FC<{tokens: CaptionToken[]; y?: number; size?: number; offsetSeconds?: number}> = ({tokens, y, size, offsetSeconds = 0}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps + offsetSeconds;
  const tok = tokens.find((k) => t >= k.start && t < k.end);
  if (!tok) return null;
  const vertical = height > width;
  const base = size ?? (vertical ? 104 : 76);
  const fs = tok.text.length > 10 ? base * 0.85 : base;
  const pop = Math.min(1, (t - tok.start) / 0.09);
  const scale = 1.22 - 0.22 * (1 - Math.pow(1 - pop, 3));
  const cy = y ?? (vertical ? height * 0.7 : height * 0.82);
  return (
    <div style={{position: 'absolute', left: 0, top: cy - fs * 0.6, width, textAlign: 'center', transform: `scale(${scale})`, transformOrigin: `${width / 2}px ${fs * 0.6}px`}}>
      <span style={{fontFamily: fontFamily(FONTS.titulo), fontWeight: 700, fontSize: fs, color: tok.highlight ? PALETTE.amarelo : PALETTE.branco, WebkitTextStroke: `${fs * 0.17}px ${PALETTE.preto}`, paintOrder: 'stroke', letterSpacing: 1}}>
        {tok.text}
      </span>
    </div>
  );
};
