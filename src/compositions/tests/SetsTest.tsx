// Teste da Fase 03 (13.31): sala (variações dia/tarde/noite/chuva, TV, gaveta, calendário, relógio),
// estúdio financeiro, objetos e telas do ambiente digital, nos formatos vertical e horizontal.
import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, defaultCamera, type SceneLayer} from '../../camera/Camera';
import {casaRaizSalaLayers, SALA, type SalaVariant} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {estudioFinanceiroLayers, ESTUDIO} from '../../backgrounds/estudio_financeiro/EstudioFinanceiro';
import {InvoiceScreen, InstallmentScreen, Notification, PaymentDoneScreen, PhoneCloseUp, PurchaseApprovedScreen} from '../../backgrounds/ambiente_digital/BankApp';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Phone} from '../../props/Phone';
import {CreditCard} from '../../props/CreditCard';
import {Banknote, Coin} from '../../props/Money';
import {Bill} from '../../props/Bill';
import {Wallet} from '../../props/Wallet';
import {reais} from '../../utils/money';

const Caption: React.FC<{text: string}> = ({text}) => {
  const {width} = useVideoConfig();
  return (
    <div style={{position: 'absolute', top: 60, width, textAlign: 'center', fontFamily: fontFamily(FONTS.titulo), fontWeight: 700, fontSize: width > 1500 ? 44 : 46, color: PALETTE.branco, textShadow: '0 0 8px #000, 0 0 2px #000'}}>{text}</div>
  );
};

const Sala: React.FC<{variant: SalaVariant; label: string; pan?: boolean; tvOn?: boolean; drawer?: boolean; flip?: boolean}> = ({variant, label, pan, tvOn, drawer, flip}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const vertical = height > width;
  const t = frame / fps;
  const cam0 = defaultCamera(vertical, SALA.focus.tv);
  const camBase = vertical ? {...cam0, zoom: 1.12, y: 1010} : cam0;
  const cam = pan && vertical ? {...camBase, x: interpolate(frame, [0, 80], [SALA.focus.tv - 250, SALA.focus.tv + 120], {easing: Easing.inOut(Easing.cubic), extrapolateRight: 'clamp'})} : camBase;
  const sala = casaRaizSalaLayers({
    variant,
    t,
    tvOn: tvOn ? interpolate(frame, [5, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0,
    tvScreen: <g><rect x={-260} y={-150} width={520} height={300} fill={PALETTE.azulClaro} /><circle cx={0} cy={0} r={60} fill={PALETTE.amarelo} /><path d="M-260,120 Q-80,40 60,110 T260,90 L260,150 L-260,150Z" fill={PALETTE.verde} /></g>,
    drawerOpen: drawer ? interpolate(frame, [20, 40, 70, 85], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0,
    calendar: flip ? {month: 'NOV', nextMonth: 'DEZ', flip: interpolate(frame, [30, 55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} : {month: 'NOV'},
    clock: {h: 10, m: (t * 60) % 60},
  });
  const ze: SceneLayer = {id: 'personagens', node: <ZeRaiz positionX={SALA.focus.tv - 260} positionY={SALA.characterY} scale={SALA.characterScale} pose="holding_phone" expression="happy" held={{right: <Phone />}} />};
  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={camBase} layers={[...sala.background, ze, ...sala.foreground]} />
      <Caption text={label} />
    </AbsoluteFill>
  );
};

const Estudio: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const cam = defaultCamera(height > width, 1700);
  const objects: SceneLayer = {
    id: 'objetos',
    node: (
      <g>
        <g transform="translate(1380,820)"><CreditCard width={260} flipX={Math.cos(t * 2)} /></g>
        <g transform="translate(2030,820)"><Bill amount={reais(2000)} width={200} rotation={6} /></g>
        <g transform="translate(1420,1130)"><Banknote width={220} value="R$" rotation={-8} /></g>
        <g transform="translate(1700,1120)"><Coin r={44} spin={t * 120} /></g>
        <g transform="translate(1980,1150)"><Wallet open={0.5 + 0.5 * Math.sin(t * 2)} /></g>
      </g>
    ),
  };
  const ze: SceneLayer = {id: 'personagens', node: <ZeRaiz positionX={1700} positionY={ESTUDIO.characterY} scale={0.9} pose="presenting" expression="excited" />};
  return (
    <AbsoluteFill>
      <SceneView camera={cam} layers={[...estudioFinanceiroLayers({t, mood: 'neutro'}), objects, ze]} />
      <Caption text="estudio_financeiro + objetos" />
    </AbsoluteFill>
  );
};

const App: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const step = Math.floor(frame / 60);
  const lf = frame % 60;
  const k = (a: number, b: number) => interpolate(lf, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const screens = [
    <InvoiceScreen key="i" total={reais(2000)} minimum={reais(300)} highlightMinimum={k(5, 20)} pressMinimum={k(35, 40) - k(44, 50)} />,
    <PaymentDoneScreen key="p" paid={reais(300)} of={reais(2000)} partialReveal={k(20, 35)} />,
    <PurchaseApprovedScreen key="c" amount={reais(2000)} />,
    <InstallmentScreen key="n" balance={reais(1958)} accepted={k(30, 32)} />,
  ];
  const sc = Math.min(width / 900, height / 1500);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <g transform={`translate(${width / 2},${height / 2 + 60 * sc}) scale(${sc})`}>
          <PhoneCloseUp>{screens[Math.min(step, screens.length - 1)]}</PhoneCloseUp>
        </g>
        <g transform={`translate(${width / 2},${180 * sc}) scale(${sc})`} opacity={step === 2 ? 1 : 0}>
          <Notification title="Compra aprovada" body="TV · R$ 2.000,00" />
        </g>
      </svg>
      <Caption text={`ambiente_digital · tela ${Math.min(step, 3) + 1}/4`} />
    </AbsoluteFill>
  );
};

export const SETS_TEST_DURATION = 90 + 90 + 60 + 120 + 240;

export const SetsTest: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <Sequence from={0} durationInFrames={90}><Sala variant="dia" label="casa_raiz_sala · dia" pan /></Sequence>
    <Sequence from={90} durationInFrames={90}><Sala variant="noite" label="noite · TV, gaveta, calendário" tvOn drawer flip /></Sequence>
    <Sequence from={180} durationInFrames={60}><Sala variant="chuva" label="chuva" /></Sequence>
    <Sequence from={240} durationInFrames={120}><Estudio /></Sequence>
    <Sequence from={360} durationInFrames={240}><App /></Sequence>
  </AbsoluteFill>
);

export const SetsTestHorizontal: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={75}><Sala variant="tarde" label="casa_raiz_sala · 16:9 · tarde" tvOn /></Sequence>
    <Sequence from={75} durationInFrames={75}><Estudio /></Sequence>
  </AbsoluteFill>
);
