// Encerramento oficial: logo + slogan + assinatura sonora (2.11 / 11.18 / 12.17).
// Sem vinheta longa: ~2–3 s. Pedido do criador (EP002): botões animados "Curta" e "Compartilhe"
// abaixo do slogan. Ícones desenhados (genéricos, sem logotipo de plataforma).
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';
import {SoundCue} from '../audio/SoundCue';

const K = PALETTE.preto;

// Polegar para cima (curtir)
const LikeIcon: React.FC<{fill: string}> = ({fill}) => (
  <g strokeLinejoin="round" stroke={K} strokeWidth={5}>
    <rect x={-34} y={-6} width={18} height={40} rx={4} fill={fill} />
    <path d="M-12,-6 L4,-34 Q10,-44 18,-38 Q24,-32 20,-20 L16,-8 L32,-8 Q42,-8 40,4 L34,28 Q32,36 22,36 L-12,36 Z" fill={fill} />
  </g>
);

// Seta curva de compartilhar
const ShareIcon: React.FC<{fill: string}> = ({fill}) => (
  <g strokeLinejoin="round" stroke={K} strokeWidth={5}>
    <path d="M6,-34 L38,-4 L6,26 L6,10 Q-22,8 -36,30 Q-34,-12 6,-18 Z" fill={fill} />
  </g>
);

const CtaButton: React.FC<{x: number; label: string; appear: number; press: number; tone: string; icon: 'like' | 'share'; wiggle: number}> = ({x, label, appear, press, tone, icon, wiggle}) => {
  const sc = appear * (1 - press * 0.1 + Math.max(0, press - 0.6) * 0.25);
  const active = press > 0.5;
  const iconFill = active ? PALETTE.branco : tone;
  return (
    <g transform={`translate(${x},0) scale(${sc})`} opacity={Math.min(1, appear * 1.5)}>
      <rect x={-225} y={-60} width={450} height={120} rx={60} fill={active ? tone : PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
      <g transform={`translate(-158,0) rotate(${wiggle})`}>{icon === 'like' ? <LikeIcon fill={iconFill} /> : <ShareIcon fill={iconFill} />}</g>
      <text x={40} y={14} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={42} fill={active ? PALETTE.branco : K}>{label}</text>
    </g>
  );
};

// Explosão de brilhos quando o botão é "apertado"
const Burst: React.FC<{x: number; k: number; color: string}> = ({x, k, color}) =>
  k <= 0 || k >= 1 ? null : (
    <g transform={`translate(${x - 158},0)`} opacity={1 - k}>
      {Array.from({length: 8}).map((_, i) => {
        const a = (i / 8) * Math.PI * 2, r0 = 50 + k * 40, r1 = 70 + k * 80;
        return <path key={i} d={`M${Math.cos(a) * r0},${Math.sin(a) * r0} L${Math.cos(a) * r1},${Math.sin(a) * r1}`} stroke={color} strokeWidth={8} strokeLinecap="round" />;
      })}
    </g>
  );

export const EndCard: React.FC<{background?: string; signature?: boolean; cta?: boolean}> = ({background = PALETTE.creme, signature = true, cta = true}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 11, mass: 0.7}});
  const size = Math.min(width, height) * 0.62;
  const slogan = interpolate(frame, [12, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const k = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  // sequência: botões entram (quadros 20 e 26); "curte" no 38; "compartilha" no 50
  const likeIn = spring({frame: frame - 20, fps, config: {damping: 10, mass: 0.6}});
  const shareIn = spring({frame: frame - 26, fps, config: {damping: 10, mass: 0.6}});
  const likePress = k(36, 42);
  const sharePress = k(48, 54);
  const vertical = height > width;
  const gap = vertical ? 238 : 260;
  return (
    <AbsoluteFill style={{backgroundColor: background, alignItems: 'center', justifyContent: 'center'}}>
      {signature ? <SoundCue sfx="brandSignature" at={0} db={-6} /> : null}
      {cta ? <SoundCue sfx="pop" at={38} db={-14} /> : null}
      {cta ? <SoundCue sfx="pop" at={50} db={-14} /> : null}
      <Img src={staticFile('logos/oficial/logo_pobre_raiz_v1_circulo.png')} style={{width: size, height: size, transform: `scale(${s}) rotate(${(1 - s) * -8}deg)`}} />
      <div style={{marginTop: size * 0.06, opacity: slogan, transform: `translateY(${(1 - slogan) * 30}px)`, fontFamily: fontFamily(FONTS.titulo), fontWeight: 700, fontSize: size * 0.11, color: PALETTE.verde, WebkitTextStroke: `${size * 0.012}px ${PALETTE.preto}`, paintOrder: 'stroke'}}>
        Finanças sem frescura!
      </div>
      {cta ? (
        <svg width={width} height={200} viewBox={`${-width / 2} -100 ${width} 200`} style={{marginTop: size * 0.08, overflow: 'visible'}}>
          <CtaButton x={-gap} label="Curta" appear={likeIn} press={likePress} tone={PALETTE.vermelho} icon="like" wiggle={Math.sin(frame * 0.5) * 8 * (1 - likePress) * likeIn} />
          <CtaButton x={gap} label="Compartilhe" appear={shareIn} press={sharePress} tone={PALETTE.verde} icon="share" wiggle={Math.sin(frame * 0.5 + 1) * 8 * (1 - sharePress) * shareIn} />
          <Burst x={-gap} k={k(40, 56)} color={PALETTE.vermelho} />
          <Burst x={gap} k={k(52, 68)} color={PALETTE.verde} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};
