// Composição de teste da Fase 01 (13.31 / 13.32):
// paleta oficial, as três fontes, áudio externo, animação por quadro e guia de área segura.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily, type PaletteName} from '../../config/brand';
import {SAFE_AREAS} from '../../config/safeAreas';
import {SafeAreaGuide} from '../../utils/SafeAreaGuide';

export type StructureTestProps = {showGuides: boolean};

const SWATCHES = Object.keys(PALETTE) as PaletteName[];

export const StructureTest: React.FC<StructureTestProps> = ({showGuides}) => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const vertical = height > width;
  // escala relativa ao lado menor do quadro; no horizontal o conteúdo é reduzido para caber na altura
  const s = vertical ? width / 1080 : height / 1080 * 0.62;
  const area = vertical ? SAFE_AREAS.vertical.shorts : SAFE_AREAS.horizontal.youtube;

  const titleIn = spring({frame, fps, config: {damping: 12}});
  const numberValue = interpolate(frame, [20, 90], [0, 1700], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const bar = interpolate(frame, [0, durationInFrames - 1], [0, 1]);
  const money = (v: number) => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});

  const cols = vertical ? 3 : 6;
  const sw = (vertical ? 280 : 400) * s;

  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme, alignItems: 'center', justifyContent: 'center'}}>
      <Audio src={staticFile('audio/tests/test_tone_01.wav')} />
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 * s}}>
        <div style={{fontFamily: fontFamily(FONTS.titulo), fontWeight: 700, fontSize: 150 * s, color: PALETTE.laranja, WebkitTextStroke: `${10 * s}px ${PALETTE.preto}`, paintOrder: 'stroke', transform: `scale(${titleIn})`}}>
          POBRE RAIZ
        </div>
        <div style={{fontFamily: fontFamily(FONTS.reserva), fontWeight: 800, fontSize: 52 * s, color: PALETTE.azulEscuro}}>Finanças sem frescura! · Baloo 2</div>
        <div style={{fontFamily: fontFamily(FONTS.numeros), fontWeight: 900, fontSize: 110 * s, color: PALETTE.vermelho}}>{money(numberValue)}</div>
        <div style={{fontFamily: fontFamily(FONTS.titulo), fontWeight: 600, fontSize: 40 * s, color: PALETTE.azulEscuro}}>Fredoka · títulos e legendas — Nunito · valores</div>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${sw}px)`, gap: 18 * s, marginTop: 20 * s}}>
          {SWATCHES.map((name, i) => {
            const appear = spring({frame: frame - 6 - i * 3, fps, config: {damping: 14}});
            return (
              <div key={name} style={{transform: `scale(${appear})`, background: PALETTE.branco, border: `${OUTLINE.objeto * s}px solid ${PALETTE.preto}`, borderRadius: 22 * s, overflow: 'hidden'}}>
                <div style={{height: 90 * s, background: PALETTE[name], borderBottom: `${OUTLINE.detalhe * s}px solid ${PALETTE.preto}`}} />
                <div style={{padding: 10 * s, fontFamily: fontFamily(FONTS.numeros), fontWeight: 800, fontSize: 26 * s, color: PALETTE.preto}}>
                  {name}<br />{PALETTE[name]}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{fontFamily: fontFamily(FONTS.numeros), fontWeight: 800, fontSize: 30 * s, color: PALETTE.azulEscuro}}>
          quadro {frame} / {durationInFrames} · {fps} fps · {width}×{height}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 14 * s, width: width * bar, background: PALETTE.verde}} />
      {showGuides ? <SafeAreaGuide area={area} /> : null}
    </AbsoluteFill>
  );
};
