// HISTORIA02 — "Tulipas, 1720 e 1929: as bolhas que quebraram até gente rica" (Causos: Dinheiro na História).
// Horizontal 16:9, ~5:18. Narração (voz EXCLUSIVA) em 4 trechos + 3 FALAS (D13): Pieter = "Paul – Australian Professional
// Presenter"; Lorde Ashby = "Rafe – Deep, Intimate, Magnetic"; Joe = "Jack John – Conversational and Upbeat".
// Fontes (D15): Anne Goldgar, Tulipmania (2007); Peter Garber, Famous First Bubbles (2000); South Sea Company 1720
// (~£128 → ~£1.000 → ~£150); Dow Jones 1929–1932 (−89%), recuperação em nov/1954. Newton aparece SÓ de costas (sem rosto).
// Personagens fictícios. Sem marcas atuais. Montado a 30 qps e entregue a 60 qps (D25: HISTORIA02S60 + render-60.sh).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {holandaLayers, HOLANDA, QuadroPrecos} from '../../backgrounds/holanda_1637/Holanda1637';
import {londresLayers, LONDRES, LousaAcoes} from '../../backgrounds/londres_1720/Londres1720';
import {novaYorkLayers, NOVA_YORK} from '../../backgrounds/nova_york_1929/NovaYork1929';
import {varandaLayers, VARANDA} from '../../backgrounds/varanda/Varanda';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {BolhaSabao, BulboCasa, MontanhaRussa} from '../../props/Bolhas';
import {BolaDeNeve} from '../../props/HistoriaReal';
import {Badge, SourceNote} from '../../graphics/Financial';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import {PIETER, LORDE_ASHBY, NewtonCostas, JOE} from '../tests/Historia02Teste';
import rawWords from '../../../episodes/HISTORIA02/HISTORIA02_words.json';
import timeline from '../../../episodes/HISTORIA02/timeline.json';

const FPS = 30;
const F = (s: number) => Math.round(s * FPS);
const END_CARD_AT = 310.0;
export const HISTORIA02_FRAMES = F(317.6);

type Fala = {name: string; at: number; dur: number; env: number[]};
type Narr = {from: number; to: number; at: number};
const FALAS = timeline.falas as Fala[];
const NARR = timeline.narration as Narr[];
const toVideo = (t: number) => {
  const s = NARR.find((n) => t >= n.from - 0.001 && t < n.to + 0.001) ?? NARR[NARR.length - 1];
  return t - s.from + s.at;
};
const WORDS: WordStamp[] = (rawWords as WordStamp[]).map((w) => ({...w, start: toVideo(w.start), end: toVideo(w.end)}));
export const HISTORIA02_TOKENS = buildCaptionTokens(WORDS, {
  corrections: {caos: 'causo:', harlem: 'Haarlem,', raiz: 'Raiz,', causos: 'Causos:', varia: 'valia'},
  keywords: ['bolhas', 'bolha?', 'subindo,', 'Holanda,', 'tulipa.', 'casa', 'Amsterdã.', 'ninguém', 'despencaram.', 'lenda', 'Londres,', 'mil.', 'Newton.', 'topo.', '150', 'fortuna.', 'York,', 'emprestado.', 'engraxates', 'cair.', 'neve,', '90%.', '1954.', 'depressão.', 'sinal,', 'diferente.', 'emprestado', 'fora.', 'emergência.', 'sobe.', 'euforia', 'cautela'],
});

const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const K = PALETTE.preto;

const FALA_TXT: Record<string, {quem: string; txt: string}> = {
  fala1_pieter: {quem: 'PIETER · HOLANDA, 1637', txt: 'Essa tulipa vale uma casa inteira!'},
  fala2_lorde_ashby: {quem: 'LORDE ASHBY · LONDRES, 1720', txt: 'Dessa vez é diferente, meu caro!'},
  fala3_joe: {quem: 'JOE · NOVA YORK, 1929', txt: 'Compra essa, doutor! Só sobe!'},
};
const mouth = (t: number, who: string) => {
  for (const f of FALAS) {
    if (!f.name.includes(who)) continue;
    const i = Math.floor((t - f.at) * FPS);
    if (i >= 0 && i < f.env.length) return f.env[i];
  }
  return 0;
};
const vaiVolta = (t: number, a: number, b: number, v: number, fase = 0) => {
  const L = b - a, d = (t * v + fase * L) % (2 * L);
  const ida = d < L;
  return {x: ida ? a + d : b - (d - L), facing: (ida ? 1 : -1) as 1 | -1, dist: t * v};
};

// ---- elenco de apoio (figurantes de época, sem fala) ----
const BURGUESA: FiguranteLook = {pele: '#F5D7B8', camisa: '#7A2E3A', calca: '#2B2B2E', saia: true, cabelo: '#5A3A22', hair: 'coque', avental: '#F3E7CC', sapato: '#2B1B12'};
const BURGUES: FiguranteLook = {pele: '#E3B58C', camisa: '#1E1E22', calca: '#1E1E22', cabelo: '#3B2A1E', hair: 'curto', chapeuAba: '#3B2A1E', social: true, sapato: '#111'};
const MOCO: FiguranteLook = {pele: '#D9A57C', camisa: '#6E8B3D', calca: '#5A3A22', cabelo: '#2A1A12', hair: 'topete', sapato: '#2B1B12'};
const LONDRINO: FiguranteLook = {pele: '#E3B58C', camisa: '#2B3A67', calca: '#3A2A1E', cabelo: '#EDEDED', hair: 'curto', peruca: '#F4F4F2', tricornio: '#3B2A20', social: true, sapato: '#111'};
const DAMA: FiguranteLook = {pele: '#F5D7B8', camisa: '#4E8C6E', calca: '#4E8C6E', saia: true, cabelo: '#C98A4B', hair: 'coque', sapato: '#2B1B12'};
const EXECUTIVO: FiguranteLook = {pele: '#F2C9A0', camisa: '#2B2B33', calca: '#2B2B33', cabelo: '#3B2A1E', hair: 'curto', chapeuAba: '#3B3B44', social: true, gravataBorboleta: '#7A2E3A', sapato: '#111'};
const MOCA20: FiguranteLook = {pele: '#E3B58C', camisa: '#2E8B8B', calca: '#2E8B8B', saia: true, cabelo: '#1E1512', hair: 'curto', brincos: '#E9C46A', sapato: '#7A2E3A'};
const SENHOR20: FiguranteLook = {pele: '#C98B5E', camisa: '#6E5A3A', calca: '#3A3A2A', cabelo: '#BDBDBD', hair: 'careca', chapeuAba: '#4A3B2A', bigode: '#BDBDBD', social: true, sapato: '#111'};

const Tulipa: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M0,40 L0,-60" stroke="#2E8B57" strokeWidth={10} />
    <path d="M0,0 Q30,-10 36,-40" fill="none" stroke="#2E8B57" strokeWidth={10} />
    <path d="M-34,-60 Q-40,-110 -14,-100 L0,-130 L14,-100 Q40,-110 34,-60 Q0,-40 -34,-60 Z" fill="#E63946" stroke={K} strokeWidth={6} />
    <path d="M-10,-104 L-6,-60 M10,-104 L6,-60" stroke="#FFFFFF" strokeWidth={6} />
  </g>
);

/** cartão branco com título e linhas (tela) */
const Cartao: React.FC<{x: number; y: number; w: number; h: number; k: number; children: React.ReactNode; rot?: number}> = ({x, y, w, h, k, children, rot = 0}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={26} fill="#3A2A22" opacity={0.15} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
      {children}
    </g>
  );
const Tx: React.FC<{y?: number; x?: number; size: number; color?: string; anchor?: 'middle' | 'start' | 'end'; font?: string; children: React.ReactNode; op?: number}> = ({y = 0, x = 0, size, color = PALETTE.azulEscuro, anchor = 'middle', font = T, children, op = 1}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={font} fontWeight={800} fontSize={size} fill={color} opacity={op}>{children}</text>
);
const Fundo: React.FC<{cor?: string}> = ({cor = '#FFF4E0'}) => {
  const {width, height} = useVideoConfig();
  return (
    <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
      <defs>
        <radialGradient id="h2-fundo" cx="50%" cy="40%" r="75%"><stop offset="0%" stopColor="#FFFBF2" /><stop offset="100%" stopColor={cor} /></radialGradient>
      </defs>
      <rect width={width} height={height} fill="url(#h2-fundo)" />
      {Array.from({length: 14}).map((_, i) => <circle key={i} cx={(i * 263) % width} cy={(i * 157) % height} r={40 + (i % 4) * 22} fill="#BFE3F5" opacity={0.18} />)}
    </svg>
  );
};

// ================= ABERTURA (0 → 26,9): flor × casa, papel virando pó, 3 épocas, a bolha =================
const Abertura: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const balanca = pop(t, 0.3);
  const papel = kk(t, 3.6, 4.0);
  const po = kk(t, 7.2, 9.2, Easing.in(Easing.quad));
  const epocas = [{a: 10.0, txt: '1637'}, {a: 10.8, txt: '1720'}, {a: 11.6, txt: '1929'}];
  const bolha = kk(t, 16.2, 19.5);
  const estoura = kk(t, 26.1, 26.85, Easing.linear);
  return (
    <AbsoluteFill>
      <Fundo />
      <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
        {t < 9.6 ? (
          <g>
            {/* balança: tulipa × casa (empatadas) */}
            <g transform={`translate(${cx - 360},${560}) scale(${balanca})`} opacity={1 - kk(t, 9.2, 9.6)}>
              <path d="M0,260 L0,-60 M-120,260 L120,260" stroke="#6B4226" strokeWidth={18} strokeLinecap="round" />
              <path d={`M-260,-60 L260,-60`} stroke="#6B4226" strokeWidth={14} strokeLinecap="round" />
              <circle cy={-60} r={18} fill={PALETTE.amarelo} stroke={K} strokeWidth={5} />
              {[-1, 1].map((d) => (
                <g key={d} transform={`translate(${d * 230},-60)`}>
                  <path d="M0,0 L-80,110 M0,0 L80,110" stroke="#6B4226" strokeWidth={5} />
                  <path d="M-110,110 Q0,150 110,110 Z" fill="#C9935A" stroke={K} strokeWidth={6} />
                </g>
              ))}
              <g transform="translate(-230,90)"><Tulipa s={1.1} /></g>
              <g transform="translate(230,90)">
                <path d="M-70,0 L-70,-80 L0,-130 L70,-80 L70,0 Z" fill="#E9B872" stroke={K} strokeWidth={6} strokeLinejoin="round" />
                <path d="M-84,-74 L0,-140 L84,-74" fill="none" stroke="#B5482B" strokeWidth={14} strokeLinejoin="round" />
                <rect x={-18} y={-50} width={36} height={50} fill="#6B4226" stroke={K} strokeWidth={4} />
              </g>
              <text y={340} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={K}>1 flor = 1 casa?!</text>
            </g>
            {/* papel de ação virando pó */}
            {papel > 0 ? (
              <g transform={`translate(${cx + 400},${520}) rotate(-6) scale(${papel})`} opacity={1 - po}>
                <rect x={-200} y={-140} width={400} height={280} rx={8} fill="#F7EFD9" stroke={K} strokeWidth={7} />
                <rect x={-180} y={-120} width={360} height={240} rx={4} fill="none" stroke="#B38B4A" strokeWidth={4} strokeDasharray="10 6" />
                <Tx y={-60} size={46} color="#7A5A2E">AÇÃO</Tx>
                <Tx y={10} size={30} color="#7A5A2E">Companhia de Lucro Certo</Tx>
                <Tx y={80} size={56} color={PALETTE.vermelho} font={N}>{po > 0.2 ? '£ 0' : '£ 1.000'}</Tx>
              </g>
            ) : null}
            {po > 0 ? Array.from({length: 26}).map((_, i) => (
              <circle key={i} cx={cx + 400 + ((i * 53) % 380) - 190 + po * ((i % 5) - 2) * 60} cy={520 + ((i * 37) % 260) - 130 + po * 260} r={6 + (i % 3) * 3} fill="#C9B48F" opacity={po * (1 - kk(t, 8.6, 9.4))} />
            )) : null}
          </g>
        ) : null}
        {/* as 3 épocas */}
        {t >= 9.8 && t < 16.2 ? epocas.map((e, i) => (
          <g key={e.txt} transform={`translate(${cx + (i - 1) * 470},${470}) scale(${pop(t, e.a)})`}>
            <circle r={150} fill={['#E63946', '#3A86FF', '#2E8B57'][i]} stroke={K} strokeWidth={9} />
            <Tx y={22} size={74} color="#FFFFFF" font={N}>{e.txt}</Tx>
            <Tx y={220} size={40} color={K}>{['Tulipas', 'Mares do Sul', 'Bolsa'][i]}</Tx>
          </g>
        )) : null}
        {t >= 13.2 && t < 16.2 ? <g transform={`translate(${cx},${160})`}><Badge text="gente que parecia muito esperta" tone="atencao" appear={pop(t, 13.3)} size={46} /></g> : null}
        {/* a bolha */}
        {t >= 16.2 ? (
          <g>
            <g transform={`translate(${cx},${430})`}><BolhaSabao cresce={bolha} estoura={estoura} t={t} r={430} /></g>
            {estoura < 0.2 ? (
              <g opacity={kk(t, 17.0, 17.4) * (1 - kk(t, 26.0, 26.2))}>
                <Tx x={cx} y={300} size={44} color="#6B7A8C">Causos: Dinheiro na História</Tx>
                <Tx x={cx} y={420} size={92} color={PALETTE.vermelho}>3 BOLHAS</Tx>
                <Tx x={cx} y={510} size={56} color={PALETTE.azulEscuro}>que enganaram o mundo</Tx>
              </g>
            ) : null}
            {t >= 22.0 && t < 26.1 ? <g transform={`translate(${cx},${830})`}><Badge text="e como reconhecer os sinais antes de estourar" tone="neutro" appear={pop(t, 22.1)} size={40} /></g> : null}
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

// ================= O QUE É UMA BOLHA (26,9 → 46,0): valor × preço; papel passando de mão em mão =================
const OQueE: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const W = 1180, H = 400, x0 = cx - W / 2, y0 = 600;
  const p = kk(t, 29.4, 41.8, Easing.linear);
  const cai = kk(t, 42.3, 45.4, Easing.in(Easing.quad));
  const n = 60;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    if (u > p + cai * 0.2) break;
    const subida = Math.pow(u / Math.max(0.01, 0.8), 2.2) * H * 0.95;
    let y = y0 - 40 - Math.min(H * 0.95, subida);
    if (u > 0.8) y = lerp(y0 - 40 - H * 0.95, y0 - 30, Math.min(1, (u - 0.8) / 0.2) * cai);
    pts.push(`${x0 + u * W},${y}`);
  }
  const maos = [0, 1, 2, 3];
  const papelX = (t * 0.9) % 4;
  return (
    <AbsoluteFill>
      <Fundo />
      <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
        <Tx x={cx} y={110} size={64} color={K} op={kk(t, 27.0, 27.4)}>O que é uma bolha?</Tx>
        <Cartao x={cx} y={y0 - H / 2 + 30} w={W + 140} h={H + 160} k={pop(t, 29.3)}>
          <g />
        </Cartao>
        {t >= 29.5 ? (
          <g>
            <path d={`M${x0},${y0 - 40} L${x0 + W},${y0 - 40}`} stroke={PALETTE.verde} strokeWidth={10} strokeDasharray="22 12" />
            <Tx x={x0 + W - 10} y={y0 - 4} size={30} color={PALETTE.verde} anchor="end">quanto vale de verdade</Tx>
            {pts.length > 1 ? <polyline points={pts.join(' ')} fill="none" stroke={PALETTE.vermelho} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /> : null}
            {p > 0.4 ? <Tx x={x0 + W * 0.55} y={y0 - H * 0.55} size={34} color={PALETTE.vermelho} op={kk(t, 33.8, 34.2)}>preço</Tx> : null}
          </g>
        ) : null}
        {/* "compram porque está subindo": papel passando de mão em mão */}
        {t >= 35.6 && t < 42.3 ? (
          <g transform={`translate(${cx - 360},${790}) scale(0.8)`} opacity={kk(t, 35.6, 36.0)}>
            {maos.map((i) => (
              <g key={i} transform={`translate(${i * 240},0)`}>
                <circle cy={-40} r={34} fill={['#F2CFAE', '#8D5A3B', '#E3B58C', '#C98B5E'][i]} stroke={K} strokeWidth={6} />
                <path d="M-46,40 Q-46,-6 0,-6 Q46,-6 46,40 Z" fill={['#3A86FF', '#E63946', '#F2C14E', '#2E8B57'][i]} stroke={K} strokeWidth={6} />
                {i < 3 ? <text x={120} y={-30} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={30} fill={PALETTE.verde}>+R$</text> : null}
              </g>
            ))}
            <g transform={`translate(${papelX * 240},${-110}) rotate(${Math.sin(t * 6) * 8})`}>
              <rect x={-36} y={-24} width={72} height={48} fill="#F7EFD9" stroke={K} strokeWidth={4} />
            </g>
          </g>
        ) : null}
        {t >= 42.3 ? (
          <g transform={`translate(${cx},${770})`}>
            <Badge text="…até não aparecer mais ninguém" tone="alerta" appear={pop(t, 42.4)} size={42} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

// ================= HOLANDA 1637 (46,3 → 107,2) =================
const HY = HOLANDA.characterY;
const Holanda: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = holandaLayers({t});
  const subida = kk(t, 65.2, 73.6, Easing.linear);
  const crash = kk(t, 89.5, 90.2);
  const leilao = t >= 82.0 && t < 89.5;
  const m1 = vaiVolta(t, 500, 900, 80, 0.2);
  const m2 = vaiVolta(t, 2450, 2800, 70, 0.6);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(${HOLANDA.quadro.x},${HOLANDA.quadro.y + 260})`}><QuadroPrecos subida={t < 65.2 ? 0 : subida} crash={crash} s={0.9} /></g>
        {!leilao && t < 89.5 ? (
          <g>
            <Figurante look={BURGUESA} positionX={m1.x} positionY={HY - 150} scale={0.6} facing={m1.facing} expression="happy" pose="standing" animation="walk" walkDistance={m1.dist / 0.6} seed={111} />
            <Figurante look={BURGUES} positionX={m2.x} positionY={HY - 150} scale={0.6} facing={m2.facing} expression={t > 60 ? 'excited' : 'neutral'} pose="standing" animation="walk" walkDistance={m2.dist / 0.6} seed={112} />
            <Figurante look={MOCO} positionX={1150} positionY={HY - 120} scale={0.66} expression="excited" pose={t > 62.9 ? 'celebrating' : 'standing'} seed={113} />
          </g>
        ) : null}
        <Figurante look={PIETER} positionX={1700} positionY={HY} scale={1} facing={1}
          expression={t >= 89.5 ? (t < 92.9 ? 'scared' : 'disappointed') : leilao ? 'worried' : 'excited'}
          pose={t >= 89.5 && t < 92.9 ? 'hands_on_head' : leilao ? 'standing' : 'presenting'}
          talking={mouth(t, 'pieter')}
          armOverride={t < 82.0 ? {right: {raise: 130, bend: 20, hand: 'hold'}} : undefined} held={t < 82.0 ? {right: <Tulipa s={1.3} />} : undefined} heldSize={{right: 60}} seed={110} />
      </g>
    ),
  };
  let cam: CameraState;
  if (t < 59.7) cam = {x: lerp(1500, 1750, kk(t, 46.3, 59.7, Easing.linear)), y: 1020, zoom: 0.56};
  else if (t < 74.0) cam = {x: lerp(1750, 2250, kk(t, 64.8, 66.0)), y: 1040, zoom: lerp(0.56, 0.62, kk(t, 64.8, 66.0))};
  else if (t < 77.2) cam = {x: 1760, y: lerp(1040, 1400, kk(t, 74.0, 74.4)), zoom: lerp(0.62, 0.95, kk(t, 74.0, 74.5))};
  else if (t < 92.9) cam = {x: 1850, y: 1000, zoom: 0.6};
  else cam = {x: 1850, y: 1000, zoom: lerp(0.6, 0.64, kk(t, 92.9, 107, Easing.linear))};
  const ov = (
    <g>
      {t < 50.4 ? <g transform={`translate(${cx},${110})`}><Badge text="1ª parada: Holanda, por volta de 1636" tone="atencao" appear={pop(t, 46.4)} size={50} /></g> : null}
      {t >= 55.0 && t < 60.0 ? <g transform={`translate(${cx - 520},${300})`}><Badge text="tulipas listradas: raras e desejadas" tone="neutro" appear={pop(t, 55.9)} size={36} /></g> : null}
      {t >= 60.1 && t < 65.2 ? (
        <g>
          <g transform={`translate(${cx - 360},${160})`}><Badge text="colecionadores" tone="neutro" appear={pop(t, 60.2)} size={40} /></g>
          {t >= 63.0 ? <g transform={`translate(${cx + 260},${160})`}><Badge text="depois… todo mundo" tone="atencao" appear={pop(t, 63.0)} size={40} /></g> : null}
        </g>
      ) : null}
      {t >= 66.6 && t < 74.0 ? <g transform={`translate(${cx - 420},${150})`}><Badge text="bulbos ainda enterrados · só no papel" tone="neutro" appear={pop(t, 67.2)} size={36} /></g> : null}
      {t >= 77.2 && t < 82.0 ? (
        <g>
          <rect x={0} y={0} width={width} height={1080} fill="#FFF4E0" opacity={0.6 * kk(t, 77.2, 77.6)} />
          <g transform={`translate(${cx},${760}) scale(0.8)`}><BulboCasa cresce={kk(t, 77.4, 80.0)} /></g>
          <g transform={`translate(${cx},${110})`}><Badge text="1 bulbo raro ≈ 1 casa em Amsterdã (relatos da época)" tone="atencao" appear={pop(t, 77.5)} size={38} /></g>
        </g>
      ) : null}
      {leilao ? (
        <g>
          <g transform={`translate(${cx},${110})`}><Badge text="fevereiro de 1637 · leilão em Haarlem" tone="neutro" appear={pop(t, 82.1)} size={46} /></g>
          {t >= 84.3 ? <g transform={`translate(${cx},${220})`}><Badge text="ninguém apareceu pra comprar" tone="alerta" appear={pop(t, 84.4)} size={46} /></g> : null}
        </g>
      ) : null}
      {t >= 89.5 && t < 92.9 ? <g transform={`translate(${cx},${120}) rotate(-4) scale(${1.6 - 0.6 * pop(t, 89.6)})`} opacity={kk(t, 89.6, 89.8)}><rect x={-330} y={-64} width={660} height={128} rx={18} fill={PALETTE.vermelho} stroke={K} strokeWidth={8} /><Tx y={26} size={72} color="#FFFFFF">DESPENCOU!</Tx></g> : null}
      {t >= 92.9 && t < 102.9 ? (
        <Cartao x={cx} y={300} w={980} h={330} k={pop(t, 93.0)}>
          <Tx y={-90} size={40} color="#6B7A8C">lenda × história</Tx>
          <Tx y={-10} size={50}>A história cresceu na lenda.</Tx>
          <Tx y={64} size={50} color={PALETTE.verde}>Pouca gente quebrou de verdade.</Tx>
          <Tx y={130} size={26} color="#8A8A90">historiadores: A. Goldgar, Tulipmania (2007)</Tx>
        </Cartao>
      ) : null}
      {t >= 103.0 ? <g transform={`translate(${cx},${200})`}><Badge text="sobe só porque está subindo → um dia para" tone="alerta" appear={pop(t, 103.1)} size={46} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ================= LONDRES 1720 (107,8 → 169,9) =================
const LY = LONDRES.characterY;
const Londres: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = londresLayers({t});
  const valor = t < 122.8 ? lerp(100, 128, kk(t, 119.5, 122.3)) : t < 152.8 ? lerp(128, 1000, kk(t, 122.9, 128.4, Easing.inOut(Easing.cubic))) : lerp(1000, 150, kk(t, 153.0, 156.5, Easing.in(Easing.quad)));
  const caiu = t >= 153.0;
  const newton = t >= 141.4;
  const m1 = vaiVolta(t, 300, 800, 90, 0.1);
  const m2 = vaiVolta(t, 2500, 2850, 80, 0.7);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(2950,${LY - 200})`}><LousaAcoes valor={valor} subindo={!caiu} s={0.85} /></g>
        <Figurante look={DAMA} positionX={m1.x} positionY={LY - 150} scale={0.6} facing={m1.facing} expression={caiu ? 'scared' : 'happy'} pose={caiu ? 'hands_on_head' : 'standing'} animation="walk" walkDistance={m1.dist / 0.6} seed={121} />
        <Figurante look={LONDRINO} positionX={m2.x} positionY={LY - 150} scale={0.6} facing={m2.facing} expression={caiu ? 'scared' : 'excited'} pose={caiu ? 'hands_on_head' : t > 128.9 ? 'celebrating' : 'standing'} animation="walk" walkDistance={m2.dist / 0.6} seed={123} />
        {newton ? <NewtonCostas x={2300} y={LY - 40} s={0.9} /> : null}
        <Figurante look={LORDE_ASHBY} positionX={1500} positionY={LY} scale={1} facing={1}
          expression={caiu ? 'scared' : t > 128.9 ? 'excited' : 'confident'} pose={caiu ? 'hands_on_head' : t > 128.9 ? 'celebrating' : 'presenting'}
          talking={mouth(t, 'lorde')} seed={120} />
      </g>
    ),
  };
  let cam: CameraState;
  if (t < 138.4) cam = {x: lerp(1700, 2150, kk(t, 107.8, 128.5, Easing.inOut(Easing.quad))), y: 1000, zoom: 0.56};
  else if (t < 141.3) cam = {x: 1560, y: lerp(1000, 1400, kk(t, 138.4, 138.8)), zoom: lerp(0.56, 0.95, kk(t, 138.4, 138.9))};
  else if (t < 158.9) cam = {x: lerp(1900, 2150, kk(t, 141.3, 142.5)), y: 1000, zoom: 0.58};
  else cam = {x: 2150, y: 1000, zoom: 0.58};
  const ov = (
    <g>
      {t < 111.6 ? <g transform={`translate(${cx},${110})`}><Badge text="2ª parada: Londres, 1720" tone="atencao" appear={pop(t, 107.9)} size={50} /></g> : null}
      {t >= 111.6 && t < 119.5 ? (
        <g>
          <g transform={`translate(${cx - 300},${130})`}><Badge text="promessa: lucros enormes" tone="progresso" appear={pop(t, 111.7)} size={40} /></g>
          {t >= 116.3 ? <g transform={`translate(${cx + 330},${230})`}><Badge text="na prática: quase nada" tone="alerta" appear={pop(t, 116.4)} size={40} /></g> : null}
        </g>
      ) : null}
      {t >= 128.9 && t < 138.4 ? (
        <g>
          <g transform={`translate(${cx - 420},${140})`}><Badge text="nobres" tone="neutro" appear={pop(t, 129.0)} size={40} /></g>
          <g transform={`translate(${cx - 110},${140})`}><Badge text="comerciantes" tone="neutro" appear={pop(t, 129.7)} size={40} /></g>
          <g transform={`translate(${cx + 250},${140})`}><Badge text="empregados" tone="neutro" appear={pop(t, 130.4)} size={40} /></g>
          {t >= 133.5 ? <g transform={`translate(${cx},${250})`}><Badge text="até companhias com promessas absurdas" tone="atencao" appear={pop(t, 133.6)} size={38} /></g> : null}
        </g>
      ) : null}
      {newton && t < 145.6 ? <g transform={`translate(${cx},${110})`}><Badge text="Isaac Newton (de costas: pessoa real, sem rosto)" tone="neutro" appear={pop(t, 143.2)} size={34} /></g> : null}
      {t >= 145.6 && t < 152.8 ? (
        <Cartao x={cx - 330} y={250} w={620} h={300} k={pop(t, 145.7)}>
          {[{at: 145.8, txt: '1. comprou cedo', c: PALETTE.azulEscuro}, {at: 147.2, txt: '2. vendeu com lucro ✓', c: PALETTE.verde}, {at: 149.2, txt: '3. voltou perto do topo', c: PALETTE.vermelho}].map((x, i) => (
            <Tx key={x.txt} x={-270} y={-70 + i * 80} size={44} color={x.c} anchor="start" op={kk(t, x.at, x.at + 0.3)}>{x.txt}</Tx>
          ))}
        </Cartao>
      ) : null}
      {t >= 153.0 && t < 158.9 ? <g transform={`translate(${cx - 300},${130})`}><Badge text="setembro de 1720" tone="alerta" appear={pop(t, 153.1)} size={44} /></g> : null}
      {t >= 157.3 && t < 158.9 ? <g transform={`translate(${cx - 300},${240})`}><Badge text="Newton perdeu uma fortuna" tone="alerta" appear={pop(t, 157.4)} size={44} /></g> : null}
      {t >= 158.9 ? (
        <Cartao x={cx - 280} y={300} w={980} h={380} k={pop(t, 159.0)}>
          <Tx y={-120} size={36} color="#6B7A8C">frase atribuída a Newton</Tx>
          <Tx y={-30} size={50}>“Consigo calcular o movimento</Tx>
          <Tx y={40} size={50}>dos astros, mas não a</Tx>
          <Tx y={110} size={50} color={PALETTE.vermelho}>loucura das pessoas.”</Tx>
          <Tx y={165} size={28} color="#8A8A90" op={kk(t, 166.1, 166.5)}>ninguém tem certeza se ele disse · a perda foi real</Tx>
        </Cartao>
      ) : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ================= NOVA YORK 1929 (170,4 → 238,2) =================
const NY = NOVA_YORK.characterY;
const NovaYork: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const crash = kk(t, 203.6, 204.6);
  const l = novaYorkLayers({t, crash});
  const panico = crash > 0.5;
  const v = panico ? 2.2 : 1;
  const fundo = [
    {look: EXECUTIVO, trecho: [560, 820], s: 0.44, seed: 141},
    {look: MOCA20, trecho: [1500, 1760], s: 0.44, seed: 142},
    {look: SENHOR20, trecho: [2900, 3150], s: 0.44, seed: 143},
  ];
  const engraxate = t >= 193.6 && t < 200.8;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {fundo.map((p, i) => {
          const m = vaiVolta(t * v, p.trecho[0], p.trecho[1], 70, i * 0.3);
          return <Figurante key={p.seed} look={p.look} positionX={m.x} positionY={NY - 290} scale={p.s} facing={m.facing} expression={panico ? 'scared' : 'happy'} pose={panico ? 'hands_on_head' : 'standing'} animation="walk" walkDistance={m.dist / p.s} seed={p.seed} />;
        })}
        <Figurante look={EXECUTIVO} positionX={1350} positionY={NY - 60} scale={0.8} expression={panico ? 'scared' : 'excited'} pose={panico ? 'hands_on_head' : 'celebrating'} seed={133} />
        <Figurante look={JOE} positionX={2250} positionY={NY} scale={1} facing={-1} expression={panico ? 'surprised' : 'excited'} pose={panico ? 'standing' : engraxate ? 'pointing' : 'presenting'} talking={mouth(t, 'joe')} seed={130} />
      </g>
    ),
  };
  let cam: CameraState;
  if (t < 193.6) cam = {x: lerp(1600, 1850, kk(t, 170.4, 193.6, Easing.linear)), y: 980, zoom: 0.55};
  else if (t < 200.8) cam = {x: lerp(1850, 2250, kk(t, 193.6, 194.4)), y: lerp(980, 1400, kk(t, 197.9, 198.3)), zoom: lerp(0.62, 0.95, kk(t, 197.9, 198.4))};
  else cam = {x: 1800, y: 980, zoom: 0.55};
  const bola = t >= 212.6 && t < 215.2;
  const grafico = t >= 215.2 && t < 231.4;
  const g = kk(t, 215.4, 222.0, Easing.linear);
  const ov = (
    <g>
      {t < 177.0 ? <g transform={`translate(${cx},${110})`}><Badge text="3ª parada: Nova York, anos 1920" tone="atencao" appear={pop(t, 170.5)} size={50} /></g> : null}
      {t >= 178.0 && t < 183.6 ? (
        <g>
          {['carros', 'rádios', 'eletricidade'].map((x, i) => <g key={x} transform={`translate(${cx - 380 + i * 360},${140})`}><Badge text={x} tone="neutro" appear={pop(t, 178.1 + i * 0.6)} size={42} /></g>)}
          {t >= 181.0 ? <g transform={`translate(${cx},${250})`}><Badge text="a bolsa parecia máquina de dinheiro" tone="progresso" appear={pop(t, 181.1)} size={40} /></g> : null}
        </g>
      ) : null}
      {t >= 183.8 && t < 193.6 ? (
        <Cartao x={cx} y={290} w={900} h={360} k={pop(t, 183.9)}>
          <Tx y={-120} size={40} color="#6B7A8C">comprando com dinheiro emprestado</Tx>
          <rect x={-380} y={-70} width={760} height={90} rx={14} fill="#E8E8EC" stroke={K} strokeWidth={5} />
          <rect x={-380} y={-70} width={760 * 0.25 * kk(t, 186.5, 187.0)} height={90} rx={14} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
          <rect x={-380 + 190} y={-70} width={570 * kk(t, 187.3, 188.3)} height={90} rx={14} fill={PALETTE.vermelho} stroke={K} strokeWidth={5} opacity={0.9} />
          <Tx x={-285} y={-12} size={30} color="#FFFFFF" op={kk(t, 186.6, 186.9)}>sua parte</Tx>
          <Tx x={95} y={-12} size={30} color="#FFFFFF" op={kk(t, 187.6, 188.0)}>emprestado pelo corretor</Tx>
          <Tx x={-200} y={90} size={40} color={PALETTE.verde} op={kk(t, 189.5, 189.8)}>subiu: ótimo</Tx>
          <Tx x={200} y={90} size={40} color={PALETTE.vermelho} op={kk(t, 191.2, 191.5)}>caiu: a dívida fica</Tx>
          <Tx y={150} size={24} color="#8A8A90">proporção ilustrativa</Tx>
        </Cartao>
      ) : null}
      {engraxate && t < 197.9 ? <g transform={`translate(${cx},${110})`}><Badge text="diz a lenda: até o engraxate dava dica" tone="neutro" appear={pop(t, 193.8)} size={42} /></g> : null}
      {t >= 200.8 && t < 212.6 ? (
        <g>
          <g transform={`translate(${cx},${110})`}><Badge text="outubro de 1929" tone="alerta" appear={pop(t, 200.9)} size={50} /></g>
          {t >= 205.0 ? <g transform={`translate(${cx},${220})`}><Badge text="vende pra pagar a dívida → o preço cai mais" tone="alerta" appear={pop(t, 205.1)} size={40} /></g> : null}
        </g>
      ) : null}
      {bola ? (
        <g>
          <rect x={0} y={0} width={width} height={1080} fill="#E9F1F7" opacity={0.85 * kk(t, 212.6, 212.9)} />
          <g transform={`translate(${cx},${430}) scale(0.95)`}><BolaDeNeve k={kk(t, 212.7, 215.1, Easing.in(Easing.quad))} rot={Math.pow(Math.max(0, t - 212.7), 1.6) * 90} w={1500} h={560} rotulos={[{txt: 'vende', on: pop(t, 213.0)}, {txt: 'cai', on: pop(t, 213.6)}, {txt: 'vende mais', on: pop(t, 214.2)}]} /></g>
        </g>
      ) : null}
      {grafico ? (
        <g>
          <rect x={0} y={0} width={width} height={1080} fill="#FFF4E0" opacity={0.9 * kk(t, 215.2, 215.5)} />
          <Cartao x={cx} y={430} w={1300} h={640} k={pop(t, 215.3)}>
            <Tx y={-260} size={40} color="#6B7A8C">principal índice da bolsa americana</Tx>
            {(() => {
              const X = (u: number) => -540 + u * 1080;
              const pts = [[0, 120], [0.18, -210], [0.42, 200], [0.6, 190], [0.8, 60], [1, -210]];
              const visU = t < 224.2 ? lerp(0, 0.42, g) : lerp(0.42, 1, kk(t, 224.3, 228.0, Easing.linear));
              const path = pts.filter((p) => p[0] <= visU + 0.001).map((p) => `${X(p[0])},${p[1]}`);
              return (
                <g>
                  <path d={`M-560,240 L560,240`} stroke={K} strokeWidth={5} />
                  {path.length > 1 ? <polyline points={path.join(' ')} fill="none" stroke={PALETTE.vermelho} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" /> : null}
                  <Tx x={X(0.18)} y={-230} size={34}>1929</Tx>
                  {visU >= 0.42 ? <Tx x={X(0.42)} y={260 - 10} size={34}>1932</Tx> : null}
                  {visU >= 0.42 ? <g transform={`translate(${X(0.42) + 160},${60}) scale(${pop(t, 219.5)})`}><rect x={-120} y={-50} width={240} height={100} rx={16} fill={PALETTE.vermelho} stroke={K} strokeWidth={7} /><Tx y={22} size={58} color="#FFFFFF" font={N}>−89%</Tx></g> : null}
                  {visU >= 0.99 ? <g transform={`translate(${X(1) - 40},${-160}) scale(${pop(t, 227.9)})`}><rect x={-110} y={-46} width={220} height={92} rx={16} fill={PALETTE.verde} stroke={K} strokeWidth={7} /><Tx y={20} size={52} color="#FFFFFF" font={N}>1954</Tx></g> : null}
                  {t >= 226.0 ? <Tx x={40} y={-200} size={32} color={PALETTE.azulEscuro} op={kk(t, 226.0, 226.4)}>25 anos pra voltar ao valor de 1929</Tx> : null}
                </g>
              );
            })()}
          </Cartao>
          <SourceNote text="Fonte: Dow Jones Industrial Average (pico set/1929 → fundo jul/1932; recuperação nov/1954)" width={width} y={1000} appear={kk(t, 216, 216.5)} />
        </g>
      ) : null}
      {t >= 231.4 ? (
        <g>
          <g transform={`translate(${cx},${110})`}><Badge text="a Grande Depressão" tone="alerta" appear={pop(t, 231.5)} size={52} /></g>
          {['bancos fechando', 'empresas quebrando', 'milhões sem emprego'].map((x, i) => <g key={x} transform={`translate(${cx - 480 + i * 480},${230})`}><Badge text={x} tone="neutro" appear={pop(t, 233.6 + i * 1.2)} size={38} /></g>)}
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ================= OS SINAIS (238,2 → 276,1) =================
const SINAIS = [
  {at: 245.1, txt: 'todo mundo fala disso', ico: '🗣'},
  {at: 255.3, txt: '"dessa vez é diferente"', ico: '✨'},
  {at: 262.3, txt: 'dinheiro emprestado', ico: '💸'},
  {at: 268.5, txt: 'medo de ficar de fora', ico: '😰'},
];
const Sinais: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const montanha = t < 245.0;
  return (
    <AbsoluteFill>
      <Fundo cor="#FCE9C8" />
      <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
        {montanha ? (
          <g>
            <Tx x={cx} y={110} size={56} color={K} op={kk(t, 238.3, 238.7)}>Três épocas. A mesma história.</Tx>
            <g transform={`translate(${cx - 750 * 0.78},${250}) scale(0.74)`}><MontanhaRussa p={kk(t, 238.4, 244.6, Easing.linear)} /></g>
          </g>
        ) : (
          <g>
            <Tx x={cx} y={110} size={56} color={K}>Os sinais de uma bolha</Tx>
            {SINAIS.map((s, i) => {
              const on = kk(t, s.at, s.at + 0.35);
              const x = cx - 660 + (i % 2) * 720, y = 300 + Math.floor(i / 2) * 260;
              return (
                <g key={s.txt} transform={`translate(${x},${y})`}>
                  <rect x={-20} y={-100} width={640} height={200} rx={28} fill={on > 0 ? (i === 3 ? '#FFE1DE' : '#FFF6D6') : '#EFEAE0'} stroke={K} strokeWidth={8} opacity={0.4 + 0.6 * on} />
                  <circle cx={70} cy={0} r={58} fill={on > 0 ? (i === 3 ? PALETTE.vermelho : PALETTE.amarelo) : '#D8D2C4'} stroke={K} strokeWidth={6} />
                  <Tx x={70} y={20} size={56} color={K}>{String(i + 1)}</Tx>
                  <Tx x={160} y={16} size={42} anchor="start" color={on > 0 ? K : '#9A948A'}>{s.txt}</Tx>
                  {on > 0 && on < 1 ? <circle cx={300} cy={0} r={340 * on} fill="none" stroke={PALETTE.amarelo} strokeWidth={8} opacity={1 - on} /> : null}
                </g>
              );
            })}
            {t >= 249.0 && t < 255.3 ? <g transform={`translate(${cx},${830 - 20})`}><Badge text="quando até quem nunca investiu dá dica: desconfia" tone="atencao" appear={pop(t, 251.5)} size={36} /></g> : null}
            {t >= 265.0 && t < 268.4 ? <g transform={`translate(${cx},${810})`}><Badge text="é o que transforma a queda em desastre" tone="alerta" appear={pop(t, 265.8)} size={36} /></g> : null}
            {t >= 272.5 ? (
              <g>
                <g transform={`translate(${cx + 700},${690}) scale(0.4)`}><NewtonSilhueta /></g>
                <g transform={`translate(${cx - 120},${790})`}><Badge text="foi o que fez o Newton voltar perto do topo" tone="alerta" appear={pop(t, 272.6)} size={36} /></g>
              </g>
            ) : null}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
const NewtonSilhueta: React.FC = () => <g transform="translate(0,300)"><NewtonCostas x={0} y={0} s={1} /></g>;

// ================= MORAL (276,2 → 310,0): varanda com os 3 personagens =================
const VY = VARANDA.characterY;
const Moral: React.FC<{offset: number}> = ({offset}) => {
  const t = useGlobalFrame(offset) / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const l = varandaLayers({t: t - 276.2});
  const roupas = [{at: 277.9, txt: 'moeda digital da moda'}, {at: 280.6, txt: 'ação que todo mundo comenta'}, {at: 282.6, txt: 'figurinha rara'}];
  const protege = [
    {at: 289.4, txt: 'dinheiro das contas: fora', tone: 'alerta' as const},
    {at: 292.0, txt: 'reserva de emergência: fora', tone: 'alerta' as const},
    {at: 294.5, txt: 'empréstimo pra investir: nunca', tone: 'alerta' as const},
    {at: 297.4, txt: 'desconfie do "só sobe"', tone: 'atencao' as const},
  ];
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <Figurante look={PIETER} positionX={1250} positionY={VY} scale={0.9} facing={1} expression={t > 304.4 ? 'happy' : 'thinking'} pose={t > 304.4 ? 'presenting' : 'arms_crossed'} seed={110} />
        <Figurante look={LORDE_ASHBY} positionX={1700} positionY={VY + 10} scale={0.9} facing={1} expression={t > 304.4 ? 'happy' : 'confident'} pose="standing" seed={120} />
        <Figurante look={JOE} positionX={2150} positionY={VY} scale={0.9} facing={-1} expression={t > 304.4 ? 'excited' : 'happy'} pose={t > 304.4 ? 'celebrating' : 'standing'} seed={130} />
      </g>
    ),
  };
  const cam: CameraState = {x: 1700, y: lerp(1060, 1100, kk(t, 276.2, 310, Easing.linear)), zoom: 0.6};
  const ov = (
    <g>
      {t < 283.4 ? (
        <g>
          <g transform={`translate(${cx},${110})`}><Badge text="hoje as bolhas mudam de roupa" tone="atencao" appear={pop(t, 276.3)} size={46} /></g>
          {roupas.map((r, i) => (t >= r.at ? <g key={r.txt} transform={`translate(${cx - 560 + i * 560},${330})`}><BolhaSabao cresce={kk(t, r.at, r.at + 0.8)} t={t} r={150} /><g transform="translate(0,200)"><Badge text={r.txt} tone="neutro" appear={pop(t, r.at)} size={30} /></g></g> : null))}
        </g>
      ) : null}
      {t >= 283.4 && t < 289.3 ? (
        <g>
          <g transform={`translate(${cx},${120})`}><Badge text="ninguém sabe o dia em que a bolha estoura" tone="neutro" appear={pop(t, 283.5)} size={42} /></g>
          {t >= 287.4 ? <g transform={`translate(${cx},${230})`}><Badge text="mas dá pra se proteger" tone="progresso" appear={pop(t, 287.5)} size={46} /></g> : null}
        </g>
      ) : null}
      {t >= 289.3 && t < 299.4 ? (
        <Cartao x={cx} y={300} w={1000} h={420} k={pop(t, 289.35)}>
          {protege.map((p, i) => <Tx key={p.txt} x={-440} y={-120 + i * 86} size={46} anchor="start" color={p.tone === 'alerta' ? PALETTE.vermelho : PALETTE.azulEscuro} op={kk(t, p.at, p.at + 0.3)}>{i < 3 ? '✗ ' : '⚠ '}{p.txt}</Tx>)}
        </Cartao>
      ) : null}
      {t >= 299.4 && t < 304.4 ? (
        <Cartao x={cx} y={290} w={1060} h={330} k={pop(t, 299.45)}>
          <Tx y={-90} size={40} color="#6B7A8C">Moral do causo</Tx>
          <Tx y={0} size={52}>Quando a euforia está alta,</Tx>
          <Tx y={78} size={52} color={PALETTE.vermelho}>a cautela tem que estar mais alta.</Tx>
        </Cartao>
      ) : null}
      {t >= 304.4 ? <g transform={`translate(${cx},${150})`}><Badge text="E você, já viu algo que “só subia” e depois despencou?" tone="atencao" appear={pop(t, 304.5)} size={40} /></g> : null}
      {t >= 308.5 ? <g transform={`translate(${cx},${260})`}><Badge text="Conta aqui nos comentários 👇" tone="neutro" appear={pop(t, 308.6)} size={40} /></g> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...l.background, world, ...l.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// legenda das FALAS (D13), horizontal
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
  {from: 0, to: 26.9, node: (o) => <Abertura offset={o} />},
  {from: 26.9, to: 46.2, node: (o) => <OQueE offset={o} />},
  {from: 46.2, to: 107.7, node: (o) => <Holanda offset={o} />},
  {from: 107.7, to: 170.3, node: (o) => <Londres offset={o} />},
  {from: 170.3, to: 238.2, node: (o) => <NovaYork offset={o} />},
  {from: 238.2, to: 276.2, node: (o) => <Sinais offset={o} />},
  {from: 276.2, to: END_CARD_AT, node: (o) => <Moral offset={o} />},
];

export const HISTORIA02: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      {NARR.map((s, i) => (
        <Sequence key={`n${i}`} from={F(s.at)} durationInFrames={F(s.to - s.from) + 1} layout="none">
          <Audio src={staticFile('episodes/HISTORIA02/HISTORIA02_narracao_v01.mp3')} trimBefore={F(s.from)} trimAfter={F(s.to)} />
        </Sequence>
      ))}
      {FALAS.map((f) => (
        <Sequence key={f.name} from={F(f.at)} durationInFrames={F(f.dur) + 2} layout="none">
          <Audio src={staticFile(`episodes/HISTORIA02/HISTORIA02_${f.name}.mp3`)} />
        </Sequence>
      ))}
      {SCENES.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)} layout="none">
          {s.node(F(s.from))}
          {i > 0 ? <Flash frame={frame} at={F(s.from)} /> : null}
        </Sequence>
      ))}
      {/* tela final (D19): "curte" 312,8 · "compartilha" 313,4 · "segue" 315,1 */}
      <Sequence from={endAt} durationInFrames={HISTORIA02_FRAMES - endAt}><EndCard pressAt={[F(312.8) - endAt, F(313.42) - endAt, F(315.12) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={HISTORIA02_TOKENS} /></Sequence> : null}
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><FalaCaption /></Sequence> : null}
      {/* efeitos (D20) */}
      <SoundCue sfx="pop" at={F(0.35)} db={-19} />
      <SoundCue sfx="whoosh" at={F(7.3)} db={-19} />
      {[10.0, 10.8, 11.6].map((a) => <SoundCue key={a} sfx="pop" at={F(a)} db={-19} />)}
      <SoundCue sfx="pop" at={F(26.2)} db={-16} />
      <SoundCue sfx="whoosh" at={F(42.4)} db={-19} />
      <SoundCue sfx="whoosh" at={F(46.2)} db={-18} />
      {[66.0, 68.0, 70.0, 72.0].map((a) => <SoundCue key={a} sfx="coin" at={F(a)} db={-21} />)}
      <SoundCue sfx="pop" at={F(77.5)} db={-19} />
      <SoundCue sfx="stamp" at={F(89.6)} db={-17} />
      <SoundCue sfx="whoosh" at={F(107.7)} db={-18} />
      <SoundCue sfx="coin" at={F(123.0)} db={-20} />
      <SoundCue sfx="surprise" at={F(153.1)} db={-19} />
      <SoundCue sfx="whoosh" at={F(170.3)} db={-18} />
      <SoundCue sfx="surprise" at={F(203.7)} db={-18} />
      <SoundCue sfx="whoosh" at={F(212.7)} db={-19} />
      <SoundCue sfx="stamp" at={F(219.5)} db={-18} />
      <SoundCue sfx="whoosh" at={F(238.2)} db={-18} />
      {SINAIS.map((s) => <SoundCue key={s.at} sfx="pop" at={F(s.at)} db={-18} />)}
      <SoundCue sfx="whoosh" at={F(276.2)} db={-18} />
      <SoundCue sfx="pop" at={F(299.5)} db={-18} />
    </AbsoluteFill>
  );
};
