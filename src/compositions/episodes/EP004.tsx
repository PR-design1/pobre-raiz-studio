// EP004 — "O limite que não era do Zé" (série "As Armadilhas de Sr. Juros"). Formato > 1 minuto.
// Linha do tempo = narração real (EP004_narracao_v01, 71,24 s). Valores fictícios; taxa = teto regulatório.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {cameraAt, type CameraKey} from '../../camera/moves';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {bancoEscritorioLayers, BANCO} from '../../backgrounds/banco_escritorio/BancoEscritorio';
import {estudioFinanceiroLayers} from '../../backgrounds/estudio_financeiro/EstudioFinanceiro';
import {BalanceScreen, Button, PhoneCloseUp} from '../../backgrounds/ambiente_digital/BankApp';
import {ZeRaiz, type ZeExpression, type ZePose} from '../../characters/ZeRaiz';
import {SrJuros, type SrJurosExpression, type SrJurosPose} from '../../characters/SrJuros';
import {Phone} from '../../props/Phone';
import {Badge, SourceNote} from '../../graphics/Financial';
import {SparkleBurst} from '../../effects/Effects';
import {ThoughtBubble, SneakerStore} from '../../effects/ThoughtBubble';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {formatBRL} from '../../utils/money';
import episode from '../../../episodes/EP004/episode.json';
import data from '../../../episodes/EP004/financial_data.json';
import rawWords from '../../../episodes/EP004/EP004_words.json';

const FPS = 30;
export const EP004_FRAMES = episode.durationInFrames;
const V = data.valores;
const F = (s: number) => Math.round(s * FPS);
const scene = (id: string) => episode.scenes.find((x) => x.sceneId === id)!;
const END_CARD_AT = scene('S09_encerramento').endCardAt as number;

// "era um" (reconhecimento) → "eram" (texto do roteiro)
const words: WordStamp[] = [];
(rawWords as WordStamp[]).forEach((w, i, arr) => {
  if (w.w === 'era' && arr[i + 1]?.w === 'um' && arr[i + 2]?.w === 'do') { words.push({...w, w: 'eram', end: arr[i + 1].end}); return; }
  if (w.w === 'um' && arr[i - 1]?.w === 'era' && arr[i + 1]?.w === 'do') return;
  words.push({...w});
});
const TOKENS = buildCaptionTokens(words, {corrections: episode.subtitles.corrections, keywords: episode.subtitles.keywords});

const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);

const ZE_X = 1560;
const Y = SALA.characterY;
const S = SALA.characterScale;
const SALA_CAM: CameraState = {x: 1700, y: 1010, zoom: 1.12};
const tvScreen = <g><rect x={-260} y={-150} width={520} height={300} fill={PALETTE.azulClaro} /><circle cx={0} cy={-10} r={60} fill={PALETTE.amarelo} /><path d="M-260,120 Q-80,40 60,110 T260,90 L260,150 L-260,150Z" fill={PALETTE.verde} /></g>;

// ---------- celular grande na tela (ambiente digital) ----------
const AppScene: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const s1 = t < 4.96;
  const lesson = t >= 61.2;
  if (lesson) {
    return (
      <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
        <svg width={width} height={height}>
          <g transform={`translate(${cx},560) scale(${kk(t, 61.2, 61.5, Easing.out(Easing.back(1.5)))})`}>
            <rect x={-420} y={-170} width={840} height={340} rx={36} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
            <text y={-60} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={64} fill={PALETTE.azulEscuro}>Cheque especial</text>
            <text y={50} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={60} fill={PALETTE.vermelho} opacity={kk(t, 62.14, 62.4)}>não é dinheiro seu</text>
          </g>
          <g transform={`translate(${cx},900)`}><Badge text="É dinheiro emprestado" tone="alerta" appear={kk(t, 63.44, 63.7)} size={58} /></g>
          <g transform={`translate(${cx},1040)`}><Badge text="e caro" tone="alerta" appear={kk(t, 64.78, 65.0)} size={58} /></g>
        </svg>
      </AbsoluteFill>
    );
  }
  // S01: saldo disponível brilhando · S03: o saldo se divide em saldo próprio + limite
  const split = kk(t, 10.54, 11.2);
  const showGauge = t >= 13.7;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        {!showGauge ? (
          <g transform={`translate(${cx},${height * 0.42}) scale(${s1 ? 0.98 + kk(t, 0, 4.9, Easing.linear) * 0.1 : 1.04})`}>
            <PhoneCloseUp>
              <BalanceScreen available={V.saldoDisponivel} own={V.saldoProprio} limit={V.limiteChequeEspecial} split={s1 ? 0 : split} glow={s1 ? kk(t, 2.0, 2.4) * (0.6 + 0.4 * Math.sin(t * 8)) : 0} />
            </PhoneCloseUp>
          </g>
        ) : (
          <Gauge t={t} cx={cx} />
        )}
        {s1 ? <g transform={`translate(${cx},${height * 0.42 - 260})`}><SparkleBurst progress={kk(t, 3.44, 4.6, Easing.linear)} radius={330} /></g> : null}
        {!s1 && !showGauge ? <g transform={`translate(${cx},150)`}><Badge text="Cheque especial" tone="alerta" appear={kk(t, 9.7, 9.95)} size={56} /></g> : null}
      </svg>
    </AbsoluteFill>
  );
};

// Régua da conta: acima de zero é do Zé; abaixo de zero o banco empresta sozinho (S03)
const Gauge: React.FC<{t: number; cx: number}> = ({t, cx}) => {
  const top = 380, zero = 740, bottom = 1100; // pixels
  const own = V.saldoProprio, lim = V.limiteChequeEspecial;
  // o saldo desce de +300 até -600 entre 16,98 e 18,5 s ("quando a conta fica no negativo")
  const level = own - (own + 60000) * kk(t, 16.98, 18.4, Easing.inOut(Easing.cubic));
  const y = level >= 0 ? zero - (level / own) * (zero - top) : zero + (-level / lim) * (bottom - zero);
  return (
    <g>
      <text x={cx} y={300} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={64} fill={PALETTE.azulEscuro}>Sua conta</text>
      <rect x={cx - 150 - 140} y={top} width={280} height={zero - top} fill={PALETTE.verde} opacity={0.25} stroke={PALETTE.preto} strokeWidth={5} />
      <rect x={cx - 150 - 140} y={zero} width={280} height={bottom - zero} fill={PALETTE.vermelho} opacity={0.18 + 0.5 * kk(t, 17.6, 18.4)} stroke={PALETTE.preto} strokeWidth={5} />
      <text x={cx + 160} y={top + 60} fontFamily={T} fontWeight={700} fontSize={50} fill={PALETTE.verde}>seu dinheiro</text>
      <text x={cx + 160} y={top + 120} fontFamily={N} fontWeight={900} fontSize={54} fill={PALETTE.azulEscuro}>{formatBRL(own, {decimals: false})}</text>
      <text x={cx + 160} y={zero + 80} fontFamily={T} fontWeight={700} fontSize={46} fill={PALETTE.vermelho}>limite do</text>
      <text x={cx + 160} y={zero + 130} fontFamily={T} fontWeight={700} fontSize={46} fill={PALETTE.vermelho}>banco</text>
      <text x={cx + 160} y={zero + 190} fontFamily={N} fontWeight={900} fontSize={54} fill={PALETTE.azulEscuro}>{formatBRL(lim, {decimals: false})}</text>
      <path d={`M${cx - 340},${zero} L${cx + 10},${zero}`} stroke={PALETTE.preto} strokeWidth={8} strokeDasharray="20 12" />
      <text x={cx - 150} y={zero - 20} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={44} fill={PALETTE.preto}>R$ 0</text>
      {/* nível do saldo */}
      <g transform={`translate(${cx - 150},${y})`}>
        <rect x={-160} y={-12} width={320} height={24} rx={12} fill={level >= 0 ? PALETTE.verde : PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={5} />
      </g>
      {level < 0 ? <text x={cx - 150} y={y + 70} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={44} fill={PALETTE.vermelho}>− {formatBRL(-level, {decimals: false})}</text> : null}
      <g transform={`translate(${cx},${bottom + 90})`}><Badge text="Sem pedir, sem avisar" tone="alerta" appear={kk(t, 18.52, 18.8)} size={50} /></g>
    </g>
  );
};

// ---------- sala ----------
const zeAt = (t: number): {expression: ZeExpression; pose: ZePose} => {
  if (t < 8.4) return {expression: 'surprised', pose: 'holding_phone'};
  if (t < 44.74) return {expression: 'excited', pose: 'holding_phone'};
  if (t < 48.64) return {expression: 'thinking', pose: 'holding_phone'};
  if (t < 51.22) return {expression: 'surprised', pose: 'holding_phone'};
  if (t < 59.04) return {expression: 'determined', pose: 'holding_phone'};
  return {expression: 'happy', pose: 'thumbs_up'};
};

const SALA_KEYS: CameraKey[] = [
  {frame: F(4.96), x: ZE_X + 40, y: 1090, zoom: 1.5},
  {frame: F(8.4), x: ZE_X + 40, y: 1110, zoom: 1.6},
  {frame: F(42.5), x: ZE_X + 120, y: 1080, zoom: 1.35},
  {frame: F(59.0), x: ZE_X + 120, y: 1080, zoom: 1.35},
  {frame: F(65.3), x: ZE_X + 40, y: 1110, zoom: 1.45},
  {frame: F(68.6), x: ZE_X + 40, y: 1130, zoom: 1.55},
];

const Sala: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const sala = casaRaizSalaLayers({variant: 'dia', t, tvOn: 1, tvScreen, drawerOpen: 0, calendar: {month: 'DEZ'}, clock: {h: 19, m: (t * 20) % 60}});
  const cam = cameraAt(frame, SALA_KEYS);
  const z = zeAt(t);
  const world: SceneLayer = {id: 'personagens', node: <ZeRaiz positionX={ZE_X} positionY={Y} scale={S} expression={z.expression} pose={z.pose} animation={t < 8.4 ? 'shake' : 'idle'} held={{right: z.pose === 'holding_phone' ? <Phone /> : undefined}} />};
  // celular em destaque: compra do tênis → saldo separado → ajustes
  const showPhone = t >= 42.9 && t < 59.04;
  const buyPress = kk(t, 44.2, 44.5) * (1 - kk(t, 44.74, 45.0));
  const split = kk(t, 48.64, 49.2);
  const ov = (
    <g>
      {t >= 42.9 && t < 45.1 ? (
        <g transform={`translate(${cx - 170},430)`}>
          <ThoughtBubble w={560} h={380} appear={kk(t, 42.9, 43.3, Easing.out(Easing.back(1.6))) * (1 - kk(t, 44.74, 45.05))} tailX={-40} tailY={330}>
            <g transform="scale(0.86)"><SneakerStore price={formatBRL(V.tenis, {decimals: false})} /></g>
          </ThoughtBubble>
        </g>
      ) : null}
      {showPhone ? (
        <g transform={`translate(${cx + 210},620) scale(${0.36 * kk(t, 42.9, 43.2)})`}>
          <PhoneCloseUp>
            {t < 48.4 ? (
              <g>
                <rect x={-300} y={-570} width={600} height={1140} fill="#10203A" />
                <text y={-300} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={44} fill={PALETTE.branco}>Tênis novo</text>
                <text y={-200} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={80} fill={PALETTE.branco}>{formatBRL(V.tenis)}</text>
                <Button y={60} label="COMPRAR" variant="primary" scale={1 - 0.06 * buyPress} glow={kk(t, 43.7, 44.0)} />
              </g>
            ) : (
              <BalanceScreen available={V.saldoDisponivel} own={V.saldoProprio} limit={V.limiteChequeEspecial} split={split} />
            )}
          </PhoneCloseUp>
        </g>
      ) : null}
      {t >= 52.6 && t < 59.04 ? (
        <g transform={`translate(${cx - 120},300) scale(0.86)`}>
          <Badge text="Olhar só o saldo de verdade" tone="progresso" appear={kk(t, 52.94, 53.2)} />
          <g transform="translate(0,110)"><Badge text="Diminuir o limite" tone="progresso" appear={kk(t, 56.32, 56.6)} /></g>
          {/* controle deslizante do limite indo para baixo */}
          <g transform="translate(0,230)" opacity={kk(t, 56.6, 56.9)}>
            <rect x={-220} y={-14} width={440} height={28} rx={14} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={5} />
            <rect x={-220} y={-14} width={440 * (1 - 0.8 * kk(t, 57.9, 58.6))} height={28} rx={14} fill={PALETTE.vermelho} />
            <circle cx={-220 + 440 * (1 - 0.8 * kk(t, 57.9, 58.6))} cy={0} r={26} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={5} />
            <text y={-36} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={32} fill={PALETTE.azulEscuro}>Limite do cheque especial</text>
          </g>
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={cam} base={SALA_CAM} layers={[...sala.background, world, ...sala.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ---------- banco (Sr. Juros) ----------
const sjAt = (t: number): {expression: SrJurosExpression; pose: SrJurosPose} => {
  if (t < 23.9) return {expression: 'persuasao', pose: 'presenting'};
  if (t < 26.7) return {expression: 'ganancia', pose: 'rubbing_hands'};
  return {expression: 'frustracao', pose: 'defeated'};
};
const BANK_CAM: CameraState = {x: 1900, y: 1000, zoom: 1.1};
const Banco: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const bank = bancoEscritorioLayers({t, calendar: {month: 'DEZ'}});
  const sj = sjAt(t);
  const SJ = {x: 2150, y: BANCO.characterY};
  // celular gigante que o Sr. Juros "pinta" com DISPONÍVEL dourado
  const paint = kk(t, 22.26, 24.6, Easing.inOut(Easing.quad));
  const phone = t < 26.7 ? (
    <g transform="translate(1700,880) scale(0.62) rotate(-4)">
      <PhoneCloseUp><BalanceScreen available={V.saldoDisponivel} own={V.saldoProprio} limit={V.limiteChequeEspecial} painted={paint} /></PhoneCloseUp>
      <clipPath id="pintura"><rect x={-300} y={-470} width={600 * paint} height={160} /></clipPath>
      <g clipPath="url(#pintura)">
        <rect x={-290} y={-460} width={580} height={140} rx={20} fill="#E8B923" opacity={0.92} />
        <text y={-362} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={84} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={6} paintOrder="stroke">DISPONÍVEL</text>
      </g>
    </g>
  ) : null;
  const tie = t >= 59.04 ? -20 * kk(t, 60.3, 60.8) : 0;
  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        {phone}
        <SrJuros positionX={SJ.x} positionY={SJ.y} scale={1.05} facing={-1} expression={sj.expression} pose={sj.pose} tieSwing={tie} armOverride={t < 26.7 && t >= 22.0 ? {right: {raise: 70, bend: 20, hand: 'point'}} : undefined} />
        {t >= 23.94 && t < 26.7 ? <g transform="translate(1700,600)"><SparkleBurst progress={kk(t, 24.6, 25.6, Easing.linear)} radius={300} /></g> : null}
      </g>
    ),
  };
  const ov = t >= 25.58 && t < 26.7 ? <g transform="translate(540,300)"><Badge text="Disponível para quem?" tone="atencao" appear={kk(t, 25.58, 25.8)} size={54} /></g> : <g />;
  return <SceneView camera={t >= 59.04 ? {x: 2120, y: 1080, zoom: 1.45} : BANK_CAM} base={BANK_CAM} layers={[...bank.background, world, ...bank.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ---------- estúdio financeiro (a taxa) ----------
const Estudio: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const layers = estudioFinanceiroLayers({t, mood: 'alerta'});
  // gráfico: R$ 100 no cheque especial, a 8% ao mês, mês a mês (12 meses → R$ 251,82)
  const months = Array.from({length: 13}).map((_, m) => 100 * Math.pow(1.08, m));
  const chartL = cx - 420, chartW = 840, base = 1120, maxH = 470;
  const bw = chartW / 13 - 10;
  const ov = (
    <g>
      <text x={cx} y={250} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={64} fill={PALETTE.azulEscuro} opacity={kk(t, 26.7, 27.0)}>Juros do cheque especial</text>
      <g transform={`translate(${cx},370)`}><Badge text="Até 8% ao mês" tone="alerta" appear={kk(t, 28.82, 29.1)} size={66} /></g>
      <text x={cx} y={470} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={40} fill={PALETTE.azulEscuro} opacity={kk(t, 31.16, 31.4)}>o máximo permitido (regra do CMN)</text>
      {/* eixo e barras crescendo mês a mês desde o início da cena */}
      <path d={`M${chartL - 10},${base} L${chartL + chartW},${base}`} stroke={PALETTE.preto} strokeWidth={5} opacity={kk(t, 26.9, 27.2)} />
      {months.map((v, m) => {
        const appear = kk(t, 27.2 + m * 0.75, 27.7 + m * 0.75);
        if (appear <= 0) return null;
        const h = (v / months[12]) * maxH * appear;
        const x = chartL + m * (chartW / 13);
        return (
          <g key={m}>
            <rect x={x} y={base - h} width={bw} height={h} rx={6} fill={m === 0 ? PALETTE.verde : PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={3} />
            {m === 0 || m === 12 ? <text x={x + bw / 2} y={base - h - 16} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={34} fill={PALETTE.azulEscuro}>R$ {Math.round(v)}</text> : null}
            {m % 3 === 0 ? <text x={x + bw / 2} y={base + 40} textAnchor="middle" fontFamily={N} fontWeight={800} fontSize={26} fill={PALETTE.azulEscuro}>{m === 0 ? 'hoje' : `${m}º mês`}</text> : null}
          </g>
        );
      })}
      {t >= 36.0 ? <text x={cx - 120} y={700} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={120} fill={PALETTE.vermelho} stroke={PALETTE.branco} strokeWidth={12} paintOrder="stroke">+{Math.round(8 + (data.taxas.equivalenteAnual - 8) * kk(t, 36.0, 37.4, Easing.out(Easing.quad)))}%</text> : null}
      {t >= 36.0 ? <text x={cx - 120} y={770} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={46} fill={PALETTE.vermelho} opacity={kk(t, 37.3, 37.5)}>em 1 ano</text> : null}
      <text x={cx} y={1220} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={30} fill={PALETTE.azulEscuro} opacity={kk(t, 28.0, 28.3)}>Exemplo: R$ 100 usados e não pagos por 12 meses</text>
      {t >= 38.32 ? <g transform={`translate(${cx},1300)`}><Badge text="Fácil de usar = fácil de entrar" tone="atencao" appear={kk(t, 39.4, 39.7)} size={46} /></g> : null}
      <SourceNote text={data.textos.fonte} width={width} y={1460} appear={kk(t, 32.3, 32.6)} />
    </g>
  );
  return <SceneView camera={{x: 1700, y: 960, zoom: 1}} base={{x: 1700, y: 960}} layers={[...layers, {id: 'info', screenSpace: true, node: ov}]} />;
};

export const EP004: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = (id: string) => ({from: F(scene(id).start), to: F(scene(id).end)});
  const s1 = sc('S01_saldo'), s2 = sc('S02_ze_surpreso'), s3 = sc('S03_cheque_especial'), s4 = sc('S04_sr_juros_pinta'), s5 = sc('S05_juros'), s6 = sc('S06_quase_comprou'), s7 = sc('S07_sr_juros_frustrado'), s8 = sc('S08_licao');
  const seq = (r: {from: number; to: number}, node: React.ReactNode, flash = true) => (
    <Sequence from={r.from} durationInFrames={r.to - r.from} layout="none">{node}{flash ? <Flash frame={frame} at={r.from} /> : null}</Sequence>
  );
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP004/EP004_narracao_v01.mp3')} />
      {seq(s1, <AppScene offset={s1.from} />, false)}
      {seq(s2, <Sala offset={s2.from} />)}
      {seq(s3, <AppScene offset={s3.from} />)}
      {seq(s4, <Banco offset={s4.from} />)}
      {seq(s5, <Estudio offset={s5.from} />)}
      {seq(s6, <Sala offset={s6.from} />)}
      {seq(s7, <Banco offset={s7.from} />)}
      {seq(s8, <AppScene offset={s8.from} />)}
      {seq({from: F(scene('S09_encerramento').start), to: F(END_CARD_AT)}, <Sala offset={F(scene('S09_encerramento').start)} />)}
      <Sequence from={F(END_CARD_AT)} durationInFrames={EP004_FRAMES - F(END_CARD_AT)}><EndCard /></Sequence>
      <Sequence from={0} durationInFrames={F(END_CARD_AT)} layout="none"><WordCaption tokens={TOKENS} /></Sequence>
      <SoundCue sfx="notification" at={F(0.2)} db={-14} />
      <SoundCue sfx="cashRegister" at={F(3.44)} db={-14} />
      <SoundCue sfx="surprise" at={F(5.44)} db={-14} />
      <SoundCue sfx="boing" at={F(9.7)} db={-12} />
      <SoundCue sfx="whoosh" at={F(10.6)} db={-14} />
      <SoundCue sfx="whoosh" at={F(16.98)} db={-12} />
      <SoundCue sfx="stamp" at={F(18.52)} db={-14} />
      <SoundCue sfx="whoosh" at={F(22.26)} db={-14} />
      <SoundCue sfx="srJurosTada" at={F(24.6)} db={-14} />
      <SoundCue sfx="stamp" at={F(28.82)} db={-12} />
      <SoundCue sfx="boing" at={F(37.5)} db={-12} />
      <SoundCue sfx="pop" at={F(43.7)} db={-14} />
      <SoundCue sfx="tick" at={F(44.74)} db={-8} />
      <SoundCue sfx="whoosh" at={F(48.64)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(52.94)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(56.32)} db={-14} />
      <SoundCue sfx="srJurosSad" at={F(59.5)} db={-12} />
      <SoundCue sfx="stamp" at={F(63.44)} db={-12} />
      <SoundCue sfx="stamp" at={F(64.78)} db={-12} />
    </AbsoluteFill>
  );
};
