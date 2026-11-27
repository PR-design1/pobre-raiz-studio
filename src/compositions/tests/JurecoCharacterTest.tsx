// Teste do Jureco (13.31): referência, 5 estados ao lado do Zé, expressões e animações especiais (8.18).
import React from 'react';
import {AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco, getJurecoAnchors, JURECO_EXPRESSION_NAMES, DEBT_STATE_NAMES, elasticStateTransition, heightFactor, type JurecoAnimation} from '../../characters/Jureco';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Label: React.FC<{text: string; sub?: string}> = ({text, sub}) => (
  <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center'}}>
    <div style={{fontFamily: fontFamily(FONTS.titulo), fontWeight: 700, fontSize: 60, color: PALETTE.azulEscuro}}>{text}</div>
    {sub ? <div style={{fontFamily: fontFamily(FONTS.numeros), fontWeight: 800, fontSize: 34, color: PALETTE.marrom}}>{sub}</div> : null}
  </div>
);

const Stage: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {width, height} = useVideoConfig();
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute'}}>
      <rect x={0} y={1560} width={width} height={360} fill="#F3E2C4" />
      {children}
    </svg>
  );
};

const Reference: React.FC = () => (
  <AbsoluteFill>
    <Label text="Jureco × folha oficial" sub="fidelidade visual (lado a lado)" />
    <Img src={staticFile('references/characters/jureco/referencia.webp')} style={{position: 'absolute', left: 40, top: 300, width: 1000}} />
    <Stage>
      <Jureco positionX={330} positionY={1640} debtState={3} scale={0.85} expression="mischievous" />
      <Jureco positionX={790} positionY={1640} debtState={3} scale={0.85} expression="happy" pose="hands_on_hips" />
    </Stage>
  </AbsoluteFill>
);

const STATE_STEP = 45;
const States: React.FC = () => {
  const frame = useCurrentFrame();
  const step = Math.min(3, Math.floor(frame / STATE_STEP));
  const from = step; // 0→1, 1→2, 2→3, 3→4
  const tr = elasticStateTransition(frame, step * STATE_STEP, 24, from, from + 1, 1);
  const st = Math.round(tr.state * 10) / 10;
  const pct = Math.round(heightFactor(Math.round(tr.state)) * 100);
  return (
    <AbsoluteFill>
      <Label text={`Estado ${Math.round(tr.state)} · ${DEBT_STATE_NAMES[Math.round(tr.state)]}`} sub={`≈ ${pct}% da altura do Zé · cresce a partir da base`} />
      <Stage>
        <ZeRaiz positionX={230} positionY={1660} scale={0.55} expression={step >= 2 ? 'scared' : 'worried'} pose={step >= 3 ? 'hands_on_head' : 'standing'} />
        <Jureco positionX={690} positionY={1660} scale={0.55} debtState={st} squash={tr.squash} spawn={step === 0 ? interpolate(frame, [0, 20], [0, 1], clamp) : 1} expression={step >= 3 ? 'greedy' : 'mischievous'} />
      </Stage>
    </AbsoluteFill>
  );
};

const EXPR_STEP = 30;
const Expressions: React.FC = () => {
  const frame = useCurrentFrame();
  const i = Math.min(JURECO_EXPRESSION_NAMES.length - 1, Math.floor(frame / EXPR_STEP));
  return (
    <AbsoluteFill>
      <Label text={`Expressão: ${JURECO_EXPRESSION_NAMES[i]}`} sub={`${i + 1} / ${JURECO_EXPRESSION_NAMES.length}`} />
      <Stage><Jureco positionX={540} positionY={1660} debtState={3} scale={1.2} expression={JURECO_EXPRESSION_NAMES[i]} /></Stage>
    </AbsoluteFill>
  );
};

const Eat: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const props = {positionX: 600, positionY: 1660, debtState: 2, scale: 1};
  const m = getJurecoAnchors(props).mouthAnchor;
  return (
    <AbsoluteFill>
      <Label text="jureco_spawn + jureco_eat" sub="surge e come símbolos de %" />
      <Stage>
        <Jureco {...props} spawn={interpolate(frame, [0, 24], [0, 1], clamp)} animation={frame > 30 ? 'eat' : 'idle'} expression="hungry" />
        {[0, 1, 2, 3].map((i) => {
          const s = 30 + i * 18;
          const k = interpolate(frame, [s, s + 16], [0, 1], clamp);
          if (k <= 0 || k >= 1) return null;
          const x = 140 + (m.x - 140) * k, y = 700 + i * 60 + (m.y - 700 - i * 60) * k - Math.sin(k * Math.PI) * 120;
          return <text key={i} x={x} y={y} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={90 * (1 - k * 0.6)} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={6} paintOrder="stroke">%</text>;
        })}
        {frame / fps > 0 ? null : null}
      </Stage>
    </AbsoluteFill>
  );
};

const GrowShrink: React.FC = () => {
  const frame = useCurrentFrame();
  const g = elasticStateTransition(frame, 5, 28, 1, 3, 1.2);
  const s = elasticStateTransition(frame, 70, 28, 3, 1, 1.2);
  const st = frame < 70 ? g.state : s.state;
  const sq = frame < 70 ? g.squash : s.squash;
  const disappear = interpolate(frame, [115, 150], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Label text={frame < 70 ? 'jureco_grow (1 → 3)' : frame < 115 ? 'jureco_shrink (3 → 1)' : 'jureco_disappear (quitação)'} sub="elástico, sempre a partir dos pés" />
      <Stage>
        <ZeRaiz positionX={250} positionY={1660} scale={0.7} expression={frame < 70 ? 'worried' : frame < 115 ? 'relieved' : 'laughing'} pose={frame >= 115 ? 'celebrating' : 'standing'} />
        <Jureco positionX={700} positionY={1660} scale={0.7} debtState={Math.max(1, st)} squash={sq} disappear={disappear} expression={frame < 70 ? 'greedy' : 'scared'} />
      </Stage>
    </AbsoluteFill>
  );
};

const AnimRow: React.FC<{anim: JurecoAnimation; label: string; expr: React.ComponentProps<typeof Jureco>['expression']; move?: boolean}> = ({anim, label, expr, move}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label text={label} />
      <Stage><Jureco positionX={move ? interpolate(frame, [0, 59], [260, 820]) : 540} positionY={1660} debtState={2.5} scale={1.1} animation={anim} expression={expr} /></Stage>
    </AbsoluteFill>
  );
};

export const JURECO_TEST_DURATION = 90 + STATE_STEP * 4 + EXPR_STEP * JURECO_EXPRESSION_NAMES.length + 110 + 150 + 60 * 5;

export const JurecoCharacterTest: React.FC = () => {
  let at = 0;
  const seq = (n: number) => { const from = at; at += n; return {from, durationInFrames: n}; };
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Sequence {...seq(90)}><Reference /></Sequence>
      <Sequence {...seq(STATE_STEP * 4)}><States /></Sequence>
      <Sequence {...seq(EXPR_STEP * JURECO_EXPRESSION_NAMES.length)}><Expressions /></Sequence>
      <Sequence {...seq(110)}><Eat /></Sequence>
      <Sequence {...seq(150)}><GrowShrink /></Sequence>
      <Sequence {...seq(60)}><AnimRow anim="walk" label="jureco_walk" expr="mischievous" move /></Sequence>
      <Sequence {...seq(60)}><AnimRow anim="happy" label="jureco_happy (comemoração)" expr="happy" /></Sequence>
      <Sequence {...seq(60)}><AnimRow anim="scared" label="jureco_scared" expr="scared" /></Sequence>
      <Sequence {...seq(60)}><AnimRow anim="sleep" label="jureco_sleep (sobre os boletos)" expr="satisfied" /></Sequence>
      <Sequence {...seq(60)}><AnimRow anim="idle" label="jureco_defeat" expr="defeated" /></Sequence>
    </AbsoluteFill>
  );
};

export const JurecoSheet: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <text x={540} y={90} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={50} fill={PALETTE.azulEscuro}>Estados 1–4 ao lado do Zé</text>
        <line x1={0} y1={760} x2={1080} y2={760} stroke={PALETTE.marrom} strokeWidth={4} />
        <ZeRaiz positionX={90} positionY={760} scale={0.42} animation="none" shadow={false} />
        {[1, 2, 3, 4].map((s, i) => (
          <g key={s}>
            <Jureco positionX={[220, 330, 490, 820][i]} positionY={760} scale={0.42} debtState={s} giantFactor={1.8} animation="none" expression="mischievous" />
            <text x={[220, 330, 490, 820][i]} y={800} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={26} fill={PALETTE.azulEscuro}>{s}</text>
          </g>
        ))}
        {JURECO_EXPRESSION_NAMES.map((name, i) => {
          const cx = 140 + (i % 4) * 270, cy = 1060 + Math.floor(i / 4) * 300;
          return (
            <g key={name}>
              <Jureco positionX={cx} positionY={cy + 90} scale={0.42} debtState={2} giantFactor={1.8} animation="none" expression={name} />
              <text x={cx} y={cy + 135} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={26} fill={PALETTE.azulEscuro}>{name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
