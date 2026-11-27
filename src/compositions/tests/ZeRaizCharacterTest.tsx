// Composição de teste de Zé Raiz (13.31): referência, expressões, poses, movimentos e âncoras.
import React from 'react';
import {AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import {ZeRaiz, ZE_EXPRESSION_NAMES, ZE_POSE_NAMES, type ZePose} from '../../characters/ZeRaiz';
import {Phone} from '../../props/Phone';
import {Wallet} from '../../props/Wallet';

const Label: React.FC<{text: string; sub?: string}> = ({text, sub}) => (
  <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center'}}>
    <div style={{fontFamily: fontFamily(FONTS.titulo), fontWeight: 700, fontSize: 64, color: PALETTE.azulEscuro}}>{text}</div>
    {sub ? <div style={{fontFamily: fontFamily(FONTS.numeros), fontWeight: 800, fontSize: 34, color: PALETTE.marrom}}>{sub}</div> : null}
  </div>
);

const Stage: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {width, height} = useVideoConfig();
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute'}}>
      <rect x={0} y={1480} width={width} height={440} fill="#F3E2C4" />
      {children}
    </svg>
  );
};

export const EXPR_SECONDS = 1.2;
export const POSE_SECONDS = 1.4;
const fpsN = 30;
const exprFrames = Math.round(EXPR_SECONDS * fpsN);
const poseFrames = Math.round(POSE_SECONDS * fpsN);
export const ZE_TEST_SECTIONS = {
  reference: 90,
  expressions: exprFrames * ZE_EXPRESSION_NAMES.length,
  poses: poseFrames * ZE_POSE_NAMES.length,
  glasses: 75,
  walk: 120,
  jump: 60,
};
export const ZE_TEST_DURATION = Object.values(ZE_TEST_SECTIONS).reduce((a, b) => a + b, 0);

const Reference: React.FC = () => (
  <AbsoluteFill>
    <Label text="Zé Raiz × folha oficial" sub="fidelidade visual (lado a lado)" />
    <Img src={staticFile('references/characters/ze_raiz/referencia.webp')} style={{position: 'absolute', left: 40, top: 320, width: 1000}} />
    <Stage>
      <ZeRaiz positionX={300} positionY={1560} scale={1.15} pose="hands_on_hips" expression="happy" accessoryState={{glasses: true}} />
      <ZeRaiz positionX={780} positionY={1560} scale={1.15} pose="standing" expression="neutral" />
    </Stage>
  </AbsoluteFill>
);

const Expressions: React.FC = () => {
  const frame = useCurrentFrame();
  const i = Math.min(ZE_EXPRESSION_NAMES.length - 1, Math.floor(frame / exprFrames));
  const name = ZE_EXPRESSION_NAMES[i];
  return (
    <AbsoluteFill>
      <Label text={`Expressão: ${name}`} sub={`${i + 1} / ${ZE_EXPRESSION_NAMES.length}`} />
      <Stage>
        <ZeRaiz positionX={540} positionY={1600} scale={1.7} expression={name} pose="standing" accessoryState={{glasses: name === 'confident'}} />
      </Stage>
    </AbsoluteFill>
  );
};

const Poses: React.FC = () => {
  const frame = useCurrentFrame();
  const i = Math.min(ZE_POSE_NAMES.length - 1, Math.floor(frame / poseFrames));
  const pose = ZE_POSE_NAMES[i];
  const prev: ZePose = i > 0 ? ZE_POSE_NAMES[i - 1] : 'standing';
  const tr = interpolate(frame - i * poseFrames, [0, 9], [0, 1], {extrapolateRight: 'clamp'});
  const phone = <Phone screen={<text y={10} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={18} fill={PALETTE.branco}>R$ 300</text>} />;
  const wallet = <Wallet open={pose === 'holding_wallet' ? interpolate(frame - i * poseFrames, [10, 25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0} />;
  return (
    <AbsoluteFill>
      <Label text={`Pose: ${pose}`} sub={`${i + 1} / ${ZE_POSE_NAMES.length} · transição suave entre poses`} />
      <Stage>
        <ZeRaiz positionX={540} positionY={1600} scale={1.7} pose={pose} previousPose={prev} poseTransition={tr} expression={pose === 'worried' || pose === 'hands_on_head' ? 'worried' : pose === 'celebrating' ? 'laughing' : pose === 'defeated' ? 'disappointed' : pose === 'thinking' ? 'thinking' : 'neutral'} held={{right: phone, left: wallet}} />
      </Stage>
    </AbsoluteFill>
  );
};

const GlassesOnOff: React.FC = () => {
  const frame = useCurrentFrame();
  const g = interpolate(frame, [10, 25, 50, 65], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Label text="Óculos removíveis" sub="colocar e tirar (3.9)" />
      <Stage>
        <ZeRaiz positionX={540} positionY={1600} scale={1.7} pose={g > 0.5 ? 'hands_on_hips' : 'standing'} expression={g > 0.5 ? 'confident' : 'neutral'} accessoryState={{glasses: g}} />
      </Stage>
    </AbsoluteFill>
  );
};

const Walk: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 119], [180, 900]);
  return (
    <AbsoluteFill>
      <Label text="Caminhada" sub="ciclo de passos + balanço do corpo" />
      <Stage>
        <ZeRaiz positionX={x} positionY={1600} scale={1.3} animation="walk" expression="happy" facing={1} />
      </Stage>
    </AbsoluteFill>
  );
};

const Jump: React.FC = () => (
  <AbsoluteFill>
    <Label text="Pulo de comemoração" sub="antecipação + salto" />
    <Stage>
      <ZeRaiz positionX={540} positionY={1600} scale={1.5} animation="jump" pose="celebrating" expression="laughing" />
    </Stage>
  </AbsoluteFill>
);

export const ZeRaizCharacterTest: React.FC = () => {
  const S = ZE_TEST_SECTIONS;
  let at = 0;
  const seq = (n: number) => {
    const from = at;
    at += n;
    return {from, durationInFrames: n};
  };
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Sequence {...seq(S.reference)}><Reference /></Sequence>
      <Sequence {...seq(S.expressions)}><Expressions /></Sequence>
      <Sequence {...seq(S.poses)}><Poses /></Sequence>
      <Sequence {...seq(S.glasses)}><GlassesOnOff /></Sequence>
      <Sequence {...seq(S.walk)}><Walk /></Sequence>
      <Sequence {...seq(S.jump)}><Jump /></Sequence>
    </AbsoluteFill>
  );
};

// Folha estática com todas as expressões (para revisão rápida de fidelidade)
export const ZeRaizExpressionSheet: React.FC = () => {
  const {width, height} = useVideoConfig();
  const cols = 4;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {ZE_EXPRESSION_NAMES.map((name, i) => {
          const cx = 140 + (i % cols) * 270;
          const cy = 330 + Math.floor(i / cols) * 400;
          return (
            <g key={name}>
              <ZeRaiz positionX={cx} positionY={cy + 120} scale={0.5} expression={name} animation="none" accessoryState={{glasses: name === 'confident'}} shadow={false} />
              <text x={cx} y={cy + 170} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={30} fill={PALETTE.azulEscuro}>{name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// Folha estática com todas as poses
export const ZeRaizPoseSheet: React.FC = () => {
  const {width, height} = useVideoConfig();
  const cols = 4;
  const phone = <Phone width={60} />;
  const wallet = <Wallet width={78} open={0.8} />;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {ZE_POSE_NAMES.map((pose, i) => {
          const cx = 140 + (i % cols) * 270;
          const cy = 330 + Math.floor(i / cols) * 400;
          return (
            <g key={pose}>
              <ZeRaiz positionX={cx} positionY={cy + 120} scale={0.5} pose={pose} animation="none" shadow={false} held={{right: phone, left: wallet}} />
              <text x={cx} y={cy + 170} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={26} fill={PALETTE.azulEscuro}>{pose}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
