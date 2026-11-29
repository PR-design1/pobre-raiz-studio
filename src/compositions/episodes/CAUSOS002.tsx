// CAUSOS 002 — "Tipos de pessoa quando o 13º cai" (Causos do Dinheiro · Comédia). Vertical, > 1 minuto.
// Narração (voz EXCLUSIVA) em 4 trechos com 3 FALAS encaixadas (D13). Vozes fixas (D14/D22): Tavinho = "Caio – Casual
// and Relatable"; Mágico = "Dioke"; Dona Cida = "Mariana – Bright and expressive". Nenhum valor em reais, nenhuma marca.
// D17: museu_dos_tipos (novo), Mágico e Dona Cida (novos), dinheiro que vira fumaça, pilha de presentes, chuva de boletos,
// envelopes com destino. Fonte: 2ª parcela do 13º até 20/12 (Lei 4.749/1965, art. 1º). D19: chamada final + tela final.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {museuLayers, MUSEU, VitrineFundo, VitrineVidro, Plaquinha, Cordao} from '../../backgrounds/museu_dos_tipos/MuseuDosTipos';
import {quitineteLayers, QUITINETE} from '../../backgrounds/quitinete/Quitinete';
import {shoppingLayers, SHOPPING} from '../../backgrounds/shopping/Shopping';
import {cozinhaLayers, COZINHA} from '../../backgrounds/cozinha/Cozinha';
import {Notification} from '../../backgrounds/ambiente_digital/BankApp';
import {Figurante, getFiguranteAnchors, type FiguranteLook, type FiguranteProps} from '../../characters/Elenco/Figurante';
import {DinheiroFumaca, PilhaPresentes, ChuvaBoletos, CoelhoPelucia, GuardaChuvaPequeno} from '../../props/CausosTipos';
import {Envelope} from '../../props/Envelope';
import {Banknote} from '../../props/Money';
import {Calendar} from '../../props/Calendar';
import {Badge} from '../../graphics/Financial';
import {Confetti, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {TAVINHO_CASUAL} from './CAUSOS001';
import rawWords from '../../../episodes/CAUSOS002/CAUSOS002_words.json';
import timeline from '../../../episodes/CAUSOS002/timeline.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 59.7;
export const CAUSOS002_FRAMES = F(65.3);
export const CAUSOS002_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: {}, keywords: ['13º', 'Adiantado,', 'parcelado', 'Noel,', 'vizinho.', 'Mágico,', 'sumiu', 'Janeiro,', 'Cida,', 'destino,', 'reserva', 'presentinho', 'aviso.', '20', 'dezembro,', 'você?']});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;

// ---- elenco ----
export const MAGICO: FiguranteLook = {pele: '#E8B98F', camisa: '#6A3FA0', calca: '#2C2C34', cabelo: '#4A2E1A', hair: 'curto', cartola: '#1E1E22', capa: '#1E1E22', sapato: '#111'};
export const DONA_CIDA: FiguranteLook = {pele: '#C98B5E', camisa: '#F4A6B7', calca: '#7B4F9E', saia: true, cabelo: '#C9C3BA', hair: 'coque', oculos: true, avental: '#7FB069', sapato: '#5A3A22'};
export const PAPAI_NOEL: FiguranteLook = {pele: '#F2C9A0', camisa: '#C0392B', calca: '#2C3E50', cabelo: '#7A4A20', hair: 'cacheado', gorro: '#C0392B'};
export const SURPRESO: FiguranteLook = {pele: '#8D5A3B', camisa: '#3E7CC9', calca: '#1F2A44', cabelo: '#161616', hair: 'curto'};

type Fala = {name: string; at: number; dur: number; env: number[]};
const FALAS = timeline.falas as Fala[];
const FALA_TXT: Record<string, {quem: string; txt: string}> = {
  fala1_tavinho: {quem: 'TAVINHO', txt: 'Que décimo terceiro? Já gastei tudo!'},
  fala2_magico: {quem: 'MÁGICO', txt: 'Cadê? Tava aqui agorinha!'},
  fala3_dona_cida: {quem: 'DONA CIDA', txt: 'Aqui cada real tem endereço.'},
};
const mouth = (t: number, who: 'tavinho' | 'magico' | 'dona_cida') => {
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

// ================= MUSEU (abertura, apresentações nas vitrines, moral e chamada final) =================
const VX = MUSEU.vitrines;
const MY = MUSEU.characterY;
const PLACAS = [
  {at: 4.2, titulo: 'O ADIANTADO', sub: 'habitat: o crediário'},
  {at: 13.8, titulo: 'O PAPAI NOEL', sub: 'dá presente até pro vizinho'},
  {at: 21.0, titulo: 'O MÁGICO', sub: 'caiu na sexta, sumiu na segunda'},
  {at: 29.3, titulo: 'O SURPRESO DE JANEIRO', sub: 'esqueceu os boletos'},
  {at: 35.3, titulo: 'DONA CIDA', sub: 'espécie rara'},
];
const camVitrine = (i: number): CameraState => ({x: VX[i], y: MUSEU.pedestalTop - 380, zoom: 1.32});

const Museu: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const {background} = museuLayers({t});
  // luzes: na abertura acendem uma a uma; depois todas acesas
  const lit = (i: number) => kk(t, 1.0 + i * 0.55, 1.35 + i * 0.55);
  // personagem do Mágico: dinheiro → puf → procura; coelho sai da cartola durante a fala
  const magProps: FiguranteProps = {look: MAGICO, positionX: VX[2], positionY: MY, scale: 0.95, expression: t < 23.0 ? 'happy' : t < 26.6 ? 'surprised' : 'worried', pose: t < 23.0 ? 'presenting' : 'checking_pockets', talking: mouth(t, 'magico'), seed: 31};
  const head = getFiguranteAnchors(magProps, frame - offset, FPS).headAnchor;
  const surprK = kk(t, 32.4, 32.9);
  const world: SceneLayer = {
    id: 'vitrines',
    node: (
      <g>
        {VX.map((x, i) => <VitrineFundo key={x} x={x} lit={lit(i)} ouro={i === 4} />)}
        <Figurante look={TAVINHO_CASUAL} positionX={VX[0]} positionY={MY} scale={0.95} expression={t < 4.2 ? 'neutral' : 'confident'} pose="hands_on_hips" seed={21} />
        <Figurante look={PAPAI_NOEL} positionX={VX[1]} positionY={MY} scale={0.95} expression="excited" pose="celebrating" seed={41} />
        <Figurante {...magProps} />
        {t >= 20.6 && t < 23.6 ? <g transform={`translate(${VX[2] + 70},${MY - 330})`}><DinheiroFumaca k={kk(t, 22.6, 23.8, Easing.linear)} width={150} /></g> : null}
        {t >= 27.0 ? <g transform={`translate(${head.x + 10},${head.y - 90 - 90 * kk(t, 27.0, 27.6, Easing.out(Easing.back(1.4)))})`} opacity={kk(t, 27.0, 27.2)}><CoelhoPelucia s={0.9} /></g> : null}
        {t >= 31.6 ? (
          <g>
            <clipPath id="c2-vit3"><rect x={VX[3] - 296} y={MUSEU.pedestalTop - 896} width={592} height={896} /></clipPath>
            <g clipPath="url(#c2-vit3)"><g transform={`translate(${VX[3]},${MUSEU.pedestalTop})`}><ChuvaBoletos t={t} t0={31.7} spread={460} height={1000} /></g></g>
          </g>
        ) : null}
        <Figurante look={SURPRESO} positionX={VX[3]} positionY={MY} scale={0.95} expression={t < 31.3 ? 'neutral' : t < 32.4 ? 'surprised' : 'scared'} pose={t < 32.4 ? 'standing' : 'standing'} seed={51}
          armOverride={t >= 32.4 ? {right: {raise: 150, bend: 8, hand: 'hold'}} : undefined}
          held={t >= 32.4 ? {right: <g transform="translate(0,-190) scale(1.25)"><GuardaChuvaPequeno k={surprK} /></g>} : undefined} />
        <Figurante look={DONA_CIDA} positionX={VX[4]} positionY={MY} scale={0.95} expression="happy" pose={t < 55.6 ? 'standing' : 'thumbs_up'} seed={61} />
        {VX.map((x) => <VitrineVidro key={x} x={x} lit={1} />)}
        {PLACAS.map((p, i) => <Plaquinha key={i} x={VX[i]} titulo={p.titulo} sub={p.sub} flip={kk(t, p.at, p.at + 0.45, Easing.linear)} lit={kk(t, p.at + 0.4, p.at + 0.7)} ouro={i === 4} />)}
        {t >= 35.3 && t < 37 ? <g transform={`translate(${VX[4]},${MY - 500})`}><SparkleBurst progress={kk(t, 35.4, 36.6, Easing.linear)} radius={320} /></g> : null}
        <Cordao x0={0} x1={3900} />
      </g>
    ),
  };
  // câmera
  let cam: CameraState;
  if (t < 4.0) cam = {x: lerp(1000, 2900, kk(t, 0.4, 3.9, Easing.inOut(Easing.cubic))), y: 1180, zoom: 0.62};
  else if (t < 7.2) cam = {x: lerp(2900, VX[0], kk(t, 4.0, 4.4)), y: lerp(1180, camVitrine(0).y, kk(t, 4.0, 4.4)), zoom: lerp(0.62, 1.32, kk(t, 4.0, 4.5))};
  else if (t < 20.6) cam = camVitrine(1);
  else if (t < 29.0) cam = {...camVitrine(2), zoom: lerp(1.32, 1.42, kk(t, 26.6, 28.8, Easing.linear))};
  else if (t < 34.8) cam = camVitrine(3);
  else if (t < 46.7) cam = camVitrine(4);
  else cam = {x: lerp(VX[4], 1950, kk(t, 46.7, 47.6)), y: lerp(camVitrine(4).y, 1080, kk(t, 46.7, 47.6)), zoom: lerp(1.32, 0.3, kk(t, 46.7, 47.6, Easing.inOut(Easing.cubic)))};
  const notif = pop(t, 0.35) * (1 - kk(t, 3.5, 3.8));
  const cal = t >= 30.6 && t < 34.8;
  const ov = (
    <g>
      {notif > 0 ? <g transform={`translate(${cx},560) scale(${notif * 1.25})`}><Notification title="13º salário" body="caiu na conta!" width={600} /></g> : null}
      {t >= 22.1 && t < 26.6 ? (
        <g>
          <g transform={`translate(${cx - 220},300) rotate(-4)`}><Badge text="SEX: caiu ✓" tone="progresso" appear={pop(t, 22.2)} size={48} /></g>
          <g transform={`translate(${cx + 220},420) rotate(4)`}><Badge text="SEG: sumiu" tone="alerta" appear={pop(t, 23.0)} size={48} /></g>
        </g>
      ) : null}
      {cal ? <g transform={`translate(${cx - 300},260) scale(${pop(t, 30.6) * 0.8})`}><Calendar month="DEZ" nextMonth="JAN" flip={kk(t, 31.3, 31.9, Easing.inOut(Easing.cubic))} width={260} /></g> : null}
      {/* moral */}
      <Card x={cx} y={420} w={920} h={330} appear={t < 55.6 ? pop(t, 46.9) : 0}>
        <Txt y={-95} size={44} color="#6B7A8C">Moral do causo</Txt>
        <Txt y={-8} size={66} color={PALETTE.vermelho}>Dinheiro sem destino</Txt>
        <Txt y={74} size={66} color={PALETTE.vermelho}>some sem aviso.</Txt>
      </Card>
      {t >= 50.4 && t < 55.6 ? (
        <g transform={`translate(${cx},700) rotate(-5) scale(${1.5 - 0.5 * pop(t, 50.5)})`} opacity={kk(t, 50.5, 50.7)}>
          <rect x={-330} y={-56} width={660} height={112} rx={18} fill={PALETTE.branco} stroke={PALETTE.verde} strokeWidth={10} />
          <text y={20} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.verde}>2ª parcela: até 20/12</text>
        </g>
      ) : null}
      {t >= 53.4 && t < 55.6 ? <g transform={`translate(${cx},840)`}><Badge text="escolha o destino antes" tone="neutro" appear={pop(t, 53.5)} size={44} /></g> : null}
      {t >= 55.6 ? <g transform={`translate(${cx},380)`}><Badge text="E você, qual desses tipos é você?" tone="atencao" appear={pop(t, 55.7)} size={46} /></g> : null}
      {t >= 58.1 ? <g transform={`translate(${cx},500)`}><Badge text="Pobre Raiz · Finanças sem frescura!" tone="neutro" appear={pop(t, 58.2)} size={42} /></g> : null}
      {t >= 55.6 ? <g transform={`translate(${cx},1150)`}><Confetti progress={kk(t, 55.7, 57.9, Easing.linear)} count={20} spread={460} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...background, world, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ================= QUITINETE: o Adiantado e as caixas parceladas =================
const Caixa: React.FC<{x: number; y: number; w: number; h: number; tag: string; rot?: number}> = ({x, y, w, h, tag, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill="#C9935A" stroke={K} strokeWidth={OUTLINE.objeto} />
    <path d={`M${-w / 2},${-h + 30} L${w / 2},${-h + 30} M0,${-h} L0,${-h + 30}`} stroke="#8E6234" strokeWidth={6} />
    <rect x={-w * 0.36} y={-h * 0.62} width={w * 0.72} height={56} rx={8} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
    <text y={-h * 0.62 + 40} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill={PALETTE.vermelho}>{tag}</text>
  </g>
);
const QY = QUITINETE.characterY;
const Adiantado: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const q = quitineteLayers({t});
  const caixas = [
    {x: 1080, w: 230, h: 200, tag: 'parcela 3/10', rot: -3}, {x: 1940, w: 260, h: 230, tag: 'parcela 5/12', rot: 2},
    {x: 1160, w: 200, h: 170, tag: 'parcela 2/6', rot: 4, y: -200}, {x: 1880, w: 210, h: 180, tag: 'parcela 7/10', rot: -4, y: -230},
    {x: 2150, w: 200, h: 170, tag: 'parcela 1/8', rot: 3},
  ];
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {caixas.map((c, i) => <g key={i} opacity={kk(t, 7.4 + i * 0.25, 7.6 + i * 0.25)} transform={`translate(0,${(1 - pop(t, 7.4 + i * 0.25)) * -60})`}><Caixa x={c.x} y={QY + (c.y ?? 0)} w={c.w} h={c.h} tag={c.tag} rot={c.rot} /></g>)}
        <Figurante look={TAVINHO_CASUAL} positionX={1520} positionY={QY} scale={1.05} expression={t < 10.5 ? 'happy' : t < 12.0 ? 'laughing' : 'happy'} pose={t < 10.5 ? 'presenting' : 'hands_on_head'} talking={mouth(t, 'tavinho')} seed={21} />
      </g>
    ),
  };
  const ov = (
    <g>
      {t >= 10.7 ? <g transform={`translate(${cx - 180},330) rotate(-4)`}><Badge text="13º: entrou ↗" tone="progresso" appear={pop(t, 10.8)} size={50} /></g> : null}
      {t >= 11.7 ? <g transform={`translate(${cx + 170},450) rotate(4)`}><Badge text="parcelas: saiu ↘" tone="alerta" appear={pop(t, 11.8)} size={50} /></g> : null}
    </g>
  );
  return <SceneView camera={{x: 1540, y: 1150, zoom: lerp(1.0, 1.1, kk(t, 7.2, 13.6, Easing.linear))}} base={{x: 1540, y: 1150}} layers={[...q.background, world, ...q.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ================= SHOPPING: o Papai Noel e a pilha de presentes =================
const SY = SHOPPING.characterY;
const PapaiNoel: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const s = shoppingLayers({t});
  const n = interpolate(t, [15.2, 19.3], [0, 8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const nx = SHOPPING.giftShop.x - 200;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={PAPAI_NOEL} positionX={nx} positionY={SY} scale={1.05} expression={t < 18.4 ? 'excited' : 'laughing'} pose="celebrating" seed={41} />
        <g transform={`translate(${nx + 40},${SY + 10}) scale(0.95)`}><PilhaPresentes n={n} width={560} /></g>
      </g>
    ),
  };
  return <SceneView camera={{x: nx + 60, y: lerp(1180, 1050, kk(t, 15.2, 19.6)), zoom: lerp(1.05, 0.9, kk(t, 15.2, 19.6))}} base={{x: nx + 60, y: 1180}} layers={[...s.background, world, ...s.foreground]} />;
};

// ================= COZINHA: a Dona Cida e os envelopes com destino =================
const CY = COZINHA.characterY;
const Mesa: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-560} y={-20} width={1120} height={60} rx={14} fill="#B07A4A" stroke={K} strokeWidth={OUTLINE.objeto} />
    <rect x={-560} y={40} width={1120} height={260} fill="#9A6A3F" stroke={K} strokeWidth={OUTLINE.objeto} />
    <path d="M-540,-6 L540,-6" stroke="#D4A272" strokeWidth={8} opacity={0.7} />
  </g>
);
const DonaCida: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const c = cozinhaLayers({t});
  const mx = 1300, my = CY - 150; // tampo da mesa na altura do quadril da Dona Cida
  const notas = kk(t, 36.8, 37.3, Easing.out(Easing.back(1.5)));
  const env = [
    {at: 39.9, label: 'JANEIRO', cor: PALETTE.amarelo, dx: -340},
    {at: 40.7, label: 'RESERVA', cor: '#8FD0F2', dx: 0},
    {at: 41.7, label: 'PRA MIM ♥', cor: '#F6B7C3', dx: 340},
  ];
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={DONA_CIDA} positionX={mx} positionY={CY} scale={1.05} expression={t < 44.0 ? 'happy' : 'happy'} pose={t < 39.6 ? 'standing' : t < 44.0 ? 'presenting' : 'thumbs_up'} talking={mouth(t, 'dona_cida')} seed={61} />
        <Mesa x={mx} y={my} />
        {notas > 0 && t < 42.4 ? <g transform={`translate(${mx},${my - 30 - (1 - notas) * 300}) scale(${1 - kk(t, 39.6, 42.2) * 0.6})`} opacity={1 - kk(t, 41.8, 42.3)}>{[-12, 4, 18].map((r, i) => <g key={r} transform={`rotate(${r}) translate(${(i - 1) * 20},-30)`}><Banknote width={220} value="R$" /></g>)}</g> : null}
        {env.map((e) => (
          <g key={e.label} transform={`translate(${mx + e.dx * 1.05},${my - 60}) scale(${pop(t, e.at) * 0.85})`}><Envelope label={e.label} color={e.cor} width={300} fill={1} /></g>
        ))}
        {t >= 45.0 ? <g transform={`translate(${mx},${my - 560})`}><SparkleBurst progress={kk(t, 45.0, 46.4, Easing.linear)} radius={360} /></g> : null}
      </g>
    ),
  };
  return <SceneView camera={{x: mx, y: lerp(1260, 1230, kk(t, 36.4, 46.7, Easing.linear)), zoom: lerp(1.0, 1.08, kk(t, 36.4, 46.7, Easing.linear))}} base={{x: mx, y: 1260}} layers={[...c.background, world, ...c.foreground]} />;
};

// legenda das FALAS (D13): cor diferente da do narrador, com o nome de quem fala
const FalaCaption: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const {width, height} = useVideoConfig();
  const f = FALAS.find((x) => t >= x.at - 0.05 && t < x.at + x.dur + 0.15);
  if (!f) return null;
  const d = FALA_TXT[f.name];
  const a = kk(t, f.at - 0.05, f.at + 0.12);
  return (
    <div style={{position: 'absolute', left: 0, top: height * 0.66, width, textAlign: 'center', transform: `scale(${0.9 + 0.1 * a})`, opacity: a}}>
      <div style={{display: 'inline-block', background: '#1F2A44', border: `${OUTLINE.objeto}px solid ${K}`, borderRadius: 34, padding: '14px 34px', maxWidth: width - 80}}>
        <div style={{fontFamily: T, fontWeight: 800, fontSize: 34, color: PALETTE.amarelo, letterSpacing: 2}}>{d.quem}</div>
        <div style={{fontFamily: T, fontWeight: 800, fontSize: 62, color: '#7FE3FF', lineHeight: 1.05}}>“{d.txt}”</div>
      </div>
    </div>
  );
};

const SCENES: {from: number; to: number; node: (o: number) => React.ReactNode}[] = [
  {from: 0, to: 7.2, node: (o) => <Museu offset={o} />},
  {from: 7.2, to: 13.6, node: (o) => <Adiantado offset={o} />},
  {from: 13.6, to: 15.1, node: (o) => <Museu offset={o} />},
  {from: 15.1, to: 20.6, node: (o) => <PapaiNoel offset={o} />},
  {from: 20.6, to: 36.4, node: (o) => <Museu offset={o} />},
  {from: 36.4, to: 46.7, node: (o) => <DonaCida offset={o} />},
  {from: 46.7, to: END_CARD_AT, node: (o) => <Museu offset={o} />},
];

const NARR = timeline.narration as {from: number; to: number; at: number}[];

export const CAUSOS002: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      {NARR.map((s, i) => (
        <Sequence key={`n${i}`} from={F(s.at)} durationInFrames={F(s.to - s.from) + 1} layout="none">
          <Audio src={staticFile('episodes/CAUSOS002/CAUSOS002_narracao_v01.mp3')} trimBefore={F(s.from)} trimAfter={F(s.to)} />
        </Sequence>
      ))}
      {FALAS.map((f) => (
        <Sequence key={f.name} from={F(f.at)} durationInFrames={F(f.dur) + 2} layout="none">
          <Audio src={staticFile(`episodes/CAUSOS002/CAUSOS002_${f.name}.mp3`)} />
        </Sequence>
      ))}
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 60,9 · "compartilha" 61,5 · "segue" 62,8 */}
      <Sequence from={endAt} durationInFrames={CAUSOS002_FRAMES - endAt}><EndCard pressAt={[F(60.9) - endAt, F(61.5) - endAt, F(62.8) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={CAUSOS002_TOKENS} /></Sequence> : null}
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><FalaCaption /></Sequence> : null}
      {/* efeitos (D20: até −18 dB sob a voz; secos fora das palavras) */}
      <SoundCue sfx="notification" at={F(0.35)} db={-18} />
      {[1.0, 1.55, 2.1, 2.65, 3.2].map((a) => <SoundCue key={a} sfx="tick" at={F(a)} db={-20} />)}
      <SoundCue sfx="pop" at={F(4.3)} db={-18} />
      <SoundCue sfx="whoosh" at={F(7.2)} db={-18} />
      <SoundCue sfx="coin" at={F(10.8)} db={-18} />
      <SoundCue sfx="pop" at={F(11.8)} db={-18} />
      <SoundCue sfx="pop" at={F(13.9)} db={-18} />
      <SoundCue sfx="pop" at={F(21.1)} db={-18} />
      <SoundCue sfx="whoosh" at={F(22.95)} db={-17} />
      <SoundCue sfx="pop" at={F(27.05)} db={-20} />
      <SoundCue sfx="pop" at={F(29.4)} db={-18} />
      <SoundCue sfx="whoosh" at={F(31.6)} db={-18} />
      <SoundCue sfx="surprise" at={F(35.4)} db={-18} />
      <SoundCue sfx="drawerClick" at={F(39.95)} db={-20} />
      <SoundCue sfx="drawerClick" at={F(40.75)} db={-20} />
      <SoundCue sfx="drawerClick" at={F(41.75)} db={-20} />
      <SoundCue sfx="whoosh" at={F(46.7)} db={-18} />
      <SoundCue sfx="stamp" at={F(50.3)} db={-18} />
      <SoundCue sfx="pop" at={F(55.7)} db={-18} />
    </AbsoluteFill>
  );
};
