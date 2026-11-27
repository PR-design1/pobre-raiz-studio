// Transições com função narrativa (13.19): cut é o padrão; estas complementam.
import React from 'react';
import {AbsoluteFill, interpolate, Easing, useVideoConfig} from 'remotion';
import {PALETTE} from '../config/brand';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Entrada deslizando (slide_left / slide_right): use no início de uma cena
export const SlideIn: React.FC<{frame: number; duration?: number; from?: 'left' | 'right'; children: React.ReactNode}> = ({frame, duration = 10, from = 'right', children}) => {
  const {width} = useVideoConfig();
  const k = interpolate(frame, [0, duration], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{transform: `translateX(${(from === 'right' ? 1 : -1) * k * width}px)`}}>{children}</AbsoluteFill>;
};

// Entrada com zoom (zoom_transition)
export const ZoomIn: React.FC<{frame: number; duration?: number; children: React.ReactNode}> = ({frame, duration = 8, children}) => {
  const s = interpolate(frame, [0, duration], [1.12, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>;
};

// Clarão (flash): sobreposição branca rápida no corte
export const Flash: React.FC<{frame: number; at?: number; duration?: number; color?: string}> = ({frame, at = 0, duration = 6, color = PALETTE.branco}) => {
  const o = interpolate(frame, [at, at + 1, at + duration], [0, 0.85, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{backgroundColor: color, opacity: o}} /> : null;
};

// Cortina de cor (wipe), usada para mudar de lugar/tempo
export const Wipe: React.FC<{frame: number; at?: number; duration?: number; color?: string}> = ({frame, at = 0, duration = 12, color = PALETTE.amarelo}) => {
  const {width} = useVideoConfig();
  const k = interpolate(frame, [at, at + duration], [0, 2], clamp);
  if (k <= 0 || k >= 2) return null;
  const x = k < 1 ? -width + k * width : (k - 1) * width;
  return <AbsoluteFill style={{backgroundColor: color, transform: `translateX(${x}px)`}} />;
};

export const FadeIn: React.FC<{frame: number; duration?: number; children: React.ReactNode}> = ({frame, duration = 8, children}) => (
  <AbsoluteFill style={{opacity: interpolate(frame, [0, duration], [0, 1], clamp)}}>{children}</AbsoluteFill>
);
