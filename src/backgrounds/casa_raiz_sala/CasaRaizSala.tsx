// casa_raiz_sala (10.2): sala de estar de Zé Raiz e Dona Raiz.
// Mundo de 3400 × 1920; chão a partir de y = 1320. Camadas conforme 10.20.
// Elementos interativos (TV, gaveta do rack, calendário, relógio) são parâmetros independentes (13.16).
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import {hash} from '../../utils/geometry';
import {Calendar} from '../../props/Calendar';
import {Tv} from '../../props/Tv';
import type {SceneLayer} from '../../camera/Camera';

export const SALA = {
  width: 3400,
  height: 1920,
  floorY: 1320,
  focus: {tv: 1750, sofa: 2780, door: 370, window: 1000},
  tv: {x: 1750, y: 880, width: 520},
  rack: {x: 1450, w: 600, top: 1080, drawer: {x: 1750, y: 1200}},
  calendar: {x: 2160, y: 520},
  coffeeTable: {x: 1750, y: 1440},
  characterY: 1700, // linha sugerida para os pés dos personagens
  characterScale: 1.05, // escala coerente com porta e móveis; closes são feitos com o zoom da câmera
} as const;

export type SalaVariant = 'dia' | 'tarde' | 'noite' | 'chuva';

export type CasaRaizSalaProps = {
  detalhes?: boolean; // v3 (30/11/2026): ventilador, gato, prateleira, enfeites etc. (padrão: ligado)
  variant?: SalaVariant;
  t?: number; // segundos (relógio, cortinas, chuva, planta)
  tvOn?: number;
  tvScreen?: React.ReactNode;
  drawerOpen?: number;
  calendar?: {month: string; nextMonth?: string; flip?: number; mark?: number};
  clock?: {h: number; m: number};
};

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const WALL = '#B4DCE3'; // azul-claro + creme (variação de tonalidade, 2.2)
const WALL_STRIPE = '#C2E3E9';
const FLOOR = '#BFA283'; // marrom + creme
const WOOD = PALETTE.marrom;
const WOOD_DARK = '#6E4A2F';
const SOFA = PALETTE.verde;
const SOFA_LIGHT = '#2FA36B';

const SKY: Record<SalaVariant, [string, string]> = {
  dia: [PALETTE.azulClaro, '#DFF3FA'],
  tarde: ['#F7A35C', PALETTE.amarelo],
  noite: [PALETTE.azulEscuro, '#3A5878'],
  chuva: ['#8CA3B3', '#C3D2DB'],
};

const Far: React.FC<{v: SalaVariant; t: number}> = ({v, t}) => {
  const [top, bottom] = SKY[v];
  const night = v === 'noite';
  return (
    <g>
      <defs>
        <linearGradient id={`sky-${v}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={600} y={300} width={800} height={720} fill={`url(#sky-${v})`} />
      {v === 'dia' ? <circle cx={1130} cy={520} r={60} fill={PALETTE.amarelo} /> : null}
      {v === 'tarde' ? <circle cx={1000} cy={760} r={80} fill="#FFE7A0" /> : null}
      {night ? (
        <g>
          <circle cx={1120} cy={500} r={44} fill={PALETTE.creme} />
          {Array.from({length: 14}).map((_, i) => <circle key={i} cx={780 + hash(i) * 460} cy={430 + hash(i + 9) * 300} r={2 + hash(i + 3) * 3} fill={PALETTE.creme} opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
        </g>
      ) : null}
      {v === 'dia' || v === 'tarde' ? [0, 1].map((i) => {
        const cx = 820 + ((t * 12 + i * 260) % 520);
        return <g key={i} fill={PALETTE.branco} opacity={0.9}><ellipse cx={cx} cy={470 + i * 90} rx={70} ry={26} /><ellipse cx={cx + 40} cy={455 + i * 90} rx={44} ry={26} /></g>;
      }) : null}
      {Array.from({length: 7}).map((_, i) => {
        const bx = 740 + i * 76, bh = 120 + hash(i + 4) * 170;
        return (
          <g key={i}>
            <rect x={bx} y={920 - bh} width={68} height={bh} fill={night ? '#1B2C40' : '#7FA7BD'} />
            {Array.from({length: 6}).map((__, r) => (hash(i * 7 + r) > 0.5 && 930 - bh + 14 + r * 26 < 910 ? <rect key={r} x={bx + 14 + (r % 2) * 24} y={920 - bh + 14 + r * 26} width={12} height={14} fill={night ? PALETTE.amarelo : '#DDEBF2'} opacity={night ? 0.85 : 0.7} /> : null))}
          </g>
        );
      })}
      {v === 'chuva' ? Array.from({length: 30}).map((_, i) => {
        const x = 770 + hash(i) * 460, y = 400 + ((hash(i + 5) * 520 + t * 900) % 520);
        return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 28} stroke={PALETTE.branco} strokeWidth={3} opacity={0.7} />;
      }) : null}
    </g>
  );
};

const Structure: React.FC<{t: number}> = ({t}) => {
  const sway = Math.sin(t * 0.9) * 4;
  return (
    <g>
      {/* parede com a abertura da janela (evenodd) */}
      <path fillRule="evenodd" d={`M-400,-300 H3800 V1320 H-400 Z M760,400 H1240 V920 H760 Z`} fill={WALL} />
      {Array.from({length: 36}).map((_, i) => <rect key={i} x={-400 + i * 120} y={-300} width={46} height={1620} fill={WALL_STRIPE} opacity={0.6} />)}
      {/* chão */}
      <rect x={-400} y={1320} width={4200} height={2400} fill={FLOOR} />
      {[1380, 1460, 1560, 1690, 1850].map((y) => <line key={y} x1={-400} y1={y} x2={3800} y2={y} stroke={WOOD} strokeWidth={4} opacity={0.35} />)}
      <rect x={-400} y={1290} width={4200} height={34} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
      {/* porta */}
      <rect x={200} y={540} width={340} height={782} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
      <rect x={226} y={566} width={288} height={756} fill={WOOD} stroke={K} strokeWidth={O} />
      <rect x={262} y={610} width={216} height={260} rx={10} fill="none" stroke={WOOD_DARK} strokeWidth={8} />
      <rect x={262} y={930} width={216} height={330} rx={10} fill="none" stroke={WOOD_DARK} strokeWidth={8} />
      <circle cx={480} cy={960} r={16} fill={PALETTE.amarelo} stroke={K} strokeWidth={4} />
      {/* janela */}
      <rect x={736} y={376} width={528} height={568} fill="none" stroke={PALETTE.branco} strokeWidth={30} />
      <rect x={721} y={361} width={558} height={598} fill="none" stroke={K} strokeWidth={O} />
      <rect x={751} y={391} width={498} height={538} fill="none" stroke={K} strokeWidth={O} />
      <rect x={990} y={400} width={20} height={520} fill={PALETTE.branco} stroke={K} strokeWidth={3} />
      <rect x={760} y={650} width={480} height={20} fill={PALETTE.branco} stroke={K} strokeWidth={3} />
      <rect x={700} y={944} width={600} height={26} rx={6} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
      {/* cortinas e varão */}
      <rect x={660} y={330} width={680} height={18} rx={9} fill={WOOD_DARK} stroke={K} strokeWidth={4} />
      <path d={`M670,345 Q${720 + sway},640 690,1000 L810,1000 Q${790 + sway},640 810,345 Z`} fill={PALETTE.amarelo} stroke={K} strokeWidth={O} />
      <path d={`M1190,345 Q${1210 - sway},640 1190,1000 L1310,1000 Q${1280 - sway},640 1330,345 Z`} fill={PALETTE.amarelo} stroke={K} strokeWidth={O} />
      <path d="M720,360 L730,990 M1250,360 L1250,990" stroke="#E8B830" strokeWidth={6} />
      {/* fotos da família */}
      <g transform="translate(2520,520)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 170},${i === 1 ? -30 : 0})`}>
            <rect x={-62} y={-78} width={124} height={156} rx={8} fill={WOOD} stroke={K} strokeWidth={O} />
            <rect x={-48} y={-64} width={96} height={128} fill={i === 1 ? '#FCE9C4' : '#D7EEF4'} />
            {i === 0 ? (
              <g>
                <circle cx={-16} cy={8} r={22} fill={PALETTE.creme} stroke={K} strokeWidth={3} />
                <path d="M-38,0 Q-38,-26 -16,-26 Q6,-26 6,0 Z" fill={PALETTE.verde} stroke={K} strokeWidth={3} />
                <circle cx={20} cy={10} r={20} fill={PALETTE.creme} stroke={K} strokeWidth={3} />
                <path d="M0,4 Q2,-20 22,-20 Q40,-18 40,6 Q30,-6 12,-4Z M38,-10 q18,6 10,30" fill="#593119" stroke={K} strokeWidth={3} />
              </g>
            ) : i === 1 ? (
              <path d="M0,30 C-40,0 -30,-36 0,-14 C30,-36 40,0 0,30Z" fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
            ) : (
              <g>
                <path d="M-48,64 L-10,-6 L14,30 L30,8 L48,64Z" fill={PALETTE.verde} />
                <circle cx={24} cy={-30} r={12} fill={PALETTE.amarelo} />
              </g>
            )}
          </g>
        ))}
      </g>
      {/* tapete */}
      <ellipse cx={1750} cy={1640} rx={780} ry={170} fill={PALETTE.amarelo} stroke={K} strokeWidth={O} />
      <ellipse cx={1750} cy={1640} rx={690} ry={135} fill="none" stroke={PALETTE.laranja} strokeWidth={14} strokeDasharray="34 22" />
    </g>
  );
};

const Plant: React.FC<{x: number; t: number}> = ({x, t}) => {
  const sw = Math.sin(t * 1.3) * 3;
  return (
    <g transform={`translate(${x},1330)`}>
      <g transform={`rotate(${sw},0,-120)`}>
        {[[-60, -230, -30], [-20, -290, -6], [30, -260, 20], [66, -200, 42], [-80, -170, -52]].map(([dx, dy, r]) => (
          <ellipse key={`${dx}`} cx={dx * 0.7} cy={dy * 0.75} rx={34} ry={92} transform={`rotate(${r},${dx * 0.7},${dy * 0.75})`} fill={PALETTE.verde} stroke={K} strokeWidth={O} />
        ))}
      </g>
      <path d="M-70,-130 L70,-130 L54,0 L-54,0 Z" fill={PALETTE.laranja} stroke={K} strokeWidth={O} />
      <rect x={-78} y={-150} width={156} height={28} rx={8} fill={PALETTE.laranja} stroke={K} strokeWidth={O} />
    </g>
  );
};

const Furniture: React.FC<{t: number; drawerOpen: number}> = ({t, drawerOpen}) => {
  const r = SALA.rack;
  const d = Math.max(0, Math.min(1, drawerOpen));
  return (
    <g>
      {/* rack */}
      <rect x={r.x} y={r.top} width={r.w} height={230} rx={14} fill={WOOD} stroke={K} strokeWidth={O} />
      <rect x={r.x + 40} y={r.top + 250} width={26} height={22} fill={K} />
      <rect x={r.x + r.w - 66} y={r.top + 250} width={26} height={22} fill={K} />
      <rect x={r.x + 24} y={r.top + 24} width={110} height={180} rx={8} fill={WOOD_DARK} stroke={K} strokeWidth={O} />
      <rect x={r.x + r.w - 134} y={r.top + 24} width={110} height={180} rx={8} fill={WOOD_DARK} stroke={K} strokeWidth={O} />
      {/* gaveta: abre para frente (desce e mostra o interior) */}
      <rect x={r.x + 160} y={r.top + 60} width={280} height={110} rx={8} fill="#3B2718" stroke={K} strokeWidth={O} />
      <g transform={`translate(0,${d * 46})`}>
        {d > 0 ? <rect x={r.x + 160} y={r.top + 60 - 0} width={280} height={d * 46} fill="#5A3B24" /> : null}
        <rect x={r.x + 156} y={r.top + 60} width={288} height={110} rx={8} fill={WOOD} stroke={K} strokeWidth={O} />
        <rect x={r.x + 260} y={r.top + 104} width={80} height={18} rx={9} fill={PALETTE.amarelo} stroke={K} strokeWidth={4} />
      </g>
      {/* sofá */}
      <g>
        <rect x={2380} y={960} width={800} height={240} rx={46} fill={SOFA} stroke={K} strokeWidth={O} />
        <rect x={2420} y={995} width={350} height={150} rx={32} fill={SOFA_LIGHT} stroke={K} strokeWidth={O} />
        <rect x={2790} y={995} width={350} height={150} rx={32} fill={SOFA_LIGHT} stroke={K} strokeWidth={O} />
        <rect x={2360} y={1140} width={840} height={160} rx={34} fill={SOFA} stroke={K} strokeWidth={O} />
        <rect x={2330} y={1060} width={110} height={250} rx={40} fill={SOFA_LIGHT} stroke={K} strokeWidth={O} />
        <rect x={3120} y={1060} width={110} height={250} rx={40} fill={SOFA_LIGHT} stroke={K} strokeWidth={O} />
        <rect x={2440} y={1300} width={26} height={30} fill={K} />
        <rect x={3094} y={1300} width={26} height={30} fill={K} />
      </g>
      <Plant x={2215} t={t} />
      {/* mesa de centro */}
      <g>
        <rect x={1500} y={1420} width={500} height={44} rx={14} fill={WOOD} stroke={K} strokeWidth={O} />
        <rect x={1530} y={1460} width={24} height={80} fill={WOOD_DARK} stroke={K} strokeWidth={4} />
        <rect x={1946} y={1460} width={24} height={80} fill={WOOD_DARK} stroke={K} strokeWidth={4} />
        <ellipse cx={1750} cy={1545} rx={250} ry={14} fill={K} opacity={0.12} />
      </g>
    </g>
  );
};

const Clock: React.FC<{h: number; m: number}> = ({h, m}) => {
  const ma = (m / 60) * 360, ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
  return (
    <g transform="translate(1330,330)">
      <circle r={66} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
      <circle r={66} fill="none" stroke={PALETTE.laranja} strokeWidth={10} />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={-3} y={-54} width={6} height={12} fill={K} transform={`rotate(${i * 30})`} />)}
      <rect x={-4} y={-34} width={8} height={36} rx={4} fill={K} transform={`rotate(${ha})`} />
      <rect x={-3} y={-50} width={6} height={52} rx={3} fill={K} transform={`rotate(${ma})`} />
      <circle r={7} fill={PALETTE.vermelho} />
    </g>
  );
};

export const casaRaizSalaLayers = (p: CasaRaizSalaProps): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const v = p.variant ?? 'dia';
  const t = p.t ?? 0;
  const dark = v === 'noite' ? 0.18 : v === 'chuva' ? 0.1 : 0;
  return {
    background: [
      {id: 'sala-01-fundo', parallax: 0.55, node: <Far v={v} t={t} />},
      {id: 'sala-02-estrutura', parallax: 0.88, node: <Structure t={t} />},
      {id: 'sala-03-mobiliario', parallax: 0.96, node: <Furniture t={t} drawerOpen={p.drawerOpen ?? 0} />},
      {
        id: 'sala-04-objetos',
        parallax: 0.96,
        node: (
          <g>
            <g transform={`translate(${SALA.tv.x},${SALA.tv.y})`}><Tv width={SALA.tv.width} on={p.tvOn ?? 0}>{p.tvScreen}</Tv></g>
            <g transform={`translate(${SALA.calendar.x},${SALA.calendar.y})`}><Calendar width={180} month={p.calendar?.month ?? 'NOV'} nextMonth={p.calendar?.nextMonth} flip={p.calendar?.flip} mark={p.calendar?.mark} /></g>
            <Clock h={p.clock?.h ?? 10} m={p.clock?.m ?? 10} />
          </g>
        ),
      },
      ...(p.detalhes === false ? [] : salaDetalhesLayers({t, variant: v}).background),
    ],
    foreground: [
      ...(p.detalhes === false ? [] : salaDetalhesLayers({t, variant: v}).foreground),
      {id: 'sala-07-luz', parallax: 1, node: dark > 0 ? <rect x={-400} y={-300} width={4200} height={2500} fill={v === 'noite' ? PALETTE.azulEscuro : '#4B6070'} opacity={dark} /> : v === 'tarde' ? <rect x={-400} y={-300} width={4200} height={2500} fill={PALETTE.laranja} opacity={0.08} /> : <g />},
    ],
  };
};

// ───────── detalhes v3 (pedido do criador em 30/11/2026: "melhore a sala, preencha mais o cenário") ─────────
// Camada própria (não altera os móveis base): ventilador de teto, almofadas e manta de crochê, gato dormindo,
// prateleira com livros, enfeites do rack, paninho de crochê e fruteira, porta-chaves, guarda-chuva e chinelos,
// abajur, sombras quentes de contato e uma costela-de-adão em primeiro plano.
const SOMBRA_Q = '#5A2E1A';

const VentiladorTeto: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(1750,-40)">
    <path d="M0,-200 L0,40" stroke={K} strokeWidth={10} />
    <g transform={`scale(1,0.22) rotate(${(t * 420) % 360})`}>
      {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0,-20 Q190,-60 330,-10 Q190,40 0,20 Z" fill={WOOD} stroke={K} strokeWidth={O * 2} />)}
    </g>
    <ellipse cx={0} cy={50} rx={60} ry={30} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
    <ellipse cx={0} cy={76} rx={40} ry={20} fill="#FFF3C4" stroke={K} strokeWidth={5} />
  </g>
);

const Livro: React.FC<{x: number; y: number; h: number; w: number; cor: string; tomb?: boolean}> = ({x, y, h, w, cor, tomb}) => (
  <g transform={tomb ? `rotate(-12,${x},${y})` : undefined}>
    <rect x={x} y={y - h} width={w} height={h} rx={4} fill={cor} stroke={K} strokeWidth={4} />
    <path d={`M${x + 6},${y - h + 16} L${x + w - 6},${y - h + 16}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
  </g>
);

const PrateleiraSofa: React.FC = () => (
  <g>
    <rect x={2500} y={770} width={560} height={26} rx={6} fill={WOOD} stroke={K} strokeWidth={O} />
    <path d="M2540,796 L2540,830 L2570,796 M3020,796 L3020,830 L2990,796" fill="none" stroke={WOOD_DARK} strokeWidth={8} />
    <rect x={2500} y={796} width={560} height={16} fill={SOMBRA_Q} opacity={0.12} />
    {[[2530, 120, 34, '#E63946'], [2566, 140, 30, '#3A86FF'], [2598, 110, 38, '#F2C14E'], [2638, 132, 28, '#2E8B57']].map(([x, h, w, c], i) => <Livro key={i} x={x as number} y={770} h={h as number} w={w as number} cor={c as string} />)}
    <Livro x={2672} y={770} h={124} w={30} cor="#9B5DE5" tomb />
    {/* porta-retrato da família */}
    <g transform="translate(2790,770)">
      <rect x={-70} y={-150} width={140} height={150} rx={8} fill={WOOD_DARK} stroke={K} strokeWidth={5} />
      <rect x={-56} y={-136} width={112} height={122} fill="#CFEAF6" />
      <circle cx={-20} cy={-70} r={18} fill="#F6E7D2" stroke={K} strokeWidth={3} />
      <circle cx={22} cy={-70} r={18} fill="#F8DCC4" stroke={K} strokeWidth={3} />
      <path d="M-34,-14 Q-20,-46 -6,-14 Z M8,-14 Q22,-46 36,-14 Z" fill={PALETTE.laranja} stroke={K} strokeWidth={3} />
      <path d="M-38,-88 Q-20,-110 -2,-88" fill={PALETTE.verde} stroke={K} strokeWidth={3} />
      <path d="M4,-80 Q22,-106 40,-82" fill="#6B3A1E" stroke={K} strokeWidth={3} />
    </g>
    {/* vasinho com planta pendente */}
    <g transform="translate(2960,770)">
      <path d="M-44,-80 L44,-80 L34,0 L-34,0 Z" fill="#E9E1CF" stroke={K} strokeWidth={5} />
      {[-30, -10, 10, 30].map((dx, i) => <path key={dx} d={`M${dx},-80 Q${dx + 20},${-20 + i * 10} ${dx + 10 - i * 10},${60 + i * 30}`} fill="none" stroke={PALETTE.verde} strokeWidth={10} strokeLinecap="round" />)}
      {[-60, -20, 20, 60].map((dx) => <ellipse key={dx} cx={dx * 0.5} cy={-100} rx={18} ry={26} fill={PALETTE.verde} stroke={K} strokeWidth={4} />)}
    </g>
  </g>
);

const DetalhesSofa: React.FC = () => (
  <g>
    {/* sombra de contato do sofá (luz vem da janela, à esquerda) */}
    <ellipse cx={2810} cy={1325} rx={480} ry={24} fill={SOMBRA_Q} opacity={0.16} />
    {/* almofadas */}
    <g transform="translate(2500,1070) rotate(-10)">
      <rect x={-80} y={-80} width={160} height={150} rx={40} fill={PALETTE.amarelo} stroke={K} strokeWidth={O} />
      <circle r={12} fill={PALETTE.laranja} stroke={K} strokeWidth={4} />
    </g>
    <g transform="translate(3060,1070) rotate(9)">
      <rect x={-80} y={-80} width={160} height={150} rx={40} fill="#E76F51" stroke={K} strokeWidth={O} />
      {[-40, 0, 40].map((x) => <path key={x} d={`M${x},-70 L${x},60`} stroke="#F6C28B" strokeWidth={8} />)}
    </g>
    {/* manta de crochê no encosto */}
    <path d="M2820,975 L3000,970 L3010,1150 L2950,1180 L2890,1150 L2830,1180 Z" fill="#F4A6B7" stroke={K} strokeWidth={O - 2} strokeLinejoin="round" />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={2860 + c * 56} cy={1010 + r * 50} r={14} fill="none" stroke="#FFFFFF" strokeWidth={5} />))}
  </g>
);

/** Gato dormindo enroladinho no braço do sofá (respira devagar). */
const GatoDormindo: React.FC<{t: number}> = ({t}) => {
  const r = 1 + Math.sin(t * 1.6) * 0.03;
  return (
    <g transform="translate(3175,1052)">
      <g transform={`scale(1,${r})`}>
        <path d="M-80,10 Q-90,-60 0,-62 Q90,-60 82,10 Z" fill="#9E9E9E" stroke={K} strokeWidth={O - 2} />
        <path d="M-40,-50 Q0,-30 40,-50" fill="none" stroke="#7A7A7A" strokeWidth={8} />
      </g>
      <path d="M70,0 Q120,-10 100,-60" fill="none" stroke={K} strokeWidth={22} strokeLinecap="round" />
      <path d="M70,0 Q120,-10 100,-60" fill="none" stroke="#9E9E9E" strokeWidth={14} strokeLinecap="round" />
      <g transform="translate(-62,-30)">
        <circle r={34} fill="#9E9E9E" stroke={K} strokeWidth={O - 2} />
        <path d="M-28,-18 L-24,-52 L-6,-30 Z M6,-30 L24,-52 L28,-18 Z" fill="#9E9E9E" stroke={K} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-18,0 q6,6 12,0 M6,0 q6,6 12,0" fill="none" stroke={K} strokeWidth={4} strokeLinecap="round" />
        <path d="M-2,10 l4,0 l-2,4 Z" fill="#F4A6B7" />
      </g>
      <text x={-20} y={-110 - ((t * 20) % 40)} fontSize={36} fontWeight={800} fill="#2B3A67" opacity={1 - ((t * 20) % 40) / 40}>z</text>
    </g>
  );
};

const EnfeitesRack: React.FC = () => {
  const r = SALA.rack;
  return (
    <g>
      <ellipse cx={r.x + r.w / 2 + 20} cy={1322} rx={r.w / 2 + 40} ry={18} fill={SOMBRA_Q} opacity={0.15} />
      {/* vasinho de suculenta (esquerda) e porta-retrato (direita) em cima do rack */}
      <g transform={`translate(${r.x + 40},${r.top})`}>
        <path d="M-30,-60 L30,-60 L22,0 L-22,0 Z" fill={PALETTE.laranja} stroke={K} strokeWidth={5} />
        {[-18, 0, 18].map((dx) => <ellipse key={dx} cx={dx} cy={-74} rx={13} ry={20} fill="#6FB067" stroke={K} strokeWidth={4} />)}
      </g>
      <g transform={`translate(${r.x + r.w - 40},${r.top})`}>
        <rect x={-36} y={-90} width={72} height={90} rx={6} fill={PALETTE.amarelo} stroke={K} strokeWidth={5} />
        <rect x={-26} y={-80} width={52} height={70} fill="#CFEAF6" />
        <path d="M-26,-10 L-6,-40 L8,-24 L26,-46 L26,-10 Z" fill={PALETTE.verde} />
      </g>
    </g>
  );
};

const DetalhesMesa: React.FC = () => (
  <g>
    {/* paninho de crochê + fruteira + controle remoto */}
    <ellipse cx={1750} cy={1424} rx={130} ry={16} fill="#FFFFFF" stroke={K} strokeWidth={4} />
    {Array.from({length: 12}).map((_, i) => <circle key={i} cx={1750 + Math.cos((i / 12) * Math.PI * 2) * 130} cy={1424 + Math.sin((i / 12) * Math.PI * 2) * 16} r={8} fill="#FFFFFF" stroke={K} strokeWidth={2} />)}
    <path d="M1680,1420 Q1750,1450 1820,1420 L1810,1400 L1690,1400 Z" fill="#C8925A" stroke={K} strokeWidth={5} />
    <circle cx={1715} cy={1392} r={22} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} />
    <circle cx={1755} cy={1384} r={22} fill={PALETTE.laranja} stroke={K} strokeWidth={4} />
    <path d="M1775,1400 Q1800,1350 1820,1395" fill={PALETTE.amarelo} stroke={K} strokeWidth={4} />
    <rect x={1560} y={1408} width={70} height={18} rx={8} fill="#2B2B2E" stroke={K} strokeWidth={3} />
  </g>
);

const Entrada: React.FC = () => (
  <g>
    {/* porta-chaves de madeira ao lado da porta */}
    <g transform="translate(620,700)">
      <rect x={-70} y={-30} width={140} height={60} rx={10} fill={WOOD} stroke={K} strokeWidth={5} />
      {[-40, 0, 40].map((x) => <circle key={x} cx={x} cy={14} r={5} fill={K} />)}
      <path d="M-40,14 L-40,60 M0,14 L0,54" stroke="#C9A24B" strokeWidth={5} />
      <circle cx={-40} cy={70} r={12} fill="none" stroke="#C9A24B" strokeWidth={5} />
      <rect x={-8} y={54} width={16} height={26} rx={4} fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
    </g>
    {/* guarda-chuva encostado */}
    <g transform="translate(610,1320) rotate(-8)">
      <path d="M0,0 L0,-300" stroke={K} strokeWidth={8} />
      <path d="M0,-300 q-30,0 -30,24" fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" />
      <path d="M-50,-40 Q0,-320 50,-40 Q25,-60 0,-40 Q-25,-60 -50,-40 Z" fill={PALETTE.azulClaro} stroke={K} strokeWidth={5} />
    </g>
    {/* chinelos */}
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${720 + i * 60},1360) rotate(${i ? 12 : -6})`}>
        <ellipse rx={26} ry={52} fill="#FFFFFF" stroke={K} strokeWidth={4} transform="scale(1,0.45)" />
        <ellipse rx={20} ry={44} fill={PALETTE.verde} transform="scale(1,0.45)" />
      </g>
    ))}
  </g>
);

const Abajur: React.FC<{lit: number}> = ({lit}) => (
  <g transform="translate(1260,1320)">
    <ellipse cx={20} cy={4} rx={110} ry={14} fill={SOMBRA_Q} opacity={0.15} />
    <rect x={-80} y={-200} width={160} height={200} rx={8} fill={WOOD_DARK} stroke={K} strokeWidth={O} />
    <rect x={-60} y={-140} width={120} height={70} rx={6} fill={WOOD} stroke={K} strokeWidth={4} />
    <circle cx={0} cy={-105} r={8} fill={PALETTE.amarelo} stroke={K} strokeWidth={3} />
    <path d="M0,-200 L0,-300" stroke={K} strokeWidth={8} />
    {lit > 0 ? <circle cx={0} cy={-330} r={120} fill="#FFE9A8" opacity={0.25 * lit} /> : null}
    <path d="M-70,-300 L70,-300 L46,-400 L-46,-400 Z" fill="#FFF0C9" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
  </g>
);

const CostelaAdao: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(3420,1980) scale(1.25)">
    {[-70, -35, 0, 35, 70].map((a, i) => (
      <g key={i} transform={`rotate(${a - 20 + Math.sin(t * 1.1 + i) * 2})`}>
        <path d="M0,-60 Q-90,-210 0,-360 Q90,-210 0,-60 Z" fill={i % 2 ? '#3E9A52' : '#2E8B57'} stroke={K} strokeWidth={6} />
        <path d="M0,-80 L0,-330" stroke="#8FD18F" strokeWidth={4} opacity={0.7} />
      </g>
    ))}
    <path d="M-90,-60 L90,-60 L70,50 L-70,50 Z" fill="#C0583B" stroke={K} strokeWidth={O} strokeLinejoin="round" />
  </g>
);

/** Camadas extras da sala v3 (use junto com casaRaizSalaLayers). */
export const salaDetalhesLayers = (p: {t?: number; variant?: SalaVariant}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  const noite = p.variant === 'noite' || p.variant === 'chuva';
  return {
    background: [
      {id: 'sala-05-detalhes', parallax: 0.96, node: (
        <g>
          <VentiladorTeto t={t} />
          <PrateleiraSofa />
          <Entrada />
          <Abajur lit={noite ? 1 : 0} />
          <EnfeitesRack />
          <DetalhesSofa />
          <DetalhesMesa />
          <GatoDormindo t={t} />
        </g>
      )},
    ],
    foreground: [{id: 'sala-08-planta', parallax: 1.12, node: <CostelaAdao t={t} />}],
  };
};
