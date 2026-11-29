// BOAS-VINDAS — vídeo longo de apresentação do canal (16:9). Linha do tempo = narração real em 2 partes
// (p1 0–71,24 s; p2 a partir de 71,84 s). Nenhum personagem fala. Único dado: rotativo > 400% a.a. (BCB, out/2026).
// Cenários novos (D17): rua_bairro, estante_de_historias; silhuetas "em breve"; apresentação no palco.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {palcoDestaqueLayers, PALCO, type PalcoMood} from '../../backgrounds/palco_destaque/PalcoDestaque';
import {bancoEscritorioLayers, BANCO} from '../../backgrounds/banco_escritorio/BancoEscritorio';
import {estanteLayers, LivroCauso, IconeRisada, IconeAmpulhetaMoeda, EtiquetaTrocando, CedulaTroca, TulipaBalanca, MascaraComedia} from '../../backgrounds/estante_de_historias/EstanteDeHistorias';
import {estudioFinanceiroLayers} from '../../backgrounds/estudio_financeiro/EstudioFinanceiro';
import {casaRaizFinancasLayers, FINANCAS} from '../../backgrounds/casa_raiz_financas/CasaRaizFinancas';
import {ZeRaiz, type ZeExpression, type ZePose} from '../../characters/ZeRaiz';
import {Jureco, type JurecoExpression} from '../../characters/Jureco';
import {SrJuros, type SrJurosExpression, type SrJurosPose} from '../../characters/SrJuros';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {Coin} from '../../props/Money';
import {Bill} from '../../props/Bill';
import {CreditCard} from '../../props/CreditCard';
import {ShoppingBag} from '../../props/Envelope';
import {Badge, SourceNote} from '../../graphics/Financial';
import {Confetti, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import episode from '../../../episodes/BOASVINDAS/episode.json';
import data from '../../../episodes/BOASVINDAS/financial_data.json';
import rawWords from '../../../episodes/BOASVINDAS/BOASVINDAS_words.json';

const FPS = 30;
export const BOASVINDAS_FRAMES = episode.durationInFrames;
const F = (s: number) => Math.round(s * FPS);
const scene = (id: string) => episode.scenes.find((x) => x.sceneId === id)!;
const END_CARD_AT = scene('S11_inscreva_se').endCardAt as number;
export const BOASVINDAS_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: episode.subtitles.corrections, keywords: episode.subtitles.keywords});

const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;

// cartão de texto na tela
const Card: React.FC<{x: number; y: number; w: number; h: number; appear: number; color?: string; rot?: number; children: React.ReactNode}> = ({x, y, w, h, appear, color = PALETTE.branco, rot = 0, children}) =>
  appear <= 0 ? null : (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${appear})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={color} stroke={K} strokeWidth={OUTLINE.objeto} />
      {children}
    </g>
  );
const Txt: React.FC<{y?: number; x?: number; size: number; color?: string; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({y = 0, x = 0, size, color = PALETTE.azulEscuro, anchor = 'middle', children}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={T} fontWeight={800} fontSize={size} fill={color}>{children}</text>
);
// plaquinha de nome (apresentação dos personagens)
const NamePlate: React.FC<{x: number; y: number; name: string; sub: string; appear: number; color?: string}> = ({x, y, name, sub, appear, color = PALETTE.verde}) =>
  appear <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${appear})`}>
      <rect x={-260} y={-70} width={520} height={140} rx={24} fill={color} stroke={K} strokeWidth={OUTLINE.objeto} />
      <Txt y={-4} size={56} color={PALETTE.branco}>{name}</Txt>
      <Txt y={46} size={30} color="#FFF3C4">{sub}</Txt>
    </g>
  );

// =========================== S01 · RUA ===========================
const RY = RUA.characterY;
const ZE_START = 2900;
const ZE_STOP = 4560; // diante da casa 27
const WALK_V = (ZE_STOP - ZE_START) / 6.8;
const zeRuaX = (t: number) => {
  if (t <= 6.3) return ZE_START + WALK_V * Math.max(0, t);
  const u = Math.min(1, (t - 6.3) / 1.0);
  return ZE_START + WALK_V * 6.3 + WALK_V * (u - (u * u) / 2);
};
const Rua: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const rua = ruaBairroLayers({t, lights: kk(t, 6.0, 8.0, Easing.linear)});
  const walking = t < 7.3;
  const zx = zeRuaX(t);
  const expr: ZeExpression = t < 1.6 ? 'happy' : t < 4.0 ? 'excited' : t < 7.0 ? 'surprised' : 'happy';
  const world: SceneLayer = {
    id: 'ze',
    node: (
      <g>
        <ZeRaiz positionX={zx} positionY={RY} scale={RUA.characterScale} expression={expr} pose={walking ? 'standing' : t >= 7.8 ? 'presenting' : 'standing'} animation={walking ? 'walk' : 'idle'} animationIntensity={walking ? 1 - kk(t, 6.6, 7.3, Easing.inOut(Easing.quad)) : 1} walkDistance={walking ? zx - ZE_START : undefined} />
      </g>
    ),
  };
  const cam: CameraState = t < 7.3 ? {x: zx + 260, y: 1180, zoom: 0.92} : {x: lerp(ZE_STOP + 260, ZE_STOP + 80, kk(t, 7.3, 9.0)), y: lerp(1180, 1200, kk(t, 7.3, 9.0)), zoom: lerp(0.92, 1.1, kk(t, 7.3, 9.5))};
  // notificação do salário (1,6 s) e o dinheiro "voando" (pisca, 4,0 s)
  const notif = pop(t, 1.4) * (1 - kk(t, 4.0, 4.3));
  const ov = (
    <g>
      {notif > 0 ? (
        <Card x={width - 380} y={150} w={560} h={130} appear={notif}>
          <rect x={-250} y={-40} width={80} height={80} rx={18} fill={PALETTE.verde} stroke={K} strokeWidth={4} />
          <Txt x={-210} y={18} size={52} color={PALETTE.branco}>$</Txt>
          <Txt x={-140} y={-6} size={40} anchor="start">Salário caiu na conta!</Txt>
          <Txt x={-140} y={38} size={28} color="#6B7A8C" anchor="start">agora mesmo</Txt>
        </Card>
      ) : null}
      {t >= 4.0 && t < 7.0 ? (
        <g>
          {Array.from({length: 9}).map((_, i) => {
            const k = kk(t, 4.0 + i * 0.07, 5.6 + i * 0.07, Easing.out(Easing.quad));
            if (k <= 0 || k >= 1) return null;
            const x0 = width - 380, y0 = 150;
            return <g key={i} transform={`translate(${x0 + Math.cos(i * 1.3) * 500 * k},${y0 - 40 + Math.sin(i * 2.1) * 120 * k - 260 * k}) rotate(${k * 360})`} opacity={1 - k}><Coin r={30} spin={k * 6} /></g>;
          })}
          <Card x={width - 380} y={150} w={360} h={110} appear={pop(t, 4.4) * (1 - kk(t, 6.6, 7.0))} color="#FFE3E3">
            <Txt y={16} size={44} color={PALETTE.vermelho}>Já foi embora…</Txt>
          </Card>
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...rua.background, world, ...rua.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// =========================== S02 · O CANAL (sala) ===========================
const IconeFatura = () => <g><Bill title="FATURA" width={230} rotation={-6} /></g>;
const IconeBoleto = () => (
  <g transform="rotate(5)">
    <rect x={-120} y={-80} width={240} height={160} rx={10} fill={PALETTE.branco} stroke={K} strokeWidth={6} />
    <Txt y={-36} size={34}>BOLETO</Txt>
    {Array.from({length: 18}).map((_, i) => <rect key={i} x={-96 + i * 11} y={-10} width={i % 3 ? 5 : 8} height={60} fill={K} />)}
    <Txt y={74} size={24} color={PALETTE.vermelho}>vence amanhã</Txt>
  </g>
);
const IconePromo = () => (
  <g transform="rotate(-8)">
    <path d="M-130,-60 L90,-60 L140,0 L90,60 L-130,60 Z" fill={PALETTE.vermelho} stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={96} cy={0} r={11} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
    <Txt x={-20} y={16} size={50} color={PALETTE.branco}>PROMO!</Txt>
  </g>
);
const Sala: React.FC<{offset: number; final?: boolean}> = ({offset, final}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const sala = casaRaizSalaLayers({variant: final ? 'noite' : 'tarde', t, tvOn: 0, drawerOpen: 0, calendar: {month: 'DEZ'}, clock: {h: 18, m: (t * 10) % 60}});
  let expr: ZeExpression = 'happy';
  let pose: ZePose = 'standing';
  if (!final) {
    if (t >= 12.4 && t < 14.0) pose = 'thumbs_up';
    if (t >= 17.7 && t < 22.7) expr = t < 20.5 ? 'worried' : 'excited';
  } else {
    if (t < 193.8) { pose = 'presenting'; expr = 'happy'; }
    else if (t < 197.5) { pose = 'thinking'; expr = 'thinking'; }
    else if (t < 199.3) { pose = 'thumbs_up'; expr = 'happy'; }
    else { pose = 'celebrating'; expr = 'laughing'; }
  }
  const world: SceneLayer = {id: 'ze', node: <ZeRaiz positionX={1500} positionY={SALA.characterY} scale={SALA.characterScale} expression={expr} pose={pose} animation={pose === 'celebrating' ? 'jump' : 'idle'} />};
  const cam: CameraState = final ? {x: 1700, y: 1150, zoom: lerp(0.95, 1.05, kk(t, 189.7, 201))} : {x: lerp(1750, 1650, kk(t, 10.6, 22.7, Easing.linear)), y: 1150, zoom: 0.95};
  const logo = final ? 0 : pop(t, 11.2) * (1 - kk(t, 17.2, 17.6));
  const ov = final ? (
    <g>
      {/* inscreva-se + sininho */}
      <g transform={`translate(${cx + 420},${330}) scale(${pop(t, 192.0) * (1 - kk(t, 199.2, 199.6))})`}>
        <rect x={-250} y={-60} width={500} height={120} rx={60} fill={t >= 192.6 ? '#D62828' : PALETTE.vermelho} stroke={K} strokeWidth={6} />
        <Txt y={18} size={52} color={PALETTE.branco}>{t >= 192.6 ? 'INSCRITO ✓' : 'INSCREVA-SE'}</Txt>
      </g>
      <g transform={`translate(${cx + 760},330) scale(${pop(t, 193.1) * (1 - kk(t, 199.2, 199.6))}) rotate(${t >= 193.2 && t < 194.2 ? Math.sin(t * 40) * 18 : 0})`}>
        <path d="M-40,30 Q-40,-50 0,-56 Q40,-50 40,30 L52,44 L-52,44 Z" fill={PALETTE.amarelo} stroke={K} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={0} cy={56} r={12} fill={PALETTE.amarelo} stroke={K} strokeWidth={5} />
      </g>
      <Card x={cx + 460} y={600} w={760} h={150} appear={pop(t, 194.4) * (1 - kk(t, 199.2, 199.6))}>
        <circle cx={-310} cy={0} r={40} fill={PALETTE.azulClaro} stroke={K} strokeWidth={5} />
        <Txt x={-250} y={-12} size={36} anchor="start">Qual armadilha do dinheiro</Txt>
        <Txt x={-250} y={36} size={36} anchor="start" color={PALETTE.vermelho}>já te pegou? 💬</Txt>
      </Card>
      {t >= 199.6 ? (
        <g transform={`translate(${cx + 430},${height * 0.36}) scale(${pop(t, 199.6)})`}>
          <circle r={190} fill={PALETTE.branco} stroke={K} strokeWidth={8} />
          <image href={staticFile('logos/oficial/logo_pobre_raiz_v1_circulo.png')} x={-180} y={-180} width={360} height={360} />
        </g>
      ) : null}
      {t >= 199.6 ? <g transform={`translate(${cx + 430},${height * 0.36})`}><Confetti progress={kk(t, 199.6, 201.8, Easing.linear)} count={26} spread={520} /></g> : null}
    </g>
  ) : (
    <g>
      {logo > 0 ? (
        <g transform={`translate(${cx + 420},${380}) scale(${logo})`}>
          <circle r={230} fill={PALETTE.branco} stroke={K} strokeWidth={8} />
          <image href={staticFile('logos/oficial/logo_pobre_raiz_v1_circulo.png')} x={-220} y={-220} width={440} height={440} />
          <SparkleBurst progress={kk(t, 11.3, 12.6, Easing.linear)} radius={330} />
        </g>
      ) : null}
      {t >= 12.4 && t < 17.6 ? <g transform={`translate(${cx + 420},700)`} opacity={1 - kk(t, 17.2, 17.6)}><Badge text="Finanças sem frescura!" tone="progresso" appear={kk(t, 12.4, 12.7)} size={56} /></g> : null}
      {t >= 17.6 ? (
        <g opacity={1 - kk(t, 22.3, 22.7)}>
          <g transform={`translate(${cx + 120},${330}) scale(${pop(t, 17.9) * 1.05})`}><IconeFatura /></g>
          <g transform={`translate(${cx + 470},${560}) scale(${pop(t, 19.1)})`}><IconeBoleto /></g>
          <g transform={`translate(${cx + 780},${330}) scale(${pop(t, 20.7)})`}><IconePromo /></g>
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...sala.background, world, ...sala.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// =========================== S03–S05, S07 · PALCO ===========================
const moodAt = (t: number): PalcoMood => (t < 51.9 ? 'ouro' : t < 71.7 ? 'vermelho' : 'azul');
const Selo: React.FC<{label: string; icon: React.ReactNode; appear: number; cross: number}> = ({label, icon, appear, cross}) =>
  appear <= 0 ? null : (
    <g transform={`scale(${appear})`}>
      <rect x={-190} y={-170} width={380} height={340} rx={30} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
      <g transform="translate(0,-40)">{icon}</g>
      <Txt y={120} size={40}>{label}</Txt>
      {cross > 0 ? <g opacity={cross} stroke={PALETTE.vermelho} strokeWidth={26} strokeLinecap="round"><path d={`M${-150 * cross},${-140 * cross} L${150 * cross},${140 * cross}`} /><path d={`M${150 * cross},${-140 * cross} L${-150 * cross},${140 * cross}`} /></g> : null}
    </g>
  );
const IconLousa = () => <g><rect x={-110} y={-70} width={220} height={140} rx={10} fill="#2F5D50" stroke={K} strokeWidth={6} /><path d="M-80,-30 L60,-30 M-80,0 L40,0 M-80,30 L70,30" stroke="#E8F1EC" strokeWidth={6} strokeLinecap="round" /><Txt x={70} y={-50} size={26} color="#E8F1EC">zzz</Txt></g>;
const IconGuru = () => <g><circle cx={0} cy={-40} r={44} fill="#F2C9A0" stroke={K} strokeWidth={6} /><path d="M-30,-56 L30,-56" stroke={K} strokeWidth={10} /><path d="M-70,80 L-50,0 L50,0 L70,80 Z" fill="#2B2B2B" stroke={K} strokeWidth={6} /><path d="M60,-10 L120,-70 M95,-70 L120,-70 L120,-45" fill="none" stroke={PALETTE.verde} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>;
const IconSaco = () => <g><path d="M-80,70 Q-100,-10 -40,-40 L-30,-70 L30,-70 L40,-40 Q100,-10 80,70 Z" fill="#D8B36A" stroke={K} strokeWidth={6} strokeLinejoin="round" /><Txt y={40} size={70} color="#7A4A2B">$</Txt></g>;

// silhuetas "em breve" (camada preta com contorno de luz; não revela detalhes antes da estreia)
const SILHUETAS: {nome: string; sub: string; at: number; look: FiguranteLook; x: number; held?: {left?: React.ReactNode; right?: React.ReactNode}; pose?: ZePose}[] = [
  {nome: 'DONA RAIZ', sub: 'a rainha do orçamento', at: 102.7, x: 1180, look: {pele: '#000', camisa: '#000', calca: '#000', cabelo: '#000', hair: 'coque', saia: true}, pose: 'holding_phone', held: {right: <rect x={-50} y={-70} width={100} height={130} rx={8} fill="#000" />}},
  {nome: 'JUNINHO OSTENTAÇÃO', sub: 'gasta para parecer rico', at: 106.4, x: 1700, look: {pele: '#000', camisa: '#000', calca: '#000', cabelo: '#000', hair: 'curto', oculos: true}, held: {left: <ShoppingBag width={110} color="#000" />, right: <ShoppingBag width={110} color="#000" />}},
  {nome: 'SEU REAL', sub: 'sabedoria de outras épocas', at: 111.2, x: 2220, look: {pele: '#000', camisa: '#000', calca: '#000', cabelo: '#000', hair: 'careca'}, pose: 'holding_phone', held: {right: <rect x={-8} y={-10} width={16} height={260} rx={6} fill="#000" />}},
];

const Palco: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const mood = moodAt(t);
  const palco = palcoDestaqueLayers({t, mood, beams: t >= 99.9 ? 3 : 1});
  const Y = PALCO.characterY;
  // ---- Zé (S04)
  let zeE: ZeExpression = 'happy';
  let zeP: ZePose = 'standing';
  if (t >= 32.8 && t < 51.9) {
    if (t < 37.7) { zeE = 'neutral'; }
    else if (t < 38.7) { zeE = 'happy'; zeP = 'presenting'; }
    else if (t < 41.7) { zeE = 'confident'; zeP = 'hands_on_hips'; }
    else if (t < 43.6) { zeE = 'surprised'; zeP = 'worried'; }
    else if (t < 45.5) { zeE = 'neutral'; }
    else if (t < 46.0) { zeE = 'worried'; zeP = 'checking_pockets'; }
    else if (t < 47.0) { zeE = 'confused'; zeP = 'hands_on_head'; }
    else if (t < 48.1) { zeE = 'sad'; zeP = 'defeated'; }
    else if (t < 50.5) { zeE = 'excited'; zeP = 'celebrating'; }
    else { zeE = 'happy'; zeP = 'thumbs_up'; }
  }
  if (t >= 66.7 && t < 71.7) { zeE = 'determined'; zeP = 'hands_on_hips'; }
  const zeIn = (t >= 32.8 && t < 51.9) ? kk(t, 36.9, 37.6) : t >= 66.7 && t < 71.7 ? kk(t, 66.7, 67.3) : 0;
  const zeX = t >= 66.7 && t < 71.7 ? 1250 : 1700;
  // ---- Jureco (S05)
  const jureco = t >= 51.9 && t < 71.7;
  const jState = !jureco ? 0 : t < 57.8 ? 1 : t < 63.4 ? 1 + kk(t, 58.5, 59.3) * 0.7 + kk(t, 60.2, 61.0) * 0.6 + kk(t, 62.1, 62.9) * 0.7 : t < 64.8 ? 3 : 3 - kk(t, 64.8, 65.6) * 2;
  const jSpawn = kk(t, 54.0, 55.0);
  const jGone = kk(t, 66.0, 66.6);
  const jExpr: JurecoExpression = t < 57.8 ? 'mischievous' : t < 63.4 ? 'greedy' : t < 65.6 ? 'scared' : 'defeated';
  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        {zeIn > 0 ? <g opacity={zeIn}><ZeRaiz positionX={zeX} positionY={Y} scale={1.15} expression={zeE} pose={zeP} animation={zeP === 'celebrating' ? 'jump' : 'idle'} /></g> : null}
        {jureco && jSpawn > 0 && jGone < 1 ? <Jureco positionX={t >= 66.7 ? 2200 : 1450} positionY={Y} scale={1.55} debtState={Math.max(0.6, jState)} spawn={jSpawn} disappear={jGone} expression={jExpr} animation={t >= 63.4 && t < 66 ? 'scared' : 'idle'} /> : null}
        {/* S07: silhuetas */}
        {t >= 99.9 ? SILHUETAS.map((s) => {
          const a = kk(t, s.at - 0.2, s.at + 0.4);
          if (a <= 0) return null;
          return (
            <g key={s.nome} opacity={a}>
              <ellipse cx={s.x} cy={Y - 330} rx={260} ry={420} fill="#FFF3C4" opacity={0.16 * a} />
              <g style={{filter: 'drop-shadow(0 0 10px rgba(255,236,170,0.95))'}}>
                <Figurante look={s.look} positionX={s.x} positionY={Y} scale={1.25} pose={s.pose ?? 'standing'} expression="neutral" held={s.held} shadow={false} animation="none" />
              </g>
            </g>
          );
        }) : null}
      </g>
    ),
  };
  const cam: CameraState = t < 32.8 ? {x: 1700, y: 1050, zoom: 0.85} : t < 99.9 ? {x: 1700, y: 1080, zoom: lerp(0.85, 0.95, kk(t, 37, 40))} : {x: 1700, y: 1060, zoom: 0.82};
  const ov = (
    <g>
      {/* S03: sem aula chata / sem guru / sem promessa de ficar rico, depois "um passo de cada vez, com histórias" */}
      {t < 32.8 ? (
        <g>
          <g opacity={1 - kk(t, 26.5, 26.9)}>
            <g transform={`translate(${cx - 560},${height * 0.42}) scale(1.3)`}><Selo label="aula chata" icon={<IconLousa />} appear={pop(t, 22.8)} cross={kk(t, 23.3, 23.6)} /></g>
            <g transform={`translate(${cx},${height * 0.42}) scale(1.3)`}><Selo label="papo de guru" icon={<IconGuru />} appear={pop(t, 24.0)} cross={kk(t, 24.6, 24.9)} /></g>
            <g transform={`translate(${cx + 560},${height * 0.42}) scale(1.3)`}><Selo label="ficar rico fácil" icon={<IconSaco />} appear={pop(t, 25.2)} cross={kk(t, 26.0, 26.3)} /></g>
          </g>
          {t >= 26.9 ? (
            <g>
              {t < 29.0 ? <Card x={cx} y={height * 0.4} w={1000} h={180} appear={pop(t, 26.9)}><Txt y={22} size={72}>A nossa promessa é outra:</Txt></Card> : null}
              {t >= 29.0 ? <Card x={cx} y={height * 0.2} w={1240} h={150} appear={pop(t, 29.0)}><Txt y={-4} size={60}>Entender o dinheiro,</Txt><Txt y={52} size={40} color={PALETTE.verde}>um passo de cada vez</Txt></Card> : null}
              {[0, 1, 2, 3].map((i) => {
                const a = pop(t, 30.2 + i * 0.25);
                return a > 0 ? <g key={i} transform={`translate(${cx - 620 + i * 300},${height * 0.7 - i * 95}) scale(${a * 1.4})`}><rect x={-110} y={-30} width={220} height={60} rx={14} fill="#F2C14E" stroke={K} strokeWidth={6} /><Txt y={14} size={30} color="#7A4A2B">{`passo ${i + 1}`}</Txt></g> : null;
              })}
              <g transform={`translate(${cx + 640},${height * 0.5}) scale(${pop(t, 31.9) * 0.7})`}><LivroCauso titulo={['COM', 'HISTÓRIAS']} cor={PALETTE.verde} icone={<IconeAmpulhetaMoeda />} open={0} /></g>
            </g>
          ) : null}
        </g>
      ) : null}
      {/* S04: o Zé */}
      {t >= 32.8 && t < 51.9 ? (
        <g>
          {t < 35.4 ? <g transform={`translate(${cx},${height * 0.3})`}><Badge text="Toda história precisa de alguém…" tone="neutro" appear={kk(t, 33.0, 33.3)} size={60} /></g> : null}
          {t >= 35.4 && t < 37.6 ? <g transform={`translate(${cx},${height * 0.3})`}><Badge text="Apresentando a turma!" tone="atencao" appear={kk(t, 35.5, 35.8)} size={64} /></g> : null}
          <NamePlate x={cx + 520} y={height * 0.3} name="ZÉ RAIZ" sub="trabalhador e gente boa" appear={pop(t, 37.7)} />
          {t >= 42.0 && t < 43.6 ? <g transform={`translate(${cx - 520},${height * 0.3})`}><Badge text="Ímã de armadilhas" tone="alerta" appear={kk(t, 42.2, 42.5)} size={46} /></g> : null}
          {t >= 45.2 ? (
            <g transform={`translate(${cx - 560},${height * 0.36})`}>
              {[{w: 'erra', at: 45.5}, {w: 'se enrola', at: 46.0}, {w: 'quase desiste', at: 47.0}, {w: 'mas APRENDE!', at: 48.1}].map((s, i) => (
                <g key={s.w} transform={`translate(0,${i * 80})`}><Badge text={s.w} tone={i === 3 ? 'progresso' : 'neutro'} appear={kk(t, s.at, s.at + 0.25)} size={44} /></g>
              ))}
            </g>
          ) : null}
          {t >= 50.4 ? <g transform={`translate(${cx + 520},${height * 0.52})`}><Badge text="e você aprende junto" tone="progresso" appear={kk(t, 50.5, 50.8)} size={46} /></g> : null}
        </g>
      ) : null}
      {/* S05: o Jureco */}
      {jureco ? (
        <g>
          <NamePlate x={cx + 520} y={height * 0.28} name="JURECO" sub="o monstrinho das dívidas" appear={pop(t, 53.9) * (1 - kk(t, 57.6, 57.9))} color={PALETTE.vermelho} />
          {t >= 55.0 && t < 57.8 ? <g transform={`translate(${cx - 520},${height * 0.4}) scale(${pop(t, 55.2)})`}><Bill title="DÍVIDA" width={230} rotation={-8} /></g> : null}
          {[{w: '+ juros', at: 59.2}, {w: '+ pagamento mínimo', at: 60.2}, {w: '+ parcela esquecida', at: 62.1}].map((s, i) => (t >= s.at && t < 63.5 ? <g key={s.w} transform={`translate(${cx + 500},${height * 0.24 + i * 90})`}><Badge text={s.w} tone="alerta" appear={kk(t, s.at, s.at + 0.25)} size={46} /></g> : null))}
          {t >= 63.4 && t < 66.7 ? <g transform={`translate(${cx},${height * 0.22})`}><Badge text="A boa notícia: dívida paga, Jureco some!" tone="progresso" appear={kk(t, 63.6, 63.9)} size={50} /></g> : null}
          {t >= 66.0 && t < 67.0 ? <g transform={`translate(${cx},${height * 0.55})`}><SparkleBurst progress={kk(t, 66.0, 66.9, Easing.linear)} radius={300} /></g> : null}
          {t >= 66.7 ? <g transform={`translate(${cx + 330},${height * 0.4})`}><Badge text="Missão: fazer o Jureco desaparecer" tone="progresso" appear={kk(t, 69.4, 69.7)} size={48} /></g> : null}
        </g>
      ) : null}
      {/* S07: em breve */}
      {t >= 99.9 ? (
        <g>
          <g transform={`translate(${cx},${height * 0.14})`}><Badge text="A turma vai crescer" tone="atencao" appear={kk(t, 100.2, 100.5)} size={56} /></g>
          {SILHUETAS.map((s, i) => {
            const a = pop(t, s.at + 0.1);
            const sx = cx + (i - 1) * 520;
            return a > 0 ? (
              <g key={s.nome} transform={`translate(${sx},${height * 0.29}) scale(${a})`}>
                <rect x={-240} y={-58} width={480} height={116} rx={20} fill="#1E2A44" stroke={K} strokeWidth={5} opacity={0.92} />
                <Txt y={-6} size={s.nome.length > 12 ? 34 : 44} color={PALETTE.branco}>{s.nome}</Txt>
                <Txt y={36} size={26} color="#FFE7A0">{s.sub}</Txt>
                <g transform="translate(170,-74) rotate(12)"><rect x={-80} y={-24} width={160} height={48} rx={10} fill={PALETTE.amarelo} stroke={K} strokeWidth={4} /><Txt y={11} size={26} color={PALETTE.vermelho}>EM BREVE</Txt></g>
              </g>
            ) : null;
          })}
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...palco.background, world, ...palco.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// =========================== S06 · SR. JUROS (banco) ===========================
const sjAt = (t: number): {e: SrJurosExpression; p: SrJurosPose} => {
  if (t < 74.4) return {e: 'confianca', p: 'standing' as SrJurosPose};
  if (t < 76.5) return {e: 'simpatia', p: 'bow'};
  if (t < 77.6) return {e: 'simpatia', p: 'standing' as SrJurosPose};
  if (t < 78.9) return {e: 'confianca', p: 'adjusting_tie'};
  if (t < 86.9) return {e: 'persuasao', p: 'offering'};
  if (t < 94.8) return {e: 'ganancia', p: 'rubbing_hands'};
  if (t < 97.3) return {e: 'confianca', p: 'offering'};
  return {e: 'frustracao', p: 'standing' as SrJurosPose};
};
const Banco: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const bank = bancoEscritorioLayers({t, calendar: {month: 'DEZ'}});
  const sj = sjAt(t);
  const zeIn = kk(t, 94.8, 95.4);
  const offer = (at: number, node: React.ReactNode, x: number) => (t >= at && t < 89.0 ? <g transform={`translate(${x},${height * 0.3}) scale(${pop(t, at)})`}>{node}</g> : null);
  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        {t < 74.4 ? <Jureco positionX={1550} positionY={BANCO.characterY} scale={1.5} debtState={1} expression="mischievous" animation="idle" spawn={kk(t, 72.0, 72.6)} disappear={kk(t, 74.0, 74.4)} /> : null}
        <SrJuros positionX={2150} positionY={BANCO.characterY} scale={1.05} facing={-1} expression={sj.e} pose={sj.p} tieSwing={t >= 97.3 ? -18 * kk(t, 97.6, 98.2) : 0} />
        {zeIn > 0 ? (
          <g opacity={zeIn}>
            <ZeRaiz positionX={1300} positionY={BANCO.characterY} scale={1.05} expression={t < 97.3 ? 'thinking' : 'confident'} pose="standing" armOverride={t >= 97.0 ? {right: {raise: 72, bend: -18, hand: 'open'}} : undefined} />
          </g>
        ) : null}
      </g>
    ),
  };
  const ov = (
    <g>
      <NamePlate x={cx - 480} y={height * 0.22} name="SR. JUROS" sub="sempre sorrindo, sempre elegante" appear={pop(t, 74.6) * (1 - kk(t, 80.9, 81.2))} color={PALETTE.azulEscuro} />
      {offer(81.5, <g><CreditCard width={240} label="LIMITE +" /></g>, cx - 600)}
      {offer(82.7, <Card x={0} y={0} w={300} h={140} appear={1}><Txt y={-6} size={44}>12×</Txt><Txt y={42} size={30} color={PALETTE.verde}>facinho</Txt></Card>, cx - 250)}
      {offer(84.6, <g><rect x={-200} y={-55} width={400} height={110} rx={55} fill={PALETTE.verde} stroke={K} strokeWidth={6} /><Txt y={14} size={40} color={PALETTE.branco}>PAGAR MÍNIMO</Txt></g>, cx + 120)}
      {t >= 89.0 && t < 95.0 ? (
        <g>
          <Card x={cx - 380} y={height * 0.3} w={760} h={250} appear={pop(t, 89.1)}>
            <Txt y={-62} size={40}>Juros do rotativo do cartão</Txt>
            <Txt y={40} size={110} color={PALETTE.vermelho}>+ de 400%</Txt>
            <Txt y={96} size={34}>ao ano, em média</Txt>
          </Card>
          <SourceNote text={data.textos.fonte} width={width} y={height * 0.62} appear={kk(t, 93.7, 94.0)} />
        </g>
      ) : null}
      {t >= 96.8 ? <g transform={`translate(${cx - 380},${height * 0.25})`}><Badge text="Com educação, mas NÃO." tone="progresso" appear={kk(t, 98.2, 98.5)} size={54} /></g> : null}
    </g>
  );
  const cam: CameraState = {x: lerp(1900, 1800, kk(t, 94.6, 95.6)), y: 1180, zoom: 0.92};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...bank.background, world, ...bank.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// =========================== S08 · CAUSOS (estante) ===========================
const Causos: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const pullC = kk(t, 122.4, 123.2, Easing.inOut(Easing.cubic)), openC = kk(t, 123.2, 123.9, Easing.inOut(Easing.cubic));
  const awayC = kk(t, 126.0, 126.6, Easing.inOut(Easing.cubic));
  const pullH = kk(t, 126.6, 127.4, Easing.inOut(Easing.cubic)), openH = kk(t, 127.5, 128.2, Easing.inOut(Easing.cubic));
  const final = kk(t, 136.2, 136.9, Easing.inOut(Easing.cubic));
  const est = estanteLayers({t, pulled: {comedia: pullC > 0, historia: pullH > 0}});
  const cam: CameraState = {x: 1700, y: 900, zoom: lerp(0.62, 0.68, kk(t, 116.3, 141, Easing.linear))};
  const bookC = pullC > 0 ? (
    <g transform={`translate(${lerp(lerp(width * 0.4, cx, pullC), width * 0.3, final)},${lerp(lerp(height * 0.35, height * 0.5, pullC), height * 0.52, final)}) scale(${lerp(0.15, 0.78, pullC) * (1 - awayC * (1 - final)) * lerp(1, 0.55 / 0.78, final)})`}>
      <LivroCauso titulo={['COMÉDIA']} cor="#E8A33A" icone={<IconeRisada />} open={openC * (1 - final)} left={<g transform="translate(0,60)"><MascaraComedia t={t} s={1.2} /></g>}><g transform="scale(1.5)"><IconeRisada /></g></LivroCauso>
    </g>
  ) : null;
  const bookH = pullH > 0 ? (
    <g transform={`translate(${lerp(lerp(width * 0.62, cx, pullH), width * 0.7, final)},${lerp(lerp(height * 0.45, height * 0.5, pullH), height * 0.52, final)}) scale(${lerp(0.15, 0.78, pullH) * lerp(1, 0.55 / 0.78, final)})`}>
      <LivroCauso titulo={['DINHEIRO', 'NA HISTÓRIA']} cor="#7A4A2B" icone={<IconeAmpulhetaMoeda />} open={openH * (1 - final)} left={<g><g transform={`translate(-20,-150) scale(${pop(t, 129.4)})`}><EtiquetaTrocando t={t} s={1.2} /></g><g transform={`translate(0,170) scale(${pop(t, 131.7)})`}><CedulaTroca k={kk(t, 132.0, 132.7)} s={1.2} /></g></g>}>
        <g transform={`translate(0,40) scale(${pop(t, 133.6)})`}><TulipaBalanca tilt={kk(t, 134.4, 135.4)} s={1.15} /></g>
      </LivroCauso>
    </g>
  ) : null;
  const ov = (
    <g>
      <g transform={`translate(${cx},${height * 0.12})`} opacity={1 - kk(t, 121.9, 122.3)}><Badge text="Segunda linha do canal: CAUSOS DO DINHEIRO" tone="atencao" appear={kk(t, 119.8, 120.1)} size={52} /></g>
      {awayC < 1 || final > 0 ? bookC : null}
      {bookH}
      {t >= 122.4 && t < 126.0 ? <g transform={`translate(${cx},${height * 0.1})`}><Badge text="Comédia" tone="atencao" appear={kk(t, 122.6, 122.9)} size={52} /></g> : null}
      {t >= 126.6 && t < 136.2 ? <g transform={`translate(${cx},${height * 0.1})`}><Badge text="Dinheiro na História" tone="neutro" appear={kk(t, 126.8, 127.1)} size={52} /></g> : null}
      {t >= 136.2 ? <g transform={`translate(${cx},${height * 0.14})`}><Badge text="Toda história termina com uma lição de dinheiro" tone="progresso" appear={kk(t, 139.8, 140.1)} size={50} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...est.background, ...est.foreground, {id: 'livros', screenSpace: true, node: ov}]} />;
};

// =========================== S09 · COMBINADOS (estúdio) ===========================
const COMBINADOS = [
  {t: 'Números conferidos em fontes oficiais', at: 145.6},
  {t: 'Valores das histórias são exemplos (avisados)', at: 148.9},
  {t: 'Sem marcas e sem indicação de banco', at: 152.8},
  {t: 'Sem recomendação de investimento', at: 154.5},
  {t: 'Ninguém aqui ri de quem está apertado', at: 160.2},
];
const Combinados: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const layers = estudioFinanceiroLayers({t, mood: 'progresso'});
  const week = t >= 164.4;
  const ov = (
    <g>
      {!week ? (
        <Card x={cx} y={height * 0.47} w={1260} h={700} appear={pop(t, 141.2)}>
          <Txt y={-270} size={62}>Nossos combinados com você</Txt>
          {COMBINADOS.map((c, i) => {
            const a = kk(t, c.at, c.at + 0.3);
            return (
              <g key={c.t} transform={`translate(-540,${-160 + i * 105})`} opacity={0.25 + 0.75 * a}>
                <rect x={-30} y={-36} width={60} height={60} rx={12} fill={a > 0.5 ? PALETTE.verde : PALETTE.branco} stroke={K} strokeWidth={5} />
                {a > 0.5 ? <path d="M-16,-8 L-4,6 L18,-22" fill="none" stroke={PALETTE.branco} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /> : null}
                <Txt x={60} y={8} size={44} anchor="start">{c.t}</Txt>
              </g>
            );
          })}
        </Card>
      ) : (
        <g>
          <Txt x={cx} y={height * 0.2} size={66}>Toda semana no canal</Txt>
          {['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'].map((d, i) => {
            const x = cx - 3 * 230 + i * 230;
            // agenda D21: 1 curto original por dia às 12h + 2 longos (qua 19h · dom 10h)
            const curto = true;
            const longo = i === 2 ? '19h' : i === 6 ? '10h' : null;
            const a = pop(t, 164.6 + i * 0.08);
            return (
              <g key={d} transform={`translate(${x},${height * 0.5}) scale(${a})`}>
                <rect x={-95} y={-130} width={190} height={260} rx={20} fill={PALETTE.branco} stroke={K} strokeWidth={6} />
                <rect x={-95} y={-130} width={190} height={66} rx={20} fill={PALETTE.verde} stroke={K} strokeWidth={6} />
                <Txt y={-84} size={36} color={PALETTE.branco}>{d}</Txt>
                {curto ? <g opacity={kk(t, 165.6 + i * 0.05, 165.9 + i * 0.05)}><rect x={-78} y={-52} width={156} height={78} rx={14} fill={PALETTE.azulClaro} stroke={K} strokeWidth={5} /><Txt y={-18} size={28}>curto</Txt><Txt y={14} size={26}>12h</Txt></g> : null}
                {longo ? <g opacity={kk(t, 167.7, 168.0)}><rect x={-78} y={38} width={156} height={78} rx={14} fill={PALETTE.roxo} stroke={K} strokeWidth={5} /><Txt y={72} size={28} color={PALETTE.branco}>longo</Txt><Txt y={104} size={26} color={PALETTE.branco}>{longo}</Txt></g> : null}
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
  return <SceneView camera={{x: 1700, y: 960, zoom: 0.9}} base={{x: 1700, y: 960}} layers={[...layers, {id: 'info', screenSpace: true, node: ov}]} />;
};

// =========================== S10 · PRIMEIRA LIÇÃO (finanças) ===========================
const GASTOS = [
  {d: 0, txt: 'cafezinho', at: 178.3}, {d: 1, txt: 'passagem', at: 179.2}, {d: 2, txt: 'aplicativo', at: 180.0},
  {d: 3, txt: 'lanche', at: 180.5}, {d: 4, txt: 'mercado', at: 180.9}, {d: 5, txt: 'cafezinho', at: 181.3}, {d: 6, txt: 'delivery', at: 181.7},
  {d: 0, txt: 'passagem', at: 182.0}, {d: 2, txt: 'lanche', at: 182.3}, {d: 4, txt: 'app', at: 182.6}, {d: 6, txt: 'presente', at: 182.9},
];
const Licao: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const fin = casaRaizFinancasLayers({calendar: {month: 'DEZ'}});
  const zeE: ZeExpression = t < 186.6 ? (t < 184.7 ? 'thinking' : 'neutral') : t < 188.4 ? 'surprised' : 'determined';
  const world: SceneLayer = {id: 'ze', node: <ZeRaiz positionX={1150} positionY={FINANCAS.characterY} scale={1.05} expression={zeE} pose={t < 186.6 ? 'holding_phone' : t < 188.4 ? 'hands_on_head' : 'hands_on_hips'} animation={t >= 186.6 && t < 187.4 ? 'shake' : 'idle'} />};
  const ov = (
    <g>
      <g transform={`translate(${cx},${height * 0.1})`}><Badge text="Sua primeira lição" tone="atencao" appear={kk(t, 172.9, 173.2)} size={58} /></g>
      <Card x={cx + 340} y={height * 0.5} w={1100} h={620} appear={pop(t, 174.0)} color="#FFFBEA" rot={-1}>
        <Txt y={-240} size={50}>7 dias anotando TUDO</Txt>
        {['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'].map((d, i) => (
          <g key={d} transform={`translate(${-456 + i * 152},-170)`}>
            <Txt y={0} size={30} color={PALETTE.verde}>{d}</Txt>
            <path d="M-76,16 L-76,380" stroke="#E2D5B5" strokeWidth={3} />
          </g>
        ))}
        {GASTOS.map((g, k) => {
          const a = kk(t, g.at, g.at + 0.2);
          const row = GASTOS.slice(0, k).filter((x) => x.d === g.d).length;
          return a > 0 ? <g key={k} opacity={a} transform={`translate(${-456 + g.d * 152},${-110 + row * 60})`}><Txt size={26} color={PALETTE.azulEscuro}>{g.txt}</Txt></g> : null;
        })}
        {t >= 186.6 ? <g transform="translate(0,250)"><Badge text="Quase todo mundo leva um susto!" tone="alerta" appear={kk(t, 186.8, 187.1)} size={40} /></g> : null}
      </Card>
      {t >= 182.4 && t < 186.6 ? <g transform={`translate(${cx + 340},${height * 0.93})`}><Badge text="Não precisa mudar nada ainda. Só anotar." tone="neutro" appear={kk(t, 182.6, 182.9)} size={40} /></g> : null}
      {t >= 188.4 ? <g transform={`translate(${cx + 340},${height * 0.93})`}><Badge text="É desse susto que começa a mudança" tone="progresso" appear={kk(t, 188.6, 188.9)} size={44} /></g> : null}
    </g>
  );
  return <SceneView camera={{x: 1750, y: 1150, zoom: 0.92}} base={{x: 1750, y: 1150}} layers={[...fin.background, world, ...fin.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// =========================== montagem ===========================
const NARR = episode.narration;
export const BOASVINDAS: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const sc = (id: string) => ({from: F(scene(id).start), to: F(scene(id).end)});
  const seq = (r: {from: number; to: number}, node: React.ReactNode, flash = true) => (
    <Sequence from={r.from} durationInFrames={r.to - r.from} layout="none">{node}{flash ? <Flash frame={frame} at={r.from} /> : null}</Sequence>
  );
  const s1 = sc('S01_rua'), s2 = sc('S02_o_canal');
  const palcoA = {from: F(scene('S03_sem_frescura').start), to: F(scene('S05_jureco').end)};
  const s6 = sc('S06_sr_juros'), s7 = sc('S07_em_breve'), s8 = sc('S08_causos'), s9 = sc('S09_combinados'), s10 = sc('S10_primeira_licao');
  const s11 = {from: F(scene('S11_inscreva_se').start), to: F(END_CARD_AT)};
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      {NARR.map((p, i) => {
        const from = 'from' in p ? (p.from as number) : 0;
        return (
          <Sequence key={i} from={F(p.start)} durationInFrames={F(p.duration)} layout="none">
            <Audio src={staticFile(p.file)} trimBefore={F(from)} trimAfter={F(from + p.duration)} />
          </Sequence>
        );
      })}
      {seq(s1, <Rua offset={s1.from} />, false)}
      {seq(s2, <Sala offset={s2.from} />)}
      {seq(palcoA, <Palco offset={palcoA.from} />)}
      {seq(s6, <Banco offset={s6.from} />)}
      {seq(s7, <Palco offset={s7.from} />)}
      {seq(s8, <Causos offset={s8.from} />)}
      {seq(s9, <Combinados offset={s9.from} />)}
      {seq(s10, <Licao offset={s10.from} />)}
      {seq(s11, <Sala offset={s11.from} final />)}
      <Sequence from={F(END_CARD_AT)} durationInFrames={BOASVINDAS_FRAMES - F(END_CARD_AT)}><EndCard /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={F(END_CARD_AT)} layout="none"><WordCaption tokens={BOASVINDAS_TOKENS} /></Sequence> : null}
      {/* efeitos sonoros */}
      <SoundCue sfx="notification" at={F(1.5)} db={-14} />
      <SoundCue sfx="whoosh" at={F(4.0)} db={-14} />
      <SoundCue sfx="coin" at={F(4.2)} db={-16} />
      <SoundCue sfx="brandSignature" at={F(11.2)} db={-16} />
      <SoundCue sfx="pop" at={F(17.9)} db={-16} />
      <SoundCue sfx="pop" at={F(19.1)} db={-16} />
      <SoundCue sfx="pop" at={F(20.7)} db={-16} />
      <SoundCue sfx="stamp" at={F(23.4)} db={-14} />
      <SoundCue sfx="stamp" at={F(24.7)} db={-14} />
      <SoundCue sfx="stamp" at={F(26.1)} db={-14} />
      <SoundCue sfx="tick" at={F(30.2)} db={-12} />
      <SoundCue sfx="surprise" at={F(37.6)} db={-16} />
      <SoundCue sfx="boing" at={F(42.2)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(48.1)} db={-14} />
      <SoundCue sfx="jurecoSpawn" at={F(54.0)} db={-10} />
      <SoundCue sfx="jurecoGrow" at={F(58.6)} db={-12} />
      <SoundCue sfx="jurecoGrow" at={F(60.3)} db={-12} />
      <SoundCue sfx="jurecoGrow" at={F(62.2)} db={-12} />
      <SoundCue sfx="jurecoShrink" at={F(64.8)} db={-12} />
      <SoundCue sfx="jurecoDisappear" at={F(66.0)} db={-10} />
      <SoundCue sfx="srJurosTada" at={F(74.6)} db={-14} />
      <SoundCue sfx="pop" at={F(81.5)} db={-14} />
      <SoundCue sfx="pop" at={F(82.7)} db={-14} />
      <SoundCue sfx="pop" at={F(84.6)} db={-14} />
      <SoundCue sfx="stamp" at={F(89.1)} db={-12} />
      <SoundCue sfx="srJurosSad" at={F(97.5)} db={-12} />
      <SoundCue sfx="whoosh" at={F(102.6)} db={-16} />
      <SoundCue sfx="whoosh" at={F(106.3)} db={-16} />
      <SoundCue sfx="whoosh" at={F(111.1)} db={-16} />
      <SoundCue sfx="whoosh" at={F(122.4)} db={-14} />
      <SoundCue sfx="whoosh" at={F(126.6)} db={-14} />
      <SoundCue sfx="tick" at={F(145.6)} db={-12} />
      <SoundCue sfx="tick" at={F(148.9)} db={-12} />
      <SoundCue sfx="tick" at={F(152.8)} db={-12} />
      <SoundCue sfx="tick" at={F(154.5)} db={-12} />
      <SoundCue sfx="tick" at={F(160.2)} db={-12} />
      <SoundCue sfx="pop" at={F(174.0)} db={-14} />
      <SoundCue sfx="surprise" at={F(186.8)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(188.6)} db={-14} />
      <SoundCue sfx="pop" at={F(192.0)} db={-12} />
      <SoundCue sfx="notification" at={F(193.2)} db={-12} />
      <SoundCue sfx="pop" at={F(199.6)} db={-14} />
    </AbsoluteFill>
  );
};
