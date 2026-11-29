// LONGO 01 — "Como o Zé saiu do rotativo" (primeiro vídeo longo, 16:9, 1920×1080).
// Linha do tempo = 3 partes de narração em sequência (episode.json → audioParts), marcações por palavra
// unidas em LONGO01_words.json. Valores de financial_data.json (taxas médias do BCB, out/2026, sem IOF).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {cameraAt, type CameraKey} from '../../camera/moves';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {bancoEscritorioLayers, BANCO} from '../../backgrounds/banco_escritorio/BancoEscritorio';
import {palcoDestaqueLayers, RoletaRotativo, Vignette, type PalcoMood} from '../../backgrounds/palco_destaque/PalcoDestaque';
import {casaRaizFinancasLayers, FINANCAS} from '../../backgrounds/casa_raiz_financas/CasaRaizFinancas';
import {InvoiceScreen, PhoneCloseUp, PurchaseApprovedScreen} from '../../backgrounds/ambiente_digital/BankApp';
import {ZeRaiz, type ZeExpression, type ZePose} from '../../characters/ZeRaiz';
import {Jureco, elasticStateTransition, type JurecoExpression} from '../../characters/Jureco';
import {SrJuros, type SrJurosExpression, type SrJurosPose} from '../../characters/SrJuros';
import {Phone} from '../../props/Phone';
import {CreditCard} from '../../props/CreditCard';
import {Calculator, ContractScroll, PriceSign} from '../../props/LoanProps';
import {AnimatedCounter, Badge, ProgressBar, SourceNote} from '../../graphics/Financial';
import {CoinBurst, Confetti, ImpactRing, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import type {SfxName} from '../../audio/library';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {formatBRL} from '../../utils/money';
import episode from '../../../episodes/LONGO01/episode.json';
import data from '../../../episodes/LONGO01/financial_data.json';
import rawWords from '../../../episodes/LONGO01/LONGO01_words.json';

const FPS = 30;
export const LONGO01_FRAMES = episode.durationInFrames;
const V = data.valores;
const F = (s: number) => Math.round(s * FPS);
const END = episode.endCardAt;
export const LONGO01_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: episode.subtitles.corrections, keywords: episode.subtitles.keywords});
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const brl = (c: number) => formatBRL(c, {decimals: false});
const brl2 = (c: number) => formatBRL(c);

const useT = (offset: number) => (useCurrentFrame() + offset) / FPS;
const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.35, Easing.out(Easing.back(1.6)));

// cor padrão do texto: escura nos cenários claros e nos cartões; clara sobre o palco escuro
const TxtColor = React.createContext<string>(PALETTE.azulEscuro);
// Cartão de informação (tela), usado nos capítulos explicativos
const Card: React.FC<{x: number; y: number; w: number; h: number; appear: number; color?: string; children: React.ReactNode}> = ({x, y, w, h, appear, color = PALETTE.branco, children}) =>
  appear <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${appear})`} opacity={Math.min(1, appear * 1.5)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={color} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
      <TxtColor.Provider value={PALETTE.azulEscuro}>{children}</TxtColor.Provider>
    </g>
  );
const Txt: React.FC<{y: number; size: number; color?: string; bold?: boolean; num?: boolean; children: React.ReactNode; x?: number; anchor?: 'start' | 'middle' | 'end'; strike?: boolean; halo?: boolean}> = ({y, size, color, num, children, x = 0, anchor = 'middle', strike, halo}) => {
  const ctx = React.useContext(TxtColor);
  return <text x={x} y={y} textAnchor={anchor} fontFamily={num ? N : T} fontWeight={num ? 900 : 700} fontSize={size} fill={color ?? ctx} stroke={halo ? PALETTE.branco : undefined} strokeWidth={halo ? size * 0.14 : undefined} paintOrder="stroke" strokeLinejoin="round" textDecoration={strike ? 'line-through' : undefined}>{children}</text>;
};

const tvScreen = <g><rect x={-260} y={-150} width={520} height={300} fill={PALETTE.azulClaro} /><circle cx={0} cy={-10} r={60} fill={PALETTE.amarelo} /><path d="M-260,120 Q-80,40 60,110 T260,90 L260,150 L-260,150Z" fill={PALETTE.verde} /></g>;

// =============================== SALA ===============================
const ZE_X = 1480, JU_X = 2020;
const Y = SALA.characterY, S = SALA.characterScale;
const SALA_BASE: CameraState = {x: 1750, y: 1180, zoom: 0.92};

const zeSala = (t: number): {expression: ZeExpression; pose: ZePose; held?: 'phone' | 'card'} => {
  if (t < 2.7) return {expression: 'happy', pose: 'holding_phone', held: 'phone'};
  if (t < 5.3) return {expression: 'surprised', pose: 'holding_phone', held: 'phone'};
  if (t < 33.9) return {expression: 'happy', pose: t < 28.9 ? 'standing' : 'checking_pockets'};
  if (t < 36.6) return {expression: 'scared', pose: 'hands_on_head'};
  if (t < 41.6) return {expression: 'thinking', pose: 'thinking'};
  if (t < 44.0) return {expression: 'excited', pose: 'holding_phone', held: 'card'};
  if (t < 46.2) return {expression: 'laughing', pose: 'celebrating'};
  // capítulo do Jureco
  if (t < 75.3) return {expression: 'scared', pose: 'standing'};
  if (t < 85.3) return {expression: 'relieved', pose: 'arms_crossed'};
  if (t < 89.9) return {expression: 'worried', pose: 'standing'};
  // gaveta (230,5–240,5) e meses (240,5–251,4)
  if (t < 233.6) return {expression: 'determined', pose: 'holding_phone', held: 'card'};
  if (t < 240.5) return {expression: 'determined', pose: 'hands_on_hips'};
  if (t < 250.9) return {expression: 'relieved', pose: 'standing'};
  return {expression: 'laughing', pose: 'celebrating'};
};

const jurecoSala = (frame: number, t: number): {state: number; squash: number; spawn: number; disappear: number; expression: JurecoExpression; animation: 'idle' | 'eat' | 'scared'} | null => {
  if (t >= 72.49 && t < 89.93) {
    const spawn = kk(t, 74.0, 74.7, Easing.linear);
    return {state: 1, squash: 0, spawn, disappear: 0, expression: t > 87.6 ? 'hungry' : 'mischievous', animation: t > 87.6 ? 'eat' : 'idle'};
  }
  if (t >= 230.5 && t < 251.4) {
    let state = 2, squash = 0;
    if (t >= 243.2) { const g = elasticStateTransition(frame, F(243.22), 18, 2, 1, 1); state = g.state; squash = g.squash; }
    if (t >= 247.7) { const g = elasticStateTransition(frame, F(247.7), 18, 1, 0.45, 1); state = g.state; squash = g.squash; }
    const disappear = kk(t, 250.9, 251.35, Easing.linear);
    return {state, squash, spawn: 1, disappear, expression: t < 240.5 ? 'surprised' : t < 247.7 ? 'scared' : 'defeated', animation: t >= 240.5 && t < 250.9 ? 'scared' : 'idle'};
  }
  return null;
};

const SALA_KEYS: CameraKey[] = [
  {frame: 0, x: ZE_X + 120, y: 1120, zoom: 1.15},
  {frame: F(4.4), x: ZE_X + 200, y: 1140, zoom: 1.05},
  {frame: F(21.9), ...SALA_BASE},
  {frame: F(33.9), x: 1700, y: 1120, zoom: 1.0},
  {frame: F(46.2), ...SALA_BASE},
  {frame: F(72.5), ...SALA_BASE},
  {frame: F(89.9), ...SALA_BASE},
  {frame: F(230.5), x: 1650, y: 1170, zoom: 0.98},
  {frame: F(240.5), ...SALA_BASE},
  {frame: F(251.4), ...SALA_BASE},
];

const Sala: React.FC<{offset: number}> = ({offset}) => {
  const frame = useCurrentFrame() + offset;
  const t = frame / FPS;
  // TV: velha liga até morrer (35,8 s); nova a partir de 42,4 s
  const tvOn = t < 35.84 ? 1 : t < 42.42 ? 0 : 1;
  const months = ['NOV', 'DEZ', 'JAN', 'FEV', 'MAR'];
  let idx = t < 72 ? 0 : t < 240.5 ? 1 : 2;
  let flip = 0;
  [[240.5, 1], [244.16, 2], [248.68, 3]].forEach(([ft, i]) => { if (t >= ft + 0.35) idx = i + 1; else if (t >= ft) { idx = i; flip = kk(t, ft, ft + 0.35); } });
  const sala = casaRaizSalaLayers({variant: t >= 72 && t < 90 ? 'noite' : 'dia', t, tvOn, tvScreen, drawerOpen: kk(t, 232.6, 232.9) - kk(t, 233.9, 234.2), calendar: {month: months[idx], nextMonth: months[Math.min(idx + 1, 4)], flip}, clock: {h: 9, m: (t * 20) % 60}});
  const cam = cameraAt(frame, SALA_KEYS);
  const z = zeSala(t);
  const held = z.held === 'phone' ? <Phone /> : z.held === 'card' ? <CreditCard width={110} /> : undefined;
  const j = jurecoSala(frame, t);
  // cartão voando para a gaveta (233,2–233,7 s)
  const ck = kk(t, 233.1, 233.6, Easing.inOut(Easing.cubic));
  const drawer = {x: SALA.rack.drawer.x, y: SALA.rack.top + 110};
  const cardFly = t >= 233.1 && t < 233.65 ? <g transform={`translate(${lerp(ZE_X + 90, drawer.x, ck)},${lerp(Y - 380, drawer.y, ck) - Math.sin(ck * Math.PI) * 120}) rotate(${ck * 160}) scale(${1 - ck * 0.5})`}><CreditCard width={110} /></g> : null;
  // % voando para a boca do Jureco (87,9–89,5 s)
  const percents = [87.9, 88.3, 88.7, 89.1].map((st, i) => {
    const k = kk(t, st, st + 0.5, Easing.in(Easing.quad));
    if (k <= 0 || k >= 1) return null;
    const sx = 1500 + i * 150, sy = 620;
    return <text key={i} x={lerp(sx, JU_X, k)} y={lerp(sy, Y - 150, k) - Math.sin(k * Math.PI) * 80} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={80 * (1 - k * 0.5)} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={7} paintOrder="stroke">%</text>;
  });
  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        <ZeRaiz positionX={ZE_X} positionY={Y} scale={S} expression={z.expression} pose={z.pose} held={{right: held}} armOverride={z.held === 'card' && z.pose === 'holding_phone' ? {right: {hand: 'hold'}} : undefined} animation={t >= 42.4 && t < 46.2 ? 'jump' : t >= 2.7 && t < 5.3 ? 'shake' : 'idle'} />
        {j ? <Jureco positionX={JU_X} positionY={Y} scale={S} debtState={j.state} squash={j.squash} spawn={j.spawn} disappear={j.disappear} expression={j.expression} animation={j.animation} /> : null}
        {cardFly}
        {percents}
        <g transform={`translate(${JU_X},${Y - 120})`}><ImpactRing progress={kk(t, 74.0, 74.6, Easing.linear)} radius={260} /><CoinBurst progress={kk(t, 250.95, 251.6, Easing.linear)} /></g>
        <g transform={`translate(${SALA.tv.x},${SALA.tv.y})`}>
          {t >= 35.84 && t < 37.2 ? <g opacity={1 - kk(t, 36.4, 37.2)}><circle cx={-60} cy={-120 - kk(t, 35.84, 37.2) * 100} r={50} fill="#9AA7B8" opacity={0.7} /><circle cx={30} cy={-150 - kk(t, 35.84, 37.2) * 140} r={60} fill="#9AA7B8" opacity={0.6} /></g> : null}
          <SparkleBurst progress={kk(t, 42.4, 43.6, Easing.linear)} radius={360} />
        </g>
      </g>
    ),
  };
  const ov = (
    <g>
      {/* abertura */}
      {t < 5.3 ? (
        <g>
          <g transform="translate(420,170)"><Badge text="Fatura paga em dia" tone="progresso" appear={kk(t, 0.98, 1.3)} size={50} /></g>
          {t >= 2.7 ? <g transform="translate(1500,200)"><AnimatedCounter frame={frame} value={V.saldoApos1Mes} previousValue={V.saldoRotativo} startFrame={F(2.8)} duration={F(1.6)} tone="alerta" arrow size={90} label="Dívida" /></g> : null}
        </g>
      ) : null}
      {/* quem é o Zé */}
      {t >= 21.9 && t < 33.9 ? (
        <g>
          <g transform="translate(400,160)"><Badge text="Zé Raiz" tone="progresso" appear={kk(t, 22.86, 23.1)} size={60} /></g>
          {[['Aluguel', 28.92], ['Mercado', 29.7], ['Luz', 30.42], ['Internet', 31.02]].map(([l, at], i) => (
            <g key={l as string} transform={`translate(${1020 + i * 240},${190})`}>
              <Card x={0} y={0} w={220} h={130} appear={pop(t, at as number)} color={PALETTE.creme}>
                <Txt y={-6} size={38}>{l}</Txt>
                <Txt y={44} size={40} num color={PALETTE.vermelho}>−</Txt>
              </Card>
            </g>
          ))}
          <g transform="translate(400,290)">{t >= 31.86 ? <Badge text="Sobrava pouco" tone="atencao" appear={kk(t, 31.86, 32.1)} size={46} /> : null}</g>
          <g transform="translate(400,290)">{t >= 26.54 && t < 31.8 ? <Badge text="Salário" tone="neutro" appear={kk(t, 26.78, 27.0)} size={46} /> : null}</g>
        </g>
      ) : null}
      {/* TV */}
      {t >= 36.66 && t < 41.4 ? <g transform="translate(1500,200)"><Badge text={`TV nova: ${brl(V.precoTv)}`} tone="atencao" appear={kk(t, 38.18, 38.5)} size={56} /></g> : null}
      {t >= 42.42 && t < 46.2 ? <g transform={`translate(1560,520) scale(${0.36 * kk(t, 42.42, 42.7)})`}><PhoneCloseUp><PurchaseApprovedScreen amount={V.precoTv} description="TV · no cartão" /></PhoneCloseUp></g> : null}
      {/* Jureco nasce / ignorar */}
      {t >= 75.3 && t < 85.3 ? <g transform="translate(400,170)"><Badge text="App do banco: fechado" tone="neutro" appear={kk(t, 80.11, 80.4)} size={46} /></g> : null}
      {t >= 85.3 && t < 89.93 ? <g transform="translate(1500,170)"><Badge text="Juros todos os dias" tone="alerta" appear={kk(t, 87.91, 88.2)} size={46} /></g> : null}
      {/* gaveta */}
      {t >= 230.5 && t < 240.5 ? (
        <g transform="translate(450,170)">
          <Badge text="Cartão na gaveta" tone="progresso" appear={kk(t, 233.6, 233.9)} size={48} />
          <g transform="translate(0,100)"><Badge text="Compras novas: 0" tone="progresso" appear={kk(t, 234.6, 234.9)} size={48} /></g>
        </g>
      ) : null}
      {/* meses */}
      {t >= 240.5 && t < 251.4 ? (
        <g transform="translate(560,180)">
          <ProgressBar progress={kk(t, 241.4, 242.1) / 3 + kk(t, 245.1, 245.6) / 3 + kk(t, 249.36, 249.9) / 3} label="Parcelas pagas (3)" width={700} />
          <g transform="translate(0,130)">{t >= 250.9 ? <Badge text="Dívida quitada" tone="progresso" appear={kk(t, 250.96, 251.2)} size={52} /> : null}</g>
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={cam} base={SALA_BASE} layers={[...sala.background, world, ...sala.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ============================ ESTÚDIO ============================
const EST_CAM: CameraState = {x: 1700, y: 1060, zoom: 0.9};
const Estudio: React.FC<{offset: number}> = ({offset}) => {
  const frame = useCurrentFrame() + offset;
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  // palco com canhão de luz; a cor da luz acompanha o momento da história
  const mood: PalcoMood = t >= 135.3 && t < 151.4 ? 'vermelho' : t >= 169 && t < 195.6 ? 'azul' : t >= 251 ? 'verde' : 'ouro';
  const palco = palcoDestaqueLayers({t, mood, beams: t >= 169 && t < 189.5 ? 2 : 1});
  // Jureco no estúdio durante os números do rotativo e as regras (cresce 1 → 2; bate no teto)
  const jProps = t >= 89.9 && t < 151.4 ? (() => {
    const g = elasticStateTransition(frame, F(106.65), 22, 1, 2, 1.1);
    const state = t >= 106.65 ? g.state : 1;
    return <Jureco positionX={2380} positionY={1600} scale={1.35} debtState={state} squash={t >= 106.65 ? g.squash : 0} expression={t > 148.6 ? 'angry' : 'greedy'} animation={t > 148.6 && t < 150.7 ? 'scared' : 'idle'} />;
  })() : null;
  const world: SceneLayer = {id: 'personagens', node: <g>{jProps}</g>};
  const ov = (
    <g>
      {/* "ROTATIVO" */}
      {t >= 5.3 && t < 10.3 ? (
        <g>
          <Txt x={cx + 430} y={330} size={64}>Isso tem nome:</Txt>
          <g transform={`translate(${cx - 330},500) scale(${0.78 * kk(t, 5.6, 6.2, Easing.out(Easing.back(1.4)))})`}><RoletaRotativo angle={(t - 5.6) * 50 + Math.pow(Math.max(0, t - 5.6), 2) * 30} bills={Math.min(8, Math.max(0, Math.floor((t - 6) * 2.5)))} /></g>
          <g transform={`translate(${cx + 430},520) scale(${pop(t, 9.12)}) rotate(-4)`}>
            <rect x={-330} y={-80} width={660} height={160} rx={26} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={10} />
            <Txt y={40} size={112} color={PALETTE.branco}>ROTATIVO</Txt>
          </g>
        </g>
      ) : null}
      {/* o que o vídeo mostra */}
      {t >= 10.3 && t < 21.94 ? (
        <g>
          <Txt x={cx} y={210} size={64}>Neste vídeo</Txt>
          {[['Como o Zé caiu', 13.06, PALETTE.vermelho], ['Quanto custou', 14.76, PALETTE.laranja], ['Como saiu em 3 meses', 16.04, PALETTE.verde]].map(([l, at, c], i) => (
            <Card key={l as string} x={cx - 540 + i * 540} y={430} w={500} h={180} appear={kk(t, at as number, (at as number) + 0.3)} color={c as string}>
              <Txt y={14} size={40} color={PALETTE.branco}>{l}</Txt>
            </Card>
          ))}
          <g transform={`translate(${cx},650)`}><Badge text="+ de R$ 1.000 economizados" tone="progresso" appear={kk(t, 18.4, 18.7)} size={62} /></g>
        </g>
      ) : null}
      {/* mínimo = empréstimo */}
      {t >= 59.28 && t < 72.49 ? (
        <g>
          <Card x={cx - 420} y={330} w={620} h={200} appear={pop(t, 61.38)} color={PALETTE.branco}>
            <Txt y={-20} size={46}>O mínimo NÃO é</Txt>
            <Txt y={50} size={56} color={PALETTE.vermelho} strike>desconto</Txt>
          </Card>
          <Card x={cx + 420} y={330} w={620} h={200} appear={pop(t, 62.78)} color={PALETTE.amarelo}>
            <Txt y={-20} size={46}>O mínimo é um</Txt>
            <Txt y={50} size={60} color={PALETTE.vermelho}>EMPRÉSTIMO</Txt>
          </Card>
          <g transform={`translate(${cx},620)`} opacity={kk(t, 63.98, 64.3)}>
            <Txt y={0} size={72} num>{brl(V.precoTv)} − {brl(V.pagamentoMinimo)} = </Txt>
            <Txt x={480} y={0} size={84} num halo color={PALETTE.vermelho} anchor="start">{brl(V.saldoRotativo)}</Txt>
          </g>
          <g transform={`translate(${cx},760)`}><Badge text="Crédito ROTATIVO" tone="alerta" appear={kk(t, 70.54, 70.8)} size={60} /></g>
        </g>
      ) : null}
      {/* quanto custa */}
      {t >= 89.93 && t < 111.21 ? (
        <g>
          <Txt x={700} y={200} size={60}>Rotativo · Banco Central</Txt>
          <g transform="translate(700,340)"><Badge text={`${data.taxas.rotativoAnual}% ao ano`} tone="alerta" appear={kk(t, 97.49, 97.8)} size={80} /></g>
          <g transform="translate(700,470)"><Badge text={`≈ ${Math.round(data.taxas.rotativoMensal)}% ao mês`} tone="atencao" appear={kk(t, 101.43, 101.7)} size={60} /></g>
          {t >= 104.0 ? <g transform="translate(700,640)"><AnimatedCounter frame={frame} value={V.saldoApos1Mes} previousValue={V.saldoRotativo} startFrame={F(104.37)} duration={F(2.3)} tone="alerta" arrow size={100} label="Em 1 mês" /></g> : null}
          <g transform="translate(700,780)">{t >= 109.3 ? <Badge text="Sem comprar mais nada" tone="neutro" appear={kk(t, 109.31, 109.6)} size={44} /> : null}</g>
          <SourceNote text={data.textos.fonteRotativo} width={width} y={1010} appear={kk(t, 92.6, 93.0)} />
        </g>
      ) : null}
      {/* regras */}
      {t >= 111.21 && t < 151.33 ? (
        <g>
          <Txt x={700} y={170} size={60}>2 regras que pouca gente conhece</Txt>
          {t < 123.33 ? (
            <Card x={760} y={460} w={1300} h={400} appear={pop(t, 114.37)} color={PALETTE.branco}>
              <Txt y={-100} size={66}>1ª · O rotativo só vale até</Txt>
              <Txt y={-20} size={72} color={PALETTE.vermelho}>a fatura seguinte</Txt>
              <g opacity={kk(t, 119.73, 120.0)}>
                <Txt y={110} size={58} color={PALETTE.verde}>depois → o banco oferece parcelamento</Txt>
              </g>
            </Card>
          ) : t < 135.3 ? (
            <Card x={760} y={460} w={1300} h={400} appear={pop(t, 123.33)} color={PALETTE.branco}>
              <Txt y={-110} size={60}>2ª · Desde 2024: juros + encargos</Txt>
              <Txt y={-35} size={60}>não passam do valor da dívida</Txt>
              <g opacity={kk(t, 132.97, 133.2)}><Txt y={100} size={76} color={PALETTE.vermelho}>a dívida pode, no máximo, DOBRAR</Txt></g>
            </Card>
          ) : (
            <g>
              {/* régua do teto */}
              {(() => {
                const base = 770, unit = 520 / V.tetoTotalTv;
                const hTv = V.precoTv * unit * kk(t, 143.13, 143.6);
                const hMax = V.tetoTotalTv * unit * kk(t, 145.55, 146.2);
                return (
                  <g>
                    <rect x={300} y={base - hTv} width={260} height={hTv} rx={12} fill={PALETTE.verde} stroke={PALETTE.preto} strokeWidth={6} />
                    <Txt x={430} y={base + 50} size={40}>TV</Txt>
                    {hTv > 10 ? <Txt x={430} y={base - hTv - 20} size={50} num>{brl(V.precoTv)}</Txt> : null}
                    <rect x={760} y={base - hMax} width={260} height={hMax} rx={12} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={6} />
                    <Txt x={890} y={base + 50} size={40}>no máximo</Txt>
                    {hMax > 10 ? <Txt x={890} y={base - hMax - 20} size={50} num halo color={PALETTE.vermelho}>{brl(V.tetoTotalTv)}</Txt> : null}
                    <g opacity={kk(t, 140.13, 140.4)}><Txt x={1200} y={460} size={44} anchor="start">juros de até</Txt><Txt x={1200} y={530} size={64} num halo color={PALETTE.vermelho} anchor="start">{brl(V.tetoJuros)}</Txt></g>
                    <g opacity={kk(t, 147.07, 147.3)}><Txt x={1200} y={620} size={40} anchor="start">sem contar o IOF</Txt></g>
                    <path d={`M200,${base - 520} L1150,${base - 520}`} stroke={PALETTE.preto} strokeWidth={8} strokeDasharray="24 14" opacity={kk(t, 148.67, 148.9)} />
                    <g opacity={kk(t, 148.9, 149.1)}><Txt x={1200} y={base - 505} size={52} anchor="start">TETO</Txt></g>
                    <g transform="translate(1450,720)"><Badge text="O teto é alto" tone="alerta" appear={kk(t, 150.25, 150.5)} size={56} /></g>
                  </g>
                );
              })()}
            </g>
          )}
          <SourceNote text={data.textos.fonteTeto} width={width} y={1010} appear={kk(t, 116.0, 116.3)} />
        </g>
      ) : null}
      {/* 12× ou 3× */}
      {t >= 169.0 && t < 195.6 ? (
        <g>
          <g opacity={1 - kk(t, 183.8, 184.07)}><Txt x={cx} y={150} size={60}>Mesma dívida, prazos diferentes</Txt></g>
          {(() => {
            const base = 760, unit = 420 / V.total12;
            const h12 = V.total12 * unit * kk(t, 171.8, 172.8);
            const h3 = V.total3 * unit * kk(t, 180.8, 181.8);
            return (
              <g>
                <g opacity={kk(t, 169.61, 169.9)}>
                  <rect x={cx - 520} y={base - h12} width={360} height={h12} rx={16} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={6} />
                  <Txt x={cx - 340} y={base + 55} size={46}>12× {brl2(V.parcela12)}</Txt>
                  {h12 > 10 ? <Txt x={cx - 340} y={base - h12 - 24} size={64} num halo color={PALETTE.vermelho}>{brl2(V.total12)}</Txt> : null}
                </g>
                <g opacity={kk(t, 174.89, 175.2)}>
                  <rect x={cx + 160} y={base - h3} width={360} height={h3} rx={16} fill={PALETTE.verde} stroke={PALETTE.preto} strokeWidth={6} />
                  <Txt x={cx + 340} y={base + 55} size={46}>3× {brl2(V.parcela3)}</Txt>
                  {h3 > 10 ? <Txt x={cx + 340} y={base - h3 - 24} size={64} num halo color={PALETTE.verde}>{brl2(V.total3)}</Txt> : null}
                </g>
                <g transform={`translate(${cx},95)`}>{t >= 184.07 ? <Badge text={`${brl2(V.diferenca)} de diferença`} tone="progresso" appear={kk(t, 184.07, 184.4)} size={64} /> : null}</g>
                {t >= 189.5 ? (
                  <g>
                    <rect x={0} y={0} width={1920} height={1080} fill={PALETTE.creme} opacity={0.85 * kk(t, 189.57, 189.9)} />
                    <Card x={cx} y={420} w={1200} h={280} appear={pop(t, 190.31)} color={PALETTE.branco}>
                      <Txt y={-40} size={64} strike color={PALETTE.vermelho}>o tamanho da parcela</Txt>
                      <g opacity={kk(t, 193.67, 193.9)}><Txt y={70} size={80} color={PALETTE.verde}>o tamanho da CONTA</Txt></g>
                    </Card>
                  </g>
                ) : null}
              </g>
            );
          })()}
          <SourceNote text={data.textos.premissaParcelas} width={width} y={1010} appear={kk(t, 172.0, 172.3)} />
        </g>
      ) : null}
      {/* resultado */}
      {t >= 251.38 && t < 264.34 ? (
        <g>
          <Txt x={cx} y={180} size={64}>Quanto a TV custou no fim</Txt>
          <g transform={`translate(${cx - 380},460)`}><Card x={0} y={0} w={560} h={240} appear={pop(t, 252.6)} color={PALETTE.creme}><Txt y={-30} size={46}>Preço da TV</Txt><Txt y={50} size={80} num>{brl(V.precoTv)}</Txt></Card></g>
          <g transform={`translate(${cx + 380},460)`}><Card x={0} y={0} w={560} h={240} appear={pop(t, 254.98)} color={PALETTE.amarelo}><Txt y={-30} size={46}>Custou ao Zé</Txt><Txt y={50} size={80} num color={PALETTE.vermelho}>{brl2(V.custoFinalTv)}</Txt></Card></g>
          <g transform={`translate(${cx},700)`}>{t >= 257.6 ? <Badge text={`+ ${brl2(V.aMais)}`} tone="alerta" appear={kk(t, 257.66, 257.9)} size={70} /> : null}</g>
          <g transform={`translate(${cx},830)`}>{t >= 261.98 ? <Badge text={`Poderia chegar a ${brl(V.tetoTotalTv)}`} tone="neutro" appear={kk(t, 262.28, 262.5)} size={48} /> : null}</g>
        </g>
      ) : null}
      {/* lições */}
      {t >= 264.34 && t < 288.94 ? (
        <g>
          <Txt x={cx} y={150} size={64}>3 lições</Txt>
          {[
            {at: 268.62, n: '1', a: 'O mínimo não é pagamento', b: 'é empréstimo caro', c: PALETTE.vermelho},
            {at: 274.18, n: '2', a: 'Caiu no rotativo? Saia rápido', b: 'compare o TOTAL, não a parcela', c: PALETTE.laranja},
            {at: 283.08, n: '3', a: 'Pare de alimentar o Jureco', b: 'nada de compras novas no cartão', c: PALETTE.verde},
          ].map((l, i) => (
            <Card key={l.n} x={cx} y={300 + i * 210} w={1300} h={180} appear={pop(t, l.at)} color={PALETTE.branco}>
              <circle cx={-570} cy={0} r={60} fill={l.c} stroke={PALETTE.preto} strokeWidth={6} />
              <Txt x={-570} y={24} size={70} color={PALETTE.branco}>{l.n}</Txt>
              <Txt x={-470} y={-12} size={50} anchor="start">{l.a}</Txt>
              <Txt x={-470} y={50} size={40} anchor="start" color={l.c}>{l.b}</Txt>
            </Card>
          ))}
        </g>
      ) : null}
    </g>
  );
  return (
    <AbsoluteFill>
      <SceneView camera={EST_CAM} base={EST_CAM} layers={[...palco.background, world, ...palco.foreground, {id: 'info', screenSpace: true, node: <TxtColor.Provider value={PALETTE.creme}>{ov}</TxtColor.Provider>}]} />
      <Vignette width={width} height={1080} strength={0.5} />
    </AbsoluteFill>
  );
};

// ============================ APP (fatura) ============================
const AppFatura: React.FC<{offset: number}> = ({offset}) => {
  const t = useT(offset);
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        <g transform={`translate(${width / 2},${height / 2}) scale(${0.62 + kk(t, 46.24, 58.6, Easing.linear) * 0.08})`}>
          <PhoneCloseUp><InvoiceScreen total={V.precoTv} minimum={V.pagamentoMinimo} highlightMinimum={kk(t, 52.5, 52.9)} pressMinimum={kk(t, 58.4, 58.5) - kk(t, 58.7, 58.9)} /></PhoneCloseUp>
        </g>
        <g transform={`translate(300,300)`}>{t >= 55.3 ? <Badge text="“Ufa, cabe no mês”" tone="atencao" appear={kk(t, 56.3, 56.6)} size={48} /> : null}</g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================ BANCO ============================
const sjBank = (t: number): {expression: SrJurosExpression; pose: SrJurosPose} => {
  if (t < 155.2) return {expression: 'simpatia', pose: 'bow'};
  if (t < 159.8) return {expression: 'confianca', pose: 'adjusting_tie'};
  if (t < 164.3) return {expression: 'persuasao', pose: 'presenting'};
  if (t < 168.5) return {expression: 'ganancia', pose: 'rubbing_hands'};
  if (t < 288.9) return {expression: 'surpresa', pose: 'standing'};
  if (t < 294.6) return {expression: 'confianca', pose: 'adjusting_tie'};
  return {expression: 'ganancia', pose: 'rubbing_hands'};
};
const BANK_CAM: CameraState = {x: 1900, y: 1180, zoom: 0.92};
const Banco: React.FC<{offset: number}> = ({offset}) => {
  const frame = useCurrentFrame() + offset;
  const t = frame / FPS;
  const bank = bancoEscritorioLayers({t, calendar: {month: t < 200 ? 'DEZ' : 'MAR'}});
  const sj = sjBank(t);
  const SJ = {x: 2150, y: BANCO.characterY};
  const zeIn = t >= 164.29 && t < 169.0;
  const scroll = kk(t, 160.0, 162.5, Easing.out(Easing.quad)) * 1100;
  const sign = t >= 159.89 && t < 168.5;
  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        {t >= 159.5 && t < 169 ? <g transform={`translate(${SJ.x - 330},${SJ.y + 10}) scale(1.6)`}><ContractScroll length={scroll / 1.6} /></g> : null}
        {zeIn ? <ZeRaiz positionX={1450} positionY={SALA.characterY} scale={1.05} expression={t < 166.9 ? 'thinking' : 'determined'} pose={t < 168.5 ? 'thinking' : 'holding_phone'} armOverride={t >= 168.5 ? {right: {hand: 'hold'}} : undefined} held={{right: t >= 168.5 ? <Calculator width={90} display="12×279" /> : undefined}} /> : null}
        <SrJuros positionX={SJ.x} positionY={SJ.y} scale={1.05} facing={-1} expression={sj.expression} pose={sj.pose}
          armOverride={sign ? {right: {raise: 128, bend: 8, hand: 'hold'}} : undefined}
          held={{right: sign ? <g transform={`scale(${-pop(t, 159.89)},${pop(t, 159.89)})`}><PriceSign lines={['12×', brl(V.parcela12)]} width={250} /></g> : undefined}} />
        <g transform={`translate(${SJ.x},${SJ.y - 500})`}><Confetti progress={kk(t, 153.2, 154.8, Easing.linear)} spread={500} /></g>
        {t >= 294.7 ? <g transform={`translate(${SJ.x - 360},${SJ.y - 600}) scale(${pop(t, 294.7)})`}><rect x={-230} y={-60} width={460} height={120} rx={30} fill={PALETTE.verde} stroke={PALETTE.preto} strokeWidth={6} /><Txt y={22} size={54} color={PALETTE.branco}>PRÉ-APROVADO</Txt></g> : null}
      </g>
    ),
  };
  const ov = (
    <g>
      {t >= 162.97 && t < 164.3 ? <g transform="translate(400,170)"><Badge text="Cabe no bolso?" tone="atencao" appear={kk(t, 162.97, 163.2)} size={54} /></g> : null}
      {t >= 300.28 ? <g transform="translate(960,170)"><Badge text="Comente: você já caiu no rotativo?" tone="neutro" appear={kk(t, 300.54, 300.8)} size={50} /></g> : null}
    </g>
  );
  const cam = t >= 164.29 && t < 169 ? {x: 1780, y: 1180, zoom: 0.92} : BANK_CAM;
  return <SceneView camera={cam} base={BANK_CAM} layers={[...bank.background, world, ...bank.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ============================ PLANEJAMENTO ============================
const PLAN_CAM: CameraState = {x: 1880, y: 1180, zoom: 0.92};
const Planejamento: React.FC<{offset: number}> = ({offset}) => {
  const frame = useCurrentFrame() + offset;
  const t = frame / FPS;
  const fin = casaRaizFinancasLayers({calendar: {month: 'DEZ'}});
  const zeExpr: ZeExpression = t < 202 ? 'worried' : t < 213.2 ? 'determined' : t < 229.9 ? 'thinking' : 'confident';
  const zePose: ZePose = t < 202 ? 'hands_on_head' : t < 213.2 ? 'presenting' : 'thinking';
  // orçamento: barra que estoura e depois cabe
  const fits = kk(t, 211.24, 212.0);
  const used = 1.12 - 0.08 * kk(t, 207.06, 207.5) - 0.08 * kk(t, 208.82, 209.3) - 0.06 * fits;
  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        <ZeRaiz positionX={1500} positionY={FINANCAS.characterY} scale={1.05} expression={zeExpr} pose={zePose} />
        {t >= 228.6 ? (() => {
          // o Jureco "mudando de casa": pula de uma casinha para outra
          const k = kk(t, 228.96, 229.86, Easing.inOut(Easing.cubic));
          return (
            <g>
              {[2250, 2750].map((hx) => <g key={hx} transform={`translate(${hx},1560)`}><path d="M-90,0 L-90,-110 L0,-180 L90,-110 L90,0 Z" fill={PALETTE.creme} stroke={PALETTE.preto} strokeWidth={6} /><rect x={-24} y={-70} width={48} height={70} fill={PALETTE.marrom} stroke={PALETTE.preto} strokeWidth={4} /></g>)}
              <Jureco positionX={lerp(2250, 2750, k)} positionY={1560 - 200 - Math.sin(k * Math.PI) * 200} scale={0.7} debtState={1} expression="mischievous" animation="none" shadow={false} />
            </g>
          );
        })() : null}
      </g>
    ),
  };
  const ov = (
    <g>
      <rect x={900} y={70} width={840} height={t < 213.18 ? 600 : 560} rx={30} fill={PALETTE.branco} opacity={0.92} stroke={PALETTE.preto} strokeWidth={5} />
      {t < 213.18 ? (
        <g transform="translate(1320,180)">
          <Txt y={-50} size={44}>Orçamento do mês</Txt>
          <rect x={-320} y={-20} width={640} height={60} rx={30} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={5} />
          <rect x={-320} y={-20} width={640 * Math.min(1, used)} height={60} rx={30} fill={used > 1 ? PALETTE.vermelho : PALETTE.verde} />
          <Txt y={100} size={44} color={used > 1 ? PALETTE.vermelho : PALETTE.verde}>{used > 1 ? 'Parcela de R$ 780: não cabe' : 'Agora cabe!'}</Txt>
          {[['Delivery', 207.06], ['2 assinaturas', 208.82]].map(([l, at], i) => (
            <g key={l as string} transform={`translate(${-200 + i * 400},200)`}><Card x={0} y={0} w={330} h={90} appear={pop(t, at as number)} color={PALETTE.creme}><Txt y={14} size={38} strike color={PALETTE.vermelho}>{l}</Txt></Card></g>
          ))}
          <g transform="translate(0,320)"><Badge text="+ Bicos no fim de semana" tone="progresso" appear={kk(t, 211.24, 211.5)} size={44} /></g>
        </g>
      ) : (
        <g transform="translate(1320,170)">
          <Txt y={0} size={52}>E se nem assim coubesse?</Txt>
          {[['Conversar com o banco', 215.74], ['Trocar por crédito mais barato', 217.24], ['Comparar o CET', 220.6]].map(([l, at], i) => (
            <g key={l as string} transform={`translate(0,${100 + i * 100})`}><Badge text={l as string} tone="progresso" appear={kk(t, at as number, (at as number) + 0.3)} size={44} /></g>
          ))}
          <g opacity={kk(t, 221.42, 221.7)}><Txt y={420} size={34}>CET = Custo Efetivo Total</Txt></g>
        </g>
      )}
    </g>
  );
  return <SceneView camera={PLAN_CAM} base={PLAN_CAM} layers={[...fin.background, world, ...fin.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// Luz quente + vinheta suave sobre os cenários claros (profundidade, como no primeiro vídeo)
const WarmLight: React.FC<{kind: 'sala' | 'banco' | 'plan'}> = ({kind}) => {
  const {width, height} = useVideoConfig();
  const spots = kind === 'banco' ? [[0.35, 0.18], [0.72, 0.18]] : kind === 'plan' ? [[0.85, 0.35]] : [[0.12, 0.3], [0.62, 0.25]];
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={width} height={height}>
        <defs>
          <radialGradient id={`quente-${kind}`}><stop offset="0" stopColor="#FFE7A8" stopOpacity={0.35} /><stop offset="1" stopColor="#FFE7A8" stopOpacity={0} /></radialGradient>
        </defs>
        {spots.map(([x, y], i) => <ellipse key={i} cx={x * width} cy={y * height} rx={width * 0.28} ry={height * 0.42} fill={`url(#quente-${kind})`} style={{mixBlendMode: 'screen'}} />)}
      </svg>
      <Vignette width={width} height={height} strength={0.3} />
    </AbsoluteFill>
  );
};

// ============================ LINHA DO TEMPO ============================
type Seg = {from: number; to: number; kind: 'sala' | 'estudio' | 'app' | 'banco' | 'plan'};
const SEGS: Seg[] = [
  {from: 0, to: 5.3, kind: 'sala'},
  {from: 5.3, to: 21.94, kind: 'estudio'},
  {from: 21.94, to: 46.24, kind: 'sala'},
  {from: 46.24, to: 59.28, kind: 'app'},
  {from: 59.28, to: 72.49, kind: 'estudio'},
  {from: 72.49, to: 89.93, kind: 'sala'},
  {from: 89.93, to: 151.33, kind: 'estudio'},
  {from: 151.33, to: 169.0, kind: 'banco'},
  {from: 169.0, to: 195.6, kind: 'estudio'},
  {from: 195.6, to: 230.5, kind: 'plan'},
  {from: 230.5, to: 251.38, kind: 'sala'},
  {from: 251.38, to: 288.94, kind: 'estudio'},
  {from: 288.94, to: END, kind: 'banco'},
];

const SFX: [SfxName, number, number][] = [
  ['paymentApproved', 0.98, -18], ['boing', 4.44, -18], ['stamp', 9.12, -18], ['pop', 13.06, -18], ['pop', 14.76, -18], ['pop', 16.04, -18], ['coin', 18.4, -18],
  ['pop', 22.86, -18], ['coin', 26.8, -18], ['pop', 28.92, -18], ['pop', 29.7, -18], ['pop', 30.42, -18], ['pop', 31.02, -18],
  ['boing', 35.84, -18], ['pop', 38.18, -18], ['paymentApproved', 42.42, -18], ['notification', 46.3, -18], ['tick', 58.4, -18],
  ['stamp', 61.38, -18], ['stamp', 62.78, -18], ['whoosh', 64.0, -18], ['boing', 70.98, -18],
  ['jurecoSpawn', 74.0, -15], ['jurecoEat', 88.0, -18], ['jurecoEat', 88.8, -18],
  ['stamp', 97.49, -18], ['jurecoGrow', 106.65, -18], ['pop', 114.37, -18], ['pop', 123.33, -18], ['boing', 134.55, -18], ['stamp', 148.9, -18],
  ['srJurosTada', 153.3, -18], ['pop', 159.89, -18], ['whoosh', 160.0, -18], ['tick', 168.53, -18], ['calcKeys', 169.6, -18], ['boing', 172.79, -18], ['calcKeys', 175.4, -18], ['paymentApproved', 181.85, -18], ['cashRegister', 184.07, -18],
  ['pop', 207.06, -18], ['pop', 208.82, -18], ['coin', 211.24, -18], ['pop', 215.74, -18], ['pop', 217.24, -18], ['pop', 220.6, -18], ['boing', 229.0, -18],
  ['drawerClick', 232.6, -18], ['drawerClick', 233.7, -18], ['paymentApproved', 241.42, -18], ['jurecoShrink', 243.22, -18], ['paymentApproved', 245.1, -18], ['jurecoShrink', 247.7, -18], ['paymentApproved', 249.36, -18], ['jurecoDisappear', 250.9, -15],
  ['pop', 252.6, -18], ['boing', 255.36, -18], ['stamp', 268.62, -18], ['stamp', 274.18, -18], ['stamp', 283.08, -18], ['srJurosTada', 294.7, -18],
];

export const LONGO01: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      {episode.audioParts.map((p, i) => (
        <Sequence key={i} from={F(p.start)} durationInFrames={F(p.duration) + 2} layout="none"><Audio src={staticFile(p.file)} /></Sequence>
      ))}
      {SEGS.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.kind === 'sala' ? <Sala offset={F(s.from)} /> : s.kind === 'estudio' ? <Estudio offset={F(s.from)} /> : s.kind === 'app' ? <AppFatura offset={F(s.from)} /> : s.kind === 'banco' ? <Banco offset={F(s.from)} /> : <Planejamento offset={F(s.from)} />}
          {/* acabamento dos cenários claros: luz quente das luminárias + bordas levemente escurecidas */}
          {s.kind === 'sala' || s.kind === 'banco' || s.kind === 'plan' ? <WarmLight kind={s.kind} /> : null}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      <Sequence from={F(END)} durationInFrames={LONGO01_FRAMES - F(END)}><EndCard /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={F(END)} layout="none"><WordCaption tokens={LONGO01_TOKENS} /></Sequence> : null}
      {SFX.map(([sfx, at, db], i) => <SoundCue key={i} sfx={sfx} at={F(at)} db={db} />)}
    </AbsoluteFill>
  );
};
