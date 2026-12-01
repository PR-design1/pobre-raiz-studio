// EP007 — "A lista que salvou o Natal do Zé" (Universo Pobre Raiz · estreia da Dona Raiz). Vertical, > 1 minuto.
// Narração única (voz EXCLUSIVA); ninguém fala (Universo). Lição (D11): teto de gastos ANTES de comprar, valor por
// nome, parar quando a soma chega no teto. Valores ilustrativos (legenda "valores de exemplo"). Sem marcas.
// Montado a 30 qps e entregue a 60 qps (D25: composição EP007S60 + scripts/render-60.sh).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {lojaNatalLayers, LOJA_NATAL} from '../../backgrounds/loja_natal/LojaNatal';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {DonaRaiz} from '../../characters/Elenco/FamiliaRaiz';
import {ListaPapel, BarraTeto, ArvorezinhaNatal, Flashback} from '../../props/ListaTeto';
import {Presente} from '../../props/CausosTipos';
import {Bill} from '../../props/Bill';
import {Badge} from '../../graphics/Financial';
import {Confetti, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import rawWords from '../../../episodes/EP007/EP007_words.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 55.15;
export const EP007_FRAMES = F(62.0);
export const EP007_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {
  corrections: {para: 'pra'},
  keywords: ['Dezembro', 'cabeça.', 'problema.', 'mais', 'fatura.', 'Dona', 'Raiz', 'lista', 'teto,', 'teto', 'total,', 'parcelar.', '400.', 'valor,', 'empolgou', 'barra', '400,', 'acabou.', 'prateleira.', 'antes', 'bolso,', 'paz.', 'valor?'],
});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;
const Y = SALA.characterY;

/** sacola de compras (flashback) */
const Sacola: React.FC<{cor: string; s?: number}> = ({cor, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-30,-60 Q-30,-96 0,-96 Q30,-96 30,-60" fill="none" stroke={K} strokeWidth={8} />
    <path d="M-62,-64 L62,-64 L70,40 L-70,40 Z" fill={cor} stroke={K} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-40,-40 L40,-40" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} />
  </g>
);

/** balão de pensamento com presentes girando (a lista "na cabeça") */
const BalaoPresentes: React.FC<{t: number; k: number; cheio: number}> = ({t, k, cheio}) => (
  <g transform={`scale(${k})`}>
    <circle cx={-150} cy={250} r={22} fill="#FFFFFF" stroke={K} strokeWidth={6} />
    <circle cx={-100} cy={180} r={32} fill="#FFFFFF" stroke={K} strokeWidth={6} />
    <ellipse cx={0} cy={0} rx={300 + 30 * cheio} ry={190 + 20 * cheio} fill="#FFFFFF" stroke={K} strokeWidth={8} />
    {Array.from({length: 7}).map((_, i) => {
      const a = t * 1.4 + (i / 7) * Math.PI * 2;
      const cores = ['#E63946', '#3A86FF', '#F2C14E', '#2E8B57', '#9B5DE5', '#F4A261', '#E78FB3'];
      return (
        <g key={i} transform={`translate(${Math.cos(a) * 190},${Math.sin(a) * 90}) rotate(${Math.sin(t * 3 + i) * 15})`} opacity={i < 3 + cheio * 4 ? 1 : 0}>
          <Presente w={90} h={74} cor={cores[i]} />
        </g>
      );
    })}
    {cheio > 0.5 ? <text y={30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={110} fill={PALETTE.vermelho} stroke={K} strokeWidth={6} paintOrder="stroke" opacity={kk(cheio, 0.5, 0.8)}>?!</text> : null}
  </g>
);

// ================= SALA: a lista na cabeça · a Dona Raiz chega com a lista e o teto =================
const Sala: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const sala = casaRaizSalaLayers({t, variant: 'tarde', calendar: {month: 'DEZ'}});
  const segunda = t >= 13.6; // segunda parte (Dona Raiz)
  // Dona Raiz entra pela porta (14,5 → 16,2) e para ao lado do Zé
  const chega = kk(t, 14.5, 16.2, Easing.inOut(Easing.quad));
  const dx = lerp(SALA.focus.door + 150, 1420, chega);
  const andando = t > 14.5 && t < 16.2;
  const zeX = 2050;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(${2650},${Y - 20}) scale(0.9)`}><ArvorezinhaNatal t={t} /></g>
        {segunda ? <DonaRaiz positionX={dx} positionY={Y + 10} scale={1.05} facing={1} expression="happy" pose={andando ? 'standing' : t < 21.0 ? 'hands_on_hips' : 'presenting'} animation={andando ? 'walk' : 'idle'} walkDistance={andando ? (dx - SALA.focus.door - 150) / 1.05 : undefined} seed={51} /> : null}
        <ZeRaiz positionX={zeX} positionY={Y + 20} scale={1.05} facing={segunda ? -1 : 1}
          expression={!segunda ? (t < 4.5 ? 'excited' : t < 6.0 ? 'thinking' : 'worried') : t < 16.4 ? 'surprised' : t < 28 ? 'happy' : 'excited'}
          pose={!segunda ? (t < 4.5 ? 'celebrating' : t < 6.0 ? 'thinking' : 'hands_on_head') : t < 16.4 ? 'standing' : 'standing'} />
      </g>
    ),
  };
  // câmera: 1ª parte perto do Zé; 2ª parte abre para a porta e depois enquadra os dois (lista em cima)
  let cam: CameraState;
  if (!segunda) cam = {x: zeX + 60, y: lerp(1180, 1140, kk(t, 0, 6, Easing.linear)), zoom: lerp(1.05, 1.18, kk(t, 0, 7.4, Easing.linear))};
  else cam = {x: lerp(950, 1740, kk(t, 14.4, 16.6, Easing.inOut(Easing.cubic))), y: lerp(1180, 1090, kk(t, 15.6, 16.8)), zoom: lerp(0.85, 0.95, kk(t, 15.6, 16.8))};
  const listaAbre = kk(t, 16.6, 17.7, Easing.linear);
  const itens = kk(t, 30.0, 32.5, Easing.linear);
  const ov = (
    <g>
      {!segunda ? <g transform={`translate(${cx + 60},560)`}><BalaoPresentes t={t} k={pop(t, 0.6)} cheio={kk(t, 4.6, 6.6)} /></g> : null}
      {segunda && t >= 16.5 ? (
        <g>
          <g transform={`translate(${cx - 40},190) scale(${0.9})`} opacity={kk(t, 16.5, 16.8)}><ListaPapel abre={listaAbre} itens={itens} /></g>
          {t >= 18.7 && t < 29.0 ? (
            <g>
              <g transform={`translate(${cx - 270},${1560}) rotate(-4)`}><Badge text="1º o teto" tone="atencao" appear={pop(t, 18.75)} size={52} /></g>
              {t >= 19.95 ? <g transform={`translate(${cx + 260},${1560}) rotate(4)`}><Badge text="2º as compras" tone="neutro" appear={pop(t, 19.95)} size={52} /></g> : null}
            </g>
          ) : null}
          {t >= 24.0 && t < 29.0 ? <g transform={`translate(${cx},1680)`}><Badge text="contas de janeiro: guardadas" tone="progresso" appear={pop(t, 24.0)} size={38} /></g> : null}
          {t >= 25.9 && t < 29.0 ? <g transform={`translate(${cx},1790)`}><Badge text="sem parcelar" tone="progresso" appear={pop(t, 25.9)} size={40} /></g> : null}
          {t >= 27.9 && t < 30.0 ? (
            <g transform={`translate(${cx - 40},500) rotate(-6) scale(${1.5 - 0.5 * pop(t, 27.95)})`} opacity={kk(t, 27.95, 28.1)}>
              <rect x={-260} y={-70} width={520} height={140} rx={20} fill={PALETTE.verde} stroke={K} strokeWidth={9} />
              <text y={30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={84} fill="#FFFFFF">TETO: R$ 400</text>
            </g>
          ) : null}
          {t >= 30.0 ? <g transform={`translate(${cx},1640)`}><Badge text="valores de exemplo" tone="neutro" appear={pop(t, 30.1)} size={34} /></g> : null}
          {t >= 32.4 ? <g transform={`translate(${cx + 230},860)`}><SparkleBurst progress={kk(t, 32.4, 33.3, Easing.linear)} radius={160} /></g> : null}
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...sala.background, world, ...sala.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ================= FLASHBACK (sépia): "só mais um" → a fatura em janeiro =================
const LY = LOJA_NATAL.characterY;
const FlashbackLoja: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = lojaNatalLayers({t});
  const sacolas = t < 9.1 ? 1 : t < 10.3 ? 2 : 3;
  const fatura = kk(t, 11.9, 12.5, Easing.out(Easing.bounce));
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <ZeRaiz positionX={1750} positionY={LY + 20} scale={1.05} expression={t < 11.8 ? 'excited' : 'scared'} pose={t < 11.8 ? 'standing' : 'hands_on_head'}
          armOverride={t < 11.8 ? {left: {raise: 14, bend: 6, hand: 'hold'}, right: {raise: 14, bend: 6, hand: 'hold'}} : undefined}
          held={t < 11.8 ? {left: <g transform="translate(0,90)"><Sacola cor="#E63946" s={0.9} /></g>, right: sacolas >= 2 ? <g transform="translate(0,90)"><Sacola cor="#3A86FF" s={0.9} />{sacolas >= 3 ? <g transform="translate(40,40)"><Sacola cor="#2E8B57" s={0.8} /></g> : null}</g> : undefined} : undefined}
          heldSize={{left: 30, right: 30}} />
        {t >= 11.8 ? [0, 1, 2].map((i) => <g key={i} transform={`translate(${1600 + i * 150},${LY + 40}) rotate(${-20 + i * 25})`}><Sacola cor={['#E63946', '#3A86FF', '#2E8B57'][i]} s={0.8} /></g>) : null}
      </g>
    ),
  };
  const ov = (
    <g>
      <g transform={`translate(${cx},250)`}><Badge text="no ano passado…" tone="neutro" appear={pop(t, 7.6)} size={48} /></g>
      {t >= 9.1 && t < 11.7 ? <g transform={`translate(${cx - 220},420) rotate(-6)`}><Badge text="só mais um!" tone="atencao" appear={pop(t, 9.15)} size={50} /></g> : null}
      {t >= 10.3 && t < 11.7 ? <g transform={`translate(${cx + 220},530) rotate(5)`}><Badge text="só mais um!" tone="atencao" appear={pop(t, 10.35)} size={50} /></g> : null}
      {t >= 11.7 ? (
        <g transform={`translate(${cx + 270},${lerp(-300, 640, fatura)}) rotate(${lerp(-25, 8, fatura)})`}>
          <Bill title="FATURA · JAN" width={330} />
        </g>
      ) : null}
    </g>
  );
  return (
    <Flashback amount={1}>
      <SceneView camera={{x: 1760, y: 1180, zoom: lerp(1.0, 1.08, kk(t, 7.5, 13.6, Easing.linear))}} base={{x: 1760, y: 1180}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />
    </Flashback>
  );
};

// ================= LOJA: a barra do teto enche · acabou · os dois saem com poucas sacolas =================
const PRESENTES = [
  {at: 36.3, v: 80, cor: '#E63946'},
  {at: 37.0, v: 160, cor: '#3A86FF'},
  {at: 37.6, v: 240, cor: '#F2C14E'},
  {at: 38.1, v: 320, cor: '#9B5DE5'},
  {at: 39.3, v: 400, cor: '#2E8B57'},
];
const Loja: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = lojaNatalLayers({t});
  const n = PRESENTES.filter((p) => t >= p.at).length;
  const valor = n === 0 ? 0 : interpolate(t, [PRESENTES[n - 1].at, PRESENTES[n - 1].at + 0.35], [n > 1 ? PRESENTES[n - 2].v : 0, PRESENTES[n - 1].v], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const saindo = t >= 43.2;
  const sai = kk(t, 43.3, 50.5, Easing.linear);
  const devolve = kk(t, 41.2, 42.4, Easing.inOut(Easing.quad));
  const zeX = saindo ? lerp(2080, 2700, sai) : 2080;
  const drX = saindo ? lerp(1720, 2340, sai) : 1720;
  const andam = saindo && t < 50.5;
  const pilhaX = 2400;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {/* presentes escolhidos no balcão, empilhando */}
        {!saindo ? PRESENTES.slice(0, n).map((p, i) => (
          <g key={i} transform={`translate(${pilhaX + (i % 2) * 40 - 20},${LY - 60 - i * 70}) scale(${pop(t, p.at)})`}><Presente w={150} h={66} cor={p.cor} /></g>
        )) : null}
        {/* o item extra: na mão do Zé, volta pra prateleira */}
        {t >= 39.9 && !saindo ? <g transform={`translate(${lerp(zeX + 150, 2900, devolve)},${lerp(LY - 520, LY - 780, devolve)}) scale(${1 - 0.3 * devolve})`}><Presente w={130} h={110} cor="#F4A261" /><g transform="translate(95,-70) rotate(10)"><rect x={-70} y={-30} width={140} height={56} rx={12} fill={PALETTE.branco} stroke={PALETTE.vermelho} strokeWidth={6} /><text y={12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill={PALETTE.vermelho}>+R$ 60</text></g></g> : null}
        <DonaRaiz positionX={drX} positionY={LY + 10} scale={1.0} facing={1} expression={t >= 40.4 && t < 43.2 ? 'confident' : 'happy'} pose={saindo ? 'standing' : t >= 40.4 ? 'hands_on_hips' : 'standing'}
          animation={andam ? 'walk' : 'idle'} walkDistance={andam ? (drX - 1720) : undefined}
          armOverride={saindo ? {right: {raise: 12, bend: 6, hand: 'hold'}} : undefined} held={saindo ? {right: <g transform="translate(0,90)"><Sacola cor="#E63946" s={0.8} /></g>} : undefined} heldSize={{right: 30}} seed={51} />
        <ZeRaiz positionX={zeX} positionY={LY + 20} scale={1.05} facing={1}
          expression={saindo ? 'happy' : t < 38.6 ? 'excited' : t < 41.0 ? 'surprised' : 'relieved'}
          pose={saindo ? 'standing' : t >= 39.9 && t < 41.2 ? 'standing' : 'standing'}
          animation={andam ? 'walk' : 'idle'} walkDistance={andam ? (zeX - 2080) : undefined}
          armOverride={saindo ? {left: {raise: 12, bend: 6, hand: 'hold'}} : t >= 39.9 && t < 41.3 ? {right: {raise: 120, bend: 20, hand: 'hold'}} : undefined}
          held={saindo ? {left: <g transform="translate(0,90)"><Sacola cor="#3A86FF" s={0.8} /></g>} : undefined} heldSize={{left: 30}} />
      </g>
    ),
  };
  const cam: CameraState = saindo
    ? {x: lerp(1950, 2500, sai), y: 1240, zoom: 0.9}
    : {x: lerp(2000, 2080, kk(t, 33.3, 43.2, Easing.linear)), y: 1200, zoom: lerp(0.95, 1.02, kk(t, 33.3, 43.2, Easing.linear))};
  const ov = (
    <g>
      {!saindo && t >= 35.9 ? <g transform={`translate(${120},${760}) scale(${0.72 * pop(t, 35.9)})`}><BarraTeto valor={valor} /></g> : null}
      {t >= 41.2 && t < 43.2 ? <g transform={`translate(${cx + 120},300)`}><Badge text="o resto volta pra prateleira" tone="neutro" appear={pop(t, 41.25)} size={42} /></g> : null}
      {saindo && t < 51.0 ? (
        <g transform={`translate(${cx},360) scale(${pop(t, 43.3)})`}>
          <rect x={-420} y={-190} width={840} height={380} rx={26} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
          <text y={-118} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#6B7A8C">Lição do dia</text>
          {['1º o teto', '2º os nomes', '3º as compras'].map((x, i) => (
            <text key={x} y={-30 + i * 82} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={64} fill={i === 0 ? PALETTE.vermelho : PALETTE.azulEscuro} opacity={kk(t, 45.4 + i * 0.5, 45.7 + i * 0.5)}>{x}</text>
          ))}
        </g>
      ) : null}
      {t >= 51.05 ? <g transform={`translate(${cx},330)`}><Badge text="E você, já faz a sua lista com valor?" tone="atencao" appear={pop(t, 51.1)} size={44} /></g> : null}
      {t >= 53.55 ? <g transform={`translate(${cx},450)`}><Badge text="Conta aqui nos comentários 👇" tone="neutro" appear={pop(t, 53.6)} size={44} /></g> : null}
      {t >= 50.4 ? <g transform={`translate(${cx},1150)`}><Confetti progress={kk(t, 50.4, 52.4, Easing.linear)} count={18} spread={440} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

const SCENES: {from: number; to: number; node: (o: number) => React.ReactNode}[] = [
  {from: 0, to: 7.45, node: (o) => <Sala offset={o} />},
  {from: 7.45, to: 13.6, node: (o) => <FlashbackLoja offset={o} />},
  {from: 13.6, to: 33.3, node: (o) => <Sala offset={o} />},
  {from: 33.3, to: END_CARD_AT, node: (o) => <Loja offset={o} />},
];

export const EP007: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP007/EP007_narracao_v01.mp3')} />
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 57,8 · "compartilha" 58,7 · "segue" 60,2 */}
      <Sequence from={endAt} durationInFrames={EP007_FRAMES - endAt}><EndCard pressAt={[F(57.8) - endAt, F(58.72) - endAt, F(60.24) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={EP007_TOKENS} /></Sequence> : null}
      {/* efeitos (D20: até −18 dB sob a voz) */}
      <SoundCue sfx="pop" at={F(0.65)} db={-19} />
      <SoundCue sfx="surprise" at={F(6.0)} db={-20} />
      <SoundCue sfx="whoosh" at={F(7.45)} db={-18} />
      <SoundCue sfx="pop" at={F(9.15)} db={-19} />
      <SoundCue sfx="pop" at={F(10.35)} db={-19} />
      <SoundCue sfx="stamp" at={F(12.3)} db={-17} />
      <SoundCue sfx="whoosh" at={F(13.6)} db={-18} />
      <SoundCue sfx="whoosh" at={F(16.6)} db={-20} />
      <SoundCue sfx="pop" at={F(18.75)} db={-19} />
      <SoundCue sfx="pop" at={F(19.95)} db={-19} />
      <SoundCue sfx="stamp" at={F(27.95)} db={-17} />
      {[30.4, 30.8, 31.2, 31.6, 32.0, 32.4].map((a) => <SoundCue key={a} sfx="tick" at={F(a)} db={-21} />)}
      <SoundCue sfx="whoosh" at={F(33.3)} db={-18} />
      {PRESENTES.map((p) => <SoundCue key={p.at} sfx="coin" at={F(p.at)} db={-20} />)}
      <SoundCue sfx="stamp" at={F(40.45)} db={-17} />
      <SoundCue sfx="whoosh" at={F(41.3)} db={-20} />
      <SoundCue sfx="pop" at={F(43.35)} db={-18} />
      <SoundCue sfx="pop" at={F(51.1)} db={-18} />
    </AbsoluteFill>
  );
};
