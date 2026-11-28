// EP003 — "O 13º do Zé" (série "As Aventuras de Zé Raiz"). Formato de monetização: > 1 minuto.
// Linha do tempo = narração real (EP003_narracao_v01, 61,15 s) + ~1 s de tela final.
// Sem valores em reais; a divisão 50/30/20 é um exemplo (financial_data.json).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {cameraAt, shake, withShake, type CameraKey} from '../../camera/moves';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {ZeRaiz, type ZeExpression, type ZePose, type ZeRaizProps} from '../../characters/ZeRaiz';
import {SrJuros} from '../../characters/SrJuros';
import {Phone} from '../../props/Phone';
import {Banknote} from '../../props/Money';
import {Bill} from '../../props/Bill';
import {Envelope, ShoppingBag} from '../../props/Envelope';
import {PiggyBank} from '../../props/LoanProps';
import {Badge, SourceNote} from '../../graphics/Financial';
import {ImpactRing, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import episode from '../../../episodes/EP003/episode.json';
import data from '../../../episodes/EP003/financial_data.json';
import rawWords from '../../../episodes/EP003/EP003_words.json';

const FPS = 30;
export const EP003_FRAMES = episode.durationInFrames;
const D = data.divisaoExemplo;
const F = (s: number) => Math.round(s * FPS);
const scene = (id: string) => episode.scenes.find((x) => x.sceneId === id)!;
const END_CARD_AT = scene('S09_encerramento').endCardAt as number;
const TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: episode.subtitles.corrections, keywords: episode.subtitles.keywords});

const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const ZE_X = 1560;
const Y = SALA.characterY;
const S = SALA.characterScale;
const PIG = {x: 1980, y: Y - 84};
const BASE_CAM: CameraState = {x: 1760, y: 1010, zoom: 1.12};
const ENV_COLORS = [PALETTE.laranja, PALETTE.verde, PALETTE.azulClaro];

const zeAt = (t: number): {expression: ZeExpression; pose: ZePose} => {
  if (t < 4.6) return {expression: 'happy', pose: 'holding_phone'};
  if (t < 7.4) return {expression: 'confident', pose: 'arms_crossed'};
  // flashback (ano passado)
  if (t < 13.4) return {expression: 'excited', pose: 'celebrating'};
  if (t < 15.3) return {expression: 'surprised', pose: 'standing'};
  if (t < 16.9) return {expression: 'worried', pose: 'checking_pockets'};
  if (t < 19.24) return {expression: 'thinking', pose: 'thinking'};
  if (t < 33.0) return {expression: 'determined', pose: 'hands_on_hips'};
  if (t < 41.56) return {expression: 'happy', pose: 'presenting'};
  if (t < 46.3) return {expression: 'confident', pose: 'holding_phone'};
  if (t < 47.48) return {expression: 'laughing', pose: 'holding_phone'};
  if (t < 50.7) return {expression: 'confident', pose: 'hands_on_hips'};
  if (t < 56.18) return {expression: 'laughing', pose: 'celebrating'};
  return {expression: 'happy', pose: 'thumbs_up'};
};

const CAM_KEYS: CameraKey[] = [
  {frame: 0, x: ZE_X + 40, y: 1100, zoom: 1.4},
  {frame: F(4.6), x: ZE_X + 40, y: 1120, zoom: 1.5},
  {frame: F(7.4), ...BASE_CAM},
  {frame: F(13.4), x: 1760, y: 980, zoom: 1.05},
  {frame: F(16.9), x: ZE_X + 40, y: 1120, zoom: 1.45},
  {frame: F(30.94), ...BASE_CAM},
  {frame: F(41.56), x: ZE_X + 60, y: 1110, zoom: 1.35},
  {frame: F(47.48), ...BASE_CAM},
  {frame: F(56.18), x: ZE_X + 40, y: 1110, zoom: 1.4},
  {frame: F(58.5), x: ZE_X + 40, y: 1130, zoom: 1.5},
];

// calendário: NOV; no flashback vira para JAN (13,8 s); no presente, DEZ → JAN (47,5–47,9 s)
const calendarAt = (t: number) => {
  if (t >= 7.4 && t < 16.9) return t < 13.8 ? {month: 'NOV', nextMonth: 'JAN', flip: 0} : {month: 'NOV', nextMonth: 'JAN', flip: kk(t, 13.8, 14.1)};
  if (t < 47.48) return {month: 'NOV', nextMonth: 'DEZ', flip: 0};
  if (t < 47.7) return {month: 'NOV', nextMonth: 'DEZ', flip: kk(t, 47.48, 47.68)};
  return {month: 'DEZ', nextMonth: 'JAN', flip: kk(t, 47.7, 47.9)};
};

// contas que caem do alto (flashback e janeiro)
const FallingBills: React.FC<{t: number; at: number; paidAt?: number}> = ({t, at, paidAt}) => {
  const titles = ['IPVA', 'IPTU', 'ESCOLA'];
  return (
    <g>
      {titles.map((title, i) => {
        const k = kk(t, at + i * 0.18, at + 0.55 + i * 0.18, Easing.out(Easing.bounce));
        if (k <= 0) return null;
        const x = [1340, 1930, 2160][i], y = lerp(200, 1160 + (i % 2) * 40, k);
        const paid = paidAt !== undefined ? kk(t, paidAt + i * 0.22, paidAt + 0.2 + i * 0.22) : 0;
        return (
          <g key={title} transform={`translate(${x},${y}) rotate(${(i - 1) * 8})`}>
            <Bill title={title} width={170} />
            {paid > 0 ? (
              <g transform={`scale(${paid}) rotate(-14)`}>
                <rect x={-80} y={-34} width={160} height={68} rx={10} fill="none" stroke={PALETTE.verde} strokeWidth={8} />
                <text y={16} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={44} fill={PALETTE.verde}>PAGO</text>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

const Sala: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const {width} = useVideoConfig();
  const t = frame / FPS;
  const flashback = t >= 7.4 && t < 16.9;
  const sala = casaRaizSalaLayers({
    variant: flashback ? 'tarde' : 'dia', t, tvOn: 1,
    tvScreen: <g><rect x={-260} y={-150} width={520} height={300} fill={PALETTE.azulClaro} /><circle cx={0} cy={-10} r={60} fill={PALETTE.amarelo} /><path d="M-260,120 Q-80,40 60,110 T260,90 L260,150 L-260,150Z" fill={PALETTE.verde} /></g>,
    drawerOpen: 0, calendar: calendarAt(t), clock: {h: flashback ? 17 : 10, m: (t * 20) % 60},
  });
  let cam = cameraAt(frame, CAM_KEYS);
  cam = withShake(cam, shake(frame, F(14.5), 12));

  const z = zeAt(t);
  const zeProps: ZeRaizProps = {
    positionX: ZE_X, positionY: Y, scale: S, expression: z.expression, pose: z.pose,
    animation: flashback && t < 13.4 ? 'jump' : t >= 51.7 && t < 56.18 ? 'jump' : 'idle',
    accessoryState: {glasses: 0},
    held: {right: z.pose === 'holding_phone' ? <Phone /> : undefined},
  };

  // S02: compras do ano passado saindo voando (presente, promoção, roupa nova)
  const buys = [{at: 10.88, tag: 'PRESENTE', c: PALETTE.vermelho}, {at: 11.62, tag: '-50%', c: PALETTE.laranja}, {at: 12.36, tag: 'NOVO', c: PALETTE.azulClaro}];
  const bags = flashback ? buys.map((b, i) => {
    const k = kk(t, b.at, b.at + 0.4, Easing.out(Easing.back(1.6)));
    if (k <= 0) return null;
    return <g key={i} transform={`translate(${ZE_X - 320 + i * 320},${Y - 120 - (i === 1 ? 40 : 0)}) scale(${k})`}><ShoppingBag width={150} color={b.c} tag={b.tag} /></g>;
  }) : null;
  // dinheiro sumindo do cofrinho (ano passado)
  const flyNotes = flashback ? [9.18, 9.5, 9.82].map((st, i) => {
    const k = kk(t, st, st + 0.8, Easing.in(Easing.quad));
    if (k <= 0 || k >= 1) return null;
    return <g key={i} transform={`translate(${PIG.x + (i - 1) * 60 + k * 300},${PIG.y - 150 - k * 700}) rotate(${k * 200})`} opacity={1 - k}><Banknote width={120} /></g>;
  }) : null;

  // S05: o 13º se divide em 3 envelopes (50/30/20, exemplo)
  const envTimes = [33.08, 35.96, 38.6];
  const envLabels = ['Contas de janeiro', 'Reserva', 'Festas'];
  const envPct = [`${D.contasJaneiro}%`, `${D.reserva}%`, `${D.festas}%`];
  const envelopes = t >= 31.0 && t < 41.56 ? envTimes.map((st, i) => {
    const k = kk(t, st, st + 0.45, Easing.out(Easing.back(1.4)));
    if (k <= 0) return null;
    // o envelope da reserva entra no cofrinho
    const toPig = i === 1 ? kk(t, 37.8, 38.4, Easing.inOut(Easing.cubic)) : 0;
    const x0 = 1480 + i * 280, y0 = Y - 980;
    const x = lerp(x0, PIG.x, toPig), y = lerp(y0, PIG.y - 120, toPig) - Math.sin(toPig * Math.PI) * 160;
    return (
      <g key={i} transform={`translate(${x},${y}) scale(${k * (1 - toPig * 0.8)})`} opacity={i === 1 && t > 38.4 ? 0 : 1}>
        <Envelope label={envLabels[i]} pct={envPct[i]} color={ENV_COLORS[i]} width={250} />
      </g>
    );
  }) : null;
  const pigBounce = Math.max(0, 1 - Math.abs(t - 38.4) * 6);

  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        <g transform={`translate(${PIG.x},${PIG.y})`}><PiggyBank width={190} fill={flashback ? 0.1 : t >= 38.4 ? 0.7 : 0.4} bounce={pigBounce} /></g>
        <ZeRaiz {...zeProps} />
        {bags}
        {flyNotes}
        {envelopes}
        {flashback ? <FallingBills t={t} at={14.48} /> : null}
        {t >= 47.48 && t < 56.18 ? <FallingBills t={t} at={48.48} paidAt={50.76} /> : null}
        <g transform={`translate(${PIG.x},${PIG.y - 120})`}><ImpactRing progress={kk(t, 38.4, 39.0, Easing.linear)} radius={260} color={PALETTE.verde} /></g>
        {t >= 51.2 && t < 53 ? <g transform={`translate(${ZE_X},${Y - 700})`}><SparkleBurst progress={kk(t, 51.2, 52.4, Easing.linear)} radius={360} /></g> : null}
      </g>
    ),
  };

  // S06: notificação do Sr. Juros (com o rosto dele), arrastada para fora
  const notifIn = kk(t, 42.0, 42.3, Easing.out(Easing.back(1.4)));
  const swipe = kk(t, 46.36, 46.8, Easing.in(Easing.cubic));
  const cx = width / 2;
  const notif = t >= 42.0 && t < 47.0 ? (
    <g transform={`translate(${cx + swipe * 1100},${330}) scale(${notifIn})`}>
      <rect x={-300} y={-90} width={600} height={180} rx={36} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
      <clipPath id="avatar-sr-juros"><circle cx={-215} cy={0} r={62} /></clipPath>
      <circle cx={-215} cy={0} r={62} fill={PALETTE.roxo} stroke={PALETTE.preto} strokeWidth={5} />
      <g clipPath="url(#avatar-sr-juros)"><SrJuros positionX={-215} positionY={190} scale={0.3} facing={1} expression={t > 46.2 ? 'frustracao' : 'persuasao'} animation="none" shadow={false} /></g>
      <text x={-130} y={-22} fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={34} fill={PALETTE.azulEscuro}>Sr. Juros</text>
      <text x={-130} y={28} fontFamily={fontFamily(FONTS.numeros)} fontWeight={800} fontSize={32} fill={PALETTE.azulEscuro}>Presente de Natal em 10×!</text>
    </g>
  ) : null;

  const ov = (
    <g>
      {t < 4.6 ? <g transform={`translate(${cx},330)`}><Badge text="13º salário depositado" tone="progresso" appear={kk(t, 1.5, 1.75)} size={50} /></g> : null}
      {flashback ? <g transform={`translate(${cx},300)`}><Badge text="Ano passado" tone="neutro" appear={kk(t, 7.5, 7.75)} size={50} /></g> : null}
      {flashback && t >= 15.3 ? <g transform={`translate(${cx},420)`}><Badge text="Sem dinheiro para pagar" tone="alerta" appear={kk(t, 15.34, 15.55)} /></g> : null}
      {t >= 31.0 && t < 41.56 ? <SourceNote text="Divisão de exemplo, não é regra" width={width} y={1460} appear={kk(t, 33.3, 33.6)} /> : null}
      {notif}
      {t >= 47.48 && t < 52.74 ? <g transform={`translate(${cx},330)`}><Badge text="Pago à vista" tone="progresso" appear={kk(t, 51.46, 51.7)} size={54} /></g> : null}
    </g>
  );

  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={BASE_CAM} layers={[...sala.background, world, ...sala.foreground, {id: 'informacoes', screenSpace: true, node: ov}]} />
      {flashback ? <AbsoluteFill style={{backgroundColor: '#C08A4A', opacity: 0.14, mixBlendMode: 'multiply'}} /> : null}
    </AbsoluteFill>
  );
};

// S04 — as duas parcelas do 13º (ambiente digital)
const ParcelasScene: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const T = fontFamily(FONTS.titulo), N = fontFamily(FONTS.numeros);
  const h1 = 440 * kk(t, 21.66, 22.1);
  const h2full = 440 * kk(t, 23.8, 24.2);
  const h2 = h2full * (1 - 0.28 * kk(t, 26.3, 26.9));
  const base = 1100;
  const chips = ['INSS', 'descontos'].map((c, i) => {
    const k = kk(t, 28.16 + i * 0.5, 28.9 + i * 0.5, Easing.out(Easing.cubic));
    if (k <= 0) return null;
    return (
      <g key={c} transform={`translate(${cx + 200},${base - h2full - 30 - k * (60 + i * 80)})`} opacity={Math.min(1, k * 3)}>
        <rect x={-110} y={-36} width={220} height={72} rx={36} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={5} />
        <text y={13} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={36} fill={PALETTE.branco}>− {c}</text>
      </g>
    );
  });
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        <text x={cx} y={300} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={78} fill={PALETTE.azulEscuro} opacity={kk(t, 19.38, 19.7)}>O 13º vem em</text>
        <text x={cx} y={390} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={78} fill={PALETTE.verde} stroke={PALETTE.branco} strokeWidth={8} paintOrder="stroke" opacity={kk(t, 20.48, 20.8)}>2 partes</text>
        {/* 1ª parcela */}
        <rect x={cx - 330} y={base - h1} width={260} height={h1} rx={18} fill={PALETTE.verde} stroke={PALETTE.preto} strokeWidth={6} opacity={h1 > 2 ? 1 : 0} />
        <text x={cx - 200} y={base + 70} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={46} fill={PALETTE.azulEscuro} opacity={kk(t, 21.66, 21.9)}>1ª parcela</text>
        <text x={cx - 200} y={base + 130} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={46} fill={PALETTE.azulEscuro} opacity={kk(t, 22.52, 22.75)}>até 30/11</text>
        {/* 2ª parcela */}
        <rect x={cx + 70} y={base - h2} width={260} height={h2} rx={18} fill={PALETTE.amarelo} stroke={PALETTE.preto} strokeWidth={6} opacity={h2 > 2 ? 1 : 0} />
        <text x={cx + 200} y={base + 70} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={46} fill={PALETTE.azulEscuro} opacity={kk(t, 23.8, 24.0)}>2ª parcela</text>
        <text x={cx + 200} y={base + 130} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={46} fill={PALETTE.azulEscuro} opacity={kk(t, 24.8, 25.0)}>até 20/12</text>
        <text x={cx + 200} y={base - h2 - 30} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={48} fill={PALETTE.vermelho} stroke={PALETTE.branco} strokeWidth={8} paintOrder="stroke" opacity={kk(t, 26.36, 26.6)}>menor</text>
        {chips}
      </svg>
    </AbsoluteFill>
  );
};

// S08 — dinheiro com destino (ambiente digital)
const DestinoScene: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const T = fontFamily(FONTS.titulo);
  const labels = ['Contas de janeiro', 'Reserva', 'Festas'];
  const pct = [`${D.contasJaneiro}%`, `${D.reserva}%`, `${D.festas}%`];
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        <g opacity={1 - kk(t, 54.5, 54.7)}>
          <text x={cx} y={420} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={70} fill={PALETTE.azulEscuro} opacity={kk(t, 52.74, 53.0)}>13º não é</text>
          <text x={cx} y={520} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={80} fill={PALETTE.vermelho} stroke={PALETTE.branco} strokeWidth={8} paintOrder="stroke" opacity={kk(t, 53.6, 53.85)} textDecoration="line-through">dinheiro sobrando</text>
        </g>
        <g opacity={kk(t, 54.7, 54.95)}>
          <text x={cx} y={420} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={70} fill={PALETTE.azulEscuro}>É dinheiro</text>
          <text x={cx} y={520} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={88} fill={PALETTE.verde} stroke={PALETTE.branco} strokeWidth={8} paintOrder="stroke" opacity={kk(t, 55.4, 55.65)}>com destino</text>
        </g>
        {labels.map((l, i) => (
          <g key={l} transform={`translate(${cx},${700 + i * 215}) scale(${0.82 * kk(t, 54.78 + i * 0.15, 55.1 + i * 0.15, Easing.out(Easing.back(1.5)))})`}>
            <Envelope label={l} pct={pct[i]} color={ENV_COLORS[i]} width={300} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const EP003: React.FC = () => {
  const frame = useCurrentFrame();
  const s = (id: string) => ({from: F(scene(id).start), to: F(scene(id).end)});
  const fb = s('S02_ano_passado'), par = s('S04_duas_parcelas'), des = s('S08_destino');
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP003/EP003_narracao_v01.mp3')} />
      <Sequence from={0} durationInFrames={par.from} layout="none"><Sala offset={0} /></Sequence>
      <Sequence from={fb.from} durationInFrames={8} layout="none"><Flash frame={frame} at={fb.from} /></Sequence>
      <Sequence from={fb.to} durationInFrames={8} layout="none"><Flash frame={frame} at={fb.to} /></Sequence>
      <Sequence from={par.from} durationInFrames={par.to - par.from} layout="none"><ParcelasScene offset={par.from} /><Flash frame={frame} at={par.from} /></Sequence>
      <Sequence from={par.to} durationInFrames={des.from - par.to} layout="none"><Sala offset={par.to} /></Sequence>
      <Sequence from={des.from} durationInFrames={des.to - des.from} layout="none"><DestinoScene offset={des.from} /><Flash frame={frame} at={des.from} /></Sequence>
      <Sequence from={des.to} durationInFrames={F(END_CARD_AT) - des.to} layout="none"><Sala offset={des.to} /></Sequence>
      <Sequence from={F(END_CARD_AT)} durationInFrames={EP003_FRAMES - F(END_CARD_AT)}><EndCard /></Sequence>
      <Sequence from={0} durationInFrames={F(END_CARD_AT)} layout="none"><WordCaption tokens={TOKENS} /></Sequence>
      <SoundCue sfx="notification" at={F(1.5)} db={-12} />
      <SoundCue sfx="pop" at={F(4.8)} db={-14} />
      <SoundCue sfx="whoosh" at={F(7.4)} db={-14} />
      <SoundCue sfx="coin" at={F(9.2)} db={-16} />
      <SoundCue sfx="pop" at={F(10.88)} db={-14} />
      <SoundCue sfx="pop" at={F(11.62)} db={-14} />
      <SoundCue sfx="pop" at={F(12.36)} db={-14} />
      <SoundCue sfx="whoosh" at={F(13.8)} db={-16} />
      <SoundCue sfx="stamp" at={F(14.6)} db={-12} />
      <SoundCue sfx="boing" at={F(15.34)} db={-14} />
      <SoundCue sfx="whoosh" at={F(19.24)} db={-14} />
      <SoundCue sfx="pop" at={F(21.66)} db={-14} />
      <SoundCue sfx="pop" at={F(23.8)} db={-14} />
      <SoundCue sfx="jurecoShrink" at={F(26.3)} db={-16} />
      <SoundCue sfx="whoosh" at={F(28.2)} db={-16} />
      <SoundCue sfx="pop" at={F(33.08)} db={-12} />
      <SoundCue sfx="pop" at={F(35.96)} db={-12} />
      <SoundCue sfx="coin" at={F(38.4)} db={-12} />
      <SoundCue sfx="pop" at={F(38.6)} db={-12} />
      <SoundCue sfx="notification" at={F(42.0)} db={-12} />
      <SoundCue sfx="whoosh" at={F(46.36)} db={-12} />
      <SoundCue sfx="srJurosSad" at={F(46.6)} db={-16} />
      <SoundCue sfx="whoosh" at={F(47.5)} db={-16} />
      <SoundCue sfx="stamp" at={F(48.6)} db={-14} />
      <SoundCue sfx="stamp" at={F(50.76)} db={-12} />
      <SoundCue sfx="stamp" at={F(50.98)} db={-12} />
      <SoundCue sfx="stamp" at={F(51.2)} db={-12} />
      <SoundCue sfx="paymentApproved" at={F(51.5)} db={-14} />
      <SoundCue sfx="whoosh" at={F(52.74)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(55.4)} db={-14} />
    </AbsoluteFill>
  );
};
