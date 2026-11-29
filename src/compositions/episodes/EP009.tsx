// EP009 — "O boleto que não era do banco" (Universo Pobre Raiz · golpe do boleto falso). Vertical, ~68 s.
// Cenário: ponto_onibus (novo, pedido do criador). Universo: NINGUÉM fala (só o narrador, voz EXCLUSIVA). Lição (D11): conferir de onde veio, quem recebe e se bate com
// o boleto tirado no canal oficial. Fontes: orientação da FEBRABAN (beneficiário na tela antes de confirmar; 2ª via no
// site oficial). D17: golpista (só silhueta) e quartinho escuro, lupa, checklist, boleto que descasca, boletos lado a lado.
// Sem marcas: companhia de energia, banco e app genéricos; beneficiário e códigos de barras fictícios.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {pontoLayers, PONTO} from '../../backgrounds/ponto_onibus/PontoOnibus';
import {ZeRaiz, type ZeExpression, type ZePose} from '../../characters/ZeRaiz';
import {Phone} from '../../props/Phone';
import {Golpista, QuartinhoEscuro, Lupa, Checklist, BoletoConta, MensagemSuspeita} from '../../props/GolpeBoleto';
import {Badge} from '../../graphics/Financial';
import {Confetti} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import rawWords from '../../../episodes/EP009/EP009_words.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 62.8;
export const EP009_FRAMES = F(68.4);
export const EP009_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: {}, keywords: ['boleto.', 'golpe.', 'três', 'veio?', 'receber?', 'beneficiário.', 'fonte.', 'oficial', 'golpista.', 'difícil.']});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;
const ITENS = ['de onde veio', 'quem recebe', 'bate com o oficial'];
// marcas do checklist: 1º item em 23,0 · 2º em 31,4 · 3º em 40,5
const marks = (t: number) => kk(t, 23.0, 23.4) + kk(t, 31.4, 31.8) + kk(t, 40.5, 40.9);

const Card: React.FC<{x: number; y: number; w: number; h: number; appear: number; color?: string; children: React.ReactNode}> = ({x, y, w, h, appear, color = PALETTE.branco, children}) =>
  appear <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${appear})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={color} stroke={K} strokeWidth={OUTLINE.objeto} />
      {children}
    </g>
  );

const zeAt = (t: number): {e: ZeExpression; p: ZePose} => {
  if (t < 7.6) return {e: t < 1.1 ? 'neutral' : 'worried', p: 'holding_phone'};
  if (t < 11.2) return {e: 'neutral', p: 'holding_phone'};
  if (t < 15.1) return {e: 'surprised', p: 'holding_phone'};
  if (t < 31.2) return {e: 'thinking', p: 'holding_phone'};
  if (t < 32.1) return {e: 'determined', p: 'presenting'};
  if (t < 46.1) return {e: 'confident', p: 'holding_phone'};
  return {e: t < 56.6 ? 'happy' : 'laughing', p: 'thumbs_up'};
};

// ===================== ponto de ônibus no fim da tarde (base de quase todo o episódio) =====================
const Sala: React.FC<{offset: number; ov: (t: number, cx: number) => React.ReactNode; cam?: (t: number) => CameraState}> = ({offset, ov, cam}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const sala = pontoLayers({t});
  const z = zeAt(t);
  const vibra = t >= 0.5 && t < 1.2 ? Math.sin(t * 90) * 4 : 0;
  const world: SceneLayer = {
    id: 'ze',
    node: <ZeRaiz positionX={1500 + vibra} positionY={PONTO.characterY} scale={1.05} expression={z.e} pose={z.p} held={{right: z.p === 'holding_phone' ? <Phone /> : undefined}} />,
  };
  const c = cam ? cam(t) : {x: 1560, y: 1060, zoom: 1.0};
  return <SceneView camera={c} base={{x: c.x, y: c.y}} layers={[...sala.background, world, ...sala.foreground, {id: 'info', screenSpace: true, node: <g>{ov(t, width / 2)}</g>}]} />;
};

// S1–S2: a mensagem e o boleto que "parece certo"
const Mensagem: React.FC<{offset: number}> = ({offset}) => (
  <Sala offset={offset} cam={(t) => ({x: 1560, y: lerp(1060, 1040, kk(t, 0, 11)), zoom: lerp(1.0, 1.05, kk(t, 0, 11))})} ov={(t, cx) => (
    <g>
      <g transform={`translate(${cx},${300}) scale(${pop(t, 1.1) * 1.2})`}><MensagemSuspeita /></g>
      {t >= 6.1 ? <g transform={`translate(${cx},${700}) scale(${pop(t, 6.2)})`}><BoletoConta falso peel={0} w={760} /></g> : null}
      {t >= 8.5 ? <g transform={`translate(${cx - 190},${830}) rotate(-4)`}><Badge text="valor: parece certo" tone="neutro" appear={pop(t, 8.6)} size={40} /></g> : null}
      {t >= 10.4 ? <g transform={`translate(${cx + 200},${560}) rotate(4)`}><Badge text="logotipo: parece certo" tone="neutro" appear={pop(t, 10.5)} size={40} /></g> : null}
    </g>
  )} />
);

// S3: o golpista (silhueta) esfregando as mãos
const Golpe: React.FC<{offset: number; jogou?: boolean}> = ({offset, jogou}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  return (
    <AbsoluteFill style={{backgroundColor: '#11141B'}}>
      <svg width={width} height={height}>
        <g transform={`translate(${cx},${height * 0.72}) scale(${lerp(1.05, 1.12, kk(t, jogou ? 43.5 : 11.2, jogou ? 46.1 : 15.1, Easing.linear))})`}>
          <QuartinhoEscuro w={1300} h={1500} />
          <g transform="translate(0,-60)"><Golpista t={t} rub={jogou ? 0 : 1} jogou={jogou ? kk(t, 44.0, 45.4, Easing.out(Easing.quad)) : 0} /></g>
        </g>
        <g transform={`translate(${cx},${300})`}><Badge text={jogou ? 'golpe desfeito!' : 'boleto também tem golpe'} tone={jogou ? 'progresso' : 'alerta'} appear={pop(t, jogou ? 44.2 : 13.3)} size={54} /></g>
      </svg>
    </AbsoluteFill>
  );
};

// S4–S5: o checklist e o 1º item (de onde veio)
const Item1: React.FC<{offset: number}> = ({offset}) => (
  <Sala offset={offset} cam={() => ({x: 1560, y: 1060, zoom: 1.0})} ov={(t, cx) => (
    <g>
      <g transform={`translate(${cx},${170}) scale(${0.78 * pop(t, 15.3)})`}><Checklist itens={ITENS} marks={marks(t)} /></g>
      {t >= 17.9 ? (
        <g>
          <g transform={`translate(${cx},${640}) scale(${pop(t, 17.9)})`}><MensagemSuspeita destaque={kk(t, 20.4, 20.8)} /></g>
          <g transform={`translate(${cx - 110},${535})`} opacity={kk(t, 18.4, 18.7)}><Lupa r={115}><g transform="scale(2) translate(110,105)"><MensagemSuspeita destaque={kk(t, 20.4, 20.8)} /></g></Lupa></g>
          {t >= 21.2 ? <g transform={`translate(${cx},${850})`}><Badge text="pressa + ameaça + número desconhecido" tone="alerta" appear={pop(t, 21.3)} size={38} /></g> : null}
        </g>
      ) : null}
    </g>
  )} />
);

// S6: o 2º item (quem recebe): o boleto descasca e mostra o beneficiário estranho
const Item2: React.FC<{offset: number}> = ({offset}) => (
  <Sala offset={offset} cam={() => ({x: 1560, y: 1060, zoom: 1.0})} ov={(t, cx) => (
    <g>
      <g transform={`translate(${cx},${170}) scale(0.78)`}><Checklist itens={ITENS} marks={marks(t)} /></g>
      <g transform={`translate(${cx},${660}) scale(${pop(t, 24.0)})`}><BoletoConta falso w={820} peel={kk(t, 29.4, 30.6, Easing.inOut(Easing.quad))} /></g>
      {t >= 26.6 ? <g transform={`translate(${cx - 223.9},${660 - 63.1})`} opacity={kk(t, 26.7, 27.0)}><Lupa r={150}><g transform="scale(1.6) translate(223.9,63.1)"><BoletoConta falso w={820} peel={kk(t, 29.4, 30.6, Easing.inOut(Easing.quad))} /></g></Lupa></g> : null}
      {t >= 30.4 ? <g transform={`translate(${cx},${960})`}><Badge text="nome estranho? PARA TUDO" tone="alerta" appear={pop(t, 30.5)} size={46} /></g> : null}
    </g>
  )} />
);

// S7: o 3º item (a fonte): 2ª via no site oficial
const Item3: React.FC<{offset: number}> = ({offset}) => (
  <Sala offset={offset} cam={() => ({x: 1560, y: 1060, zoom: 1.0})} ov={(t, cx) => {
    const press = kk(t, 38.8, 39.1);
    return (
      <g>
        <g transform={`translate(${cx},${170}) scale(0.78)`}><Checklist itens={ITENS} marks={marks(t)} /></g>
        <Card x={cx} y={655} w={820} h={520} appear={pop(t, 0.9 * 0 + 36.0) * 0.92}>
          <rect x={-410} y={-260} width={820} height={70} rx={26} fill="#E9ECEF" stroke={K} strokeWidth={5} />
          <circle cx={-370} cy={-225} r={10} fill="#E63946" /><circle cx={-340} cy={-225} r={10} fill="#F2B705" /><circle cx={-310} cy={-225} r={10} fill="#4FB477" />
          <text x={-270} y={-214} fontFamily={T} fontWeight={800} fontSize={28} fill="#3A3F47">site oficial · Companhia de Energia</text>
          <text y={-110} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={PALETTE.azulEscuro}>Companhia de Energia</text>
          <text y={-50} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={32} fill="#6B7A8C">Área do cliente</text>
          <g transform={`translate(0,${60}) scale(${1 - 0.08 * press})`}>
            <rect x={-230} y={-50} width={460} height={100} rx={50} fill={press > 0.5 ? '#1E8A5A' : PALETTE.verde} stroke={K} strokeWidth={6} />
            <text y={16} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.branco}>Tirar 2ª via</text>
          </g>
          {t >= 39.4 ? <g transform={`translate(0,${185}) scale(${0.4 * pop(t, 39.5)})`}><BoletoConta w={820} /></g> : null}
        </Card>
        {t >= 32.2 && t < 36.0 ? <g transform={`translate(${cx},${620})`}><Badge text="não pague o boleto da mensagem" tone="alerta" appear={pop(t, 34.1)} size={44} /></g> : null}
      </g>
    );
  }} />
);

// S8: os dois boletos lado a lado
const LadoALado: React.FC<{offset: number}> = ({offset}) => (
  <Sala offset={offset} cam={() => ({x: 1560, y: 1060, zoom: 1.0})} ov={(t, cx) => (
    <g>
      <g transform={`translate(${cx},${560}) scale(${0.85 * pop(t, 40.9)})`}>
        <g transform="translate(0,-285)"><BoletoConta w={760} /></g>
        <text x={-380} y={-530} fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.verde}>oficial</text>
        <g transform="translate(0,285)"><BoletoConta w={760} falso peel={1} xis={kk(t, 43.5, 44.2)} /></g>
        <text x={-380} y={36} fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.vermelho}>da mensagem</text>
      </g>
      {t >= 42.3 ? <g transform={`translate(${cx},${1075})`}><Badge text="outro código de barras" tone="alerta" appear={pop(t, 42.4)} size={44} /></g> : null}
    </g>
  )} />
);

// S9–S10: a lição e a chamada final
const Licao: React.FC<{offset: number}> = ({offset}) => (
  <Sala offset={offset} cam={(t) => ({x: 1560, y: lerp(1060, 1040, kk(t, 46.1, 62.8, Easing.linear)), zoom: lerp(1.0, 1.04, kk(t, 46.1, 62.8, Easing.linear))})} ov={(t, cx) => (
    <g>
      {t < 56.6 ? <g transform={`translate(${cx},${130})`}><Badge text="Lição do dia" tone="progresso" appear={pop(t, 46.2)} size={56} /></g> : null}
      {t < 56.6 ? <g transform={`translate(${cx},${290}) scale(${0.9 * pop(t, 47.4)})`}><Checklist itens={ITENS} marks={3} /></g> : null}
      {t >= 53.1 && t < 56.6 ? <g transform={`translate(${cx},${780})`}><Badge text="depois de pago, recuperar é muito difícil" tone="alerta" appear={pop(t, 53.2)} size={40} /></g> : null}
      {t >= 56.6 ? <g transform={`translate(${cx},${300})`}><Badge text="E você, já recebeu cobrança estranha?" tone="atencao" appear={pop(t, 56.7)} size={46} /></g> : null}
      {t >= 61.3 ? <g transform={`translate(${cx},${420})`}><Badge text="Pobre Raiz · Finanças sem frescura!" tone="neutro" appear={pop(t, 61.4)} size={44} /></g> : null}
      {t >= 56.6 ? <g transform={`translate(${cx},${1100})`}><Confetti progress={kk(t, 56.7, 59.2, Easing.linear)} count={20} spread={440} /></g> : null}
    </g>
  )} />
);

const SCENES: {from: number; to: number; node: (o: number) => React.ReactNode}[] = [
  {from: 0, to: 13.1, node: (o) => <Mensagem offset={o} />},
  {from: 13.1, to: 15.2, node: (o) => <Golpe offset={o} />},
  {from: 15.2, to: 23.9, node: (o) => <Item1 offset={o} />},
  {from: 23.9, to: 32.2, node: (o) => <Item2 offset={o} />},
  {from: 32.2, to: 40.9, node: (o) => <Item3 offset={o} />},
  {from: 40.9, to: 43.9, node: (o) => <LadoALado offset={o} />},
  {from: 43.9, to: 46.1, node: (o) => <Golpe offset={o} jogou />},
  {from: 46.1, to: END_CARD_AT, node: (o) => <Licao offset={o} />},
];

export const EP009: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP009/EP009_narracao_v01.mp3')} />
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 64,0 · "compartilha" 64,5 · "segue" 66,0 */}
      <Sequence from={endAt} durationInFrames={EP009_FRAMES - endAt}><EndCard pressAt={[F(64.0) - endAt, F(64.5) - endAt, F(66.0) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={EP009_TOKENS} /></Sequence> : null}
      {/* efeitos (D20) */}
      <SoundCue sfx="notification" at={F(0.5)} db={-18} />
      <SoundCue sfx="pop" at={F(6.2)} db={-19} />
      <SoundCue sfx="surprise" at={F(12.8)} db={-18} />
      <SoundCue sfx="pop" at={F(15.3)} db={-18} />
      <SoundCue sfx="tick" at={F(23.0)} db={-18} />
      <SoundCue sfx="whoosh" at={F(29.4)} db={-19} />
      <SoundCue sfx="tick" at={F(31.4)} db={-18} />
      <SoundCue sfx="drawerClick" at={F(38.85)} db={-18} />
      <SoundCue sfx="tick" at={F(40.5)} db={-18} />
      <SoundCue sfx="whoosh" at={F(44.0)} db={-17} />
      <SoundCue sfx="pop" at={F(46.2)} db={-18} />
      <SoundCue sfx="pop" at={F(56.7)} db={-18} />
    </AbsoluteFill>
  );
};
