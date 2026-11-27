// Sobreposição de guias de área segura (13.26). Uso só na edição/revisão; nunca no vídeo final.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import type {SafeArea} from '../config/safeAreas';

export const SafeAreaGuide: React.FC<{area: SafeArea}> = ({area}) => {
  const {width, height} = useVideoConfig();
  const t = area.top * height, b = area.bottom * height, l = area.left * width, r = area.right * width;
  const zone: React.CSSProperties = {position: 'absolute', background: 'rgba(239,52,52,0.25)'};
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{...zone, left: 0, top: 0, width, height: t}} />
      <div style={{...zone, left: 0, top: height - b, width, height: b}} />
      <div style={{...zone, left: 0, top: t, width: l, height: height - t - b}} />
      <div style={{...zone, left: width - r, top: t, width: r, height: height - t - b}} />
      <div style={{position: 'absolute', left: l, top: t, width: width - l - r, height: height - t - b, border: '4px dashed #EF3434', boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: l + 12, top: t + 8, font: "600 24px 'Fredoka'", color: '#EF3434'}}>ÁREA SEGURA · {area.descricao}</div>
    </AbsoluteFill>
  );
};
