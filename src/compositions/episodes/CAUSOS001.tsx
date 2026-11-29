// CAUSOS 001 — "Dublê de rico" (Causos do Dinheiro · Comédia). Vertical, > 1 minuto.
// Narração (voz EXCLUSIVA) cortada em 4 trechos, com as 3 FALAS curtas encaixadas entre eles (D13: ≤ 8 palavras,
// boca anima só enquanto fala, legenda das falas em cor diferente). Vozes fixas (D14): Tavinho = "Caio – Casual and
// Relatable"; Garçom = "Marcelo Lucas". Nenhum valor em reais, nenhuma marca. D17: restaurante_chique, quitinete,
// transformação "modo rico", carro alugado, flashes/curtidas, fatura caindo. D19: chamada final + tela final.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {quitineteLayers, QUITINETE} from '../../backgrounds/quitinete/Quitinete';
import {restauranteLayers, RESTAURANTE, MesaRestaurante} from '../../backgrounds/restaurante/Restaurante';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {CardMachine} from '../../backgrounds/shopping/Shopping';
import {PhoneCloseUp} from '../../backgrounds/ambiente_digital/BankApp';
import {Figurante, ELENCO, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {type ZeExpression, type ZePose} from '../../characters/ZeRaiz';
import {Phone} from '../../props/Phone';
import {CreditCard} from '../../props/CreditCard';
import {Bill} from '../../props/Bill';
import {Badge} from '../../graphics/Financial';
import {SparkleBurst, Confetti} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import rawWords from '../../../episodes/CAUSOS001/CAUSOS001_words.json';
import timeline from '../../../episodes/CAUSOS001/timeline.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 63.3;
export const CAUSOS001_FRAMES = F(68.6);
export const CAUSOS001_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: {}, keywords: ['quitinete.', 'cartão,', 'parcelado,', 'alugado,', 'caro', 'sobremesa', 'rico', 'três', 'cartões,', 'ônibus,', 'meia-noite.', 'fatura', 'boleto.', 'parecer?']});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;

type Fala = {name: string; at: number; dur: number; env: number[]};
const FALAS = timeline.falas as Fala[];
const FALA_TXT: Record<string, {quem: string; txt: string}> = {
  fala1_tavinho: {quem: 'TAVINHO', txt: 'Hoje eu sou outra pessoa!'},
  fala2_garcom: {quem: 'GARÇOM', txt: 'Senhor… o cartão não passou.'},
  fala3_tavinho: {quem: 'TAVINHO', txt: 'Alguém viu meu dinheiro?'},
};
// abertura da boca de um personagem no tempo t (0 fora das falas dele)
const mouth = (t: number, who: 'tavinho' | 'garcom') => {
  for (const f of FALAS) {
    if (!f.name.includes(who)) continue;
    const i = Math.floor((t - f.at) * FPS);
    if (i >= 0 && i < f.env.length) return f.env[i];
  }
  return 0;
};

// ---- elenco ----
const TAVINHO_CASUAL: FiguranteLook = {pele: '#D9A07A', camisa: '#4F86C6', calca: '#3A3F4B', cabelo: '#2A1A12', hair: 'topete', sapato: '#5A3A22'};
const TAVINHO_RICO: FiguranteLook = {...TAVINHO_CASUAL, camisa: '#F7F7F2', calca: '#1F2A44', social: true, relogio: true, oculosEscuros: true, sapato: '#111'};
const GARCOM: FiguranteLook = {pele: '#8D5A3B', camisa: '#F7F7F2', calca: '#151515', cabelo: '#161616', hair: 'curto', social: true, gravataBorboleta: '#151515'};
const TURMA: FiguranteLook[] = [
  {...ELENCO.clienteSacolas, camisa: '#7952B3'},
  {pele: '#F2C9A0', camisa: '#E8A33A', calca: '#2C3E50', cabelo: '#B8860B', hair: 'cacheado'},
  {pele: '#C98B5E', camisa: '#168A55', calca: '#3A4A63', cabelo: '#2A1A12', hair: 'rabo'},
  {pele: '#F5D7B8', camisa: '#E85D75', calca: '#24324A', cabelo: '#5A3A22', hair: 'curto', oculos: true},
];

const Tavinho: React.FC<{t: number; x: number; y: number; s?: number; rico: boolean; expression: ZeExpression; pose?: ZePose; facing?: 1 | -1; held?: {left?: React.ReactNode; right?: React.ReactNode}; heldSize?: {left?: number; right?: number}; animation?: 'idle' | 'shake' | 'jump' | 'none'; armOverride?: Parameters<typeof Figurante>[0]['armOverride']}> = ({t, x, y, s = 1.05, rico, expression, pose = 'standing', facing = 1, held, heldSize, animation = 'idle', armOverride}) => (
  <Figurante look={rico ? TAVINHO_RICO : TAVINHO_CASUAL} positionX={x} positionY={y} scale={s} facing={facing} expression={expression} pose={pose} held={held} heldSize={heldSize} animation={animation} armOverride={armOverride} talking={mouth(t, 'tavinho')} seed={21} />
);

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
const Carimbo: React.FC<{x: number; y: number; txt: string; appear: number; rot?: number; color?: string}> = ({x, y, txt, appear, rot = -8, color = PALETTE.vermelho}) =>
  appear <= 0 ? null : (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${1.4 - 0.4 * appear})`} opacity={Math.min(1, appear * 2)}>
      <rect x={-txt.length * 17 - 20} y={-38} width={txt.length * 34 + 40} height={76} rx={12} fill="none" stroke={color} strokeWidth={8} />
      <text y={16} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={color}>{txt}</text>
    </g>
  );

// carro alugado (genérico, conversível vermelho)
const Carro: React.FC<{t: number; s?: number; faroisOn?: number}> = ({t, s = 1, faroisOn = 1}) => (
  <g transform={`scale(${s})`}>
    {faroisOn > 0 ? <path d="M360,-60 L760,-150 L760,40 Z" fill="#FFF1B8" opacity={0.35 * faroisOn} /> : null}
    <path d="M-380,-40 Q-370,-120 -240,-130 L-120,-200 Q-20,-240 120,-200 L260,-130 Q370,-120 380,-40 L380,40 L-380,40 Z" fill="#D62828" stroke={K} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-110,-190 L-40,-188 L-30,-132 L-200,-132 Z M10,-188 L110,-190 L230,-132 L20,-132 Z" fill="#BFE3F5" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-380,-20 L380,-20" stroke="#A01C1C" strokeWidth={8} />
    <ellipse cx={360} cy={-60} rx={22} ry={14} fill="#FFF1B8" stroke={K} strokeWidth={4} />
    {[-230, 230].map((x) => (
      <g key={x} transform={`translate(${x},40) rotate(${t * 400})`}>
        <circle r={62} fill="#1B1B1B" stroke={K} strokeWidth={6} />
        <circle r={30} fill="#C9C9C9" stroke={K} strokeWidth={4} />
        <path d="M-26,0 L26,0 M0,-26 L0,26" stroke={K} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// bolhas de curtida / coração / comentário subindo
const Bolhas: React.FC<{t: number; t0: number; x: number; y: number}> = ({t, t0, x, y}) => (
  <g>
    {Array.from({length: 14}).map((_, i) => {
      const st = t0 + i * 0.32;
      const k = (t - st) / 2.2;
      if (k <= 0 || k >= 1) return null;
      const dx = Math.sin(i * 2.3) * 220;
      const icon = i % 3;
      return (
        <g key={i} transform={`translate(${x + dx + Math.sin(k * 8 + i) * 20},${y - k * 700}) scale(${0.6 + 0.4 * Math.min(1, k * 4)})`} opacity={k < 0.8 ? 1 : (1 - k) * 5}>
          <circle r={44} fill={icon === 0 ? PALETTE.vermelho : icon === 1 ? '#2C67A3' : PALETTE.verde} stroke={K} strokeWidth={5} />
          {icon === 0 ? <path d="M0,18 C-30,-4 -26,-26 -12,-26 C-4,-26 0,-18 0,-14 C0,-18 4,-26 12,-26 C26,-26 30,-4 0,18 Z" fill={PALETTE.branco} /> : icon === 1 ? <path d="M-16,8 L-16,-6 L-4,-24 Q2,-30 6,-22 L4,-10 L18,-10 Q24,-10 22,-2 L18,14 L-16,14 Z" fill={PALETTE.branco} /> : <path d="M-22,-16 L22,-16 Q26,-16 26,-12 L26,8 Q26,12 22,12 L-4,12 L-16,22 L-14,12 L-22,12 Q-26,12 -26,8 L-26,-12 Q-26,-16 -22,-16 Z" fill={PALETTE.branco} />}
        </g>
      );
    })}
  </g>
);

// ======================= cenas =======================
const QY = QUITINETE.characterY;
const Quitinete: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const fim = t >= 46.0;
  const q = quitineteLayers({t, noite: fim});
  // S1/S2: convite; fala 1 → transformação "modo rico" (10,7–12,8)
  const spin = kk(t, 10.7, 11.5, Easing.inOut(Easing.cubic));
  const rico = !fim && t >= 11.1;
  let expr: ZeExpression = 'happy';
  let pose: ZePose = 'standing';
  if (!fim) {
    if (t < 2.1) { expr = 'surprised'; pose = 'holding_phone'; }
    else if (t < 6.0) { expr = 'excited'; pose = 'holding_phone'; }
    else if (t < 10.4) { expr = t < 8.3 ? 'thinking' : 'determined'; pose = 'thinking'; }
    else { expr = 'excited'; pose = t < 11.5 ? 'standing' : 'celebrating'; }
  } else {
    if (t < 49.4) { expr = 'neutral'; pose = 'standing'; }
    else if (t < 50.8) { expr = 'scared'; pose = 'hands_on_head'; }
    else if (t < 53.0) { expr = 'confused'; pose = 'checking_pockets'; }
  }
  const tx = fim ? 1500 : t < 6.0 ? 1520 : 1700;
  const scaleX = rico || fim ? 1 : 1;
  const world: SceneLayer = {
    id: 'tavinho',
    node: (
      <g>
        <g transform={`translate(${tx},0) scale(${spin > 0 && spin < 1 ? Math.cos(spin * Math.PI * 4) : scaleX},1) translate(${-tx},0)`}>
          <Tavinho t={t} x={tx} y={QY} rico={rico} expression={expr} pose={pose} held={pose === 'holding_phone' ? {right: <Phone />} : undefined} animation={t >= 49.4 && t < 50.4 ? 'shake' : pose === 'celebrating' ? 'jump' : 'idle'} />
        </g>
        {spin > 0 && spin < 1 ? <g transform={`translate(${tx},${QY - 380})`}><SparkleBurst progress={spin} radius={420} /></g> : null}
        {/* a fatura cai do céu em câmera lenta */}
        {fim && t >= 48.6 ? (
          <g transform={`translate(${tx + 250 + Math.sin(t * 3) * 30 * (1 - kk(t, 49.4, 50.3))},${lerp(-200, QY - 330, kk(t, 48.6, 50.3, Easing.out(Easing.quad)))}) rotate(${Math.sin(t * 4) * 12 * (1 - kk(t, 49.4, 50.3))}) scale(1.3)`}>
            <Bill title="FATURA" width={260} rotation={0} />
          </g>
        ) : null}
      </g>
    ),
  };
  const cam: CameraState = fim ? {x: 1450, y: 1150, zoom: lerp(1.0, 1.15, kk(t, 46, 53, Easing.linear))} : t < 6.0 ? {x: 1700, y: 1180, zoom: 1.15} : {x: 1650, y: 1120, zoom: lerp(1.35, 0.95, kk(t, 6.0, 8.0))};
  const ov = (
    <g>
      {!fim && t < 6.0 ? (
        <g transform={`translate(${cx + 230},520) scale(${0.5 * pop(t, 1.0)}) rotate(4)`}>
          <PhoneCloseUp>
            <rect x={-300} y={-570} width={600} height={1140} fill="#FFF4DF" />
            <Txt y={-380} size={48}>Convite 🎉</Txt>
            <Txt y={-240} size={64} color={PALETTE.vermelho}>Reencontro</Txt>
            <Txt y={-160} size={64} color={PALETTE.vermelho}>da turma</Txt>
            <Txt y={-40} size={46}>da escola</Txt>
            <g opacity={kk(t, 4.4, 4.7)}><Card x={0} y={140} w={420} h={140} appear={1} color={PALETTE.amarelo}><Txt y={18} size={60}>10 anos!</Txt></Card></g>
          </PhoneCloseUp>
        </g>
      ) : null}
      {!fim && t >= 8.2 && t < 10.5 ? <g transform={`translate(${cx},330)`}><Badge text="Ninguém vai saber…" tone="atencao" appear={kk(t, 8.3, 8.6)} size={56} /></g> : null}
      {!fim && t >= 11.3 ? <g transform={`translate(${cx},300)`}><Badge text="MODO RICO: ATIVADO" tone="atencao" appear={kk(t, 11.4, 11.7)} size={60} /></g> : null}
      {fim && t >= 50.8 && t < 53.0 ? <g transform={`translate(${cx},330)`}><Badge text="Uma semana depois…" tone="neutro" appear={kk(t, 46.1, 46.4)} size={50} /></g> : null}
      {fim && t >= 46.0 && t < 50.8 ? <g transform={`translate(${cx},330)`}><Badge text="Uma semana depois…" tone="neutro" appear={kk(t, 46.1, 46.4)} size={50} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...q.background, world, ...q.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// S3: as compras (carimbos) + o carro alugado chegando na rua do bairro à noite
const Compras: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const rua = ruaBairroLayers({t, lights: 1});
  const carK = kk(t, 17.6, 19.0, Easing.out(Easing.cubic));
  const carX = lerp(4200, 3150, carK);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(${carX},${RUA.characterY - 20})`}><Carro t={t * (1 - carK)} s={0.95} faroisOn={1} /></g>
        <Tavinho t={t} x={2550} y={RUA.characterY} rico expression={t < 17.6 ? 'confident' : 'excited'} pose={t < 15.7 ? 'hands_on_hips' : t < 17.6 ? 'standing' : 'presenting'} facing={1} />
      </g>
    ),
  };
  const ov = (
    <g>
      <Carimbo x={cx - 200} y={250} txt="NO CARTÃO" appear={kk(t, 14.9, 15.15)} rot={-10} />
      <Carimbo x={cx + 170} y={380} txt="PARCELADO" appear={kk(t, 16.8, 17.05)} rot={6} />
      <Carimbo x={cx - 40} y={510} txt="ALUGADO ATÉ 00h" appear={kk(t, 17.8, 18.05)} rot={-4} color="#5B1F7A" />
    </g>
  );
  const cam: CameraState = {x: lerp(2650, 2850, kk(t, 17.4, 19.6)), y: 1220, zoom: 0.95};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...rua.background, world, ...rua.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// S4–S6: restaurante (prato caro, sobremesa, fotos, a maquininha e a fala do garçom)
const RY = RESTAURANTE.characterY;
const Restaurante: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const r = restauranteLayers({t});
  const garcom = t >= 33.0;
  const naoPassou = t >= 35.3;
  const fotos = t >= 25.5 && t < 33.0;
  const flash = fotos ? Math.max(0, 1 - ((t - 25.6) % 0.9) / 0.18) * (Math.floor((t - 25.6) / 0.9) % 2 === 0 ? 1 : 0.6) : 0;
  const tavE: ZeExpression = naoPassou ? 'scared' : garcom ? 'worried' : t < 21.0 ? 'confident' : fotos ? 'laughing' : 'excited';
  const tavP: ZePose = naoPassou ? 'hands_on_head' : t >= 23.5 && t < 25.5 ? 'presenting' : fotos ? 'celebrating' : 'standing';
  const turmaE: ZeExpression = naoPassou ? 'surprised' : fotos ? 'laughing' : 'happy';
  const world: SceneLayer = {
    id: 'mesa',
    node: (
      <g>
        {TURMA.map((look, i) => {
          const x = [1050, 1350, 2050, 2350][i];
          return <Figurante key={i} look={look} positionX={x} positionY={RY - 40} scale={0.98} facing={i < 2 ? 1 : -1} expression={turmaE} pose={fotos && i % 2 === 0 ? 'holding_phone' : 'standing'} held={fotos && i % 2 === 0 ? {right: <Phone />} : undefined} seed={30 + i} />;
        })}
        <Tavinho t={t} x={1700} y={RY - 30} rico expression={tavE} pose={tavP} animation={fotos ? 'jump' : naoPassou ? 'shake' : 'idle'} />
        {garcom ? <Figurante look={GARCOM} positionX={lerp(3300, 2480, kk(t, 33.0, 33.9))} positionY={RY} scale={1.02} facing={-1} expression={naoPassou ? 'worried' : 'neutral'} pose="holding_phone" held={{right: <CardMachine width={110} screen="CARTÃO" ok={0} />}} heldSize={{right: 110}} talking={mouth(t, 'garcom')} seed={40} /> : null}
        <MesaRestaurante t={t} pratos={kk(t, 21.0, 21.5)} sobremesa={kk(t, 23.9, 24.6)} />
      </g>
    ),
  };
  const cam: CameraState = garcom ? {x: lerp(1750, 2080, kk(t, 33.2, 34.4)), y: lerp(1080, 1120, kk(t, 33.2, 34.4)), zoom: lerp(0.78, 1.0, kk(t, 33.2, 34.4))} : {x: 1750, y: 1080, zoom: 0.78};
  const ov = (
    <g>
      {t >= 21.0 && t < 23.4 ? <g transform={`translate(${cx},320)`}><Badge text="O prato mais caro do cardápio" tone="atencao" appear={kk(t, 21.1, 21.4)} size={50} /></g> : null}
      {t >= 23.9 && t < 25.5 ? <g transform={`translate(${cx},320)`}><Badge text="Sobremesa pra mesa inteira!" tone="atencao" appear={kk(t, 24.0, 24.3)} size={50} /></g> : null}
      {fotos ? <Bolhas t={t} t0={27.6} x={cx} y={height * 0.55} /> : null}
      {t >= 31.1 && t < 33.0 ? <g transform={`translate(${cx},320)`}><Badge text="O rico da turma ✨" tone="atencao" appear={kk(t, 31.2, 31.5)} size={56} /></g> : null}
      {/* close na maquininha: NÃO AUTORIZADO */}
      {naoPassou ? (
        <g transform={`translate(${cx},560) scale(${2.4 * pop(t, 35.4)})`}>
          <rect x={-60} y={-100} width={120} height={200} rx={18} fill="#3A4A63" stroke={K} strokeWidth={5} />
          <rect x={-48} y={-86} width={96} height={64} rx={6} fill={Math.sin(t * 14) > 0 ? PALETTE.vermelho : '#7A1010'} stroke={K} strokeWidth={3} />
          <text y={-60} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={13} fill={PALETTE.branco}>NÃO</text>
          <text y={-42} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={13} fill={PALETTE.branco}>AUTORIZADO</text>
          {Array.from({length: 9}).map((_, i) => <rect key={i} x={-38 + (i % 3) * 28} y={-6 + Math.floor(i / 3) * 28} width={20} height={18} rx={4} fill="#E6EEF7" stroke={K} strokeWidth={2} />)}
        </g>
      ) : null}
      {flash > 0 ? <rect x={0} y={0} width={width} height={height} fill={PALETTE.branco} opacity={flash * 0.55} /> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...r.background, world, ...r.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// S7: três cartões → meia-noite: o carro some → ponto de ônibus
const VoltaDeOnibus: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const rua = ruaBairroLayers({t, lights: 1});
  const leque = t < 41.8;
  const carGone = kk(t, 45.2, 45.8);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {!leque && carGone < 1 ? <g transform={`translate(2900,${RUA.characterY - 20}) scale(${1 - carGone})`} opacity={1 - carGone}><Carro t={0} s={0.95} faroisOn={0} /></g> : null}
        {!leque && carGone > 0 && carGone < 1 ? <g transform={`translate(2900,${RUA.characterY - 160})`}><SparkleBurst progress={carGone} radius={360} /></g> : null}
        {!leque ? <Tavinho t={t} x={2250} y={RUA.characterY} rico expression={t < 45.2 ? 'disappointed' : 'surprised'} pose="standing" /> : null}
      </g>
    ),
  };
  const ov = (
    <g>
      {leque ? (
        <g transform={`translate(${cx},700)`}>
          {[0, 1, 2].map((i) => {
            const a = pop(t, 39.9 + i * 0.35);
            return a > 0 ? <g key={i} transform={`translate(${(i - 1) * 230},${Math.abs(i - 1) * 40 - 80}) rotate(${(i - 1) * 14 * a}) scale(${1.25 * a})`}><CreditCard width={240} color={['#2C67A3', '#7952B3', '#168A55'][i]} label={['CARTÃO 1', 'CARTÃO 2', 'CARTÃO 3'][i]} /></g> : null;
          })}
          <g transform="translate(0,340)"><Badge text="Dividido em 3 cartões" tone="alerta" appear={kk(t, 41.0, 41.3)} size={52} /></g>
        </g>
      ) : null}
      {!leque && t >= 44.4 ? (
        <Card x={cx} y={320} w={420} h={150} appear={pop(t, 44.5)} color="#1F2A44">
          <Txt y={30} size={96} color={t >= 45.2 && Math.sin(t * 12) > 0 ? PALETTE.vermelho : PALETTE.branco}>00:00</Txt>
        </Card>
      ) : null}
      {!leque && t >= 42.6 && t < 44.4 ? <g transform={`translate(${cx},320)`}><Badge text="Volta… de ônibus" tone="neutro" appear={kk(t, 42.7, 43.0)} size={54} /></g> : null}
    </g>
  );
  const cam: CameraState = {x: 2500, y: 1220, zoom: 0.95};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...rua.background, world, ...rua.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// S9–S10: a moral e o encerramento (quitinete de dia, o Tavinho de volta à camisa de sempre)
const Moral: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const q = quitineteLayers({t});
  const world: SceneLayer = {id: 't', node: <Tavinho t={t} x={1500} y={QY} rico={false} expression={t < 59.8 ? 'relieved' : 'happy'} pose={t < 59.8 ? 'standing' : 'thumbs_up'} />};
  const ov = (
    <g>
      <Card x={cx} y={380} w={900} h={360} appear={pop(t, 53.2)}>
        <Txt y={-110} size={44} color="#6B7A8C">Moral do causo</Txt>
        <Txt y={-20} size={70} color={PALETTE.vermelho}>Aparência</Txt>
        <Txt y={66} size={70} color={PALETTE.vermelho}>não paga boleto.</Txt>
        <Txt y={140} size={36} color={PALETTE.azulEscuro}>{t >= 56.4 ? 'O aplauso dura uma noite. A fatura, o mês.' : ''}</Txt>
      </Card>
      {t >= 59.8 ? <g transform={`translate(${cx},700)`}><Badge text="E você, já gastou pra parecer?" tone="atencao" appear={kk(t, 59.9, 60.2)} size={50} /></g> : null}
      {t >= 61.6 ? <g transform={`translate(${cx},810)`}><Badge text="Causos do Dinheiro" tone="neutro" appear={kk(t, 61.7, 62.0)} size={46} /></g> : null}
      {t >= 59.8 ? <g transform={`translate(${cx},1100)`}><Confetti progress={kk(t, 59.8, 61.8, Easing.linear)} count={20} spread={420} /></g> : null}
    </g>
  );
  return <SceneView camera={{x: 1600, y: 1150, zoom: 1.05}} base={{x: 1600, y: 1150}} layers={[...q.background, world, ...q.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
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
      <div style={{display: 'inline-block', background: '#1F2A44', border: `${OUTLINE.objeto}px solid ${K}`, borderRadius: 34, padding: '14px 34px'}}>
        <div style={{fontFamily: T, fontWeight: 800, fontSize: 34, color: PALETTE.amarelo, letterSpacing: 2}}>{d.quem}</div>
        <div style={{fontFamily: T, fontWeight: 800, fontSize: 68, color: '#7FE3FF', lineHeight: 1.05}}>“{d.txt}”</div>
      </div>
    </div>
  );
};

const SCENES: {from: number; to: number; node: (o: number) => React.ReactNode}[] = [
  {from: 0, to: 13.2, node: (o) => <Quitinete offset={o} />},
  {from: 13.2, to: 19.95, node: (o) => <Compras offset={o} />},
  {from: 19.95, to: 38.6, node: (o) => <Restaurante offset={o} />},
  {from: 38.6, to: 46.0, node: (o) => <VoltaDeOnibus offset={o} />},
  {from: 46.0, to: 53.1, node: (o) => <Quitinete offset={o} />},
  {from: 53.1, to: END_CARD_AT, node: (o) => <Moral offset={o} />},
];

const NARR = timeline.narration as {from: number; to: number; at: number}[];

export const CAUSOS001: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      {NARR.map((s, i) => (
        <Sequence key={`n${i}`} from={F(s.at)} durationInFrames={F(s.to - s.from) + 1} layout="none">
          <Audio src={staticFile('episodes/CAUSOS001/CAUSOS001_narracao_v01.mp3')} trimBefore={F(s.from)} trimAfter={F(s.to)} />
        </Sequence>
      ))}
      {FALAS.map((f) => (
        <Sequence key={f.name} from={F(f.at)} durationInFrames={F(f.dur) + 2} layout="none">
          <Audio src={staticFile(`episodes/CAUSOS001/CAUSOS001_${f.name}.mp3`)} />
        </Sequence>
      ))}
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 64,4 · "compartilha" 64,9 · "segue" 66,4 */}
      <Sequence from={endAt} durationInFrames={CAUSOS001_FRAMES - endAt}><EndCard pressAt={[F(64.4) - endAt, F(64.9) - endAt, F(66.4) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={CAUSOS001_TOKENS} /></Sequence> : null}
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><FalaCaption /></Sequence> : null}
      {/* efeitos (D20: até −18 dB sob a voz) */}
      <SoundCue sfx="notification" at={F(1.0)} db={-18} />
      <SoundCue sfx="whoosh" at={F(10.7)} db={-16} />
      <SoundCue sfx="pop" at={F(11.4)} db={-16} />
      <SoundCue sfx="stamp" at={F(14.9)} db={-18} />
      <SoundCue sfx="stamp" at={F(16.8)} db={-18} />
      <SoundCue sfx="stamp" at={F(17.8)} db={-18} />
      <SoundCue sfx="whoosh" at={F(17.6)} db={-18} />
      <SoundCue sfx="pop" at={F(21.1)} db={-18} />
      <SoundCue sfx="cashRegister" at={F(24.0)} db={-18} />
      <SoundCue sfx="notification" at={F(27.8)} db={-18} />
      <SoundCue sfx="pop" at={F(28.6)} db={-18} />
      <SoundCue sfx="pop" at={F(29.3)} db={-18} />
      <SoundCue sfx="boing" at={F(35.0)} db={-16} />
      <SoundCue sfx="tick" at={F(39.9)} db={-18} />
      <SoundCue sfx="tick" at={F(40.25)} db={-18} />
      <SoundCue sfx="tick" at={F(40.6)} db={-18} />
      <SoundCue sfx="whoosh" at={F(45.2)} db={-18} />
      <SoundCue sfx="whoosh" at={F(48.6)} db={-18} />
      <SoundCue sfx="stamp" at={F(50.3)} db={-16} />
      <SoundCue sfx="pop" at={F(53.2)} db={-18} />
    </AbsoluteFill>
  );
};
