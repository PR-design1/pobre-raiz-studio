// EP005 — "Natal em 10 vezes" (série "Jureco, o Monstro das Dívidas"). Vertical, > 1 minuto.
// Linha do tempo = narração real (EP005_narracao_v01, 67,97 s). Valores fictícios (10 × R$ 150 = R$ 1.500).
// D17: cenários novos (shopping, calendario_metaforico), figurantes novos, caminhada com travelling,
// cartão parando a 1 cm da maquininha, parcelas que andam, enfeites piscando.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {cameraAt, type CameraKey} from '../../camera/moves';
import {shoppingLayers, SHOPPING, CardMachine, ShoppingCounter} from '../../backgrounds/shopping/Shopping';
import {calendarioLayers, CALENDARIO, ContaPapel, gateX, ParcelaTag} from '../../backgrounds/calendario_metaforico/CalendarioMetaforico';
import {casaRaizFinancasLayers, FINANCAS} from '../../backgrounds/casa_raiz_financas/CasaRaizFinancas';
import {palcoDestaqueLayers, PALCO} from '../../backgrounds/palco_destaque/PalcoDestaque';
import {ZeRaiz, getZeRaizAnchors, type ZeExpression, type ZePose, type ZeRaizProps} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {Figurante, ELENCO} from '../../characters/Elenco/Figurante';
import {CreditCard} from '../../props/CreditCard';
import {Envelope, ShoppingBag} from '../../props/Envelope';
import {Badge} from '../../graphics/Financial';
import {Confetti, SparkleBurst} from '../../effects/Effects';
import {ThoughtBubble} from '../../effects/ThoughtBubble';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {formatBRL} from '../../utils/money';
import episode from '../../../episodes/EP005/episode.json';
import data from '../../../episodes/EP005/financial_data.json';
import rawWords from '../../../episodes/EP005/EP005_words.json';

const FPS = 30;
export const EP005_FRAMES = episode.durationInFrames;
const V = data.valores;
const F = (s: number) => Math.round(s * FPS);
const scene = (id: string) => episode.scenes.find((x) => x.sceneId === id)!;
const END_CARD_AT = scene('S10_encerramento').endCardAt as number;
export const EP005_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: episode.subtitles.corrections, keywords: episode.subtitles.keywords});

// legenda no topo (y = 210) nas cenas do corredor, onde as etiquetas ocupam a parte de baixo
const CAPTION_SPANS: [number, number, number | undefined][] = [
  [0, 19.2, undefined],
  [19.2, 43.6, 210],
  [43.6, 55.6, undefined],
  [55.6, 58.5, 210],
  [58.5, END_CARD_AT, undefined],
];

const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const K = PALETTE.preto;
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));

// ======================= SHOPPING =======================
const SY = SHOPPING.characterY;
const SS = SHOPPING.characterScale;
const COUNTER_X = 3020;
const COUNTER_TOP = SY + 10 - 300;
const ZE_STOP = 2560; // onde o Zé para, ao lado do caixa

// caminhada: velocidade constante e desaceleração no último 1 s (passos sincronizados com o deslocamento)
const ZE_START = 1000;
const WALK_V = (ZE_STOP - ZE_START) / 6.1;
const zeShopX = (t: number) => {
  if (t <= 5.6) return ZE_START + WALK_V * Math.max(0, t);
  const u = Math.min(1, (t - 5.6) / 1.0);
  return ZE_START + WALK_V * 5.6 + WALK_V * (u - u * u / 2);
};
// braço do cartão: estende entre 15,2 e 16,6 s e PARA em "parou" (16,84)
const cardReach = (t: number) => (t >= 54.1 ? kk(t, 54.2, 54.7) : kk(t, 15.18, 16.7, Easing.inOut(Easing.cubic)));
const zeShopProps = (t: number): ZeRaizProps => {
  const walking = t < 6.6;
  const pay = t >= 14.5;
  const reach = cardReach(t);
  let expression: ZeExpression = 'excited';
  let pose: ZePose = 'standing';
  if (t >= 6.9 && t < 9.2) expression = 'surprised';
  if (t >= 9.2 && t < 14.5) expression = 'excited';
  if (t >= 14.5 && t < 16.84) expression = 'happy';
  if (t >= 16.84 && t < 54) expression = t < 17.6 ? 'surprised' : 'thinking';
  if (t >= 54.1) expression = t >= 55.0 ? 'happy' : 'confident';
  if (!pay && !walking) pose = 'standing';
  return {
    positionX: zeShopX(t),
    positionY: SY,
    scale: SS,
    expression,
    pose,
    animation: walking ? 'walk' : 'idle',
    animationIntensity: walking ? 1 - kk(t, 5.9, 6.6, Easing.inOut(Easing.quad)) : 1,
    walkDistance: walking ? zeShopX(t) - ZE_START : undefined,
    armOverride: pay ? {right: {raise: lerp(20, 82, reach), bend: lerp(-120, 0, reach), hand: 'hold'}} : undefined,
    held: {left: t >= 54.1 ? <ShoppingBag width={120} color={PALETTE.vermelho} tag="✓" /> : undefined},
  };
};

const SHOP_KEYS: CameraKey[] = [
  {frame: F(0), x: ZE_START + 160, y: 1080, zoom: 1.2},
  {frame: F(6.6), x: ZE_STOP + 160, y: 1080, zoom: 1.2},
  // S02: oferta piscando na vitrine
  {frame: F(6.95), x: 2800, y: 840, zoom: 1.35},
  {frame: F(11.3), x: 2820, y: 850, zoom: 1.4},
  {frame: F(11.6), x: 2800, y: 1040, zoom: 1.3},
  // S03: Zé e o caixa
  {frame: F(14.5), x: 2790, y: 1060, zoom: 1.4},
  {frame: F(16.84), x: 2800, y: 1040, zoom: 1.75},
  {frame: F(19.2), x: 2700, y: 900, zoom: 2.2},
  // S07: pagou à vista
  {frame: F(54.1), x: 2790, y: 1060, zoom: 1.45},
  {frame: F(55.6), x: 2790, y: 1060, zoom: 1.5},
];

const Shopping: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const shop = shoppingLayers({t, promo: t >= 7.0 ? 1 : 0.4});
  // S01: a câmera acompanha o Zé passo a passo (travelling travado nele)
  const cam = t < 6.6 ? {x: zeShopX(t) + 160, y: 1080, zoom: 1.2} : cameraAt(frame, SHOP_KEYS);
  const ze = zeShopProps(t);
  const pay = t >= 14.5;
  // cartão preso à mão do Zé; a maquininha fica a "1 cm" de onde o cartão para
  const hand = getZeRaizAnchors(ze, frame, FPS).rightHandAnchor;
  const stopHand = getZeRaizAnchors({...ze, armOverride: {right: {raise: 82, bend: 0, hand: 'hold'}}}, frame, FPS).rightHandAnchor;
  const CARD_W = 150;
  const machineX = stopHand.x + CARD_W + 26;
  const machineY = Math.min(COUNTER_TOP - 98, stopHand.y);
  const paid = t >= 55.02 ? 1 : 0;
  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        {t < 6.9 ? (
          <g>
            <Figurante look={ELENCO.clienteSacolas} positionX={2300 - t * 170} positionY={SY + 50} facing={-1} pose="standing" animation="walk" walkDistance={t * 170} expression="happy" seed={4} armOverride={{left: {raise: 10, bend: 4, hand: 'hold'}, right: {raise: 10, bend: 4, hand: 'hold'}}} held={{left: <ShoppingBag width={110} color="#E85D75" />, right: <ShoppingBag width={110} color={PALETTE.verde} />}} />
            <Figurante look={ELENCO.clienteApressado} positionX={150 + t * 300} positionY={SY + 80} pose="holding_phone" animation="walk" walkDistance={t * 300} expression="worried" seed={7} />
          </g>
        ) : null}
        <Figurante look={ELENCO.senhora} positionX={4250} positionY={SY + 20} scale={0.98} pose="presenting" expression="happy" seed={9} />
        <Figurante look={ELENCO.vendedora} positionX={COUNTER_X + 120} positionY={SY - 70} facing={-1} pose={pay ? 'presenting' : 'standing'} expression={t >= 16.84 && t < 54 ? 'confused' : 'happy'} seed={5} />
        <ShoppingCounter x={COUNTER_X} />
        {/* presentes no balcão */}
        {[{x: -170, c: PALETTE.vermelho}, {x: -60, c: PALETTE.azulClaro}, {x: 50, c: PALETTE.roxo}].map((g, i) => (
          <g key={i} transform={`translate(${COUNTER_X + g.x + 130},${COUNTER_TOP - 30})`}>
            <rect x={-48} y={-80} width={96} height={80} rx={6} fill={g.c} stroke={K} strokeWidth={5} />
            <rect x={-8} y={-80} width={16} height={80} fill={PALETTE.amarelo} />
            <path d="M0,-80 Q-30,-112 -36,-86 Q-20,-78 0,-80 Q20,-78 36,-86 Q30,-112 0,-80" fill={PALETTE.amarelo} stroke={K} strokeWidth={4} />
          </g>
        ))}
        {t >= 6.9 ? <g transform={`translate(${machineX},${machineY})`}><CardMachine width={130} screen={formatBRL(V.compraNatal, {decimals: false})} ok={paid} /></g> : null}
        <ZeRaiz {...ze} />
        {pay ? <g transform={`translate(${hand.x + CARD_W / 2 - 10},${hand.y})`}><CreditCard width={CARD_W} label={t >= 54.1 ? 'DÉBITO' : 'CRÉDITO'} /></g> : null}
      </g>
    ),
  };
  const gap = t >= 16.84 && t < 19.2;
  const listItems = [{w: 'Mãe', at: 4.14}, {w: 'Pai', at: 4.6}, {w: 'Sobrinho', at: 5.16}, {w: 'Amigo secreto', at: 5.74}];
  const ov = (
    <g>
      {/* S01: a lista de presentes */}
      {t < 6.9 ? (
        <g transform={`translate(${cx + 230},420) rotate(3) scale(${pop(t, 2.2) * (1 - kk(t, 6.5, 6.85))})`}>
          <rect x={-200} y={-170} width={400} height={360} rx={16} fill={PALETTE.creme} stroke={K} strokeWidth={OUTLINE.objeto} />
          <text y={-110} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={PALETTE.vermelho}>Presentes</text>
          {listItems.map((it, i) => (
            <g key={it.w} opacity={kk(t, it.at, it.at + 0.2)} transform={`translate(${-160 + (1 - kk(t, it.at, it.at + 0.25)) * 30},${-40 + i * 60})`}>
              <rect x={0} y={-24} width={30} height={30} rx={6} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
              <text x={50} y={2} fontFamily={T} fontWeight={700} fontSize={38} fill={PALETTE.azulEscuro}>{it.w}</text>
            </g>
          ))}
        </g>
      ) : null}
      {/* S02: o preço e as parcelas */}
      {t >= 11.58 && t < 14.5 ? (
        <g>
          <g transform={`translate(${cx},300) scale(${pop(t, 11.58)})`}>
            <rect x={-300} y={-80} width={600} height={160} rx={28} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
            <text y={30} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={96} fill={PALETTE.azulEscuro}>{formatBRL(V.compraNatal, {decimals: false})}</text>
          </g>
          <g transform={`translate(${cx},${460})`}><Badge text={`10 × ${formatBRL(V.parcela, {decimals: false})}`} tone="atencao" appear={kk(t, 13.48, 13.75)} size={66} /></g>
        </g>
      ) : null}
      {gap ? (
        <g transform={`translate(${cx - 120},560)`} opacity={kk(t, 16.84, 17.0) * (1 - kk(t, 18.4, 18.8))}>
          <text textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={80} fill={PALETTE.vermelho} stroke={PALETTE.branco} strokeWidth={12} paintOrder="stroke">PAROU!</text>
        </g>
      ) : null}
      {/* S03: o Zé imagina, e o balão cresce até virar a cena */}
      {t >= 17.64 && t < 19.2 ? (
        <g transform={`translate(${cx - 60},${560 - kk(t, 18.4, 19.2, Easing.in(Easing.cubic)) * 200}) scale(${1 + kk(t, 18.4, 19.2, Easing.in(Easing.cubic)) * 2.8})`}>
          <ThoughtBubble w={520} h={330} appear={kk(t, 17.64, 18.0, Easing.out(Easing.back(1.6)))} tailX={60} tailY={300}>
            <g opacity={kk(t, 18.0, 18.3)}>
              <text y={-20} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill={PALETTE.azulEscuro}>E o ano</text>
              <text y={50} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill={PALETTE.azulEscuro}>que vem?</text>
            </g>
          </ThoughtBubble>
        </g>
      ) : null}
      {/* S07: pagou à vista */}
      {t >= 54.1 ? <g transform={`translate(${cx},330)`}><Badge text="Pagou à vista" tone="progresso" appear={kk(t, 54.56, 54.8)} size={64} /></g> : null}
      {t >= 55.02 ? <g transform={`translate(${cx},560)`}><Confetti progress={kk(t, 55.02, 55.6, Easing.linear)} count={22} spread={380} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: 2700, y: 1060}} layers={[...shop.background, world, ...shop.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ======================= CORREDOR DOS MESES (imaginação) =======================
const CY = CALENDARIO.floorY + 175;
const OUTRAS = [{at: 28.92, color: PALETTE.roxo, label: 'CELULAR'}, {at: 29.62, color: PALETTE.azulEscuro, label: 'TV'}, {at: 30.38, color: '#B05A9E', label: 'ROUPA'}];
// progresso do mês (0 = JAN … 9 = OUT) preso às palavras da narração
const monthProg = (t: number) => {
  if (t < 24.9) return 0;
  if (t < 27.2) return interpolate(t, [24.9, 25.4, 26.0, 26.4, 26.6, 27.0], [0, 1, 1, 2, 2, 3], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  if (t < 31.6) return lerp(3, 4.6, kk(t, 27.2, 31.6, Easing.linear));
  return lerp(4.6, 9, kk(t, 31.7, 33.9, Easing.inOut(Easing.cubic)));
};

// moldura de "imaginação": nuvens brancas na borda da tela
const DreamFrame: React.FC<{width: number; height: number; t: number}> = ({width, height, t}) => {
  const puffs: React.ReactNode[] = [];
  const n = 14;
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1);
    const r = 95 + ((i * 37) % 40) + Math.sin(t * 1.6 + i) * 6;
    puffs.push(<circle key={`t${i}`} cx={k * width} cy={-20} r={r} />, <circle key={`b${i}`} cx={k * width} cy={height + 20} r={r} />);
  }
  for (let i = 0; i < 20; i++) {
    const k = i / 19;
    const r = 80 + ((i * 53) % 36) + Math.cos(t * 1.4 + i) * 6;
    puffs.push(<circle key={`l${i}`} cx={-30} cy={k * height} r={r} />, <circle key={`r${i}`} cx={width + 30} cy={k * height} r={r} />);
  }
  return (
    <g>
      <g fill={PALETTE.branco} stroke="#D9CCEB" strokeWidth={8} opacity={0.96}>{puffs}</g>
      <g fill={PALETTE.branco}>{puffs}</g>
    </g>
  );
};

const Corredor: React.FC<{offset: number; real?: boolean}> = ({offset, real}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const prog = real ? 0 : monthProg(t);
  const x0 = gateX(0) + prog * CALENDARIO.spacing;
  const walking = !real && t > 24.9 && t < 33.9 ? 1 : 0;
  const tagIn = real ? 0 : pop(t, 23.38);
  const n = Math.min(10, Math.floor(prog + 0.5) + 1);
  const birth = real ? 0 : kk(t, 35.6, 36.5);
  const jState = 1 + kk(t, 40.6, 42.2) * 0.5;
  const contas = [{l: 'IPVA', at: real ? 55.6 : 20.26}, {l: 'IPTU', at: real ? 55.75 : 20.72}, {l: 'ESCOLA', at: real ? 55.9 : 21.16}];
  const world: SceneLayer = {
    id: 'cal-personagens',
    node: (
      <g>
        {contas.map((c, k) => (
          <g key={c.l} transform={`translate(${gateX(0) - 150 + k * 150},${CALENDARIO.floorY - 40 - k * 12}) rotate(${-6 + k * 6}) scale(${pop(t, c.at)})`}><ContaPapel label={c.l} width={190} /></g>
        ))}
        {OUTRAS.map((o, k) => {
          if (real) return null;
          const join = kk(t, o.at, o.at + 0.7, Easing.out(Easing.quad));
          if (join <= 0) return null;
          const tx = x0 + 70 - 30 * k + (1 - join) * 520;
          const ty = CY - 175 * (k + 1) * join;
          return <g key={k} transform={`translate(${tx},${ty})`}><ParcelaTag label={o.label} sub="parcela" color={o.color} t={t} walk={join < 1 || walking ? 1 : 0} width={230} seed={k * 2} /></g>;
        })}
        {tagIn > 0 ? <g transform={`translate(${x0},${CY}) scale(${tagIn})`}><ParcelaTag label="NATAL" sub={`${n}/10`} t={t} walk={walking} width={270} /></g> : null}
        {birth > 0 ? <Jureco positionX={x0 + 40} positionY={CY - 175 * 4 + 20} scale={1.25} debtState={jState} spawn={birth} expression={t < 38.8 ? 'mischievous' : 'greedy'} animation="idle" shadow={false} /> : null}
        {birth > 0 ? <g transform={`translate(${x0 + 40},${CY - 175 * 4 - 140})`}><SparkleBurst progress={kk(t, 35.7, 36.8, Easing.linear)} radius={260} /></g> : null}
      </g>
    ),
  };
  const {background} = calendarioLayers({t, active: real ? 0 : prog});
  const zoomOut = kk(t, 36.6, 37.4);
  // legenda no topo nesta cena: o portal começa abaixo dela; no fim a pilha vai para a esquerda e os cartões ficam à direita
  const cam: CameraState = real ? {x: gateX(0) + 40, y: 1060, zoom: 1.2} : {x: x0 + 60 + 190 * zoomOut, y: lerp(1024, 1000, zoomOut), zoom: lerp(1.25, 1.0, zoomOut) * (1 + 0.05 * (1 - kk(t, 19.2, 19.9)))};
  const popOut = kk(t, 43.3, 43.6, Easing.in(Easing.cubic));
  const ov = real ? (
    <g transform={`translate(${cx},1560)`}><Badge text="Só as contas de janeiro" tone="progresso" appear={kk(t, 56.76, 57.0)} size={58} /></g>
  ) : (
    <g>
      {t >= 37.3 ? (
        <g transform={`translate(${cx + 250},760) scale(${pop(t, 37.3)})`}>
          <rect x={-215} y={-100} width={430} height={200} rx={28} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
          <text y={-18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.azulEscuro}>Sem juros</text>
          <text y={56} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.vermelho}>≠ sem dívida</text>
        </g>
      ) : null}
      {t >= 40.66 ? (
        <g transform={`translate(${cx + 250},1060) scale(${pop(t, 40.66)})`}>
          <rect x={-215} y={-100} width={430} height={200} rx={28} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
          <text y={-18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.azulEscuro}>Dinheiro do futuro</text>
          <text y={50} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.vermelho} opacity={kk(t, 41.66, 41.9)}>já comprometido</text>
        </g>
      ) : null}
      <DreamFrame width={width} height={height} t={t} />
      {/* o balão estoura: volta para a realidade */}
      {popOut > 0 ? <rect x={0} y={0} width={width} height={height} fill={PALETTE.branco} opacity={popOut} /> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...background, world, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ======================= CASA (finanças): envelope das festas e a lista =======================
const FY = FINANCAS.characterY;
const FIN_KEYS: CameraKey[] = [
  {frame: F(43.6), x: 1700, y: 1060, zoom: 1.3},
  {frame: F(48.8), x: 1700, y: 1060, zoom: 1.38},
  {frame: F(54.1), x: 1700, y: 1060, zoom: 1.42},
  {frame: F(62.7), x: 1560, y: 1100, zoom: 1.45},
  {frame: F(65.3), x: 1540, y: 1130, zoom: 1.6},
];
const LISTA = [
  {quem: 'Mãe', caro: 'Celular novo', simples: 'Kit de cuidados'},
  {quem: 'Pai', caro: 'Relógio', simples: 'Camisa'},
  {quem: 'Sobrinho', caro: 'Videogame', simples: 'Jogo de tabuleiro'},
];

const Casa: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const fin = casaRaizFinancasLayers({calendar: {month: 'DEZ'}});
  const cam = cameraAt(frame, FIN_KEYS);
  const end = t >= 62.7;
  const zeExpr: ZeExpression = end ? 'happy' : t < 44.9 ? 'relieved' : t < 48.8 ? 'happy' : t < 53.3 ? 'thinking' : 'confident';
  const zePose: ZePose = end ? 'thumbs_up' : t < 48.8 ? 'holding_wallet' : 'thinking';
  const world: SceneLayer = {
    id: 'personagens',
    node: <ZeRaiz positionX={1500} positionY={FY} scale={1.05} expression={zeExpr} pose={zePose} animation="idle" held={{left: zePose === 'holding_wallet' ? <g transform="scale(0.45)"><Envelope label="Festas" color={PALETTE.azulClaro} fill={0} /></g> : undefined}} />,
  };
  const envOpen = kk(t, 44.96, 45.9);
  const ov = end ? (
    <g transform={`translate(${cx},330)`}>
      <g transform={`scale(${pop(t, 62.74)})`}>
        <rect x={-430} y={-110} width={860} height={220} rx={32} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
        <text y={-18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill={PALETTE.azulEscuro}>E você, ainda está</text>
        <text y={58} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill={PALETTE.vermelho}>pagando algum Natal?</text>
      </g>
    </g>
  ) : t < 48.8 ? (
    <g>
      <g transform={`translate(${cx},560) scale(${1.5 * pop(t, 44.1)})`}><Envelope label="Festas" color={PALETTE.azulClaro} fill={envOpen} width={300} /></g>
      {t >= 47.3 ? <g transform={`translate(${cx},880)`}><Badge text="Separado do 13º" tone="progresso" appear={kk(t, 47.56, 47.85)} size={58} /></g> : null}
    </g>
  ) : (
    <g transform={`translate(${cx + 40},560) rotate(-2) scale(${pop(t, 48.86)})`}>
      <rect x={-390} y={-330} width={780} height={680} rx={20} fill={PALETTE.creme} stroke={K} strokeWidth={OUTLINE.objeto} />
      <text y={-250} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.vermelho}>Lista das festas</text>
      {LISTA.map((it, i) => {
        const swap = kk(t, 50.8 + i * 0.35, 51.15 + i * 0.35);
        return (
          <g key={it.quem} transform={`translate(-350,${-150 + i * 110})`}>
            <text x={0} y={0} fontFamily={T} fontWeight={800} fontSize={40} fill={PALETTE.azulEscuro}>{it.quem}:</text>
            <text x={230} y={0} fontFamily={T} fontWeight={700} fontSize={38} fill={swap > 0.5 ? '#9A9A9A' : PALETTE.azulEscuro}>{it.caro}</text>
            <path d={`M225,-12 L${225 + 260 * swap},-12`} stroke={PALETTE.vermelho} strokeWidth={7} strokeLinecap="round" />
            <text x={230} y={48} fontFamily={T} fontWeight={800} fontSize={36} fill={PALETTE.verde} opacity={kk(t, 51.1 + i * 0.35, 51.35 + i * 0.35)}>→ {it.simples}</text>
          </g>
        );
      })}
      <g transform="translate(-350,190)">
        <text x={0} y={0} fontFamily={T} fontWeight={800} fontSize={40} fill={PALETTE.azulEscuro}>Amigo secreto:</text>
        <text x={330} y={0} fontFamily={T} fontWeight={800} fontSize={38} fill={PALETTE.verde} opacity={kk(t, 52.48, 52.75)}>valor combinado ✓</text>
      </g>
      <g transform="translate(0,300)"><Badge text="Cabe no envelope" tone="progresso" appear={kk(t, 53.3, 53.55)} size={50} /></g>
    </g>
  );
  return <SceneView camera={cam} base={{x: 1700, y: 1060}} layers={[...fin.background, world, ...fin.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ======================= LIÇÃO (palco) =======================
const Licao: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const palco = palcoDestaqueLayers({t, mood: 'verde', beams: 1});
  const world: SceneLayer = {id: 'personagens', node: <ZeRaiz positionX={PALCO.center} positionY={PALCO.characterY} scale={1.05} expression={t < 60.96 ? 'confident' : 'determined'} pose="presenting" />};
  const ov = (
    <g>
      <g transform={`translate(${cx},330) scale(${pop(t, 58.56)})`}>
        <rect x={-440} y={-150} width={880} height={300} rx={34} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
        <text y={-60} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={56} fill={PALETTE.azulEscuro}>O Natal tem que caber</text>
        <text y={20} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={56} fill={PALETTE.azulEscuro}>no bolso de</text>
        <text y={100} textAnchor="middle" fontFamily={T} fontWeight={900} fontSize={70} fill={PALETTE.verde} opacity={kk(t, 60.26, 60.5)}>DEZEMBRO</text>
      </g>
      <g transform={`translate(${cx},610)`}><Badge text="não na fatura do ano inteiro" tone="alerta" appear={kk(t, 61.08, 61.35)} size={52} /></g>
    </g>
  );
  return <SceneView camera={{x: PALCO.center, y: 1120, zoom: 1.25}} base={{x: PALCO.center, y: 1120}} layers={[...palco.background, world, ...palco.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

export const EP005: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const sc = (id: string) => ({from: F(scene(id).start), to: F(scene(id).end)});
  const seq = (r: {from: number; to: number}, node: React.ReactNode, flash = true) => (
    <Sequence from={r.from} durationInFrames={r.to - r.from} layout="none">{node}{flash ? <Flash frame={frame} at={r.from} /> : null}</Sequence>
  );
  const shopA = {from: F(0), to: F(scene('S03_cartao_para').end)};
  const s4 = sc('S04_corredor_meses'), s5 = {from: F(scene('S05_envelope').start), to: F(scene('S06_lista_cabe').end)}, s7 = sc('S07_a_vista'), s8 = sc('S08_janeiro_real'), s9 = sc('S09_licao');
  const s10 = {from: F(scene('S10_encerramento').start), to: F(END_CARD_AT)};
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP005/EP005_narracao_v01.mp3')} />
      {seq(shopA, <Shopping offset={shopA.from} />, false)}
      {seq(s4, <Corredor offset={s4.from} />, false)}
      {seq(s5, <Casa offset={s5.from} />)}
      {seq(s7, <Shopping offset={s7.from} />)}
      {seq(s8, <Corredor offset={s8.from} real />)}
      {seq(s9, <Licao offset={s9.from} />)}
      {seq(s10, <Casa offset={s10.from} />)}
      <Sequence from={F(END_CARD_AT)} durationInFrames={EP005_FRAMES - F(END_CARD_AT)}><EndCard /></Sequence>
      {captions ? CAPTION_SPANS.map(([a, b, y]) => (
        <Sequence key={a} from={F(a)} durationInFrames={F(b) - F(a)} layout="none"><WordCaption tokens={EP005_TOKENS} offsetSeconds={a} y={y} /></Sequence>
      )) : null}
      <SoundCue sfx="pop" at={F(2.2)} db={-16} />
      <SoundCue sfx="tick" at={F(4.14)} db={-12} />
      <SoundCue sfx="tick" at={F(4.6)} db={-12} />
      <SoundCue sfx="tick" at={F(5.16)} db={-12} />
      <SoundCue sfx="tick" at={F(5.74)} db={-12} />
      <SoundCue sfx="whoosh" at={F(6.9)} db={-14} />
      <SoundCue sfx="boing" at={F(10.0)} db={-14} />
      <SoundCue sfx="cashRegister" at={F(11.58)} db={-14} />
      <SoundCue sfx="stamp" at={F(13.48)} db={-14} />
      <SoundCue sfx="whoosh" at={F(15.2)} db={-16} />
      <SoundCue sfx="surprise" at={F(16.84)} db={-12} />
      <SoundCue sfx="pop" at={F(17.64)} db={-14} />
      <SoundCue sfx="whoosh" at={F(18.5)} db={-12} />
      <SoundCue sfx="stamp" at={F(20.26)} db={-16} />
      <SoundCue sfx="stamp" at={F(20.72)} db={-16} />
      <SoundCue sfx="stamp" at={F(21.16)} db={-16} />
      <SoundCue sfx="pop" at={F(23.38)} db={-12} />
      <SoundCue sfx="tick" at={F(25.14)} db={-10} />
      <SoundCue sfx="tick" at={F(26.12)} db={-10} />
      <SoundCue sfx="tick" at={F(26.8)} db={-10} />
      <SoundCue sfx="boing" at={F(29.0)} db={-16} />
      <SoundCue sfx="boing" at={F(29.7)} db={-16} />
      <SoundCue sfx="boing" at={F(30.45)} db={-16} />
      <SoundCue sfx="whoosh" at={F(31.7)} db={-12} />
      <SoundCue sfx="jurecoSpawn" at={F(35.6)} db={-10} />
      <SoundCue sfx="stamp" at={F(37.3)} db={-12} />
      <SoundCue sfx="jurecoGrow" at={F(40.6)} db={-12} />
      <SoundCue sfx="pop" at={F(43.3)} db={-8} />
      <SoundCue sfx="drawerClick" at={F(44.96)} db={-12} />
      <SoundCue sfx="coin" at={F(45.5)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(47.56)} db={-14} />
      <SoundCue sfx="tick" at={F(50.8)} db={-12} />
      <SoundCue sfx="tick" at={F(51.15)} db={-12} />
      <SoundCue sfx="tick" at={F(51.5)} db={-12} />
      <SoundCue sfx="paymentApproved" at={F(53.3)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(55.02)} db={-12} />
      <SoundCue sfx="stamp" at={F(56.76)} db={-14} />
      <SoundCue sfx="whoosh" at={F(58.5)} db={-14} />
      <SoundCue sfx="stamp" at={F(61.08)} db={-12} />
      <SoundCue sfx="pop" at={F(62.74)} db={-14} />
    </AbsoluteFill>
  );
};
