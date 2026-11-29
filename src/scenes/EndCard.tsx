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

// Sininho (seguir o canal / ativar notificações)
const BellIcon: React.FC<{fill: string}> = ({fill}) => (
  <g strokeLinejoin="round" stroke={K} strokeWidth={5}>
    <path d="M-28,18 Q-28,-28 0,-32 Q28,-28 28,18 L36,28 L-36,28 Z" fill={fill} />
    <circle cx={0} cy={36} r={8} fill={fill} />
    <circle cx={0} cy={-36} r={5} fill={fill} />
  </g>
);

// Seta curva de compartilhar
const ShareIcon: React.FC<{fill: string}> = ({fill}) => (
  <g strokeLinejoin="round" stroke={K} strokeWidth={5}>
    <path d="M6,-34 L38,-4 L6,26 L6,10 Q-22,8 -36,30 Q-34,-12 6,-18 Z" fill={fill} />
  </g>
);

const CtaButton: React.FC<{x: number; y?: number; label: string; appear: number; press: number; tone: string; icon: 'like' | 'share' | 'bell'; wiggle: number; w?: number}> = ({x, y = 0, label, appear, press, tone, icon, wiggle, w = 450}) => {
  const sc = appear * (1 - press * 0.1 + Math.max(0, press - 0.6) * 0.25);
  const active = press > 0.5;
  const iconFill = active ? PALETTE.branco : tone;
  return (
    <g transform={`translate(${x},${y}) scale(${sc})`} opacity={Math.min(1, appear * 1.5)}>
      <rect x={-w / 2} y={-60} width={w} height={120} rx={60} fill={active ? tone : PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
      <g transform={`translate(${-w / 2 + 67},0) rotate(${wiggle})`}>{icon === 'like' ? <LikeIcon fill={iconFill} /> : icon === 'bell' ? <BellIcon fill={iconFill} /> : <ShareIcon fill={iconFill} />}</g>
      <text x={40} y={14} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={42} fill={active ? PALETTE.branco : K}>{label}</text>
    </g>
  );
};

// Explosão de brilhos quando o botão é "apertado"
const Burst: React.FC<{x: number; y?: number; k: number; color: string; w?: number}> = ({x, y = 0, k, color, w = 450}) =>
  k <= 0 || k >= 1 ? null : (
    <g transform={`translate(${x - w / 2 + 67},${y})`} opacity={1 - k}>
      {Array.from({length: 8}).map((_, i) => {
        const a = (i / 8) * Math.PI * 2, r0 = 50 + k * 40, r1 = 70 + k * 80;
        return <path key={i} d={`M${Math.cos(a) * r0},${Math.sin(a) * r0} L${Math.cos(a) * r1},${Math.sin(a) * r1}`} stroke={color} strokeWidth={8} strokeLinecap="round" />;
      })}
    </g>
  );

// D19 (padrão de chamadas): Curta → Compartilhe → Siga o canal, "apertados" nos quadros 38, 50 e 62,
// na mesma ordem da fala final padrão ("Curte, compartilha com quem precisa e segue o canal").
export const EndCard: React.FC<{background?: string; signature?: boolean; cta?: boolean; follow?: boolean; pressAt?: [number, number, number]}> = ({background = PALETTE.creme, signature = true, cta = true, follow = true, pressAt = [38, 50, 62]}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  // a mola termina em 0,9999…: travar em 1 depois que assentou evita um tremor de subpixel na logo
  const s0 = spring({frame, fps, config: {damping: 11, mass: 0.7}});
  const s = frame > 45 || Math.abs(1 - s0) < 0.002 ? 1 : s0;
  const size = Math.min(width, height) * (cta && follow && width > height ? 0.5 : 0.62);
  const slogan = interpolate(frame, [12, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const k = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  // sequência: botões entram (quadros 20 e 26); "curte" no 38; "compartilha" no 50
  const likeIn = spring({frame: frame - 20, fps, config: {damping: 10, mass: 0.6}});
  const shareIn = spring({frame: frame - 26, fps, config: {damping: 10, mass: 0.6}});
  const [pL, pS, pF] = pressAt;
  const likePress = k(pL - 2, pL + 4);
  const sharePress = k(pS - 2, pS + 4);
  const followIn = spring({frame: frame - 32, fps, config: {damping: 10, mass: 0.6}});
  const followPress = k(pF - 2, pF + 4);
  const vertical = height > width;
  const gap = vertical ? 238 : 260;
  return (
    <AbsoluteFill style={{backgroundColor: background, alignItems: 'center', justifyContent: 'center'}}>
      {signature ? <SoundCue sfx="brandSignature" at={0} db={-6} /> : null}
      {cta ? <SoundCue sfx="pop" at={pL} db={-14} /> : null}
      {cta ? <SoundCue sfx="pop" at={pS} db={-14} /> : null}
      {cta && follow ? <SoundCue sfx="notification" at={pF} db={-14} /> : null}
      <Img src={staticFile('logos/oficial/logo_pobre_raiz_v1_circulo.png')} style={{width: size, height: size, transform: `scale(${s}) rotate(${(1 - s) * -8}deg)`}} />
      <div style={{marginTop: size * 0.06, opacity: slogan, transform: `translateY(${(1 - slogan) * 30}px)`, fontFamily: fontFamily(FONTS.titulo), fontWeight: 700, fontSize: size * 0.11, color: PALETTE.verde, WebkitTextStroke: `${size * 0.012}px ${PALETTE.preto}`, paintOrder: 'stroke'}}>
        Finanças sem frescura!
      </div>
      {cta ? (
        <svg width={width} height={follow && vertical ? 340 : 200} viewBox={`${-width / 2} -100 ${width} ${follow && vertical ? 340 : 200}`} style={{marginTop: size * 0.08, overflow: 'visible'}}>
          {/* vertical: Curta + Compartilhe na 1ª linha, Siga o canal embaixo · horizontal: os três lado a lado */}
          <CtaButton x={follow && !vertical ? -500 : -gap} label="Curta" appear={likeIn} press={likePress} tone={PALETTE.vermelho} icon="like" wiggle={Math.sin(frame * 0.5) * 8 * (1 - likePress) * likeIn} />
          <CtaButton x={follow && !vertical ? 0 : gap} label="Compartilhe" appear={shareIn} press={sharePress} tone={PALETTE.verde} icon="share" wiggle={Math.sin(frame * 0.5 + 1) * 8 * (1 - sharePress) * shareIn} />
          {follow ? <CtaButton x={vertical ? 0 : 500} y={vertical ? 150 : 0} label="Siga o canal" appear={followIn} press={followPress} tone={PALETTE.azulEscuro} icon="bell" w={vertical ? 520 : 470} wiggle={Math.sin(frame * 0.5 + 2) * 10 * (1 - followPress) * followIn} /> : null}
          <Burst x={follow && !vertical ? -500 : -gap} k={k(pL + 2, pL + 18)} color={PALETTE.vermelho} />
          <Burst x={follow && !vertical ? 0 : gap} k={k(pS + 2, pS + 18)} color={PALETTE.verde} />
          {follow ? <Burst x={vertical ? 0 : 500} y={vertical ? 150 : 0} w={vertical ? 520 : 470} k={k(pF + 2, pF + 18)} color={PALETTE.amarelo} /> : null}
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};
