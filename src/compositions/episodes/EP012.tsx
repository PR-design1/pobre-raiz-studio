// EP012 — "Por que tem gente que trabalha a vida toda e não sai do lugar? 1 pé de manga explica" (Universo Pobre Raiz).
// Vertical, > 1 minuto. Narração única (voz EXCLUSIVA); ninguém fala (Universo). Lição (D11): separar uma parte antes de
// gastar e deixar render (juros compostos), sem promessa de enriquecer. Cenário: fazenda (aprovado 02/12), chapéus de palha.
// R$ 50 da muda = ilustrativo. Sem marcas. Montado a 30 qps e entregue a 60 qps (D25: EP012S60 + render-60.sh).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {fazendaLayers, FAZENDA} from '../../backgrounds/fazenda/Fazenda';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Figurante} from '../../characters/Elenco/Figurante';
import {MudaVaso, MangueiraCresce, FatiaPizza, BaldeMangas, CofrinhoBrota} from '../../props/PeDeManga';
import {Banknote} from '../../props/Money';
import {Badge} from '../../graphics/Financial';
import {Confetti, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {VIZINHO_MANGA} from '../tests/PeDeMangaTeste';
import rawWords from '../../../episodes/EP012/EP012_words.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 62.1;
export const EP012_FRAMES = F(68.6);
export const EP012_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {
  corrections: {cole: 'colhe.', raiz: 'Raiz.', compostos: 'compostos.', juros: 'juros'},
  keywords: ['lugar?', 'manga', 'explica.', 'muda', 'pressa.', '50', 'pizza.', 'plantou,', 'regou,', 'esperou.', 'nada.', 'tempo.', 'manga.', 'balde', 'ano.', 'outra', 'duas', 'rende.', 'render.', 'Juros', 'mágica,', 'rápido.', 'paciência.', 'plantar.', 'planta?'],
});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;
const Y = FAZENDA.characterY;
const C1 = {x: FAZENDA.canteiro.x + 180, y: FAZENDA.canteiro.y}; // 1ª mangueira
const C2 = {x: FAZENDA.canteiro.x - 190, y: FAZENDA.canteiro.y + 20}; // 2ª mangueira

/** regador com gotas */
const Regador: React.FC<{k: number; t: number}> = ({k, t}) => k <= 0 ? null : (
  <g opacity={k}>
    <path d="M-60,-40 L40,-40 L40,40 L-60,40 Z" fill="#2E8B57" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <path d="M40,-20 L110,-60 L118,-48 L48,0 Z" fill="#2E8B57" stroke={K} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-60,-30 Q-110,-30 -100,20" fill="none" stroke={K} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <ellipse key={i} cx={118 + u * 20} cy={-48 + u * 160} rx={5} ry={9} fill="#6AB7FF" stroke={K} strokeWidth={2} opacity={1 - u} />; })}
  </g>
);

// ================= FAZENDA (toda a história, menos o cofrinho) =================
const Fazenda: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = fazendaLayers({t});
  const fim = t >= 53.8;
  // vizinho: segura a muda até vender (10,4); depois cédula; depois pizza; no fim, curioso olhando as árvores
  const vendeu = t >= 10.6;
  const pizza = t >= 15.6;
  const plantada = t >= 17.4;
  const k1 = fim ? 1 : kk(t, 23.4, 26.0, Easing.inOut(Easing.cubic));
  const m1 = fim ? 1 : kk(t, 25.9, 31.0, Easing.linear);
  const k2 = fim ? 1 : t < 35.1 ? 0 : kk(t, 36.0, 38.0, Easing.inOut(Easing.cubic));
  const m2 = fim ? 1 : kk(t, 37.6, 38.6, Easing.linear);
  const balde = fim ? 1 : kk(t, 27.6, 29.0, Easing.linear);
  // Zé: segura a muda até plantar
  const zeX = t < 17.0 ? 2020 : fim ? 1820 : 1720;
  const zeExpr = fim ? 'excited' : t < 5.3 ? 'thinking' : t < 17.0 ? 'happy' : t < 23.0 ? (t >= 20.2 ? 'worried' : 'happy') : t < 31.6 ? 'excited' : 'confident';
  const zePose = fim ? (t < 58.1 ? 'thumbs_up' : 'celebrating') : t < 5.3 ? 'thinking' : t < 17.0 ? 'standing' : t < 23.0 ? 'standing' : t < 31.6 ? 'celebrating' : 'presenting';
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {plantada ? <g transform={`translate(${C1.x},${C1.y})`}><MangueiraCresce k={k1} mangas={m1} t={t} s={1.0} /></g> : null}
        {t >= 35.1 ? <g transform={`translate(${C2.x},${C2.y})`}><MangueiraCresce k={k2} mangas={m2} t={t} s={0.85} /></g> : null}
        {t >= 27.5 ? <g transform={`translate(${C1.x + 260},${C1.y + 90}) scale(${0.6 * pop(t, 27.6)})`}><BaldeMangas cheio={balde} /></g> : null}
        {t < 17.0 || fim ? <Figurante look={VIZINHO_MANGA} positionX={t < 17.0 ? 1460 : 1570} positionY={Y + 20} scale={0.95} facing={1}
          expression={fim ? 'surprised' : pizza ? 'happy' : t >= 8.8 ? 'excited' : 'happy'} pose="standing"
          armOverride={!vendeu ? {right: {raise: 40, bend: 95, hand: 'hold'}} : {right: {raise: 40, bend: 95, hand: 'hold'}}}
          held={{right: !vendeu ? <g transform="translate(-8,-24)"><MudaVaso s={1.2} /></g> : !pizza ? <g transform="translate(0,-60)"><Banknote width={210} value="R$ 50" /></g> : <g transform="translate(0,-90) rotate(180)"><FatiaPizza s={0.95} /></g>}}
          heldSize={{right: 110}} seed={71} /> : null}
        <ZeRaiz positionX={zeX} positionY={Y + 40} scale={1.0} facing={1} expression={zeExpr} pose={zePose} accessoryState={{hat: 'palha'}}
          armOverride={t < 17.0 ? {left: {raise: 40, bend: 95, hand: 'hold'}} : undefined}
          held={t < 17.0 ? {left: <g transform="translate(8,-24)"><MudaVaso s={1.2} /></g>} : undefined} heldSize={{left: 110}} />
        {t >= 18.3 && t < 20.0 ? <g transform={`translate(${C1.x - 170},${C1.y - 230})`}><Regador k={kk(t, 18.3, 18.6) * (1 - kk(t, 19.7, 20.0))} t={t} /></g> : null}
        {t >= 25.9 && t < 27.4 ? <g transform={`translate(${C1.x},${C1.y - 420})`}><SparkleBurst progress={kk(t, 25.9, 27.0, Easing.linear)} radius={180} /></g> : null}
      </g>
    ),
  };
  let cam: CameraState;
  if (t < 5.3) cam = {x: lerp(1600, 1700, kk(t, 0, 5, Easing.linear)), y: 1290, zoom: 0.9};
  else if (t < 17.0) cam = {x: lerp(1700, 1720, kk(t, 8.8, 9.6)), y: lerp(1290, 1320, kk(t, 8.8, 9.6)), zoom: lerp(0.9, 1.0, kk(t, 8.8, 9.6))};
  else if (!fim) cam = {x: lerp(1720, 2200, kk(t, 17.0, 17.8)), y: lerp(1320, 1180, kk(t, 17.0, 17.8)), zoom: lerp(1.0, 0.78, kk(t, 17.0, 17.8))};
  else cam = {x: 2200, y: 1160, zoom: 0.7};
  const anos = t >= 29.0 && t < 31.6 ? 2027 + Math.min(3, Math.floor((t - 29.0) / 0.6)) : null;
  const ov = (
    <g>
      {t < 5.3 ? (
        <g transform={`translate(${cx},${300}) rotate(-4) scale(${pop(t, 3.6)})`}>
          <rect x={-420} y={-74} width={840} height={148} rx={22} fill={PALETTE.verde} stroke={K} strokeWidth={9} />
          <text y={30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={74} fill="#FFFFFF">1 PÉ DE MANGA 🥭</text>
        </g>
      ) : null}
      {t >= 9.3 && t < 12.2 ? <g transform={`translate(${cx},${260})`}><Badge text="o vizinho tinha pressa" tone="atencao" appear={pop(t, 9.35)} size={50} /></g> : null}
      {t >= 12.2 && t < 15.5 ? <g transform={`translate(${cx},${260})`}><Badge text="R$ 50 no bolso" tone="progresso" appear={pop(t, 12.3)} size={54} /></g> : null}
      {t >= 15.6 && t < 17.0 ? <g transform={`translate(${cx},${260})`}><Badge text="…virou pizza 🍕" tone="neutro" appear={pop(t, 15.65)} size={54} /></g> : null}
      {t >= 17.4 && t < 23.2 ? (
        <g>
          {[{at: 17.5, txt: 'plantou'}, {at: 18.4, txt: 'regou'}, {at: 19.4, txt: 'esperou…'}].map((x, i) => (
            <g key={x.txt} transform={`translate(${cx - 300 + i * 300},${230})`}><Badge text={x.txt} tone="neutro" appear={pop(t, x.at)} size={46} /></g>
          ))}
          {t >= 21.9 ? <g transform={`translate(${cx},${340})`}><Badge text="parecia bobeira…" tone="atencao" appear={pop(t, 21.95)} size={44} /></g> : null}
        </g>
      ) : null}
      {t >= 23.1 && t < 25.9 ? <g transform={`translate(${cx},${250})`}><Badge text="árvore leva tempo ⏳" tone="neutro" appear={pop(t, 23.15)} size={50} /></g> : null}
      {anos ? <g transform={`translate(${cx},${250})`}><Badge text={`fruta todo ano · ${anos}`} tone="progresso" appear={1} size={50} /></g> : null}
      {t >= 33.3 && t < 36.4 ? <g transform={`translate(${cx},${250})`}><Badge text="dinheiro das mangas → outra muda" tone="atencao" appear={pop(t, 33.35)} size={42} /></g> : null}
      {t >= 36.4 && t < 39.1 ? <g transform={`translate(${cx},${250})`}><Badge text="agora são DUAS árvores 🥭🥭" tone="progresso" appear={pop(t, 36.45)} size={46} /></g> : null}
      {/* lição */}
      {fim && t < 58.1 ? (
        <g transform={`translate(${cx},${330}) scale(${pop(t, 53.9)})`}>
          <rect x={-440} y={-150} width={880} height={300} rx={26} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
          <text y={-74} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#6B7A8C">Lição do dia</text>
          <text y={10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill={PALETTE.azulEscuro}>Antes de gastar tudo,</text>
          <text y={90} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill={PALETTE.verde}>separa uma parte pra plantar.</text>
        </g>
      ) : null}
      {t >= 58.1 ? <g transform={`translate(${cx},${280})`}><Badge text="E você: vende a muda ou planta?" tone="atencao" appear={pop(t, 58.15)} size={48} /></g> : null}
      {t >= 60.6 ? <g transform={`translate(${cx},${400})`}><Badge text="Conta aqui nos comentários 👇" tone="neutro" appear={pop(t, 60.65)} size={44} /></g> : null}
      {t >= 57.4 ? <g transform={`translate(${cx},${1150})`}><Confetti progress={kk(t, 57.4, 59.6, Easing.linear)} count={16} spread={420} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ================= COFRINHO (juros compostos) =================
const Cofrinho: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #FFFBEA 0%, #FCE6B8 100%)'}} />
      <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
        <text x={cx} y={230} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={64} fill={K} opacity={kk(t, 39.2, 39.5)}>Dinheiro guardado</text>
        <text x={cx} y={310} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill={PALETTE.verde} opacity={kk(t, 40.0, 40.3)}>funciona parecido</text>
        <g transform={`translate(${cx},${1230}) scale(1.25)`}><CofrinhoBrota k={kk(t, 41.2, 44.6, Easing.linear)} t={t} /></g>
        {t >= 41.3 && t < 47.4 ? <g transform={`translate(${cx - 250},${1600})`}><Badge text="ele rende" tone="progresso" appear={pop(t, 41.35)} size={44} /></g> : null}
        {t >= 43.4 && t < 47.4 ? <g transform={`translate(${cx + 180},${1700})`}><Badge text="o que rende… rende também" tone="progresso" appear={pop(t, 43.45)} size={40} /></g> : null}
        {t >= 45.9 && t < 47.4 ? (
          <g transform={`translate(${cx},${430}) rotate(-4) scale(${1.5 - 0.5 * pop(t, 45.95)})`} opacity={kk(t, 45.95, 46.1)}>
            <rect x={-330} y={-64} width={660} height={128} rx={20} fill={PALETTE.verde} stroke={K} strokeWidth={8} />
            <text y={26} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={72} fill="#FFFFFF">JUROS COMPOSTOS</text>
          </g>
        ) : null}
        {t >= 47.4 ? (
          <g>
            <g transform={`translate(${cx},${400})`}><Badge text="não é mágica" tone="alerta" appear={pop(t, 47.45)} size={50} /></g>
            {t >= 48.3 ? <g transform={`translate(${cx},${500})`}><Badge text="nem ficar rico rápido" tone="alerta" appear={pop(t, 48.35)} size={50} /></g> : null}
            {t >= 49.8 ? <g transform={`translate(${cx},${1620})`}><Badge text="é paciência: quanto antes planta, mais cedo colhe" tone="atencao" appear={pop(t, 49.85)} size={36} /></g> : null}
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

const SCENES: {from: number; to: number; node: (o: number) => React.ReactNode}[] = [
  {from: 0, to: 39.1, node: (o) => <Fazenda offset={o} />},
  {from: 39.1, to: 53.8, node: (o) => <Cofrinho offset={o} />},
  {from: 53.8, to: END_CARD_AT, node: (o) => <Fazenda offset={o} />},
];

export const EP012: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP012/EP012_narracao_v01.mp3')} />
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 64,9 · "compartilha" 65,5 · "segue" 66,9 */}
      <Sequence from={endAt} durationInFrames={EP012_FRAMES - endAt}><EndCard pressAt={[F(64.94) - endAt, F(65.46) - endAt, F(66.94) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={EP012_TOKENS} /></Sequence> : null}
      <SoundCue sfx="pop" at={F(3.65)} db={-18} />
      <SoundCue sfx="coin" at={F(10.65)} db={-18} />
      <SoundCue sfx="whoosh" at={F(15.6)} db={-19} />
      <SoundCue sfx="pop" at={F(17.5)} db={-19} />
      <SoundCue sfx="pop" at={F(18.4)} db={-19} />
      <SoundCue sfx="pop" at={F(19.4)} db={-19} />
      <SoundCue sfx="whoosh" at={F(23.5)} db={-19} />
      <SoundCue sfx="surprise" at={F(26.0)} db={-19} />
      {[27.8, 28.2, 28.6].map((a) => <SoundCue key={a} sfx="pop" at={F(a)} db={-21} />)}
      <SoundCue sfx="whoosh" at={F(35.2)} db={-19} />
      <SoundCue sfx="whoosh" at={F(39.1)} db={-18} />
      {[41.3, 42.2, 43.1, 44.0].map((a) => <SoundCue key={a} sfx="coin" at={F(a)} db={-21} />)}
      <SoundCue sfx="stamp" at={F(45.95)} db={-17} />
      <SoundCue sfx="whoosh" at={F(53.8)} db={-18} />
      <SoundCue sfx="pop" at={F(58.15)} db={-18} />
    </AbsoluteFill>
  );
};
