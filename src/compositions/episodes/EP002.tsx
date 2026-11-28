// EP002 — "A parcela que cabia no bolso" (estreia do Sr. Juros; série "As Armadilhas de Sr. Juros").
// Linha do tempo = narração real (EP002_narracao_v01, 56,69 s). Tempos em segundos vêm das
// marcações por palavra (EP002_words.json). Valores vêm de financial_data.json (14.20).
// Nenhum personagem fala (5.12): o Sr. Juros só usa gestos, expressões, plaquinhas e números.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {cameraAt, shake, withShake, type CameraKey} from '../../camera/moves';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {bancoEscritorioLayers, BANCO} from '../../backgrounds/banco_escritorio/BancoEscritorio';
import {LoanOfferScreen, Notification, PhoneCloseUp} from '../../backgrounds/ambiente_digital/BankApp';
import {ZeRaiz, getZeRaizAnchors, type ZeExpression, type ZePose, type ZeRaizProps} from '../../characters/ZeRaiz';
import {SrJuros, type SrJurosExpression, type SrJurosPose, type SrJurosProps} from '../../characters/SrJuros';
import {Phone} from '../../props/Phone';
import {Banknote, Coin} from '../../props/Money';
import {Calculator, ContractScroll, GameController, PiggyBank, PriceSign} from '../../props/LoanProps';
import {AnimatedCounter, Badge, ProgressBar, SourceNote} from '../../graphics/Financial';
import {Confetti, ImpactRing, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {formatBRL} from '../../utils/money';
import episode from '../../../episodes/EP002/episode.json';
import data from '../../../episodes/EP002/financial_data.json';
import rawWords from '../../../episodes/EP002/EP002_words.json';

const FPS = 30;
export const EP002_FRAMES = episode.durationInFrames;
const V = data.valores;
const F = (s: number) => Math.round(s * FPS);
const scene = (id: string) => episode.scenes.find((x) => x.sceneId === id)!;
const END_CARD_AT = scene('S14_encerramento').endCardAt as number;

// "Juros" com maiúscula só no nome do personagem (depois de "senhor"); no resto, "juros"
const words: WordStamp[] = (rawWords as WordStamp[]).map((w, i, arr) =>
  /^juros/i.test(w.w) && !/^senhor/i.test(arr[i - 1]?.w ?? '') ? {...w, w: w.w.replace(/^J/, 'j')} : {...w},
);
const TOKENS = buildCaptionTokens(words, {corrections: episode.subtitles.corrections, keywords: episode.subtitles.keywords});

const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const ZE_X = 1480;
const SJ_X = 1960;
const PIG = {x: 1725, y: SALA.characterY - 4};
const Y = SALA.characterY;
const S = SALA.characterScale;
const BASE_CAM: CameraState = {x: 1730, y: 1010, zoom: 1.12};

// ---------- Zé ----------
const zeAt = (t: number): {expression: ZeExpression; pose: ZePose} => {
  if (t < 2.8) return {expression: 'laughing', pose: 'celebrating'};
  if (t < 7.4) return {expression: 'surprised', pose: 'holding_phone'};
  if (t < 9.6) return {expression: 'surprised', pose: 'holding_phone'};
  if (t < 17.24) return {expression: 'excited', pose: 'holding_phone'};
  if (t < 20.24) return {expression: 'excited', pose: 'holding_phone'};
  if (t < 21.6) return {expression: 'thinking', pose: 'thinking'};
  if (t < 34.68) return {expression: 'determined', pose: 'holding_phone'};
  if (t < 36.6) return {expression: 'confident', pose: 'holding_phone'};
  if (t < 37.8) return {expression: 'happy', pose: 'presenting'};
  if (t < 41.22) return {expression: 'happy', pose: 'hands_on_hips'};
  if (t < 43.3) return {expression: 'laughing', pose: 'celebrating'};
  if (t < 51.82) return {expression: 'happy', pose: 'holding_phone'};
  return {expression: 'happy', pose: 'thumbs_up'};
};

// ---------- Sr. Juros ----------
const sjAt = (t: number): {expression: SrJurosExpression; pose: SrJurosPose} | null => {
  if (t < 7.4) return null;
  if (t < 9.2) return {expression: 'simpatia', pose: 'bow'};
  if (t < 11.12) return {expression: 'confianca', pose: 'adjusting_tie'};
  if (t < 15.9) return {expression: 'persuasao', pose: 'presenting'};
  if (t < 17.4) return {expression: 'simpatia', pose: 'presenting'};
  if (t < 20.24) return {expression: 'ganancia', pose: 'rubbing_hands'};
  if (t < 22.58) return {expression: 'surpresa', pose: 'standing'};
  if (t < 33.7) return {expression: 'persuasao', pose: 'rubbing_hands'};
  if (t < 34.9) return {expression: 'frustracao', pose: 'standing'};
  if (t < 36.22) return {expression: 'surpresa', pose: 'hands_on_head'};
  if (t < 39.54) return {expression: 'frustracao', pose: 'arms_crossed'};
  if (t < 41.9) return {expression: 'derrota', pose: 'defeated'};
  if (t < 44.34) return {expression: 'desmaio', pose: 'defeated'};
  return {expression: 'confianca', pose: 'adjusting_tie'};
};

// ---------- câmera por cena (13.17) ----------
const CAM_KEYS: CameraKey[] = [
  {frame: 0, x: ZE_X + 40, y: 1080, zoom: 1.3},
  {frame: F(2.6), x: ZE_X + 40, y: 1080, zoom: 1.3},
  {frame: F(3.6), x: ZE_X + 80, y: 1120, zoom: 1.45},
  {frame: F(7.28), x: 1950, y: 1000, zoom: 0.92},
  {frame: F(8.4), x: 1950, y: 1000, zoom: 0.92},
  {frame: F(9.4), ...BASE_CAM},
  {frame: F(13.0), x: 1760, y: 1010, zoom: 1.1},
  {frame: F(14.6), x: 1900, y: 990, zoom: 0.98},
  {frame: F(17.0), x: 1880, y: 1000, zoom: 1.0},
  {frame: F(17.6), x: ZE_X + 120, y: 1120, zoom: 1.38},
  {frame: F(20.2), x: ZE_X + 120, y: 1120, zoom: 1.38},
  {frame: F(20.5), x: ZE_X + 40, y: 1160, zoom: 1.55},
  {frame: F(22.5), x: ZE_X + 40, y: 1160, zoom: 1.55},
  {frame: F(32.4), x: SJ_X - 40, y: 1120, zoom: 1.45},
  {frame: F(34.5), x: SJ_X - 40, y: 1120, zoom: 1.45},
  {frame: F(35.2), ...BASE_CAM},
  {frame: F(41.6), ...BASE_CAM},
  {frame: F(42.4), x: 1880, y: 1040, zoom: 0.98},
  {frame: F(44.3), x: 1880, y: 1040, zoom: 0.98},
  {frame: F(51.82), x: ZE_X + 160, y: 1110, zoom: 1.3},
  {frame: F(53.9), x: ZE_X + 100, y: 1130, zoom: 1.45},
];

// calendário: MAR (fim do EP001) e 8 meses guardando (S11)
const MONTHS = ['MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV'];
const FLIP_TIMES = Array.from({length: 8}).map((_, i) => 39.62 + i * 0.2);

const Sala: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const {width} = useVideoConfig();
  const t = frame / FPS;
  let idx = 0, flip = 0;
  FLIP_TIMES.forEach((ft, i) => { if (t >= ft + 0.18) idx = i + 1; else if (t >= ft) { idx = i; flip = kk(t, ft, ft + 0.18); } });
  // S01 em casa (continuidade do EP001); a partir do S03, no banco do Sr. Juros (pedido do criador)
  const inBank = t >= 7.28;
  const cal = {month: MONTHS[idx], nextMonth: MONTHS[Math.min(idx + 1, MONTHS.length - 1)], flip};
  const sala = inBank
    ? bancoEscritorioLayers({t, calendar: cal})
    : casaRaizSalaLayers({
        variant: 'dia', t, tvOn: 1,
        tvScreen: <g><rect x={-260} y={-150} width={520} height={300} fill={PALETTE.azulClaro} /><circle cx={0} cy={-10} r={60} fill={PALETTE.amarelo} /><path d="M-260,120 Q-80,40 60,110 T260,90 L260,150 L-260,150Z" fill={PALETTE.verde} /></g>,
        drawerOpen: 0, calendar: cal, clock: {h: 10, m: (t * 20) % 60},
      });
  let cam = cameraAt(frame, CAM_KEYS);
  cam = withShake(cam, shake(frame, F(2.8), 10));
  cam = withShake(cam, shake(frame, F(42.9), 14));

  // Zé
  const z = zeAt(t);
  const holdsCalc = t >= 21.9 && t < 34.68;
  const holdsCtrl = t >= 43.3 && t < 51.82;
  const zeProps: ZeRaizProps = {
    positionX: ZE_X, positionY: Y, scale: S, expression: z.expression, pose: z.pose,
    animation: t >= 41.22 && t < 43.3 ? 'jump' : t >= 2.8 && t < 3.6 ? 'shake' : 'idle',
    accessoryState: {glasses: 0},
    held: {right: z.pose === 'holding_phone' ? (holdsCalc ? <Calculator width={90} display={t > 26.16 ? '4788' : '0'} /> : holdsCtrl ? <GameController width={120} /> : <Phone />) : undefined},
  };
  const hand = getZeRaizAnchors({...zeProps, pose: 'holding_phone'}, frame, FPS).rightHandAnchor;

  // Sr. Juros: sai do celular do Zé (S03), desmaia e "fica menor" (S11, 5.11), volta recomposto (S14)
  const sj = sjAt(t);
  let sjNode: React.ReactNode = null;
  if (sj) {
    const rise = kk(t, 7.4, 7.7, Easing.out(Easing.back(1.6)));
    const fly = kk(t, 7.75, 8.3, Easing.inOut(Easing.cubic));
    const faint = kk(t, 42.2, 42.9, Easing.in(Easing.quad));
    const small = t >= 44.34 ? 1 : 1 - kk(t, 42.2, 43.2) * 0.3;
    const deskX = BANCO.desk.x, deskY = BANCO.desk.top - 20 + (1 - rise) * 420;
    const x = lerp(deskX, SJ_X, fly), y = lerp(deskY, Y, fly) - Math.sin(fly * Math.PI) * 220;
    const p: SrJurosProps = {
      positionX: x, positionY: y, scale: S * small, facing: -1,
      rotation: t < 44.34 ? faint * 84 : 0,
      expression: sj.expression, pose: sj.pose, animation: t >= 34.9 && t < 36.22 ? 'shake' : 'idle',
      armOverride: t >= 12.92 && t < 17.4 ? {right: {raise: 128, bend: 8, hand: 'hold'}} : undefined,
      tieSwing: t >= 42.2 && t < 43.4 ? Math.sin(t * 30) * 25 * (1 - faint * 0.5) : 0,
      shadow: fly >= 1 && faint <= 0,
      held: {right: t >= 12.92 && t < 17.4 ? (
        <g transform={`rotate(${Math.sin(t * 6) * 3}) scale(${-kk(t, 12.92, 13.2)},${kk(t, 12.92, 13.2)})`}>
          <PriceSign lines={[`${V.numParcelas}×`, formatBRL(V.parcela, {decimals: false})]} width={250} />
        </g>
      ) : undefined},
    };
    sjNode = t < 7.75 ? (
      <g>
        <clipPath id="atras-da-mesa"><rect x={0} y={-400} width={4000} height={BANCO.desk.top - 20 + 400} /></clipPath>
        <g clipPath="url(#atras-da-mesa)"><SrJuros {...p} /></g>
      </g>
    ) : <SrJuros {...p} />;
  }

  // contrato que se desenrola atrás do Sr. Juros (S04) e se enrola de volta (S09)
  const scrollLen = kk(t, 13.2, 15.6, Easing.out(Easing.quad)) * 1150 * (1 - kk(t, 33.8, 34.6, Easing.in(Easing.quad)));

  // nota voando para o cofrinho (S10) e moedas a cada mês (S11)
  const noteK = kk(t, 36.76, 37.6, Easing.inOut(Easing.cubic));
  const slot = {x: PIG.x + 4, y: PIG.y - 150};
  const note = t >= 36.76 && t < 37.6 ? (
    <g transform={`translate(${lerp(hand.x, slot.x, noteK)},${lerp(hand.y, slot.y, noteK) - Math.sin(noteK * Math.PI) * 140}) scale(${1 - noteK * 0.6}) rotate(${noteK * 90})`}><Banknote width={150} value={formatBRL(V.economiaMensal, {decimals: false})} /></g>
  ) : null;
  const coins = FLIP_TIMES.map((ft, i) => {
    const k = kk(t, ft, ft + 0.3, Easing.in(Easing.quad));
    if (k <= 0 || k >= 1) return null;
    return <g key={i} transform={`translate(${slot.x},${slot.y - 220 + k * 200})`}><Coin r={22} spin={k * 540} /></g>;
  });
  const pigBounce = Math.max(...FLIP_TIMES.map((ft) => Math.max(0, 1 - Math.abs(t - ft - 0.3) * 8)), Math.max(0, 1 - Math.abs(t - 37.6) * 6));
  const showPig = t >= 35.6;

  // videogame imaginado (S05)
  const dream = kk(t, 19.0, 19.4) * (1 - kk(t, 20.2, 20.4));

  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        {t >= 12.9 && t < 34.7 ? <g transform={`translate(${SJ_X - 330},${Y + 10}) scale(${kk(t, 12.9, 13.2) * (1 - kk(t, 34.5, 34.7)) * 1.6})`}><ContractScroll length={scrollLen / 1.6} /></g> : null}
        {showPig ? <g transform={`translate(${PIG.x},${PIG.y - 80}) scale(${kk(t, 35.6, 36.0)})`}><PiggyBank width={190} fill={kk(t, 37.6, 41.3)} bounce={pigBounce} /></g> : null}
        <ZeRaiz {...zeProps} />
        {sjNode}
        {note}
        {coins}
        {dream > 0 ? <g transform={`translate(${ZE_X - 120},${Y - 880 - Math.sin(t * 4) * 10}) scale(${dream})`}><GameController width={260} glow={1} /><SparkleBurst progress={(t * 0.8) % 1} radius={170} /></g> : null}
        <g transform={`translate(${BANCO.desk.x},${BANCO.desk.top - 500})`}><Confetti progress={kk(t, 7.45, 9.0, Easing.linear)} spread={520} /></g>
        <g transform={`translate(${PIG.x},${PIG.y - 120})`}><ImpactRing progress={kk(t, 41.22, 41.8, Easing.linear)} radius={300} color={PALETTE.verde} /></g>
        {holdsCtrl ? <g transform={`translate(${hand.x},${hand.y})`}><SparkleBurst progress={kk(t, 43.3, 44.2, Easing.linear)} radius={150} /></g> : null}
      </g>
    ),
  };

  // informações presas à tela (dentro da área segura)
  const cx = width / 2;
  const ov = (
    <g>
      {/* S01 */}
      {t < 2.7 ? <g transform={`translate(${cx},330)`} opacity={1 - kk(t, 2.5, 2.7)}><Badge text="Dívida quitada" tone="progresso" appear={kk(t, 0.2, 0.45)} /></g> : null}
      {t >= 2.85 && t < 3.8 ? <g transform={`translate(${cx},320) scale(${kk(t, 2.85, 3.05)})`}><Notification title="Empréstimo pré-aprovado!" body="Toque e confira" /></g> : null}
      {/* S05: o polegar a caminho do "QUERO AGORA" */}
      {t >= 17.6 && t < 20.4 ? (
        <g transform={`translate(${cx + 230},560) scale(${0.34 * kk(t, 17.6, 17.9) * (1 - kk(t, 20.24, 20.4))})`}>
          <PhoneCloseUp><LoanOfferScreen amount={V.valorEmprestimo} installments={V.numParcelas} installment={V.parcela} highlightAccept={0.5 + 0.5 * Math.sin(t * 8)} /></PhoneCloseUp>
        </g>
      ) : null}
      {/* S10 */}
      {t >= 34.9 && t < 36.6 ? (
        <g transform={`translate(${cx},600) scale(${0.36 * kk(t, 34.9, 35.15) * (1 - kk(t, 36.4, 36.6))})`}>
          <PhoneCloseUp><LoanOfferScreen amount={V.valorEmprestimo} installments={V.numParcelas} installment={V.parcela} declined={1} /></PhoneCloseUp>
        </g>
      ) : null}
      {t >= 36.76 && t < 39.54 ? <g transform={`translate(${cx},330)`}><Badge text={`${formatBRL(V.economiaMensal, {decimals: false})} por mês`} tone="progresso" appear={kk(t, 37.82, 38.05)} /></g> : null}
      {/* S11 */}
      {t >= 39.54 && t < 44.34 ? (
        <g transform={`translate(${cx},320)`}>
          <ProgressBar progress={Math.min(1, kk(t, 39.62, 41.22, Easing.linear) * (V.totalGuardado / V.valorEmprestimo))} label={`Meta: ${formatBRL(V.valorEmprestimo, {decimals: false})}`} width={620} />
          <g transform="translate(0,150)"><Badge text={`Guardado: ${formatBRL(V.totalGuardado, {decimals: false})}`} tone="progresso" appear={kk(t, 41.22, 41.45)} /></g>
          <g transform="translate(0,260)"><Badge text="Juros: R$ 0" tone="progresso" appear={kk(t, 42.74, 42.95)} size={52} /></g>
        </g>
      ) : null}
      {t >= 39.54 && t < 44.34 ? <SourceNote text={data.textos.premissaEconomia} width={width} y={1460} appear={kk(t, 41.4, 41.7)} /> : null}
    </g>
  );

  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={BASE_CAM} layers={[...sala.background, world, ...sala.foreground, {id: 'informacoes', screenSpace: true, node: ov}]} />
    </AbsoluteFill>
  );
};

// S02 — a oferta no celular (ambiente digital)
const OfertaScene: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        <g transform={`translate(${width / 2},${height * 0.42}) scale(${0.96 + kk(t, 3.8, 7.28, Easing.linear) * 0.12})`}>
          <PhoneCloseUp>
            <LoanOfferScreen amount={V.valorEmprestimo} installments={V.numParcelas} installment={V.parcela} highlightAccept={kk(t, 5.64, 5.9) * (0.6 + 0.4 * Math.sin(t * 9))} />
          </PhoneCloseUp>
        </g>
        <g transform={`translate(${width / 2},${height * 0.42 - 120})`}><SparkleBurst progress={kk(t, 5.64, 6.6, Easing.linear)} radius={330} /></g>
      </svg>
    </AbsoluteFill>
  );
};

// S07/S08 — a conta (ambiente digital)
const ContaScene: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const typed = t < 23.28 ? '12' : t < 24.18 ? '12 ×' : t < 26.16 ? '12 × 399' : '4.788';
  const pressed = t < 26.4 ? Math.floor(t * 9) % 12 : -1;
  const cmp = kk(t, 28.5, 28.9);
  const N = fontFamily(FONTS.numeros);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        {t < 28.5 ? (
          <g>
            <g transform={`translate(${cx},760) scale(${0.95 + kk(t, 22.58, 22.9) * 0.05})`}><Calculator width={520} display={typed} pressed={pressed} /></g>
            <g transform={`translate(${cx},300)`} fontFamily={N} fontWeight={900} textAnchor="middle" stroke={PALETTE.branco} strokeWidth={10} paintOrder="stroke">
              <text y={0} fontSize={84} fill={PALETTE.azulEscuro} opacity={kk(t, 22.58, 22.8)}>{V.numParcelas} × {formatBRL(V.parcela, {decimals: false})}</text>
            </g>
            <g transform={`translate(${cx},1260)`}><AnimatedCounter frame={frame} value={V.totalPago} previousValue={0} startFrame={F(25.4)} duration={F(0.9)} tone="alerta" size={120} /></g>
            <g transform={`translate(${cx},1200)`}><ImpactRing progress={kk(t, 26.16, 26.8, Easing.linear)} radius={380} /></g>
          </g>
        ) : (
          <g opacity={cmp}>
            {/* comparação lado a lado: o que recebe × o que paga */}
            {[
              {label: 'Você recebe', v: V.valorEmprestimo, c: PALETTE.verde, x: cx - 210},
              {label: 'Você paga', v: V.totalPago, c: PALETTE.vermelho, x: cx + 210},
            ].map((b, i) => {
              const h = (b.v / V.totalPago) * 640 * kk(t, 28.5 + i * 0.25, 29.1 + i * 0.25);
              return (
                <g key={b.label}>
                  <rect x={b.x - 130} y={1240 - h} width={260} height={h} rx={18} fill={b.c} stroke={PALETTE.preto} strokeWidth={6} />
                  <text x={b.x} y={1310} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={48} fill={PALETTE.azulEscuro}>{b.label}</text>
                  <text x={b.x} y={1240 - h - 30} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={64} fill={PALETTE.azulEscuro} stroke={PALETTE.branco} strokeWidth={10} paintOrder="stroke">{formatBRL(b.v, {decimals: false})}</text>
                </g>
              );
            })}
            <g transform={`translate(${cx},380)`}><Badge text={`+ ${formatBRL(V.custoEmprestimo, {decimals: false})} a mais`} tone="alerta" appear={kk(t, 29.26, 29.5)} size={64} /></g>
            <SourceNote text={data.textos.premissaOferta} width={width} y={1460} appear={kk(t, 30.2, 30.5)} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// S12/S13 — a lição (ambiente digital)
const LicaoScene: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const N = fontFamily(FONTS.numeros);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.azulClaro}}>
      <svg width={width} height={height}>
        {t < 48.96 ? (
          <g>
            <g transform={`translate(${cx},330)`}><Badge text="Empréstimo não é vilão" tone="neutro" appear={kk(t, 44.34, 44.6)} size={52} /></g>
            <g transform={`translate(${cx - 250},1060) scale(${0.8 * kk(t, 46.02, 46.3)})`}><PriceSign lines={[`${V.numParcelas}×`, formatBRL(V.parcela, {decimals: false})]} width={260} /></g>
            <text x={cx - 250} y={1150} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={44} fill={PALETTE.azulEscuro} opacity={kk(t, 46.48, 46.7)}>parcela pequena</text>
            <g transform={`translate(${cx + 170},${820}) scale(${kk(t, 47.9, 48.3, Easing.out(Easing.back(2)))})`}>
              <rect x={-230} y={-130} width={460} height={260} rx={30} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={7} />
              <text y={30} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={104} fill={PALETTE.branco}>{formatBRL(V.totalPago, {decimals: false})}</text>
            </g>
            <text x={cx + 170} y={1150} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={56} fill={PALETTE.vermelho} stroke={PALETTE.branco} strokeWidth={8} paintOrder="stroke" opacity={kk(t, 48.0, 48.2)}>conta grande!</text>
          </g>
        ) : (
          <g transform={`translate(${cx},0)`}>
            <text y={420} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={70} fill={PALETTE.azulEscuro} opacity={kk(t, 48.96, 49.2)}>Antes de aceitar:</text>
            <g transform="translate(0,620)"><Badge text="Olhe o valor total" tone="progresso" appear={kk(t, 50.5, 50.75)} size={58} /></g>
            <g transform="translate(0,800)"><Badge text="Olhe o CET" tone="progresso" appear={kk(t, 51.52, 51.7)} size={58} /></g>
            <text y={920} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={600} fontSize={42} fill={PALETTE.azulEscuro} opacity={kk(t, 51.55, 51.75)}>CET = Custo Efetivo Total</text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

export const EP002: React.FC = () => {
  const frame = useCurrentFrame();
  const seq = (id: string) => { const s = scene(id); return {from: F(s.start), dur: F(s.end) - F(s.start)}; };
  const s2 = seq('S02_oferta');
  const s7 = {from: F(scene('S07_calculadora').start), dur: F(scene('S08_comparacao').end) - F(scene('S07_calculadora').start)};
  const s12 = {from: F(scene('S12_licao').start), dur: F(scene('S13_cet').end) - F(scene('S12_licao').start)};
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP002/EP002_narracao_v01.mp3')} />
      <Sequence from={0} durationInFrames={s2.from} layout="none"><Sala offset={0} /></Sequence>
      <Sequence from={s2.from} durationInFrames={s2.dur} layout="none"><OfertaScene offset={s2.from} /><Flash frame={frame} at={s2.from} /></Sequence>
      <Sequence from={s2.from + s2.dur} durationInFrames={s7.from - s2.from - s2.dur} layout="none"><Sala offset={s2.from + s2.dur} /></Sequence>
      <Sequence from={s7.from} durationInFrames={s7.dur} layout="none"><ContaScene offset={s7.from} /><Flash frame={frame} at={s7.from} /></Sequence>
      <Sequence from={s7.from + s7.dur} durationInFrames={s12.from - s7.from - s7.dur} layout="none"><Sala offset={s7.from + s7.dur} /></Sequence>
      <Sequence from={s12.from} durationInFrames={s12.dur} layout="none"><LicaoScene offset={s12.from} /><Flash frame={frame} at={s12.from} /></Sequence>
      <Sequence from={s12.from + s12.dur} durationInFrames={F(END_CARD_AT) - s12.from - s12.dur} layout="none"><Sala offset={s12.from + s12.dur} /></Sequence>
      <Sequence from={F(END_CARD_AT)} durationInFrames={EP002_FRAMES - F(END_CARD_AT)}><EndCard /></Sequence>
      <Sequence from={0} durationInFrames={F(END_CARD_AT)} layout="none"><WordCaption tokens={TOKENS} /></Sequence>
      {/* efeitos sonoros (12.22): sincronizados às ações, abaixo da voz */}
      <SoundCue sfx="pop" at={F(0.2)} db={-14} />
      <SoundCue sfx="notification" at={F(2.8)} db={-12} />
      <SoundCue sfx="whoosh" at={F(3.8)} db={-14} />
      <SoundCue sfx="cashRegister" at={F(5.64)} db={-14} />
      <SoundCue sfx="srJurosTada" at={F(7.45)} db={-10} />
      <SoundCue sfx="pop" at={F(12.92)} db={-12} />
      <SoundCue sfx="whoosh" at={F(13.2)} db={-12} />
      <SoundCue sfx="boing" at={F(15.9)} db={-16} />
      <SoundCue sfx="surprise" at={F(19.0)} db={-16} />
      <SoundCue sfx="tick" at={F(20.24)} db={-8} />
      <SoundCue sfx="pop" at={F(21.9)} db={-14} />
      <SoundCue sfx="calcKeys" at={F(22.6)} db={-12} />
      <SoundCue sfx="calcKeys" at={F(23.4)} db={-12} />
      <SoundCue sfx="calcKeys" at={F(24.3)} db={-12} />
      <SoundCue sfx="boing" at={F(26.16)} db={-10} />
      <SoundCue sfx="stamp" at={F(29.26)} db={-10} />
      <SoundCue sfx="srJurosSad" at={F(33.7)} db={-10} />
      <SoundCue sfx="whoosh" at={F(33.8)} db={-16} />
      <SoundCue sfx="paymentApproved" at={F(35.0)} db={-14} />
      <SoundCue sfx="coin" at={F(37.55)} db={-12} />
      {FLIP_TIMES.map((ft, i) => <SoundCue key={i} sfx="coin" at={F(ft + 0.28)} db={-20} />)}
      <SoundCue sfx="cashRegister" at={F(41.22)} db={-12} />
      <SoundCue sfx="stamp" at={F(42.9)} db={-10} />
      <SoundCue sfx="pop" at={F(44.34)} db={-14} />
      <SoundCue sfx="pop" at={F(46.02)} db={-14} />
      <SoundCue sfx="boing" at={F(47.9)} db={-12} />
      <SoundCue sfx="paymentApproved" at={F(50.5)} db={-16} />
      <SoundCue sfx="paymentApproved" at={F(51.52)} db={-16} />
    </AbsoluteFill>
  );
};
