// Encerramento oficial: logo + slogan + assinatura sonora (2.11 / 11.18 / 12.17).
// Sem vinheta longa: ~2 s.
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';
import {SoundCue} from '../audio/SoundCue';

export const EndCard: React.FC<{background?: string; signature?: boolean}> = ({background = PALETTE.creme, signature = true}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 11, mass: 0.7}});
  const size = Math.min(width, height) * 0.62;
  const slogan = interpolate(frame, [12, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{backgroundColor: background, alignItems: 'center', justifyContent: 'center'}}>
      {signature ? <SoundCue sfx="brandSignature" at={0} db={-6} /> : null}
      <Img src={staticFile('logos/oficial/logo_pobre_raiz_v1_circulo.png')} style={{width: size, height: size, transform: `scale(${s}) rotate(${(1 - s) * -8}deg)`}} />
      <div style={{marginTop: size * 0.06, opacity: slogan, transform: `translateY(${(1 - slogan) * 30}px)`, fontFamily: fontFamily(FONTS.titulo), fontWeight: 700, fontSize: size * 0.11, color: PALETTE.verde, WebkitTextStroke: `${size * 0.012}px ${PALETTE.preto}`, paintOrder: 'stroke'}}>
        Finanças sem frescura!
      </div>
    </AbsoluteFill>
  );
};
