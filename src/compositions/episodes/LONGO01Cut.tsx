// Cortes verticais do LONGO 01 para Shorts/TikTok (61–90 s; o TikTok só paga vídeos com mais de 1 minuto).
// O trecho do vídeo longo (renderizado SEM legenda) entra no centro; título em cima, legenda grande embaixo,
// chamada "vídeo completo no canal" e tela final com Curta/Compartilhe. Conteúdo próprio (corte do nosso vídeo).
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {EndCard} from '../../scenes/EndCard';
import {WordCaption} from '../../subtitles/WordCaption';
import {LONGO01_TOKENS} from './LONGO01';

export const LONGO01_CUTS = {
  corte1: {start: 46.0, end: 111.0, title: ['PAGUEI SÓ', 'O MÍNIMO...'], file: 'episodes/LONGO01/corte1_src.mp4'},
  corte2: {start: 151.2, end: 230.2, title: ['12× OU 3×?', 'FAZ A CONTA'], file: 'episodes/LONGO01/corte2_src.mp4'},
} as const;
export type CutId = keyof typeof LONGO01_CUTS;
export const CUT_END_SECONDS = 2.8;
export const cutFrames = (id: CutId) => Math.round((LONGO01_CUTS[id].end - LONGO01_CUTS[id].start + CUT_END_SECONDS) * 30);

export const LONGO01Cut: React.FC<{cut: CutId}> = ({cut}) => {
  const c = LONGO01_CUTS[cut];
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const clipFrames = Math.round((c.end - c.start) * fps);
  const videoH = Math.round((width * 9) / 16);
  const top = 560;
  const T = fontFamily(FONTS.titulo);
  const pulse = 1 + 0.03 * Math.sin(frame / 6);
  // legenda: os mesmos tokens do vídeo longo, deslocados para o início do corte
  const tokens = LONGO01_TOKENS.filter((k) => k.start >= c.start - 0.5 && k.end <= c.end + 0.5);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #24525F 0%, #071419 100%)'}}>
      <Sequence from={0} durationInFrames={clipFrames}>
        <div style={{position: 'absolute', left: 0, top, width, height: videoH, borderTop: `${OUTLINE.objeto}px solid ${PALETTE.amarelo}`, borderBottom: `${OUTLINE.objeto}px solid ${PALETTE.amarelo}`}}>
          <OffthreadVideo src={staticFile(c.file)} style={{width, height: videoH}} />
        </div>
        <div style={{position: 'absolute', top: 150, width, textAlign: 'center', fontFamily: T, fontWeight: 700, lineHeight: 1.05}}>
          {c.title.map((l, i) => (
            <div key={i} style={{fontSize: 120, color: i === c.title.length - 1 ? PALETTE.amarelo : PALETTE.branco, WebkitTextStroke: `16px ${PALETTE.preto}`, paintOrder: 'stroke'}}>{l}</div>
          ))}
        </div>
        <WordCaption tokens={tokens} offsetSeconds={c.start} y={1340} size={110} />
        <div style={{position: 'absolute', top: 1560, width, textAlign: 'center', transform: `scale(${pulse})`, opacity: interpolate(frame, [30, 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <span style={{fontFamily: T, fontWeight: 700, fontSize: 52, color: PALETTE.preto, background: PALETTE.amarelo, padding: '14px 34px', borderRadius: 40, border: `${OUTLINE.objeto}px solid ${PALETTE.preto}`}}>▶ Vídeo completo no canal</span>
        </div>
      </Sequence>
      <Sequence from={clipFrames}><EndCard signature /></Sequence>
    </AbsoluteFill>
  );
};
