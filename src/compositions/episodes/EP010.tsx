// EP010 — "Quando a renda muda todo mês" (Universo Pobre Raiz). Vertical, > 1 minuto.
// Narração única (voz EXCLUSIVA); ninguém fala (Universo). Lição (D11): renda que varia se planeja pelo mês fraco —
// tirar antes os custos do carro, orçamento da casa pelo pior mês, sobra dos meses bons no "colchão".
// Carro visto de lado na rua (interior do carro reprovado em 30/11). Valores ilustrativos. Sem marcas.
// Montado a 30 qps e entregue a 60 qps (D25: composição EP010S60 + scripts/render-60.sh).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {Notification} from '../../backgrounds/ambiente_digital/BankApp';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Figurante} from '../../characters/Elenco/Figurante';
import {DonaRaiz} from '../../characters/Elenco/FamiliaRaiz';
import {CarroApp} from '../../props/CarroApp';
import {BarrasSemana, BombaCombustivel, Colchao} from '../../props/RendaVaria';
import {Badge} from '../../graphics/Financial';
import {Confetti, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import rawWords from '../../../episodes/EP010/EP010_words.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 56.15;
export const EP010_FRAMES = F(62.8);
export const EP010_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {
  corrections: {'3': 'três', raiz: 'Raiz,'},
  keywords: ['aplicativo', '900', 'planos.', 'choveu,', '300.', 'varia.', 'bom', 'todo', 'regras.', 'lucro.', 'combustível', 'manutenção', 'carro.', 'fraco,', 'pior', 'colchão.', 'gastar,', 'fracos.', 'segue.', 'fraco.', 'mês?'],
});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;

/** chuva por cima da cena (noite) */
const Chuva: React.FC<{t: number; w: number; h: number}> = ({t, w, h}) => (
  <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
    <rect width={w} height={h} fill="#14203F" opacity={0.4} />
    {Array.from({length: 90}).map((_, i) => {
      const x = (i * 97) % w, y = ((i * 173) + t * 1400) % (h + 100) - 100;
      return <path key={i} d={`M${x},${y} l-10,46`} stroke="#BFD9F2" strokeWidth={3} opacity={0.6} strokeLinecap="round" />;
    })}
  </svg>
);

/** balão de "plano" (TV nova / viagem) que estoura na semana fraca */
const BalaoPlano: React.FC<{txt: string; k: number; estoura: number}> = ({txt, k, estoura}) => (
  estoura >= 1 ? null : (
    <g transform={`scale(${k * (1 + estoura * 0.4)})`} opacity={1 - estoura}>
      <ellipse rx={170} ry={90} fill="#FFFFFF" stroke={K} strokeWidth={7} />
      <circle cx={-90} cy={110} r={16} fill="#FFFFFF" stroke={K} strokeWidth={5} />
      <text y={16} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={PALETTE.azulEscuro}>{txt}</text>
    </g>
  )
);

// ================= RUA: semana boa (dia) · semana fraca (noite, chuva) =================
const RY = RUA.characterY;
const Rua: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const noite = t >= 8.4;
  const t0 = noite ? 8.4 : 0;
  const x = interpolate(t - t0, [0, 5.2], [4300, 1900], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const roll = 4300 - x;
  const l = ruaBairroLayers({t, lights: noite ? 1 : 0});
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {!noite ? (
          <g>
            <Figurante look={{pele: '#8D5A3B', camisa: '#E76F51', calca: '#2C3E50', cabelo: '#161616', hair: 'cacheado', saia: true}} positionX={3600 - t * 140} positionY={RY - 170} scale={0.46} facing={-1} expression="happy" pose="standing" animation="walk" walkDistance={t * 140 / 0.46} seed={96} />
            <Figurante look={{pele: '#F2C9A0', camisa: '#3A86FF', calca: '#4A3B2A', cabelo: '#7A4A20', hair: 'curto', bone: '#F2C14E'}} positionX={1900 + t * 120} positionY={RY - 180} scale={0.45} facing={1} expression="neutral" pose="holding_phone" animation="walk" walkDistance={t * 120 / 0.45} seed={97} />
          </g>
        ) : null}
        <g transform={`translate(${x},${RY + 230})`}><CarroApp roll={roll} t={t} s={1.05} expressao={noite ? 'worried' : 'happy'} passageiro={!noite} faroisOn={noite ? 1 : 0} /></g>
      </g>
    ),
  };
  const cam: CameraState = {x: x + 110, y: RY - 610, zoom: 1.05};
  const barras = noite ? lerp(0.25, 0.5, kk(t, 12.0, 12.9, Easing.linear)) : kk(t, 4.9, 5.7, Easing.linear) * 0.25;
  const planosK = pop(t, 6.6);
  const estoura = kk(t, 9.7, 10.2);
  const ov = (
    <g>
      {!noite ? <g transform={`translate(${cx},${330}) scale(${pop(t, 0.9) * 1.15 * (1 - kk(t, 3.6, 3.9))})`}><Notification title="Nova corrida" body="aceitar? · R$ 18,50" width={600} /></g> : null}
      {t >= 4.8 ? <g transform={`translate(${150},${720}) scale(0.85)`}><BarrasSemana cresce={barras} /></g> : null}
      {t >= 6.6 && t < 10.2 ? (
        <g>
          <g transform={`translate(${cx - 220},${880}) rotate(-4)`}><BalaoPlano txt="TV nova!" k={planosK} estoura={estoura} /></g>
          <g transform={`translate(${cx + 230},${960}) rotate(4)`}><BalaoPlano txt="viagem!" k={pop(t, 7.0)} estoura={estoura} /></g>
        </g>
      ) : null}
    </g>
  );
  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={{x: 2800, y: 1200}} layers={[...l.background, world, ...l.foreground]} />
      {noite ? <Chuva t={t} w={width} h={height} /> : null}
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', inset: 0}}>{ov}</svg>
    </AbsoluteFill>
  );
};

// ================= SALA: o gráfico, as 3 regras, o colchão e a lição =================
const SY = SALA.characterY;
const Sala: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const sala = casaRaizSalaLayers({t, variant: 'tarde', calendar: {month: 'DEZ'}});
  const cresce = lerp(0.5, 1, kk(t, 13.8, 15.6, Easing.linear));
  const bebe = kk(t, 24.5, 26.0, Easing.inOut(Easing.quad));
  const linha = kk(t, 30.9, 31.8, Easing.linear);
  const moedas = kk(t, 38.3, 41.9, Easing.linear);
  const colchaoOn = t >= 36.1;
  const cai = t >= 43.3 && t < 46.9;
  const queda = kk(t, 43.3, 44.0, Easing.in(Easing.quad));
  const quica = kk(t, 44.0, 44.7, Easing.linear);
  const licao = t >= 46.9;
  // posições: gráfico no alto; Zé embaixo à direita; colchão embaixo à esquerda
  const zeY = cai ? lerp(SY - 900, SY - 90, queda) - Math.sin(quica * Math.PI) * 50 : SY + 20;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {colchaoOn ? <g transform={`translate(${1620},${SY + 40}) scale(${0.75 * pop(t, 36.1)})`}><Colchao moedas={moedas} quica={cai ? quica : 0} t={t} /></g> : null}
        {/* Dona Raiz chega na regra 2 e acompanha (sem fala) */}
        {t >= 28.4 ? <DonaRaiz positionX={lerp(2700, 2250, kk(t, 28.4, 29.6, Easing.out(Easing.quad)))} positionY={SY + 10} scale={0.95} facing={-1}
          expression={cai ? 'laughing' : licao ? 'happy' : t < 36.1 ? 'confident' : 'happy'} pose={t < 29.6 ? 'standing' : licao || cai ? 'celebrating' : t < 36.1 ? 'hands_on_hips' : 'presenting'}
          animation={t < 29.6 ? 'walk' : 'idle'} walkDistance={t < 29.6 ? (2700 - lerp(2700, 2250, kk(t, 28.4, 29.6, Easing.out(Easing.quad)))) / 0.95 : undefined} seed={51} /> : null}
        <ZeRaiz positionX={cai ? 1620 : t >= 28.4 ? 1900 : 2120} positionY={zeY} scale={1.0} facing={-1}
          expression={cai ? (quica > 0.4 ? 'relieved' : 'surprised') : licao ? 'excited' : t < 18.4 ? 'worried' : t < 28.6 ? 'thinking' : 'confident'}
          pose={cai ? (quica > 0.4 ? 'celebrating' : 'hands_on_head') : licao ? 'celebrating' : t < 18.4 ? 'thinking' : 'presenting'}
          animation="none" />
      </g>
    ),
  };
  const cam: CameraState = {x: 1880, y: lerp(1260, 1200, kk(t, 13.6, 20, Easing.linear)), zoom: 0.9};
  const regras = [
    {at: 20.8, txt: '1. tira o do carro'},
    {at: 28.6, txt: '2. vive pelo mês fraco'},
    {at: 36.1, txt: '3. sobra → colchão'},
  ];
  const ov = (
    <g>
      {!licao ? <g transform={`translate(${150},${720}) scale(0.85)`}><BarrasSemana cresce={cresce} bebe={bebe} linhaFraca={linha} /></g> : null}
      {t >= 16.2 && t < 18.4 ? <g transform={`translate(${cx},${200})`}><Badge text="mês bom ≠ todo mês" tone="atencao" appear={pop(t, 16.25)} size={56} /></g> : null}
      {/* as 3 regras (selos no alto, acumulando) */}
      {t >= 18.5 && !licao ? regras.map((r, i) => (t >= r.at || (i === 0 && t >= 18.5)) ? (
        <g key={r.txt} transform={`translate(${cx},${120 + i * 0})`} opacity={t >= r.at ? 1 : 0}>
          {t >= r.at && (i === regras.length - 1 || t < regras[i + 1].at) ? <Badge text={r.txt} tone={i === 0 ? 'neutro' : i === 1 ? 'alerta' : 'progresso'} appear={pop(t, r.at)} size={54} /> : null}
        </g>
      ) : null) : null}
      {t >= 18.5 && t < 20.8 ? <g transform={`translate(${cx},${120})`}><Badge text="3 regras do Zé" tone="atencao" appear={pop(t, 18.55)} size={58} /></g> : null}
      {/* regra 1: bomba bebe a parte do carro */}
      {t >= 23.3 && t < 28.6 ? <g transform={`translate(${250},${1420}) scale(${0.85 * pop(t, 23.35)})`}><BombaCombustivel bebendo={bebe} t={t} /></g> : null}
      {t >= 26.4 && t < 28.6 ? <g transform={`translate(${cx + 60},${1740}) rotate(-5)`}><Badge text="isso é do CARRO, não é lucro" tone="alerta" appear={pop(t, 26.45)} size={46} /></g> : null}
      {/* regra 2: contas fixas cabem no pior mês */}
      {t >= 33.0 && t < 36.1 ? ['aluguel', 'luz', 'mercado'].map((c, i) => (
        <g key={c} transform={`translate(${cx - 300 + i * 300},${1560})`}><Badge text={c} tone="neutro" appear={pop(t, 33.2 + i * 0.35)} size={46} /></g>
      )) : null}
      {t >= 34.5 && t < 36.1 ? <g transform={`translate(${cx},${1660})`}><Badge text="cabe no pior mês ✓" tone="progresso" appear={pop(t, 34.6)} size={44} /></g> : null}
      {t >= 39.8 && t < 42.9 ? <g transform={`translate(${cx},${1560})`}><Badge text="não é pra gastar: é pros meses fracos" tone="atencao" appear={pop(t, 39.85)} size={38} /></g> : null}
      {cai && quica > 0.3 ? <g transform={`translate(${cx},${1640})`}><Badge text="mês fraco? tira do colchão e segue" tone="progresso" appear={pop(t, 44.3)} size={42} /></g> : null}
      {cai && quica > 0.2 ? <g transform={`translate(${cx},${1000})`}><SparkleBurst progress={kk(t, 44.2, 45.2, Easing.linear)} radius={220} /></g> : null}
      {/* lição */}
      {licao && t < 52.7 ? (
        <g transform={`translate(${cx},${420}) scale(${pop(t, 46.95)})`}>
          <rect x={-460} y={-200} width={920} height={400} rx={26} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
          <text y={-125} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#6B7A8C">Lição do dia</text>
          <text y={-40} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.azulEscuro} opacity={kk(t, 47.9, 48.2)}>Renda que varia se planeja</text>
          <text y={30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill={PALETTE.vermelho} opacity={kk(t, 49.6, 49.9)}>pelo MÊS FRACO.</text>
          <text y={120} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.verde} opacity={kk(t, 50.7, 51.0)}>O mês bom enche o colchão.</text>
        </g>
      ) : null}
      {t >= 52.75 ? <g transform={`translate(${cx},${330})`}><Badge text="E você, tem renda que muda todo mês?" tone="atencao" appear={pop(t, 52.8)} size={44} /></g> : null}
      {t >= 55.1 ? <g transform={`translate(${cx},${450})`}><Badge text="Conta aqui nos comentários 👇" tone="neutro" appear={pop(t, 55.15)} size={44} /></g> : null}
      {licao ? <g transform={`translate(${cx},${1150})`}><Confetti progress={kk(t, 51.0, 53.0, Easing.linear)} count={16} spread={420} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...sala.background, world, ...sala.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

const SCENES: {from: number; to: number; node: (o: number) => React.ReactNode}[] = [
  {from: 0, to: 8.4, node: (o) => <Rua offset={o} />},
  {from: 8.4, to: 13.6, node: (o) => <Rua offset={o} />},
  {from: 13.6, to: END_CARD_AT, node: (o) => <Sala offset={o} />},
];

export const EP010: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP010/EP010_narracao_v01.mp3')} />
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 59,4 · "compartilha" 59,9 · "segue" 61,4 */}
      <Sequence from={endAt} durationInFrames={EP010_FRAMES - endAt}><EndCard pressAt={[F(59.42) - endAt, F(59.92) - endAt, F(61.44) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={EP010_TOKENS} /></Sequence> : null}
      <SoundCue sfx="notification" at={F(0.9)} db={-18} />
      <SoundCue sfx="coin" at={F(5.1)} db={-18} />
      <SoundCue sfx="pop" at={F(6.65)} db={-19} />
      <SoundCue sfx="pop" at={F(7.05)} db={-19} />
      <SoundCue sfx="whoosh" at={F(8.4)} db={-18} />
      <SoundCue sfx="pop" at={F(9.75)} db={-17} />
      <SoundCue sfx="whoosh" at={F(13.6)} db={-18} />
      <SoundCue sfx="pop" at={F(16.3)} db={-19} />
      <SoundCue sfx="pop" at={F(20.85)} db={-18} />
      <SoundCue sfx="whoosh" at={F(24.5)} db={-20} />
      <SoundCue sfx="stamp" at={F(26.45)} db={-18} />
      <SoundCue sfx="pop" at={F(28.65)} db={-18} />
      <SoundCue sfx="whoosh" at={F(30.95)} db={-20} />
      <SoundCue sfx="pop" at={F(36.15)} db={-18} />
      {[38.5, 39.2, 39.9, 40.6, 41.3].map((a) => <SoundCue key={a} sfx="coin" at={F(a)} db={-21} />)}
      <SoundCue sfx="pop" at={F(44.0)} db={-17} />
      <SoundCue sfx="pop" at={F(46.95)} db={-18} />
      <SoundCue sfx="pop" at={F(52.8)} db={-18} />
    </AbsoluteFill>
  );
};
