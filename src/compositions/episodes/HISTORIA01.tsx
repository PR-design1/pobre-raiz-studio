// HISTORIA01 — "Quando o preço mudava todo dia" (Causos do Dinheiro · Dinheiro na História). Horizontal 16:9, ~4:50.
// Narração (voz EXCLUSIVA) em 4 trechos + 3 FALAS (D13): Dona Lurdes = voz "SENHORA" (Voice Design); Remarcador =
// "Jack John – Conversational and Upbeat". O encerramento padrão (D19) foi emprestado da narração do CAUSOS002 (mesma
// voz EXCLUSIVA, mesmas configurações), porque a gravação terminou em "Conta aqui nos comentários".
// Fontes (D15): IBGE/IPCA (1993: 2.477%; 1995: 22,4%; mar/1990 ≈ 82%), MP 434/1994 (URV), Banco Central (reformas
// monetárias; 1 real = CR$ 2.750). Preços em etiquetas são ILUSTRATIVOS. Sem pessoas reais e sem marcas.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {super90Layers, SUPER90, CarrinhoFerro, EtiquetaPapel} from '../../backgrounds/supermercado_anos90/Supermercado90';
import {coz93Layers, COZ93, MesaXadrez, EnvelopeSalario} from '../../backgrounds/cozinha_1993/Cozinha1993';
import {estudioFinanceiroLayers, ESTUDIO} from '../../backgrounds/estudio_financeiro/EstudioFinanceiro';
import {varandaLayers, VARANDA, CadeiraBalanco} from '../../backgrounds/varanda/Varanda';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {Etiquetadora, PilhaEtiquetas} from '../../props/Etiquetadora';
import {NotasTrocandoNome, EtiquetaURV, SalarioDerretendo, BolaDeNeve, CofreBloqueado, ReguaURV, Cedula} from '../../props/HistoriaReal';
import {ShoppingBag} from '../../props/Envelope';
import {Calendar} from '../../props/Calendar';
import {Badge, BarChart, SourceNote} from '../../graphics/Financial';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import rawWords from '../../../episodes/HISTORIA01/HISTORIA01_words.json';
import timeline from '../../../episodes/HISTORIA01/timeline.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 284.0;
export const HISTORIA01_FRAMES = F(290.0);
export const HISTORIA01_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: {}, keywords: ['1993.', 'remarcador.', 'inflação', 'inercial.', 'cruzado.', 'URV.', 'régua.', '2.750', 'despencou.', 'silencioso,']});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;

// ---- elenco de época ----
export const DONA_LURDES: FiguranteLook = {pele: '#B97A57', camisa: '#E76F51', estampa: 'bolinhas', estampaCor: '#FFF3E0', calca: '#3D5A80', saia: true, cabelo: '#2B1A12', hair: 'cacheado', faixa: '#F2B705', brincos: '#E9C46A', sapato: '#6B3E26'};
export const REMARCADOR: FiguranteLook = {pele: '#E3B58C', camisa: '#F7F7F2', calca: '#2F3E4E', cabelo: '#5A3A22', hair: 'curto', bigode: '#5A3A22', avental: '#1E8A5A', cracha: 'REPOSIÇÃO', sapato: '#222'};
const CLIENTE_A: FiguranteLook = {pele: '#F2C9A0', camisa: '#4F86C6', estampa: 'listras', estampaCor: '#FFFFFF', calca: '#4A3B2A', cabelo: '#7A4A20', hair: 'curto', sapato: '#3A2A1A'};
const CLIENTE_B: FiguranteLook = {pele: '#8D5A3B', camisa: '#7FB069', calca: '#2C3E50', cabelo: '#161616', hair: 'coque', saia: true, brincos: '#E9C46A', sapato: '#222'};

type Fala = {name: string; at: number; dur: number; env: number[]};
const FALAS = timeline.falas as Fala[];
const FALA_TXT: Record<string, {quem: string; txt: string}> = {
  fala1_dona_lurdes: {quem: 'DONA LURDES', txt: 'Corre, que amanhã tá tudo mais caro!'},
  fala2_remarcador: {quem: 'REMARCADOR', txt: 'Licença, só vou trocar o preço.'},
  fala3_dona_lurdes: {quem: 'DONA LURDES', txt: 'Ué… esse preço não mudou?'},
};
const mouth = (t: number, who: 'dona_lurdes' | 'remarcador') => {
  for (const f of FALAS) {
    if (!f.name.includes(who)) continue;
    const i = Math.floor((t - f.at) * FPS);
    if (i >= 0 && i < f.env.length) return f.env[i];
  }
  return 0;
};

const Card: React.FC<{x: number; y: number; w: number; h: number; appear: number; color?: string; rot?: number; children: React.ReactNode}> = ({x, y, w, h, appear, color = PALETTE.branco, rot = 0, children}) =>
  appear <= 0 ? null : (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${appear})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={color} stroke={K} strokeWidth={OUTLINE.objeto} />
      {children}
    </g>
  );
const Txt: React.FC<{y?: number; x?: number; size: number; color?: string; children: React.ReactNode}> = ({y = 0, x = 0, size, color = PALETTE.azulEscuro, children}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={size} fill={color}>{children}</text>
);
const fmt = (n: number) => Math.round(n).toLocaleString('pt-BR');

const SY = SUPER90.characterY;
const CY93 = COZ93.characterY;
const EY = ESTUDIO.characterY;

// ===================== S1 · ABERTURA (mercado: o arroz de manhã e à tarde) =====================
const Abertura: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = super90Layers({hora: 'manha'});
  const tarde = kk(t, 4.8, 6.2);
  const remarca = kk(t, 5.4, 5.9);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={CLIENTE_A} positionX={980} positionY={SY} scale={1} expression={t < 6.1 ? 'happy' : 'surprised'} pose={t < 6.1 ? 'presenting' : 'hands_on_head'} seed={71} />
      </g>
    ),
  };
  const titulo = kk(t, 12.0, 12.6);
  const ov = (
    <g>
      <rect x={0} y={0} width={width} height={1080} fill="#FF8A3C" opacity={0.12 * tarde} />
      {t < 12 ? (
        <g transform={`translate(${cx + 430},360)`}>
          <g transform={`scale(${1.5 - 0.5 * pop(t, 2.2)})`} opacity={kk(t, 2.2, 2.4)}>
            <PilhaEtiquetas precos={['1.250', '1.480']} n={1 + remarca} w={300} />
          </g>
          {(() => {
            const tarde2 = t >= 5.4;
            const a = tarde2 ? pop(t, 5.4) : pop(t, 2.0);
            return (
              <g transform={`translate(0,-215) scale(${a}) rotate(${tarde2 ? 4 : -4})`}>
                <path d="M-190,-55 L190,-55 Q215,-55 215,-30 L215,30 Q215,55 190,55 L30,55 L0,95 L-30,55 L-190,55 Q-215,55 -215,30 L-215,-30 Q-215,-55 -190,-55 Z" fill={tarde2 ? '#F4A261' : PALETTE.amarelo} stroke={K} strokeWidth={7} strokeLinejoin="round" />
                <g transform="translate(-150,0)">
                  {tarde2 ? <g><circle r={26} fill="#FF7B3A" stroke={K} strokeWidth={4} /><rect x={-36} y={2} width={72} height={30} fill={tarde2 ? '#F4A261' : PALETTE.amarelo} /><path d="M-36,4 L36,4" stroke={K} strokeWidth={4} /></g>
                    : <g>{Array.from({length: 8}).map((_, i) => <path key={i} d="M0,-30 L0,-40" stroke={K} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}<circle r={22} fill="#FFD23F" stroke={K} strokeWidth={4} /></g>}
                </g>
                <text x={30} y={18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={K}>{tarde2 ? 'À TARDE' : 'DE MANHÃ'}</text>
              </g>
            );
          })()}
        </g>
      ) : null}
      {titulo > 0 ? (
        <g opacity={titulo}>
          <rect x={0} y={0} width={width} height={1080} fill="#12313A" opacity={0.55 * titulo} />
          <Card x={cx} y={460} w={1500} h={300} appear={pop(t, 12.1)}>
            <Txt y={-50} size={44} color="#6B7A8C">Causos do Dinheiro · Dinheiro na História</Txt>
            <Txt y={50} size={78} color={PALETTE.vermelho}>Quando o preço mudava todo dia</Txt>
          </Card>
        </g>
      ) : null}
    </g>
  );
  const cam: CameraState = {x: lerp(1000, 900, kk(t, 0, 11)), y: lerp(1100, 1000, kk(t, 8.2, 11.3)), zoom: lerp(1.0, 0.72, kk(t, 8.2, 11.3, Easing.inOut(Easing.cubic)))};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ===================== S2–S3 · 1993: a cozinha e o salário =====================
const Cozinha: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const l = coz93Layers({t});
  const walking = t >= 31.0;
  const lx = 1750 + (walking ? (t - 31.0) * 900 : 0);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <MesaXadrez />
        <Figurante look={DONA_LURDES} positionX={lx} positionY={CY93} scale={1} expression={t < 29.6 ? 'happy' : 'excited'} pose={t >= 24.0 ? 'holding_phone' : 'standing'} animation={walking ? 'walk' : 'idle'} walkDistance={walking ? (t - 31.0) * 900 : undefined}
          held={{right: t >= 24.0 ? <EnvelopeSalario s={0.42} aberto={kk(t, 24.4, 25.0)} /> : undefined, left: t >= 30.5 ? <g transform="translate(0,40)"><ShoppingBag width={110} color="#E9C46A" /></g> : undefined}} heldSize={{right: 90}} seed={81} />
      </g>
    ),
  };
  // 18,4–21,2: close na folhinha "1993"; depois abre para a cozinha
  const folha = {x: COZ93.janela.x - 640, y: COZ93.floorY - 980};
  const open = kk(t, 20.6, 22.0, Easing.inOut(Easing.cubic));
  const cam: CameraState = {x: lerp(folha.x, 1650, open), y: lerp(folha.y, 1050, open), zoom: lerp(2.2, 0.85, open)};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground]} />;
};

// ===================== S3b · a compra do mês (mercado) =====================
const CompraDoMes: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const l = super90Layers({hora: 'manha'});
  const walk = kk(t, 32.1, 36.8, Easing.linear);
  const lx = lerp(400, 1250, walk);
  const cheio = (t >= 35.0 ? 0.3 : 0) + (t >= 35.5 ? 0.2 : 0) + (t >= 36.3 ? 0.25 : 0) + (t >= 37.0 ? 0.25 : 0);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(${lx + 230},${SY})`}><CarrinhoFerro cheio={cheio} roll={walk * 900} /></g>
        <Figurante look={DONA_LURDES} positionX={lx} positionY={SY} scale={1} expression={t < 40.7 ? 'happy' : 'excited'} pose={t < 37.4 ? 'standing' : 'presenting'} animation={t < 36.8 ? 'walk' : 'idle'} walkDistance={t < 36.8 ? walk * 850 : undefined} talking={mouth(t, 'dona_lurdes')} seed={81} />
      </g>
    ),
  };
  const itens = [{at: 35.0, txt: 'arroz'}, {at: 35.5, txt: 'feijão'}, {at: 36.3, txt: 'óleo'}, {at: 37.0, txt: 'sabão'}];
  const ov = (
    <g>
      {itens.map((it, i) => (t >= it.at && t < 40.7 ? <g key={it.txt} transform={`translate(${width - 300},${200 + i * 110})`}><Badge text={it.txt} tone="progresso" appear={pop(t, it.at)} size={44} /></g> : null))}
      {t >= 37.6 && t < 40.7 ? <g transform={`translate(${width / 2},150)`}><Badge text="cada dia de espera = dinheiro perdido" tone="alerta" appear={pop(t, 37.7)} size={48} /></g> : null}
    </g>
  );
  const cam: CameraState = {x: lerp(800, lx + 120, kk(t, 32.1, 37.0)), y: 1150, zoom: lerp(0.8, 1.0, kk(t, 37.0, 41.0))};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ===================== S4 · o tamanho da inflação de 1993 (estúdio) =====================
const Estudio: React.FC<{offset: number; children: (t: number) => {node?: React.ReactNode; ov?: React.ReactNode}; mood?: 'neutro' | 'alerta' | 'progresso'}> = ({offset, children, mood = 'neutro'}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const layers = estudioFinanceiroLayers({t, mood});
  const {node, ov} = children(t);
  return <SceneView camera={{x: 1700, y: 960, zoom: 0.9}} base={{x: 1700, y: 960}} layers={[...layers, {id: 'w', node: <g>{node}</g>}, {id: 'info', screenSpace: true, node: <g>{ov}</g>}]} />;
};

const Grafico1993: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset} mood="alerta">
      {(t) => ({
        node: <Figurante look={DONA_LURDES} positionX={2550} positionY={EY} scale={0.95} expression={t < 47 ? 'neutral' : 'surprised'} pose={t < 47 ? 'standing' : 'hands_on_head'} seed={81} />,
        ov: (
          <g>
            <g transform={`translate(${cx - 120},${130}) scale(${pop(t, 44.9)})`}><Badge text="1993: preços subiram mais de 2.400% no ano" tone="alerta" appear={1} size={50} /></g>
            {t >= 51.5 ? (
              <g transform={`translate(${cx - 200},${760})`}>
                <BarChart frame={F(t)} startFrame={F(53.0)} stagger={F(1.9)} width={760} height={460} data={[{label: 'janeiro', value: 100, tone: 'neutro'}, {label: 'dezembro', value: 2577, tone: 'alerta'}]} format={(v) => (v >= 1000 ? `mais de ${fmt(2500)}` : fmt(v))} />
              </g>
            ) : null}
            <SourceNote text="Fonte: IBGE · IPCA de 1993: 2.477% · o que custava 100 passou a custar mais de 2.500" width={width} y={1040} appear={kk(t, 52, 52.6)} />
          </g>
        ),
      })}
    </Estudio>
  );
};

// ===================== S5 · o remarcador =====================
const Remarcador: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const l = super90Layers({hora: 'manha'});
  const rx = lerp(200, 1080, kk(t, 61.8, 64.2, Easing.linear));
  const runK = kk(t, 73.6, 77.6, Easing.linear);
  const aperto = t >= 64.3 && t < 69.8 ? Math.max(0, Math.sin((t - 64.3) * 3.4)) : 0;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={DONA_LURDES} positionX={1500} positionY={SY} scale={1} facing={-1} expression={t < 70.4 ? 'neutral' : 'worried'} pose="standing" seed={81} />
        {t >= 73.4 ? <Figurante look={CLIENTE_A} positionX={lerp(1900, 400, runK)} positionY={SY + 20} scale={1} facing={-1} expression="excited" pose="standing" animation="walk" animationSpeed={2.2} walkDistance={runK * 1500} seed={72} /> : null}
        {t >= 73.8 ? <Figurante look={CLIENTE_B} positionX={lerp(2100, 600, kk(t, 73.8, 77.6, Easing.linear))} positionY={SY + 40} scale={1} facing={-1} expression="excited" pose="standing" animation="walk" animationSpeed={2.2} walkDistance={kk(t, 73.8, 77.6) * 1500} seed={73} /> : null}
        <Figurante look={REMARCADOR} positionX={rx} positionY={SY} scale={1} expression={t < 70.4 ? 'confident' : 'happy'} pose="holding_phone" animation={t >= 61.8 && t < 64.2 ? 'walk' : 'idle'} walkDistance={t >= 61.8 && t < 64.2 ? rx - 200 : undefined} talking={mouth(t, 'remarcador')}
          armOverride={{right: {raise: 22, bend: -92, hand: 'grip'}}}
          held={{right: <Etiquetadora s={0.85} aperto={aperto} />}} heldSize={{right: 60}} seed={91} />
      </g>
    ),
  };
  const precos = ['1.250', '1.480', '1.730', '2.040', '2.390'];
  const n = interpolate(t, [64.3, 69.6], [1, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ov = (
    <g>
      {t >= 64.0 && t < 73.4 ? (
        <g transform={`translate(${width - 330},330) scale(${pop(t, 64.0)})`}>
          <rect x={-230} y={-200} width={460} height={380} rx={28} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
          <text y={-150} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={36} fill="#6B7A8C">a mesma etiqueta, no mesmo dia</text>
          <g transform="translate(0,20)"><PilhaEtiquetas precos={precos} n={n} w={260} /></g>
        </g>
      ) : null}
      {t >= 74.0 && t < 78.2 ? <g transform={`translate(${width / 2},150)`}><Badge text="correndo pra pegar a etiqueta antiga!" tone="atencao" appear={pop(t, 74.1)} size={46} /></g> : null}
    </g>
  );
  const cam: CameraState = t < 61.0 ? {x: 1000, y: 1050, zoom: lerp(0.75, 0.85, kk(t, 58, 61))} : t < 73.4 ? {x: lerp(800, 1250, kk(t, 61.8, 64.5)), y: 1150, zoom: 1.0} : {x: 1200, y: 1100, zoom: 0.85};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ===================== S6 · por que acontecia (estúdio) + chamada do meio (D19) =====================
const PorQue: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset} mood="alerta">
      {(t) => {
        const split = t >= 108.8;
        const ball = t >= 87.1 && t < 108.8;
        return {
          node: split ? <Figurante look={DONA_LURDES} positionX={2350} positionY={EY} scale={0.95} expression={t < 117 ? 'neutral' : 'sad'} pose="holding_phone" held={{right: t >= 116.6 ? <g transform="translate(40,-40) scale(0.55)"><SalarioDerretendo k={kk(t, 117.2, 120.7, Easing.linear)} /></g> : undefined}} heldSize={{right: 80}} seed={81} /> : undefined,
          ov: (
            <g>
              {t < 80.6 ? <g transform={`translate(${cx},${500}) scale(${pop(t, 78.3)})`}><text textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={300} fill={PALETTE.vermelho} stroke={K} strokeWidth={10} paintOrder="stroke">?</text></g> : null}
              <Card x={cx} y={300} w={1200} h={240} appear={t >= 80.6 && t < 87.1 ? pop(t, 80.7) : 0}>
                <Txt y={-40} size={52} color={PALETTE.azulEscuro}>Inflação: os preços sobem de forma geral</Txt>
                <Txt y={40} size={52} color={PALETTE.vermelho}>e o dinheiro compra menos</Txt>
                <Txt y={100} size={34} color="#6B7A8C">{t >= 85.5 ? 'um pouco é normal…' : ''}</Txt>
              </Card>
              {ball ? (
                <g transform={`translate(${cx},${560})`} opacity={kk(t, 87.1, 87.5)}>
                  <BolaDeNeve k={kk(t, 87.6, 103.2, Easing.in(Easing.quad))} rot={Math.pow(Math.max(0, t - 87.6), 1.6) * 70} w={1500} h={560} rotulos={[{txt: 'aluguel', on: pop(t, 94.3)}, {txt: 'salário', on: pop(t, 95.2)}, {txt: 'preço', on: pop(t, 95.7)}]} />
                </g>
              ) : null}
              {t >= 100.7 && t < 108.8 ? (
                <g transform={`translate(${cx + 470},${430})`}>
                  <Badge text="hoje → amanhã → depois…" tone="alerta" appear={pop(t, 100.8)} size={44} />
                  <g transform="translate(0,110)"><Badge text="inflação inercial" tone="neutro" appear={pop(t, 105.2)} size={50} /></g>
                </g>
              ) : null}
              {split ? (
                <g>
                  <Card x={cx - 420} y={430} w={680} h={300} appear={pop(t, 111.4)} color="#E8F6EC">
                    <Txt y={-60} size={44} color={PALETTE.verde}>quem tinha muito dinheiro</Txt>
                    <Txt y={20} size={40} color={PALETTE.azulEscuro}>aplicações corrigidas</Txt>
                    <Txt y={80} size={40} color={PALETTE.azulEscuro}>todo dia ↗</Txt>
                  </Card>
                  <g transform={`translate(${cx + 430},${330})`}><Badge text="quem recebia salário em dinheiro vivo" tone="alerta" appear={pop(t, 116.6)} size={36} /></g>
                </g>
              ) : null}
              {/* chamada no primeiro terço (D19): discreta, no canto */}
              {t >= 121.1 ? (
                <g transform={`translate(${width - 260},${120})`}>
                  <g transform={`scale(${pop(t, 123.9)})`}><rect x={-200} y={-40} width={190} height={80} rx={40} fill={PALETTE.vermelho} stroke={K} strokeWidth={5} /><text x={-105} y={14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={36} fill={PALETTE.branco}>Curta</text></g>
                  <g transform={`scale(${pop(t, 124.6)})`}><rect x={10} y={-40} width={230} height={80} rx={40} fill={PALETTE.azulEscuro} stroke={K} strokeWidth={5} /><text x={125} y={14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill={PALETTE.branco}>Siga o canal</text></g>
                </g>
              ) : null}
            </g>
          ),
        };
      }}
    </Estudio>
  );
};

// ===================== S8 · as tentativas: moedas, congelamento, bloqueio =====================
const Moedas: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset}>
      {(t) => {
        const k = interpolate(t, [128.4, 131.4, 133.1, 136.1, 139.3, 142.5], [0, 0.4, 1, 2, 3, 4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return {
          ov: (
            <g>
              <g transform={`translate(${cx},${430}) scale(${pop(t, 126.8)})`}><NotasTrocandoNome k={k} w={460} /></g>
              {t >= 143.1 ? <g transform={`translate(${cx},${120})`}><Badge text="cortava zeros… mas a inflação voltava" tone="alerta" appear={pop(t, 143.2)} size={46} /></g> : null}
            </g>
          ),
        };
      }}
    </Estudio>
  );
};

const Congelamento: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const l = super90Layers({hora: 'manha', vazia: kk(t, 149.8, 151.8)});
  const world: SceneLayer = {id: 'cena', node: <Figurante look={DONA_LURDES} positionX={1150} positionY={SY} scale={1} expression={t < 150.5 ? 'neutral' : 'worried'} pose={t < 150.5 ? 'standing' : 'hands_on_head'} seed={81} />};
  const ov = <g transform={`translate(${width / 2},140)`}><Badge text="congelamento de preços" tone="neutro" appear={pop(t, 147.2)} size={48} /></g>;
  return <SceneView camera={{x: 1100, y: 1100, zoom: 0.85}} base={{x: 1100, y: 1100}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

const Bloqueio: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset} mood="alerta">
      {(t) => ({
        node: <Figurante look={DONA_LURDES} positionX={2500} positionY={EY} scale={0.95} expression={t < 158.8 ? 'worried' : 'sad'} pose={t < 158.8 ? 'standing' : 'defeated'} seed={81} />,
        ov: (
          <g>
            <g transform={`translate(${cx - 200},${470}) scale(${0.85 * pop(t, 153.0)})`}><CofreBloqueado trava={kk(t, 155.7, 156.6, Easing.out(Easing.back(1.4)))} /></g>
            {t >= 159.0 ? <g transform={`translate(${cx - 200},${110})`}><Badge text="1990: dinheiro guardado no banco foi bloqueado" tone="alerta" appear={pop(t, 159.1)} size={40} /></g> : null}
          </g>
        ),
      })}
    </Estudio>
  );
};

// ===================== S9 · março de 1990 =====================
const Marco1990: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset} mood="alerta">
      {(t) => {
        const dias = Math.max(0, Math.min(20, Math.floor((t - 167.5) * 4)));
        const enc = Math.pow(0.98, dias);
        return {
          ov: (
            <g>
              <g transform={`translate(${cx - 460},${430}) scale(${pop(t, 161.9)})`}><Calendar month="MAR" width={300} mark={dias ? Math.min(31, dias) : undefined} /><text y={250} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill={PALETTE.azulEscuro}>1990</text></g>
              {t >= 164.6 ? <g transform={`translate(${cx + 330},${180})`}><Badge text="mais de 80% num único mês" tone="alerta" appear={pop(t, 164.7)} size={50} /></g> : null}
              {t >= 167.5 ? (
                <g transform={`translate(${cx + 330},${520})`}>
                  <g transform={`scale(${enc})`}><Cedula nome="CRUZEIRO" simbolo="Cr$" valor="1.000" cor="#8ECAE6" w={460} /></g>
                  <g transform="translate(0,260)"><Badge text="≈ 2% a menos a cada dia" tone="neutro" appear={pop(t, 170.4)} size={42} /></g>
                </g>
              ) : null}
              <SourceNote text="Fonte: séries históricas do IPCA (IBGE/Ipea) · março de 1990 ≈ 82% no mês" width={width} y={1040} appear={kk(t, 165, 165.6)} />
            </g>
          ),
        };
      }}
    </Estudio>
  );
};

// ===================== S10 · a URV =====================
const IdeiaURV: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset} mood="progresso">
      {(t) => ({
        ov: (
          <g>
            {t < 179.6 ? <g transform={`translate(${cx},${330})`}><Badge text="1994: uma ideia diferente" tone="progresso" appear={pop(t, 175.9)} size={56} /></g> : null}
            {t >= 179.5 ? <g transform={`translate(${cx},${420}) scale(${pop(t, 179.6)})`}><ReguaURV /></g> : null}
            {t >= 184.0 ? <g transform={`translate(${cx},${620})`}><Badge text="Unidade Real de Valor" tone="neutro" appear={pop(t, 184.1)} size={52} /></g> : null}
          </g>
        ),
      })}
    </Estudio>
  );
};

/** preço do mesmo produto em CR$ (sobe todo dia) e em URV (parado); URV de 1º/03/1994 = CR$ 647,50 */
const crsDoDia = (dia: number) => 2.4 * 647.5 * Math.pow(1.0125, dia);
const DuasColunas: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = super90Layers({hora: 'manha'});
  const dia = Math.max(0, Math.floor((t - 192.3) * 2));
  const pulso = t >= 192.3 && (t - 192.3) * 2 - dia < 0.3 ? 1 : 0;
  const lurdes = t >= 204.4;
  const world: SceneLayer = {
    id: 'cena',
    node: lurdes ? <Figurante look={DONA_LURDES} positionX={1180} positionY={SY} scale={1} expression={t < 208.4 ? 'neutral' : t < 211.4 ? 'surprised' : 'worried'} pose={t < 208.4 ? 'presenting' : 'hands_on_head'} talking={mouth(t, 'dona_lurdes')} seed={81} /> : <g />,
  };
  const ov = (
    <g>
      <g transform={`translate(${lurdes ? cx + 420 : cx},${lurdes ? 380 : 420}) scale(${(lurdes ? 0.8 : 1.15) * pop(t, 186.0)})`}><EtiquetaURV crs={fmt(crsDoDia(dia))} urv="2,40" pulso={pulso} /></g>
      {t >= 189.5 && !lurdes ? <g transform={`translate(${cx},${150})`}><Badge text="a partir de 1º de março de 1994: duas colunas" tone="progresso" appear={pop(t, 189.6)} size={42} /></g> : null}
      {t >= 198.2 && t < 204.4 ? (
        <g transform={`translate(${cx},${700})`}>
          {['salário', 'aluguel', 'preço'].map((s, i) => <g key={s} transform={`translate(${(i - 1) * 430},0)`}><Badge text={`${s} → URV`} tone="progresso" appear={pop(t, 198.3 + i * 0.7)} size={40} /></g>)}
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={{x: 1100, y: 1120, zoom: lurdes ? 1.0 : 0.8}} base={{x: 1100, y: 1120}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ===================== S11 · 1º de julho de 1994: nasce o real =====================
const NasceReal: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset} mood="progresso">
      {(t) => ({
        ov: (
          <g>
            {t < 219.8 ? <g transform={`translate(${cx},${420})`}><ReguaURV /></g> : null}
            {t < 219.8 ? <g transform={`translate(${cx},${640})`}><Badge text="uma moeda que não derrete" tone="progresso" appear={pop(t, 215.8)} size={50} /></g> : null}
            {t >= 219.8 ? <g transform={`translate(${cx - 520},${420}) scale(${pop(t, 219.8)})`}><Calendar month="JUL" width={260} mark={1} /><text y={220} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.azulEscuro}>1º/07/1994</text></g> : null}
            {t >= 219.8 ? <g transform={`translate(${cx + 220},${400})`}><ReguaURV virar={kk(t, 223.3, 224.6, Easing.inOut(Easing.cubic))} w={640} /></g> : null}
            <Card x={cx + 220} y={720} w={980} h={150} appear={pop(t, 225.6)} color="#E8F6EC">
              <Txt y={22} size={56} color={PALETTE.azulEscuro}>1 URV = R$ 1 = CR$ 2.750</Txt>
            </Card>
            <SourceNote text="Fontes: MP 434/1994 (URV) · Banco Central (conversão: CR$ 2.750 = R$ 1)" width={width} y={1040} appear={kk(t, 226, 226.6)} />
          </g>
        ),
      })}
    </Estudio>
  );
};

// ===================== S12 · depois: a queda da inflação e o preço que para =====================
const Depois: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset} mood="progresso">
      {(t) => ({
        ov: (
          <g>
            <g transform={`translate(${cx},${770})`}>
              <BarChart frame={F(t)} startFrame={F(232.8)} stagger={F(1.2)} width={1040} height={480} data={[{label: '1993', value: 2477, tone: 'alerta'}, {label: '1994', value: 916, tone: 'atencao'}, {label: '1995', value: 22, tone: 'progresso'}]} format={(v) => `${fmt(v)}%`} />
            </g>
            {t >= 234.6 ? <g transform={`translate(${cx},${150})`}><Badge text="a inflação despencou" tone="progresso" appear={pop(t, 234.7)} size={56} /></g> : null}
            <SourceNote text="Fonte: IBGE · IPCA anual: 1993: 2.477% · 1994: 916% · 1995: 22,4%" width={width} y={1040} appear={kk(t, 236, 236.6)} />
          </g>
        ),
      })}
    </Estudio>
  );
};

const CompararPreco: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const l = super90Layers({hora: 'manha'});
  const world: SceneLayer = {id: 'cena', node: <Figurante look={DONA_LURDES} positionX={1150} positionY={SY} scale={1} expression={t < 256.9 ? 'neutral' : 'happy'} pose={t < 256.9 ? 'presenting' : 'thumbs_up'} seed={81} />};
  const ov = (
    <g>
      <g transform={`translate(${width - 520},${330}) scale(${pop(t, 250.8)})`}>
        <g transform="translate(-150,0)"><EtiquetaPapel preco="4,50" w={220} /><text y={-100} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill="#6B7A8C">marca A</text></g>
        <g transform="translate(150,0)"><EtiquetaPapel preco="3,90" w={220} /><text y={-100} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill="#6B7A8C">marca B</text></g>
        {t >= 251.6 ? <g transform="translate(150,110)"><Badge text="compara" tone="progresso" appear={pop(t, 251.6)} size={36} /></g> : null}
      </g>
      {t >= 252.0 && t < 257.0 ? <g transform={`translate(${width - 520},${600})`}><Badge text="pesquisar · esperar promoção · planejar" tone="neutro" appear={pop(t, 252.1)} size={36} /></g> : null}
      {t >= 257.0 ? <g transform={`translate(${width / 2},150)`}><Badge text="preço parado = dá pra fazer plano" tone="progresso" appear={pop(t, 257.1)} size={50} /></g> : null}
      <text x={width - 60} y={1030} textAnchor="end" fontFamily={T} fontWeight={700} fontSize={22} fill="#6B7A8C">preços ilustrativos</text>
    </g>
  );
  return <SceneView camera={{x: 1100, y: 1120, zoom: 1.0}} base={{x: 1100, y: 1120}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ===================== S13 · moral e chamada final =====================
const Moral: React.FC<{offset: number}> = ({offset}) => {
  const {width} = useVideoConfig();
  const cx = width / 2;
  return (
    <Estudio offset={offset}>
      {(t) => ({
        node: <Figurante look={DONA_LURDES} positionX={2550} positionY={EY} scale={0.95} expression={t < 275.6 ? 'neutral' : 'happy'} pose={t < 275.6 ? 'standing' : 'presenting'} seed={81} />,
        ov: (
          <g>
            <Card x={cx - 200} y={300} w={1200} h={300} appear={t < 275.6 ? pop(t, 262.4) : 0}>
              <Txt y={-80} size={42} color="#6B7A8C">Moral do causo</Txt>
              <Txt y={0} size={66} color={PALETTE.vermelho}>Inflação é um imposto silencioso</Txt>
              <Txt y={80} size={44} color={PALETTE.azulEscuro}>{t >= 265.9 ? 'e quem paga mais caro é quem tem menos' : ''}</Txt>
            </Card>
            {t >= 268.4 && t < 275.6 ? <g transform={`translate(${cx - 200},${560})`}><Badge text="hoje é bem menor, mas não acabou" tone="neutro" appear={pop(t, 268.5)} size={44} /></g> : null}
            {t >= 270.8 && t < 275.6 ? <g transform={`translate(${cx - 200},${760}) scale(0.7)`}><SalarioDerretendo k={kk(t, 271.0, 275.0, Easing.linear) * 0.35} /></g> : null}
          </g>
        ),
      })}
    </Estudio>
  );
};

// ===================== S14 · encerramento na varanda: a vó conta como era (novo fundo, animações novas) =====================
const VO_LURDES: FiguranteLook = {...DONA_LURDES, cabelo: '#CFC9C2', faixa: '#7FB069', camisa: '#8E7CC3', estampa: 'flores', estampaCor: '#F6E7A8', oculos: true};
const NETA: FiguranteLook = {pele: '#A86B48', camisa: '#2A9D8F', estampa: 'bolinhas', estampaCor: '#BFEDE6', calca: '#3D5A80', saia: true, cabelo: '#2B1A12', hair: 'puffs', elastico: '#F2B705', sapato: '#E63946'};
const COMENTARIOS = [
  {txt: 'Minha mãe corria na frente do remarcador!', at: 279.9, x: 470},
  {txt: 'Meu avô fazia a compra do mês no dia do salário', at: 281.0, x: 430},
  {txt: 'Lá em casa o arroz subia toda semana', at: 282.2, x: 490},
];
/** balão de lembrança (sépia): dentro, a mesma etiqueta remarcada várias vezes */
const BalaoLembranca: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const a = kk(t, t0, t0 + 0.5, Easing.out(Easing.back(1.4)));
  if (a <= 0) return null;
  const n = interpolate(t, [t0 + 0.5, t0 + 3.4], [1, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <g transform={`scale(${a})`}>
      {[[-180, 250, 18], [-120, 190, 26]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#F6EBD2" stroke={K} strokeWidth={5} />)}
      <path d="M-300,40 Q-340,-90 -200,-140 Q-150,-250 0,-220 Q140,-270 220,-160 Q350,-130 320,0 Q360,120 220,150 Q120,220 0,170 Q-140,220 -220,150 Q-340,150 -300,40 Z" fill="#F6EBD2" stroke={K} strokeWidth={7} strokeLinejoin="round" />
      <g opacity={0.85} filter="url(#sepia)">
        <text y={-150} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill="#7A5A30">1993</text>
        <g transform="translate(0,10)"><PilhaEtiquetas precos={['1.250', '1.480', '1.730', '2.040', '2.390']} n={n} w={240} /></g>
      </g>
    </g>
  );
};
/** comentário que sobe como balão de rede social */
const ComentarioBolha: React.FC<{txt: string; k: number}> = ({txt, k}) => {
  if (k <= 0 || k >= 1) return null;
  const w = Math.max(420, txt.length * 19 + 120);
  return (
    <g transform={`translate(0,${-k * 380}) scale(${Math.min(1, k * 5)})`} opacity={k > 0.8 ? (1 - k) * 5 : 1}>
      <rect x={-w / 2} y={-46} width={w} height={92} rx={46} fill={PALETTE.branco} stroke={K} strokeWidth={5} />
      <circle cx={-w / 2 + 46} cy={0} r={28} fill="#8ECAE6" stroke={K} strokeWidth={4} />
      <path d={`M${-w / 2 + 34},${-4} a12,12 0 1 1 24,0 a12,12 0 1 1 -24,0 M${-w / 2 + 26},${20} q20,-18 40,0`} fill="#FFFFFF" />
      <text x={-w / 2 + 90} y={12} fontFamily={T} fontWeight={800} fontSize={32} fill={PALETTE.azulEscuro}>{txt}</text>
      <g transform={`translate(${w / 2 - 36},-36)`}><path d="M0,10 C-18,-8 -30,10 0,28 C30,10 18,-8 0,10 Z" fill={PALETTE.vermelho} stroke={K} strokeWidth={3} /></g>
    </g>
  );
};
const Varanda: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = varandaLayers({t: t - 275.6});
  const bal = Math.sin(t * 1.6) * 3;
  const VY = VARANDA.characterY;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <CadeiraBalanco x={860} y={VY - 20} balanco={bal} />
        <Figurante look={VO_LURDES} positionX={1160} positionY={VY} scale={1.0} expression={t < 279.6 ? 'happy' : 'laughing'} pose="presenting" seed={81} />
        <Figurante look={NETA} positionX={1520} positionY={VY} scale={0.74} facing={-1} expression={t < 277.2 ? 'surprised' : 'excited'} pose={t < 281.0 ? 'standing' : 'celebrating'} animation={t >= 281.0 ? 'jump' : 'idle'} seed={95} />
      </g>
    ),
  };
  const ov = (
    <g>
      <defs><filter id="sepia"><feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0" /></filter></defs>
      <g transform={`translate(${cx - 600},${260}) scale(0.62)`}><BalaoLembranca t={t} t0={275.8} /></g>
      {t >= 279.8 ? COMENTARIOS.map((c) => <g key={c.txt} transform={`translate(${cx + c.x + 60},${900}) scale(0.78)`}><ComentarioBolha txt={c.txt} k={kk(t, c.at, c.at + 3.2, Easing.linear)} /></g>) : null}
      {t < 282.4 ? <g transform={`translate(${cx + 430},${130})`}><Badge text="E você? Conta nos comentários!" tone="atencao" appear={pop(t, 279.9)} size={44} /></g> : null}
      {t >= 282.4 ? <g transform={`translate(${cx},${130})`}><Badge text="Pobre Raiz · Finanças sem frescura!" tone="neutro" appear={pop(t, 282.5)} size={50} /></g> : null}
    </g>
  );
  const cam: CameraState = {x: lerp(1700, 1680, kk(t, 275.6, 284, Easing.linear)), y: 1130, zoom: lerp(0.8, 0.85, kk(t, 275.6, 284, Easing.linear))};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// legenda das FALAS (D13), versão horizontal
const FalaCaption: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const {width, height} = useVideoConfig();
  const f = FALAS.find((x) => t >= x.at - 0.05 && t < x.at + x.dur + 0.15);
  if (!f) return null;
  const d = FALA_TXT[f.name];
  const a = kk(t, f.at - 0.05, f.at + 0.12);
  return (
    <div style={{position: 'absolute', left: 0, top: height * 0.74, width, textAlign: 'center', transform: `scale(${0.9 + 0.1 * a})`, opacity: a}}>
      <div style={{display: 'inline-block', background: '#1F2A44', border: `${OUTLINE.objeto}px solid ${K}`, borderRadius: 30, padding: '10px 34px'}}>
        <div style={{fontFamily: T, fontWeight: 800, fontSize: 28, color: PALETTE.amarelo, letterSpacing: 2}}>{d.quem}</div>
        <div style={{fontFamily: T, fontWeight: 800, fontSize: 54, color: '#7FE3FF', lineHeight: 1.05}}>“{d.txt}”</div>
      </div>
    </div>
  );
};

const SCENES: {from: number; to: number; node: (o: number) => React.ReactNode}[] = [
  {from: 0, to: 18.4, node: (o) => <Abertura offset={o} />},
  {from: 18.4, to: 32.1, node: (o) => <Cozinha offset={o} />},
  {from: 32.1, to: 43.5, node: (o) => <CompraDoMes offset={o} />},
  {from: 43.5, to: 58.0, node: (o) => <Grafico1993 offset={o} />},
  {from: 58.0, to: 78.2, node: (o) => <Remarcador offset={o} />},
  {from: 78.2, to: 126.7, node: (o) => <PorQue offset={o} />},
  {from: 126.7, to: 147.0, node: (o) => <Moedas offset={o} />},
  {from: 147.0, to: 152.8, node: (o) => <Congelamento offset={o} />},
  {from: 152.8, to: 161.7, node: (o) => <Bloqueio offset={o} />},
  {from: 161.7, to: 172.7, node: (o) => <Marco1990 offset={o} />},
  {from: 172.7, to: 185.9, node: (o) => <IdeiaURV offset={o} />},
  {from: 185.9, to: 213.75, node: (o) => <DuasColunas offset={o} />},
  {from: 213.75, to: 232.5, node: (o) => <NasceReal offset={o} />},
  {from: 232.5, to: 245.8, node: (o) => <Depois offset={o} />},
  {from: 245.8, to: 262.3, node: (o) => <CompararPreco offset={o} />},
  {from: 262.3, to: 275.6, node: (o) => <Moral offset={o} />},
  {from: 275.6, to: END_CARD_AT, node: (o) => <Varanda offset={o} />},
];

type Narr = {src: string; from: number; to: number; at: number};
const NARR = timeline.narration as Narr[];

export const HISTORIA01: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      {NARR.map((s, i) => (
        <Sequence key={`n${i}`} from={F(s.at)} durationInFrames={F(s.to - s.from) + 1} layout="none">
          <Audio src={staticFile(`episodes/${s.src}/${s.src}_narracao_v01.mp3`)} trimBefore={F(s.from)} trimAfter={F(s.to)} />
        </Sequence>
      ))}
      {FALAS.map((f) => (
        <Sequence key={f.name} from={F(f.at)} durationInFrames={F(f.dur) + 2} layout="none">
          <Audio src={staticFile(`episodes/HISTORIA01/HISTORIA01_${f.name}.mp3`)} />
        </Sequence>
      ))}
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 285,2 · "compartilha" 285,8 · "segue" 287,1 */}
      <Sequence from={endAt} durationInFrames={HISTORIA01_FRAMES - endAt}><EndCard pressAt={[F(285.2) - endAt, F(285.8) - endAt, F(287.1) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={HISTORIA01_TOKENS} /></Sequence> : null}
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><FalaCaption /></Sequence> : null}
      {/* efeitos (D20: até −18 dB sob a voz; secos fora das palavras) */}
      <SoundCue sfx="stamp" at={F(5.95)} db={-18} />
      <SoundCue sfx="whoosh" at={F(12.0)} db={-18} />
      <SoundCue sfx="pop" at={F(18.5)} db={-18} />
      <SoundCue sfx="coin" at={F(24.4)} db={-18} />
      {[35.0, 35.5, 36.3, 37.0].map((a) => <SoundCue key={a} sfx="pop" at={F(a)} db={-20} />)}
      <SoundCue sfx="surprise" at={F(45.0)} db={-18} />
      {[64.3, 65.6, 66.9, 68.2].map((a) => <SoundCue key={a} sfx="tick" at={F(a)} db={-20} />)}
      <SoundCue sfx="whoosh" at={F(73.6)} db={-18} />
      <SoundCue sfx="pop" at={F(78.3)} db={-18} />
      <SoundCue sfx="whoosh" at={F(87.2)} db={-19} />
      <SoundCue sfx="pop" at={F(123.9)} db={-18} />
      <SoundCue sfx="pop" at={F(124.6)} db={-18} />
      {[131.4, 135.0, 138.0, 141.4].map((a) => <SoundCue key={a} sfx="whoosh" at={F(a)} db={-20} />)}
      <SoundCue sfx="drawerClick" at={F(156.2)} db={-18} />
      <SoundCue sfx="tick" at={F(167.6)} db={-20} />
      <SoundCue sfx="pop" at={F(179.6)} db={-18} />
      <SoundCue sfx="surprise" at={F(209.6)} db={-19} />
      <SoundCue sfx="paymentApproved" at={F(223.9)} db={-18} />
      <SoundCue sfx="pop" at={F(234.7)} db={-18} />
      <SoundCue sfx="pop" at={F(262.4)} db={-18} />
      <SoundCue sfx="pop" at={F(275.7)} db={-18} />
    </AbsoluteFill>
  );
};
