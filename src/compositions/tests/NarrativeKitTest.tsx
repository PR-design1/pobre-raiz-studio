// Teste da Fase 05: recursos narrativos com a narração real do EP001 (primeiros 15 s).
// Câmera por quadros-chave + tremor, legendas sincronizadas, contadores, selos, gráficos,
// efeitos, transições, efeitos sonoros e tela final com assinatura sonora.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {PALETTE} from '../../config/brand';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {cameraAt, shake, withShake} from '../../camera/moves';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {estudioFinanceiroLayers} from '../../backgrounds/estudio_financeiro/EstudioFinanceiro';
import {InvoiceScreen, Notification, PhoneCloseUp, PaymentDoneScreen} from '../../backgrounds/ambiente_digital/BankApp';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {Phone} from '../../props/Phone';
import {AnimatedCounter, Badge, BarChart, DebtMeter, SourceNote} from '../../graphics/Financial';
import {FloatingSymbols, ImpactRing, SparkleBurst} from '../../effects/Effects';
import {Flash, SlideIn} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {reais} from '../../utils/money';
import words from '../../../episodes/EP001/EP001_words.json';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const KIT = {narrationEnd: 456, estudio: 110, end: 66};
export const KIT_DURATION = KIT.narrationEnd + KIT.estudio + KIT.end;

const TOKENS = buildCaptionTokens(words, {
  corrections: {jureco: 'Jureco', raiz: 'Raiz', frescura: 'frescura!'},
  keywords: ['fatura', 'mínimo', 'dívida', 'rotativo', 'juros', 'jureco', 'parcela'],
});

const Present: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cam = withShake(
    cameraAt(frame, [
      {frame: 0, x: SALA.focus.tv, y: 1000, zoom: 1.05},
      {frame: 60, x: SALA.focus.tv - 200, y: 1120, zoom: 1.45},
    ]),
    shake(frame, 143, 16),
  );
  const sala = casaRaizSalaLayers({variant: 'dia', t, clock: {h: 9, m: (t * 30) % 60}});
  const zeX = SALA.focus.tv - 200;
  const chars: SceneLayer = {id: 'ze', node: <ZeRaiz positionX={zeX} positionY={SALA.characterY} scale={SALA.characterScale} pose="holding_phone" expression={frame < 106 ? 'happy' : frame < 143 ? 'confused' : 'surprised'} held={{right: <Phone />}} />};
  const {width} = useVideoConfig();
  const fx: SceneLayer = {
    id: 'efeitos',
    screenSpace: true,
    node: (
      <g transform={`translate(${width / 2},330)`}>
        <Badge text="R$ 300 de R$ 2.000" tone="atencao" appear={interpolate(frame, [106, 116], [0, 1], clamp)} />
        <g transform="translate(0,150)"><AnimatedCounter frame={frame} value={reais(1958)} previousValue={reais(1700)} startFrame={143} duration={30} tone="alerta" arrow size={86} /></g>
        <g transform="translate(0,560)"><FloatingSymbols progress={interpolate(frame, [143, 185], [0, 1], clamp)} size={60} spread={220} /></g>
      </g>
    ),
  };
  return <SceneView camera={cam} layers={[...sala.background, chars, fx, ...sala.foreground]} />;
};

const Flashback: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cam = cameraAt(frame, [{frame: 0, x: SALA.focus.tv, y: 960, zoom: 1.05}, {frame: 100, x: SALA.focus.tv + 60, y: 960, zoom: 1.12}]);
  const sala = casaRaizSalaLayers({variant: 'tarde', t, tvOn: interpolate(frame, [37, 50], [0, 1], clamp), tvScreen: <g><circle r={70} fill={PALETTE.amarelo} /><path d="M-260,120 Q-80,40 60,110 T260,90 L260,150 L-260,150Z" fill={PALETTE.verde} /></g>});
  const chars: SceneLayer = {id: 'ze', node: <ZeRaiz positionX={SALA.focus.tv - 300} positionY={SALA.characterY} scale={SALA.characterScale} pose="celebrating" expression="excited" animation="jump" accessoryState={{glasses: 1}} />};
  const fx: SceneLayer = {id: 'fx', node: <g transform={`translate(${SALA.tv.x},${SALA.tv.y})`}><SparkleBurst progress={interpolate(frame, [37, 70], [0, 1], clamp)} radius={320} /></g>};
  const {width} = useVideoConfig();
  return (
    <SlideIn frame={frame} from="left">
      <SceneView camera={cam} layers={[...sala.background, chars, fx, ...sala.foreground]} />
      <svg width={width} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${width / 2},300) scale(${interpolate(frame, [37, 47], [0, 1], clamp)})`}><Notification title="Compra aprovada" body="TV · R$ 2.000,00" /></g>
      </svg>
    </SlideIn>
  );
};

const PhoneScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const f0 = 294; // início desta cena na linha do tempo
  const g = (s: number) => Math.round(s * 30) - f0;
  const pressed = frame >= g(13.98) + 4;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        <g transform={`translate(${width / 2},${height * 0.42}) scale(${interpolate(frame, [0, 120], [1.0, 1.12], clamp)})`}>
          <PhoneCloseUp>
            {pressed ? <PaymentDoneScreen paid={reais(300)} of={reais(2000)} partialReveal={interpolate(frame, [g(14.48), g(14.48) + 10], [0, 1], clamp)} /> : <InvoiceScreen total={reais(2000)} minimum={reais(300)} highlightMinimum={interpolate(frame, [g(12.34), g(12.34) + 12], [0, 1], clamp)} pressMinimum={interpolate(frame, [g(13.98), g(13.98) + 4], [0, 1], clamp)} />}
          </PhoneCloseUp>
        </g>
      </svg>
      <Flash frame={frame} at={0} />
    </AbsoluteFill>
  );
};

const Estudio: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const layers = estudioFinanceiroLayers({t, mood: 'alerta'});
  const chars: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        <ZeRaiz positionX={1450} positionY={1660} scale={0.85} expression="worried" pose="hands_on_head" />
        <Jureco positionX={1950} positionY={1660} scale={0.85} debtState={2} spawn={interpolate(frame, [10, 30], [0, 1], clamp)} expression="greedy" />
        <g transform="translate(1950,1400)"><ImpactRing progress={interpolate(frame, [10, 30], [0, 1], clamp)} radius={320} /></g>
      </g>
    ),
  };
  const graphics: SceneLayer = {
    id: 'graficos',
    screenSpace: true,
    node: (
      <g>
        <g transform={`translate(${width / 2},360)`}><DebtMeter frame={frame} value={reais(1958)} previousValue={reais(1700)} max={reais(3400)} startFrame={30} duration={30} /></g>
        <g transform={`translate(${width / 2},820) scale(0.85)`}><BarChart frame={frame} startFrame={40} data={[{label: 'mês 0', value: 1700, tone: 'neutro'}, {label: 'mês 1', value: 1958, tone: 'alerta'}]} format={(v) => `R$ ${v.toLocaleString('pt-BR')}`} height={300} width={520} /></g>
        <SourceNote text="Simulação: 15,2% ao mês, sem IOF · taxa média do rotativo out/2026 (Banco Central)" width={width} y={height - 470} appear={interpolate(frame, [50, 60], [0, 1], clamp)} />
      </g>
    ),
  };
  return (
    <AbsoluteFill>
      <SceneView camera={{x: 1700, y: 1080, zoom: 1.1}} layers={[...layers, chars, graphics]} />
    </AbsoluteFill>
  );
};

export const NarrativeKitTest: React.FC = () => {
  const n = KIT.narrationEnd;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Sequence durationInFrames={n} layout="none"><Audio src={staticFile('episodes/EP001/EP001_narracao_v01.mp3')} /></Sequence>
      <Sequence from={0} durationInFrames={190}><Present /></Sequence>
      <Sequence from={190} durationInFrames={104}><Flashback /></Sequence>
      <Sequence from={294} durationInFrames={n - 294}><PhoneScene /></Sequence>
      <Sequence from={n} durationInFrames={KIT.estudio}><Estudio /></Sequence>
      <Sequence from={n + KIT.estudio} durationInFrames={KIT.end}><EndCard /></Sequence>
      <Sequence durationInFrames={n} layout="none"><WordCaption tokens={TOKENS} /></Sequence>
      {/* efeitos sonoros sincronizados às ações (12.22) */}
      <SoundCue sfx="pop" at={106} />
      <SoundCue sfx="boing" at={143} db={-10} />
      <SoundCue sfx="whoosh" at={190} db={-12} />
      <SoundCue sfx="paymentApproved" at={227} db={-10} />
      <SoundCue sfx="whoosh" at={294} db={-12} />
      <SoundCue sfx="notification" at={370} db={-12} />
      <SoundCue sfx="tick" at={419} db={-6} />
      <SoundCue sfx="jurecoSpawn" at={n + 10} db={-8} />
      <SoundCue sfx="jurecoGrow" at={n + 30} db={-12} />
    </AbsoluteFill>
  );
};
