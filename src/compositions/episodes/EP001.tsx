// EP001 — "A dívida que crescia mesmo quando Zé pagava a fatura" (episódio piloto, 15.38).
// Linha do tempo = narração real (EP001_narracao_v01, 48,93 s). Tempos em segundos vêm das
// marcações por palavra (EP001_words.json). Valores vêm de financial_data.json (14.20).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {PALETTE} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {cameraAt, shake, withShake, type CameraKey} from '../../camera/moves';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {Button, InstallmentScreen, InvoiceScreen, Notification, PaymentDoneScreen, PhoneCloseUp} from '../../backgrounds/ambiente_digital/BankApp';
import {ZeRaiz, getZeRaizAnchors, type ZeExpression, type ZePose, type ZeRaizProps} from '../../characters/ZeRaiz';
import {Jureco, getJurecoAnchors, elasticStateTransition, type JurecoExpression} from '../../characters/Jureco';
import {Phone} from '../../props/Phone';
import {CreditCard} from '../../props/CreditCard';
import {AnimatedCounter, Badge, DebtMeter, ProgressBar, SourceNote} from '../../graphics/Financial';
import {CoinBurst, ImpactRing, SparkleBurst} from '../../effects/Effects';
import {Flash, SlideIn} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {FONTS, fontFamily} from '../../config/brand';
import {formatBRL} from '../../utils/money';
import episode from '../../../episodes/EP001/episode.json';
import data from '../../../episodes/EP001/financial_data.json';
import words from '../../../episodes/EP001/EP001_words.json';

const FPS = 30;
export const EP001_FRAMES = episode.durationInFrames;
const V = data.valores;
const F = (s: number) => Math.round(s * FPS);
const scene = (id: string) => episode.scenes.find((x) => x.sceneId === id)!;
const END_CARD_AT = scene('S12_encerramento').endCardAt as number;

const TOKENS = buildCaptionTokens(words, {corrections: episode.subtitles.corrections, keywords: episode.subtitles.keywords});

// k(segundos a, b): 0→1 com clamp, na linha do tempo global
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

const ZE_X = 1480;
const JU_X = 1990;
const Y = SALA.characterY;
const S = SALA.characterScale;
const BASE_CAM: CameraState = {x: 1750, y: 1010, zoom: 1.12};

// ---------- estado do Zé por tempo ----------
const zeAt = (t: number): Partial<ZeRaizProps> & {expression: ZeExpression; pose: ZePose} => {
  if (t < 2.18) return {expression: 'happy', pose: 'holding_phone'};
  if (t < 4.76) return {expression: 'confused', pose: 'holding_phone'};
  if (t < 6.3) return {expression: 'surprised', pose: 'holding_phone'};
  if (t < 15.3) return {expression: 'happy', pose: 'holding_phone'};
  if (t < 18.1) return {expression: 'relieved', pose: 'holding_phone'};
  if (t < 19.95) return {expression: 'confused', pose: 'standing'};
  if (t < 20.85) return {expression: 'scared', pose: 'standing'};
  if (t < 25.7) return {expression: 'worried', pose: 'standing'};
  if (t < 29.3) return {expression: 'scared', pose: 'hands_on_head'};
  if (t < 30.7) return {expression: 'disappointed', pose: 'standing'};
  if (t < 32.4) return {expression: 'determined', pose: 'hands_on_hips'};
  if (t < 32.75) return {expression: 'determined', pose: 'holding_phone'};
  if (t < 33.06) return {expression: 'determined', pose: 'pointing'};
  if (t < 37.8) return {expression: 'determined', pose: 'hands_on_hips'};
  if (t < 40.7) return {expression: 'relieved', pose: 'standing'};
  if (t < 44.5) return {expression: 'laughing', pose: 'celebrating'};
  return {expression: 'happy', pose: 'thumbs_up'};
};

// ---------- Jureco: estado de dívida narrativo (8.6/8.7/14.9) ----------
const jurecoAt = (frame: number, t: number): {state: number; squash: number; spawn: number; disappear: number; expression: JurecoExpression; animation: 'idle' | 'eat' | 'scared'} | null => {
  if (t < 19.92) return null;
  const spawn = kk(t, 19.92, 20.6, Easing.linear);
  let state = 1, squash = 0;
  // cresce 1 → 2 quando o saldo passa de R$ 1.700 para R$ 1.958 (S07)
  const g = elasticStateTransition(frame, F(27.46), 24, 1, 2, 1.1);
  if (t >= 27.46) { state = g.state; squash = g.squash; }
  // encolhe só quando o saldo é efetivamente pago (S10): 2 → 1 → 0,6
  if (t >= 38.6) { const s1 = elasticStateTransition(frame, F(38.6), 18, 2, 1, 1); state = s1.state; squash = s1.squash; }
  if (t >= 39.56) { const s2 = elasticStateTransition(frame, F(39.56), 18, 1, 0.6, 1); state = s2.state; squash = s2.squash; }
  const disappear = kk(t, 40.7, 41.25, Easing.linear);
  if (t >= 41.3) return null;
  let expression: JurecoExpression = 'mischievous', animation: 'idle' | 'eat' | 'scared' = 'idle';
  if (t >= 20.85 && t < 25.7) { expression = 'hungry'; animation = 'eat'; }
  else if (t >= 25.7 && t < 29.3) expression = 'greedy';
  else if (t >= 29.3 && t < 32.4) expression = 'surprised';
  else if (t >= 32.4 && t < 37.8) { expression = 'scared'; animation = 'scared'; }
  else if (t >= 37.8) expression = 'defeated';
  return {state, squash, spawn, disappear, expression, animation};
};

// ---------- câmera por cena (13.17) ----------
const CAM_KEYS: CameraKey[] = [
  {frame: 0, ...BASE_CAM},
  {frame: F(4.5), x: ZE_X + 120, y: 1090, zoom: 1.32},
  {frame: F(6.29), x: ZE_X + 120, y: 1090, zoom: 1.32},
  {frame: F(15.1), x: 1750, y: 1010, zoom: 1.12},
  {frame: F(19.9), x: 1760, y: 1040, zoom: 1.14},
  {frame: F(20.6), x: 1745, y: 1100, zoom: 1.24},
  {frame: F(25.6), x: 1745, y: 1060, zoom: 1.2},
  {frame: F(26.4), x: 1800, y: 980, zoom: 1.08},
  {frame: F(29.3), x: 1760, y: 1000, zoom: 1.1},
  {frame: F(31.6), x: ZE_X + 40, y: 1180, zoom: 1.5},
  {frame: F(32.4), x: 1700, y: 1040, zoom: 1.12},
  {frame: F(41.29), x: 1720, y: 1020, zoom: 1.12},
  {frame: F(44.5), x: ZE_X + 60, y: 1150, zoom: 1.45},
  {frame: F(46.3), x: ZE_X + 60, y: 1120, zoom: 1.55},
];

const Sala: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const {width} = useVideoConfig();
  const t = frame / FPS;
  const flashback = t >= 6.3 && t < 9.6;
  // calendário: NOV → DEZ (S07) e meses passando a cada parcela (S10)
  const flipTimes = [25.96, 38.14, 39.26, 40.52];
  const months = ['NOV', 'DEZ', 'JAN', 'FEV', 'MAR'];
  let idx = 0;
  let flip = 0;
  flipTimes.forEach((ft, i) => { if (t >= ft + 0.4) idx = i + 1; else if (t >= ft) { idx = i; flip = kk(t, ft, ft + 0.4); } });
  const sala = casaRaizSalaLayers({
    variant: flashback ? 'tarde' : 'dia',
    t,
    tvOn: flashback ? kk(t, 7.56, 7.9) : 1,
    tvScreen: <g><rect x={-260} y={-150} width={520} height={300} fill={PALETTE.azulClaro} /><circle cx={0} cy={-10} r={60} fill={PALETTE.amarelo} /><path d="M-260,120 Q-80,40 60,110 T260,90 L260,150 L-260,150Z" fill={PALETTE.verde} /></g>,
    drawerOpen: kk(t, 32.48, 32.7) - kk(t, 33.0, 33.2),
    calendar: {month: months[idx], nextMonth: months[Math.min(idx + 1, months.length - 1)], flip},
    clock: {h: flashback ? 17 : 9, m: (t * 20) % 60},
  });
  let cam = cameraAt(frame, CAM_KEYS);
  cam = withShake(cam, shake(frame, F(4.76), 14));
  if (flashback) cam = {x: 1750, y: 1000, zoom: 1.08 + kk(t, 6.3, 9.6, Easing.linear) * 0.06};

  // Zé
  const z = zeAt(t);
  const showPhone = z.pose === 'holding_phone' && t < 30;
  const showCard = t >= 32.4 && t < 32.75;
  const zeProps: ZeRaizProps = {
    positionX: ZE_X, positionY: Y, scale: S, expression: z.expression, pose: z.pose,
    animation: flashback && t > 7.7 ? 'jump' : 'idle',
    accessoryState: {glasses: flashback ? 1 : 0},
    held: {right: showPhone ? <Phone /> : showCard ? <CreditCard width={110} /> : undefined},
  };
  if (flashback) zeProps.pose = t > 7.6 ? 'celebrating' : 'holding_phone';
  if (flashback) zeProps.expression = 'excited';

  // cartão voando até a gaveta (S09)
  const hand = getZeRaizAnchors({...zeProps, pose: 'holding_phone'}, frame, FPS).rightHandAnchor;
  const cardK = kk(t, 32.75, 33.0, Easing.inOut(Easing.cubic));
  const drawer = {x: SALA.rack.drawer.x, y: SALA.rack.top + 110};
  const cardFly = t >= 32.75 && t < 33.02 ? (
    <g transform={`translate(${hand.x + (drawer.x - hand.x) * cardK},${hand.y + (drawer.y - hand.y) * cardK - Math.sin(cardK * Math.PI) * 120}) rotate(${cardK * 160}) scale(${1 - cardK * 0.5})`}><CreditCard width={110} /></g>
  ) : null;

  // Jureco
  const j = jurecoAt(frame, t);
  const jProps = j ? {positionX: JU_X, positionY: Y, scale: S, debtState: j.state, squash: j.squash, spawn: j.spawn, disappear: j.disappear, expression: j.expression, animation: j.animation} : null;
  const mouth = jProps ? getJurecoAnchors(jProps).mouthAnchor : {x: JU_X, y: Y - 150};
  // símbolos de % voando para a boca (S06: alimentação simbólica dos juros)
  const percents = [21.08, 21.6, 22.3, 22.84, 23.5].map((st, i) => {
    const k = kk(t, st, st + 0.55, Easing.in(Easing.quad));
    if (k <= 0 || k >= 1) return null;
    const sx = 1300 + i * 90, sy = 520 + (i % 2) * 80;
    return <text key={i} x={sx + (mouth.x - sx) * k} y={sy + (mouth.y - sy) * k - Math.sin(k * Math.PI) * 90} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={90 * (1 - k * 0.5)} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={7} paintOrder="stroke">%</text>;
  });

  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        <ZeRaiz {...zeProps} />
        {cardFly}
        {jProps ? <Jureco {...jProps} /> : null}
        <g transform={`translate(${JU_X},${Y - 120})`}>
          <ImpactRing progress={kk(t, 19.92, 20.5, Easing.linear)} radius={260} />
          <ImpactRing progress={kk(t, 27.46, 28.1, Easing.linear)} radius={360} />
        </g>
        {percents}
        <g transform={`translate(${JU_X},${Y - 150})`}><CoinBurst progress={kk(t, 40.75, 41.6, Easing.linear)} /></g>
        {flashback ? <g transform={`translate(${SALA.tv.x},${SALA.tv.y})`}><SparkleBurst progress={kk(t, 7.56, 8.6, Easing.linear)} radius={330} /></g> : null}
      </g>
    ),
  };

  // camada 08: informações na tela (presas à tela, dentro da área segura)
  const cx = width / 2;
  const ov = (
    <g>
      {/* S01 */}
      {t < 6.3 ? (
        <g transform={`translate(${cx},330)`}>
          <g opacity={1 - kk(t, 3.0, 3.15)}><Badge text="Pagamento realizado" tone="progresso" appear={kk(t, 0.38, 0.6)} /></g>
          <Badge text={`${formatBRL(V.pagamentoMinimo, {decimals: false})} de ${formatBRL(V.precoTv, {decimals: false})}`} tone="atencao" appear={kk(t, 3.08, 3.3)} />
          <g transform="translate(0,150)"><AnimatedCounter frame={frame} value={V.saldoApos1Mes} previousValue={V.saldoRotativo} startFrame={F(4.76)} duration={30} tone="alerta" arrow size={84} /></g>
        </g>
      ) : null}
      {/* S02 */}
      {flashback ? <g transform={`translate(${cx},300) scale(${kk(t, 7.56, 7.8)})`}><Notification title="Compra aprovada" body={`TV · ${formatBRL(V.precoTv)}`} /></g> : null}
      {/* S04: a conta */}
      {t >= 15.1 && t < 19.0 ? (
        <g transform={`translate(${cx},300)`} fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} textAnchor="middle" stroke={PALETTE.branco} strokeWidth={10} paintOrder="stroke">
          <text y={0} fontSize={80} fill={PALETTE.azulEscuro} opacity={kk(t, 15.3, 15.5)}>{formatBRL(V.precoTv)}</text>
          <text y={95} fontSize={70} fill={PALETTE.verde} opacity={kk(t, 15.52, 15.72)}>− {formatBRL(V.pagamentoMinimo)} ✓</text>
          <text y={200} fontSize={84} fill={PALETTE.vermelho} opacity={kk(t, 16.74, 16.94)}>= {formatBRL(V.saldoRotativo)}</text>
          <g transform="translate(0,300) scale(0.9)" strokeWidth={0}><Badge text="ROTATIVO" tone="alerta" appear={kk(t, 18.28, 18.5)} /></g>
        </g>
      ) : null}
      {/* S06 */}
      {t >= 20.85 && t < 25.7 ? (
        <g>
          <g transform={`translate(${cx},330)`}><Badge text={`+${Math.floor(data.taxas.rotativoAnualBcbOut2026 / 100) * 100}% ao ano`} tone="alerta" appear={kk(t, 22.84, 23.1)} size={52} /></g>
          <SourceNote text={data.textos.fonteTaxa} width={width} y={1460} appear={kk(t, 24.7, 25.0)} />
        </g>
      ) : null}
      {/* S07 */}
      {t >= 25.7 && t < 29.3 ? (
        <g>
          <g transform={`translate(${cx},330)`}><DebtMeter frame={frame} value={V.saldoApos1Mes} previousValue={V.saldoRotativo} max={V.tetoLegalSaldo} startFrame={F(26.78)} duration={F(1.4)} /></g>
          <SourceNote text={data.textos.premissaSimulacao} width={width} y={1460} appear={kk(t, 28.2, 28.5)} />
        </g>
      ) : null}
      {/* S09 */}
      {t >= 32.4 && t < 37.8 ? (
        <g transform={`translate(${cx},290) scale(0.82)`}>
          <Badge text="Cartão guardado" tone="progresso" appear={kk(t, 33.06, 33.3)} />
          <g transform="translate(0,110)"><Badge text="Saldo parcelado" tone="progresso" appear={kk(t, 34.6, 34.85)} /></g>
          <g transform="translate(0,220)"><Badge text="Novas compras: 0" tone="progresso" appear={kk(t, 36.74, 37.0)} /></g>
        </g>
      ) : null}
      {t >= 33.7 && t < 36.2 ? (
        <g transform={`translate(${cx},${830}) scale(${0.46 * (kk(t, 33.7, 33.95) - kk(t, 35.95, 36.2))})`}>
          <PhoneCloseUp><InstallmentScreen balance={V.saldoApos1Mes} accepted={kk(t, 34.36, 34.4)} /></PhoneCloseUp>
        </g>
      ) : null}
      {/* S10 */}
      {t >= 37.8 && t < 41.3 ? (
        <g transform={`translate(${cx},340)`}>
          <ProgressBar progress={kk(t, 38.14, 38.6) / 3 + kk(t, 39.26, 39.6) / 3 + kk(t, 40.52, 40.8) / 3} label="Parcelas pagas" width={600} />
          <g transform="translate(0,140)"><Badge text="Dívida quitada" tone="progresso" appear={kk(t, 40.85, 41.1)} /></g>
        </g>
      ) : null}
    </g>
  );

  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={BASE_CAM} layers={[...sala.background, world, ...sala.foreground, {id: 'informacoes', screenSpace: true, node: ov}]} />
      {flashback ? <AbsoluteFill style={{backgroundColor: PALETTE.laranja, opacity: 0.08}} /> : null}
    </AbsoluteFill>
  );
};

// S03 — fatura no celular (ambiente digital)
const FaturaScene: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        <g transform={`translate(${width / 2},${height * 0.4}) scale(${0.98 + kk(t, 9.6, 15.1, Easing.linear) * 0.14})`}>
          <PhoneCloseUp>
            <InvoiceScreen total={V.precoTv} minimum={V.pagamentoMinimo} highlightMinimum={kk(t, 10.82, 11.2)} pressMinimum={kk(t, 13.98, 14.1) - kk(t, 14.25, 14.45)} />
          </PhoneCloseUp>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// S11 — a lição (ambiente digital)
const LicaoScene: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        <g transform={`translate(${width / 2},560)`}>
          <g transform={`scale(${0.9 + kk(t, 41.3, 41.7) * 0.1})`}><CreditCard width={560} /></g>
          <g transform="translate(0,260)"><Badge text="CARTÃO" tone="progresso" appear={kk(t, 41.84, 42.1)} size={54} /></g>
        </g>
        <g transform={`translate(${width / 2},1030)`} opacity={kk(t, 43.2, 43.4)}>
          <Button y={0} label="PAGAR MÍNIMO" sub={formatBRL(V.pagamentoMinimo)} variant="primary" />
          <g transform="translate(0,150)"><Badge text="SÓ O MÍNIMO" tone="alerta" appear={kk(t, 43.46, 43.7)} size={54} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const PaymentFlash: React.FC<{offset: number}> = ({offset}) => {
  // S04 começa com o "Pagamento realizado" do mínimo (15,10–15,30 s), ponte entre o celular e a sala
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro, opacity: 1 - kk(t, 15.3, 15.45)}}>
      <svg width={width} height={height}>
        <g transform={`translate(${width / 2},${height * 0.4}) scale(1.12)`}><PhoneCloseUp><PaymentDoneScreen paid={V.pagamentoMinimo} of={V.precoTv} partialReveal={1} /></PhoneCloseUp></g>
      </svg>
    </AbsoluteFill>
  );
};

export const EP001: React.FC = () => {
  const frame = useCurrentFrame();
  const s3 = scene('S03_fatura_minimo'), s11 = scene('S11_licao');
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP001/EP001_narracao_v01.mp3')} />
      <Sequence from={0} durationInFrames={F(6.3)} layout="none"><Sala offset={0} /></Sequence>
      <Sequence from={F(6.3)} durationInFrames={F(9.6) - F(6.3)} layout="none"><SlideIn frame={frame - F(6.3)} from="left"><Sala offset={F(6.3)} /></SlideIn></Sequence>
      <Sequence from={F(s3.start)} durationInFrames={F(s3.end) - F(s3.start)} layout="none"><FaturaScene offset={F(s3.start)} /><Flash frame={frame} at={F(s3.start)} /></Sequence>
      <Sequence from={F(15.1)} durationInFrames={F(s11.start) - F(15.1)} layout="none"><Sala offset={F(15.1)} /></Sequence>
      <Sequence from={F(15.1)} durationInFrames={F(15.5) - F(15.1)} layout="none"><PaymentFlash offset={F(15.1)} /></Sequence>
      <Sequence from={F(s11.start)} durationInFrames={F(s11.end) - F(s11.start)} layout="none"><LicaoScene offset={F(s11.start)} /><Flash frame={frame} at={F(s11.start)} /></Sequence>
      <Sequence from={F(s11.end)} durationInFrames={F(END_CARD_AT) - F(s11.end)} layout="none"><Sala offset={F(s11.end)} /></Sequence>
      <Sequence from={F(END_CARD_AT)} durationInFrames={EP001_FRAMES - F(END_CARD_AT)}><EndCard /></Sequence>
      <Sequence from={0} durationInFrames={F(END_CARD_AT)} layout="none"><WordCaption tokens={TOKENS} /></Sequence>
      {/* efeitos sonoros (12.22): sincronizados às ações, abaixo da voz */}
      <SoundCue sfx="notification" at={F(0.38)} db={-14} />
      <SoundCue sfx="pop" at={F(3.08)} db={-12} />
      <SoundCue sfx="boing" at={F(4.76)} db={-12} />
      <SoundCue sfx="whoosh" at={F(6.3)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(7.56)} db={-12} />
      <SoundCue sfx="notification" at={F(9.82)} db={-14} />
      <SoundCue sfx="tick" at={F(13.98)} db={-8} />
      <SoundCue sfx="paymentApproved" at={F(15.3)} db={-14} />
      <SoundCue sfx="whoosh" at={F(18.28)} db={-14} />
      <SoundCue sfx="jurecoSpawn" at={F(19.92)} db={-10} />
      <SoundCue sfx="jurecoEat" at={F(21.6)} db={-12} />
      <SoundCue sfx="jurecoEat" at={F(22.84)} db={-12} />
      <SoundCue sfx="jurecoEat" at={F(24.0)} db={-14} />
      <SoundCue sfx="whoosh" at={F(25.96)} db={-16} />
      <SoundCue sfx="jurecoGrow" at={F(27.46)} db={-12} />
      <SoundCue sfx="drawerClick" at={F(32.5)} db={-12} />
      <SoundCue sfx="drawerClick" at={F(33.06)} db={-10} />
      <SoundCue sfx="paymentApproved" at={F(34.36)} db={-14} />
      <SoundCue sfx="stamp" at={F(36.74)} db={-12} />
      <SoundCue sfx="jurecoShrink" at={F(38.6)} db={-12} />
      <SoundCue sfx="jurecoShrink" at={F(39.56)} db={-12} />
      <SoundCue sfx="jurecoDisappear" at={F(40.7)} db={-10} />
      <SoundCue sfx="coin" at={F(40.85)} db={-14} />
      <SoundCue sfx="pop" at={F(41.84)} db={-12} />
      <SoundCue sfx="boing" at={F(43.46)} db={-14} />
    </AbsoluteFill>
  );
};
