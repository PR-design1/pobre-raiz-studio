// CAUSOS 003 — "Todo mundo tem um primo assim" (Causos do Dinheiro · Comédia). Vertical, > 1 minuto.
// Narração (voz EXCLUSIVA) em 4 trechos com 3 FALAS encaixadas (D13). Vozes: Primo Nando = "Beto Lorota";
// Dona Cida = "Mariana – Bright and expressive" (D22). Lição (D11): lucro alto + garantido + pressa + ganho por
// trazer gente = sinal de golpe (pirâmide). Base: Lei 1.521/1951 art. 2º IX; alertas CVM/FEBRABAN. Sem marcas.
// Montado a 30 qps e entregue a 60 qps (D25: composição CAUSOS003S60 + scripts/render-60.sh).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {churrascoLayers, CHURRASCO} from '../../backgrounds/churrasco_familia/ChurrascoFamilia';
import {quitineteLayers, QUITINETE} from '../../backgrounds/quitinete/Quitinete';
import {PhoneCloseUp} from '../../backgrounds/ambiente_digital/BankApp';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {CartazNegocio, PiramideBonecos, PlacaAlerta, type Negocio} from '../../props/PrimoNegocios';
import {Phone} from '../../props/Phone';
import {Badge} from '../../graphics/Financial';
import {Confetti, SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {TAVINHO_CASUAL} from './CAUSOS001';
import {DONA_CIDA} from './CAUSOS002';
import {PRIMO_NANDO, PastaNegocios} from '../tests/ChurrascoTeste';
import rawWords from '../../../episodes/CAUSOS003/CAUSOS003_words.json';
import timeline from '../../../episodes/CAUSOS003/timeline.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 56.3;
export const CAUSOS003_FRAMES = F(62.4);

type Fala = {name: string; at: number; dur: number; env: number[]};
type Narr = {from: number; to: number; at: number};
const FALAS = timeline.falas as Fala[];
const NARR = timeline.narration as Narr[];
// palavras da narração no tempo do VÍDEO (cada trecho deslocado pelo seu "at")
const toVideo = (t: number) => {
  const s = NARR.find((n) => t >= n.from - 0.001 && t < n.to + 0.001) ?? NARR[NARR.length - 1];
  return t - s.from + s.at;
};
const WORDS: WordStamp[] = (rawWords as WordStamp[]).map((w) => ({...w, start: toVideo(w.start), end: toVideo(w.end)}));
export const CAUSOS003_TOKENS = buildCaptionTokens(WORDS, {
  corrections: {caos: 'causo:', '3': 'Três', raiz: 'Raiz,', 'família': 'família'},
  keywords: ['primo', 'negócio', 'perfume,', 'curso', 'moeda', 'sobe.', 'Tavinho', 'detalhe,', 'gente', 'pirâmide,', 'desmorona,', 'prejuízo.', 'alertas,', 'garantido,', 'pressa', 'pessoas.', 'Desconfia.', 'Corre.', 'esmola', 'desconfia.', 'assim?'],
});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;

const FALA_TXT: Record<string, {quem: string; txt: string}> = {
  fala1_primo_nando: {quem: 'PRIMO NANDO', txt: 'Garantido, primo! Dez por cento por semana!'},
  fala2_dona_cida: {quem: 'DONA CIDA', txt: 'Lucro garantido? Garantido só o prejuízo.'},
  fala3_primo_nando: {quem: 'PRIMO NANDO', txt: 'Calma, gente! O próximo é diferente!'},
};
const mouth = (t: number, who: 'primo' | 'cida') => {
  for (const f of FALAS) {
    if (!f.name.includes(who)) continue;
    const i = Math.floor((t - f.at) * FPS);
    if (i >= 0 && i < f.env.length) return f.env[i];
  }
  return 0;
};

/** Vai e volta dentro de um trecho [a,b] (cada figurante no seu trecho, sem cruzar com ninguém). */
const vaiVolta = (t: number, a: number, b: number, v: number, fase = 0) => {
  const L = b - a, d = (t * v + fase * L) % (2 * L);
  const ida = d < L;
  return {x: ida ? a + d : b - (d - L), facing: (ida ? 1 : -1) as 1 | -1, dist: t * v};
};

// ---- parentes no fundo do churrasco (figurantes; alguns andando) ----
const TIO: FiguranteLook = {pele: '#C98B5E', camisa: '#E9C46A', calca: '#3A3F4B', cabelo: '#2A2A2A', hair: 'careca', bigode: '#2A2A2A', sapato: '#3A2A1E'};
const TIA: FiguranteLook = {pele: '#F2C9A0', camisa: '#2E8B8B', calca: '#2E8B8B', saia: true, cabelo: '#7A4A20', hair: 'coque', brincos: '#E9C46A', sapato: '#7A2E3A'};
const PRIMA: FiguranteLook = {pele: '#8D5A3B', camisa: '#F28C8C', calca: '#3E5C9A', cabelo: '#161616', hair: 'cacheado', sapato: '#FFFFFF', sola: '#E63946'};
const PRIMO2: FiguranteLook = {pele: '#E3B58C', camisa: '#7FB069', calca: '#2C3E50', cabelo: '#4A2E1A', hair: 'curto', sapato: '#2B1B12'};
const Y = CHURRASCO.characterY;

const Parentes: React.FC<{t: number; olhando?: boolean}> = ({t, olhando}) => {
  const fundo = Y - 170;
  const m1 = vaiVolta(t, 420, 820, 80, 0.2);
  const m2 = vaiVolta(t, 2400, 2700, 70, 0.6);
  const expr = olhando ? 'disappointed' : 'happy';
  return (
    <g>
      <Figurante look={TIO} positionX={CHURRASCO.churrasqueira.x - 260} positionY={fundo} scale={0.62} facing={1} expression={olhando ? 'disappointed' : 'happy'} pose="standing" seed={301} />
      <Figurante look={TIA} positionX={1350} positionY={fundo} scale={0.62} facing={-1} expression={expr} pose={olhando ? 'arms_crossed' : 'presenting'} seed={302} />
      <Figurante look={PRIMA} positionX={m1.x} positionY={fundo - 10} scale={0.58} facing={m1.facing} expression="happy" pose="standing" animation="walk" walkDistance={m1.dist / 0.58} seed={303} />
      <Figurante look={PRIMO2} positionX={m2.x} positionY={fundo - 10} scale={0.58} facing={m2.facing} expression={expr} pose="standing" animation="walk" walkDistance={m2.dist / 0.58} seed={304} />
    </g>
  );
};

/** Primo Nando com o cartaz na mão (erguido) ou com a pasta. */
const Primo: React.FC<{t: number; x: number; y?: number; s?: number; facing?: 1 | -1; negocio?: Negocio; flip?: number; anda?: number; expression?: 'excited' | 'happy' | 'confident' | 'surprised' | 'laughing'; talking?: number}> = ({t, x, y = Y + 70, s = 1.02, facing = -1, negocio, flip = 0, anda, expression = 'excited', talking = 0}) => (
  <Figurante look={PRIMO_NANDO} positionX={x} positionY={y} scale={s} facing={facing} expression={expression}
    pose="presenting" animation={anda !== undefined ? 'walk' : 'idle'} walkDistance={anda !== undefined ? anda / s : undefined}
    talking={talking}
    armOverride={negocio ? {left: {raise: 8, bend: 4, hand: 'hold'}, right: {raise: 150, bend: 10, hand: 'hold'}} : {left: {raise: 8, bend: 4, hand: 'hold'}}}
    held={{left: <g transform="translate(0,70)"><PastaNegocios s={0.75} /></g>, ...(negocio ? {right: <g transform={`translate(0,-290) scale(${facing < 0 ? -1.12 : 1.12},1.12)`}><CartazNegocio n={negocio} flip={flip} /></g>} : {})}}
    heldSize={{left: 80, right: 40}} seed={41 + Math.floor(t * 0)} />
);

const negocioEm = (t: number): {n: Negocio; flip: number} => {
  // linha do tempo: perfume → curso (7,46) → moeda (9,8); bichos no fim
  const troca = (a: number) => kk(t, a - 0.25, a + 0.25, Easing.inOut(Easing.cubic));
  if (t >= 44.9) return {n: 'bichos', flip: 0};
  if (t < 7.46) return {n: 'perfume', flip: t > 7.21 ? troca(7.46) : 0};
  if (t < 9.8) return {n: 'curso', flip: t < 7.71 ? 1 - troca(7.46) : t > 9.55 ? troca(9.8) : 0};
  return {n: 'moeda', flip: t < 10.05 ? 1 - troca(9.8) : 0};
};

// ================= QUINTAL (abertura, fala do Primo, Dona Cida, alertas, fala final, moral) =================
const Quintal: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = churrascoLayers({t});
  const neg = negocioEm(t);

  // Primo: chega andando (1,3 → 3,6); fala; sai de fininho na fala final (45,2 → 48,1)
  const chega = kk(t, 1.3, 3.6, Easing.inOut(Easing.quad));
  let px = lerp(3500, 1650, chega), pAnda: number | undefined = t > 1.3 && t < 3.6 ? (t - 1.3) * 800 : undefined;
  let pFacing: 1 | -1 = -1;
  if (t >= 31.45 && t < 45.1) px = 2950; // durante os alertas, fica perto da churrasqueira
  if (t >= 45.1) {
    const sai = kk(t, 45.4, 48.1, Easing.linear);
    px = lerp(2350, 1500, sai); pAnda = t < 48.1 ? (t - 45.4) * 320 : undefined; pFacing = -1;
  }
  if (t >= 48.2) px = 3050;
  const temCartaz = t >= 3.6;
  const primoExpr = t >= 45.1 && t < 48.2 ? 'laughing' : t >= 48.2 ? 'confident' : 'excited';

  // placas de alerta (35,15 → 45): caem nas palavras
  const PLACAS = [
    {texto: 'LUCRO GARANTIDO', at: 36.4, x: 1280, cor: PALETTE.amarelo},
    {texto: 'ENTRA HOJE!', at: 38.0, x: 1720, cor: '#FF9F1C'},
    {texto: 'TRAGA AMIGOS', at: 39.75, x: 2160, cor: PALETTE.amarelo},
  ];
  const alertas = t >= 35.0 && t < 45.1;

  const cidaExpr = t < 4.6 && t > 2.0 ? 'disappointed' : t >= 31.45 && t < 35.1 ? 'confident' : t >= 41.9 && t < 45.1 ? 'surprised' : t >= 48.2 ? 'happy' : 'neutral';
  const tavX = 2080;
  const tavExpr = t >= 43.5 && t < 45.1 ? 'scared' : t >= 48.2 ? 'relieved' : t >= 11.2 && t < 15 ? 'excited' : t >= 2.0 && t < 4.6 ? 'surprised' : 'neutral';
  const tavPose = t >= 48.2 ? (t < 50.5 ? 'holding_phone' : 'standing') : t >= 43.5 && t < 45.1 ? 'hands_on_head' : 'standing';

  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Parentes t={t} olhando={t > 2.0 && t < 4.6} />
        {/* chegada: passa POR TRÁS do Tavinho (faixa do fundo) e só depois vem para a frente */}
        {t >= 1.2 && t < 3.6 ? <Primo t={t} x={px} y={lerp(Y - 50, Y + 70, Math.min(1, Math.max(0, (1900 - px) / 250)))} facing={pFacing} anda={pAnda} expression={primoExpr} /> : null}
        {t >= 45.1 && t < 48.2 ? <Primo t={t} x={px} y={Y - 60} s={0.95} facing={pFacing} negocio="bichos" anda={pAnda} expression={primoExpr} talking={mouth(t, 'primo')} /> : null}
        <Figurante look={DONA_CIDA} positionX={1120} positionY={Y} scale={0.95} facing={1} expression={cidaExpr} pose={t >= 31.45 && t < 35.1 ? 'arms_crossed' : 'standing'} talking={mouth(t, 'cida')} seed={61} />
        <Figurante look={TAVINHO_CASUAL} positionX={tavX} positionY={Y + 40} scale={0.95} facing={-1} expression={tavExpr} pose={tavPose}
          held={tavPose === 'holding_phone' ? {right: <Phone />} : undefined} seed={21} />
        {t >= 3.6 && !(t >= 45.1 && t < 48.2) ? <Primo t={t} x={px} facing={pFacing} negocio={temCartaz ? neg.n : undefined} flip={neg.flip} anda={pAnda} expression={primoExpr} talking={mouth(t, 'primo')} /> : null}
        {alertas ? PLACAS.map((p) => (
          <g key={p.texto} transform={`translate(${p.x},${Y + 150}) scale(0.95)`}><PlacaAlerta texto={p.texto} p={kk(t, p.at, p.at + 0.7, Easing.linear)} cor={p.cor} /></g>
        )) : null}
        {/* brilho nos dentes do Primo na fala 1 */}
        {t >= 11.4 && t < 14.9 ? <g transform={`translate(${1650 - 20},${Y + 70 - 560})`}><SparkleBurst progress={kk(t, 11.5, 12.6, Easing.linear)} radius={140} /></g> : null}
      </g>
    ),
  };

  // câmera
  let cam: CameraState;
  const primoCab = {x: 1650, y: Y - 470};
  if (t < 4.6) cam = {x: lerp(1900, 1750, kk(t, 0, 4.4, Easing.linear)), y: 1060, zoom: lerp(0.72, 0.8, kk(t, 0, 4.4, Easing.linear))};
  else if (t < 11.2) cam = {x: lerp(1750, 1700, kk(t, 4.6, 5.2)), y: lerp(1060, 1100, kk(t, 4.6, 5.2)), zoom: lerp(0.8, 1.0, kk(t, 4.6, 5.3))};
  else if (t < 15.0) cam = {x: primoCab.x, y: lerp(1100, primoCab.y + 140, kk(t, 11.2, 11.6)), zoom: lerp(1.0, 1.45, kk(t, 11.2, 11.7))};
  else if (t < 35.1) cam = {x: 1180, y: Y - 470, zoom: lerp(1.4, 1.5, kk(t, 31.45, 35.0, Easing.linear))};
  else if (t < 45.1) cam = {x: 1720, y: lerp(1180, 1060, kk(t, 35.2, 36.2)), zoom: 0.78};
  else if (t < 48.2) cam = {x: lerp(2250, 1600, kk(t, 45.2, 48.1, Easing.inOut(Easing.quad))), y: 1260, zoom: 1.0};
  else cam = {x: lerp(tavX, 2300, kk(t, 52.0, 56.0, Easing.inOut(Easing.quad))), y: lerp(Y - 420, 1120, kk(t, 52.0, 53.0)), zoom: lerp(1.35, 0.9, kk(t, 52.0, 53.0, Easing.inOut(Easing.cubic)))};

  const linha = [
    {at: 4.9, txt: 'ano passado: PERFUME'},
    {at: 6.55, txt: 'depois: CURSO'},
    {at: 8.95, txt: 'agora: MOEDA'},
  ];
  const ov = (
    <g>
      {t >= 4.9 && t < 11.2 ? linha.map((b, i) => (t >= b.at ? <g key={b.txt} transform={`translate(${cx},${250 + i * 110})`}><Badge text={b.txt} tone={i === 2 ? 'atencao' : 'neutro'} appear={pop(t, b.at)} size={46} /></g> : null)) : null}
      {/* gráfico "que só sobe" atrás do Primo na fala 1 */}
      {t >= 11.2 && t < 15.0 ? (
        <g transform={`translate(${cx + 230},420)`} opacity={kk(t, 11.3, 11.6)}>
          <rect x={-200} y={-150} width={400} height={300} rx={24} fill="#FFFFFF" stroke={K} strokeWidth={OUTLINE.objeto} />
          <path d={`M-160,110 L-80,60 L0,70 L80,-20 L${120 + 30 * kk(t, 11.5, 13.5)},${-90 - 30 * kk(t, 11.5, 13.5)}`} fill="none" stroke={PALETTE.verde} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          <text y={-100} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill={PALETTE.verde}>+10% / semana</text>
        </g>
      ) : null}
      {t >= 41.95 && t < 45.1 ? <g transform={`translate(${cx},300)`}><Badge text="viu 1? DESCONFIA" tone="atencao" appear={pop(t, 41.95)} size={52} /></g> : null}
      {t >= 43.6 && t < 45.1 ? <g transform={`translate(${cx},420)`}><Badge text="viu os 3? CORRE!" tone="alerta" appear={pop(t, 43.6)} size={56} /></g> : null}
      {/* moral */}
      {t >= 48.35 && t < 52.0 ? (
        <g transform={`translate(${cx},420) scale(${pop(t, 48.35)})`}>
          <rect x={-460} y={-170} width={920} height={340} rx={26} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
          <text y={-95} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#6B7A8C">Moral do causo</text>
          <text y={-8} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill={PALETTE.vermelho}>Quando a esmola é demais,</text>
          <text y={74} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill={PALETTE.vermelho}>o santo desconfia.</text>
        </g>
      ) : null}
      {t >= 52.1 ? <g transform={`translate(${cx},330)`}><Badge text="E você, tem um primo assim?" tone="atencao" appear={pop(t, 52.1)} size={50} /></g> : null}
      {t >= 53.8 ? <g transform={`translate(${cx},450)`}><Badge text="Marca ele aqui… 😅" tone="neutro" appear={pop(t, 53.8)} size={46} /></g> : null}
      {t >= 55.7 ? <g transform={`translate(${cx},1150)`}><Confetti progress={kk(t, 55.7, 56.3, Easing.linear)} count={16} spread={420} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// mãos do Tavinho na tela do celular (pele + manga azul; mão inteira, nunca dedo solto — pedido do criador 01/12)
const PELE_T = '#D9A07A', PELE_S = '#B27B57', MANGA_T = '#4F86C6';
const MaoSegura: React.FC = () => (
  <g>
    <path d="M-150,640 L-90,2600 L190,2600 L170,640 Z" fill={MANGA_T} stroke={K} strokeWidth={10} strokeLinejoin="round" />
    <path d="M-120,600 Q-170,700 -130,720 L150,720 Q190,700 150,600 Z" fill={PELE_T} stroke={K} strokeWidth={10} strokeLinejoin="round" />
    {/* dedos envolvendo a borda de baixo */}
    {[-90, -20, 50].map((x) => <rect key={x} x={x} y={520} width={62} height={110} rx={30} fill={PELE_T} stroke={K} strokeWidth={9} />)}
    {/* polegar "luva" por cima da borda esquerda */}
    <g transform="translate(130,-90)">
      <path d="M-330,470 Q-380,520 -350,600 Q-300,640 -250,600 L-250,500 Q-280,450 -330,470 Z" fill={PELE_T} stroke={K} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-318,540 Q-296,556 -276,548" fill="none" stroke={PELE_S} strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);
const MaoAponta: React.FC = () => (
  <g>
    <path d="M-70,250 L-40,2600 L180,2600 L110,250 Z" fill={MANGA_T} stroke={K} strokeWidth={10} strokeLinejoin="round" />
    {/* punho fechado */}
    <rect x={-90} y={60} width={200} height={200} rx={70} fill={PELE_T} stroke={K} strokeWidth={10} />
    {[100, 150, 200].map((y) => <path key={y} d={`M-60,${y} Q0,${y + 10} 60,${y}`} fill="none" stroke={PELE_S} strokeWidth={6} strokeLinecap="round" />)}
    {/* polegar dobrado (luva, só um vinco) */}
    <path d="M-90,120 Q-140,150 -110,210 Q-70,230 -40,190" fill={PELE_T} stroke={K} strokeWidth={9} strokeLinejoin="round" />
    {/* indicador esticado */}
    <rect x={-40} y={-120} width={70} height={210} rx={35} fill={PELE_T} stroke={K} strokeWidth={10} />
    <path d="M-22,-98 Q-5,-110 12,-98" fill="none" stroke={PELE_S} strokeWidth={6} strokeLinecap="round" />
    <path d="M-28,-20 L18,-20" stroke={PELE_S} strokeWidth={5} strokeLinecap="round" />
  </g>
);

// ================= QUITINETE: o Tavinho quase entrou =================
const QY = QUITINETE.characterY;
const Quitinete: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const q = quitineteLayers({t, noite: true});
  const convite = t >= 17.8;
  const dedo = kk(t, 16.0, 17.0, Easing.inOut(Easing.quad));
  const world: SceneLayer = {
    id: 'cena',
    node: <Figurante look={TAVINHO_CASUAL} positionX={1500} positionY={QY} scale={1.05} facing={1} expression={t < 17.6 ? 'excited' : t < 20.8 ? 'thinking' : 'surprised'} pose="holding_phone" held={{right: <Phone />}} seed={21} />,
  };
  const ov = (
    <g transform={`translate(${cx + 210},640) scale(${0.55 * pop(t, 15.15)}) rotate(3)`}>
      <PhoneCloseUp>
        <rect x={-300} y={-570} width={600} height={1140} fill="#F4FBF6" />
        <rect x={-300} y={-570} width={600} height={150} fill="#4CC38A" />
        <text y={-475} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#FFFFFF">MOEDA QUE SÓ SOBE</text>
        {!convite ? (
          <g>
            <text y={-320} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={72} fill={PALETTE.verde}>+10%</text>
            <text y={-250} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill="#5A6B7C">por semana · garantido!</text>
            <path d="M-220,60 L-120,0 L-30,20 L60,-90 L200,-180" fill="none" stroke={PALETTE.verde} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
            <g transform="translate(0,300)">
              <rect x={-230} y={-60} width={460} height={120} rx={60} fill={PALETTE.verde} stroke={K} strokeWidth={6} />
              <text y={18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill="#FFFFFF">QUERO ENTRAR</text>
            </g>
          </g>
        ) : (
          <g>
            <text y={-290} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={K}>Ganhe MAIS:</text>
            <text y={-215} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={PALETTE.vermelho}>traga 3 amigos!</text>
            {[-160, 0, 160].map((x, i) => (
              <g key={x} transform={`translate(${x},${-20})`} opacity={kk(t, 18.4 + i * 0.35, 18.7 + i * 0.35)}>
                <circle cy={-40} r={44} fill="#F2CFAE" stroke={K} strokeWidth={6} />
                <path d="M-60,70 Q-60,10 0,10 Q60,10 60,70 Z" fill={['#3A86FF', '#E63946', '#F2C14E'][i]} stroke={K} strokeWidth={6} />
                <text y={150} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.verde}>+R$</text>
              </g>
            ))}
            {t >= 20.85 ? <text y={330} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={42} fill="#5A6B7C" opacity={kk(t, 20.9, 21.2)}>quem entra paga quem já tá</text> : null}
          </g>
        )}
      </PhoneCloseUp>
      {/* mão segurando o celular por baixo (polegar estilo luva por cima da borda) */}
      <g transform="translate(-40,560) scale(1.45) translate(0,-560)"><MaoSegura /></g>
      {/* outra mão: indicador pairando sobre "QUERO ENTRAR" (não aperta) */}
      {!convite ? <g transform={`translate(${110},${lerp(820, 470, dedo)}) rotate(-8) scale(1.35)`}><MaoAponta /></g> : null}
    </g>
  );
  return <SceneView camera={{x: 1780, y: 1180, zoom: lerp(1.0, 1.08, kk(t, 15.0, 20.6, Easing.linear))}} base={{x: 1780, y: 1180}} layers={[...q.background, world, ...q.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ================= PIRÂMIDE: cresce, para de entrar, desmorona =================
const Piramide: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = churrascoLayers({t});
  const cresce = kk(t, 20.7, 22.7, Easing.linear);
  const queda = kk(t, 28.3, 29.9, Easing.linear);
  const tremor = t >= 27.2 && t < 28.3 ? Math.sin(t * 60) * 6 * kk(t, 27.2, 28.2) : 0;
  const ov = (
    <g>
      <rect x={0} y={0} width={width} height={1920} fill="#FFF3DC" opacity={0.55} />
      <g transform={`translate(${cx + tremor},500) scale(1.5)`}><PiramideBonecos cresce={cresce} queda={queda} t={t} /></g>
      {t >= 24.35 ? (
        <g transform={`translate(${cx},300) rotate(-4) scale(${1.6 - 0.6 * pop(t, 24.4)})`} opacity={kk(t, 24.4, 24.6)}>
          <rect x={-300} y={-70} width={600} height={140} rx={20} fill={PALETTE.vermelho} stroke={K} strokeWidth={8} />
          <text y={30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={86} fill="#FFFFFF">PIRÂMIDE</text>
        </g>
      ) : null}
      {t >= 25.25 && t < 27.15 ? <g transform={`translate(${cx},1580)`}><Badge text="só funciona se entrar gente nova" tone="neutro" appear={pop(t, 25.3)} size={42} /></g> : null}
      {t >= 27.15 && t < 28.4 ? <g transform={`translate(${cx},1580)`}><Badge text="parou de entrar…" tone="atencao" appear={pop(t, 27.15)} size={50} /></g> : null}
      {t >= 29.3 ? <g transform={`translate(${cx},1580)`}><Badge text="quem chegou por último perde" tone="alerta" appear={pop(t, 29.35)} size={44} /></g> : null}
    </g>
  );
  return <SceneView camera={{x: 1700, y: 900, zoom: 0.8}} base={{x: 1700, y: 900}} layers={[...l.background, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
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
        <div style={{fontFamily: T, fontWeight: 800, fontSize: 58, color: '#7FE3FF', lineHeight: 1.05}}>“{d.txt}”</div>
      </div>
    </div>
  );
};

const SCENES: {from: number; to: number; node: (o: number) => React.ReactNode}[] = [
  {from: 0, to: 15.0, node: (o) => <Quintal offset={o} />},
  {from: 15.0, to: 20.6, node: (o) => <Quitinete offset={o} />},
  {from: 20.6, to: 31.45, node: (o) => <Piramide offset={o} />},
  {from: 31.45, to: END_CARD_AT, node: (o) => <Quintal offset={o} />},
];

export const CAUSOS003: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      {NARR.map((s, i) => (
        <Sequence key={`n${i}`} from={F(s.at)} durationInFrames={F(s.to - s.from) + 1} layout="none">
          <Audio src={staticFile('episodes/CAUSOS003/CAUSOS003_narracao_v01.mp3')} trimBefore={F(s.from)} trimAfter={F(s.to)} />
        </Sequence>
      ))}
      {FALAS.map((f) => (
        <Sequence key={f.name} from={F(f.at)} durationInFrames={F(f.dur) + 2} layout="none">
          <Audio src={staticFile(`episodes/CAUSOS003/CAUSOS003_${f.name}.mp3`)} />
        </Sequence>
      ))}
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 58,97 · "compartilha" 59,45 · "segue" 60,95 */}
      <Sequence from={endAt} durationInFrames={CAUSOS003_FRAMES - endAt}><EndCard pressAt={[F(58.97) - endAt, F(59.45) - endAt, F(60.95) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={CAUSOS003_TOKENS} /></Sequence> : null}
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><FalaCaption /></Sequence> : null}
      {/* efeitos (D20: até −18 dB sob a voz) */}
      <SoundCue sfx="whoosh" at={F(1.4)} db={-20} />
      <SoundCue sfx="pop" at={F(4.95)} db={-18} />
      <SoundCue sfx="whoosh" at={F(7.3)} db={-19} />
      <SoundCue sfx="whoosh" at={F(9.65)} db={-19} />
      <SoundCue sfx="coin" at={F(11.5)} db={-18} />
      <SoundCue sfx="notification" at={F(15.2)} db={-18} />
      <SoundCue sfx="pop" at={F(18.4)} db={-20} />
      <SoundCue sfx="pop" at={F(18.75)} db={-20} />
      <SoundCue sfx="pop" at={F(19.1)} db={-20} />
      <SoundCue sfx="stamp" at={F(24.4)} db={-17} />
      <SoundCue sfx="whoosh" at={F(28.3)} db={-17} />
      <SoundCue sfx="stamp" at={F(36.4 + 0.39)} db={-18} />
      <SoundCue sfx="stamp" at={F(38.0 + 0.39)} db={-18} />
      <SoundCue sfx="stamp" at={F(39.75 + 0.39)} db={-18} />
      <SoundCue sfx="surprise" at={F(43.65)} db={-19} />
      <SoundCue sfx="whoosh" at={F(45.3)} db={-20} />
      <SoundCue sfx="pop" at={F(48.4)} db={-18} />
      <SoundCue sfx="pop" at={F(52.15)} db={-18} />
    </AbsoluteFill>
  );
};
