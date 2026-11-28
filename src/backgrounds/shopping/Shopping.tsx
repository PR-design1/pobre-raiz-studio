// shopping (Cap. 10, nº 15): corredor de shopping decorado para o Natal. Lojas GENÉRICAS (sem marcas),
// piso encerado com reflexo, claraboia, guirlandas, árvore gigante com luzes piscando, vitrine "10× SEM JUROS".
// Mundo largo (5200 × 1920) para o travelling da caminhada; chão a partir de y = 1320.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {hash} from '../../utils/geometry';
import type {SceneLayer} from '../../camera/Camera';

export const SHOPPING = {
  width: 5200,
  height: 1920,
  floorY: 1320,
  characterY: 1700,
  characterScale: 1.05,
  tree: {x: 3900, base: 1330},
  giftShop: {x: 2650, w: 900}, // loja de presentes com a vitrine do parcelamento e o caixa
  counter: {x: 2900, top: 1180},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const WALL = '#F4EBDD';
const WALL_DARK = '#E2D3BC';
const FLOOR_A = '#EFE4D2';
const FLOOR_B = '#D9C7AA';

// luzinha de Natal: pisca em fases diferentes
const bulb = (x: number, y: number, i: number, t: number, r = 10) => {
  const cols = [PALETTE.vermelho, PALETTE.amarelo, PALETTE.verde, PALETTE.azulClaro];
  const on = Math.sin(t * 4 + i * 1.7) > -0.2;
  return (
    <g key={`b${i}`}>
      {on ? <circle cx={x} cy={y} r={r * 2.4} fill={cols[i % 4]} opacity={0.25} /> : null}
      <circle cx={x} cy={y} r={r} fill={cols[i % 4]} opacity={on ? 1 : 0.45} stroke={K} strokeWidth={2.5} />
    </g>
  );
};

const Ceiling: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="shop-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE6F5" /><stop offset="1" stopColor="#E8F6FB" /></linearGradient>
    </defs>
    <rect x={-400} y={-300} width={6000} height={420} fill="#D7C8B0" />
    {/* claraboia */}
    {Array.from({length: 9}).map((_, i) => (
      <g key={i} transform={`translate(${i * 640 - 200},-260)`}>
        <rect x={0} y={0} width={560} height={300} fill="url(#shop-sky)" stroke={K} strokeWidth={6} />
        <path d="M280,0 L280,300 M0,150 L560,150" stroke="#9AA7B8" strokeWidth={8} />
      </g>
    ))}
    {/* guirlanda com luzinhas */}
    <path d="M-400,150 Q-100,260 200,150 T800,150 T1400,150 T2000,150 T2600,150 T3200,150 T3800,150 T4400,150 T5000,150 T5600,150" fill="none" stroke="#2F7A4E" strokeWidth={26} strokeLinecap="round" />
    {Array.from({length: 40}).map((_, i) => bulb(-380 + i * 150, 168 + Math.sin(((i * 150) / 600) * Math.PI * 2) * 40, i, t, 9))}
    {/* bolas penduradas */}
    {Array.from({length: 12}).map((_, i) => {
      const x = -100 + i * 480 + 240, len = 120 + hash(i) * 120;
      const sw = Math.sin(t * 1.3 + i) * 4;
      return (
        <g key={i} transform={`rotate(${sw},${x},150)`}>
          <path d={`M${x},150 L${x},${150 + len}`} stroke="#8A6A35" strokeWidth={4} />
          <circle cx={x} cy={180 + len} r={32} fill={[PALETTE.vermelho, '#E8B923', PALETTE.verde][i % 3]} stroke={K} strokeWidth={5} />
          <circle cx={x - 10} cy={170 + len} r={8} fill={PALETTE.branco} opacity={0.6} />
        </g>
      );
    })}
  </g>
);

type Store = {x: number; w: number; name: string; color: string; awning: string; items: 'roupas' | 'presentes' | 'brinquedos' | 'calcados' | 'eletro'};
const STORES: Store[] = [
  {x: 200, w: 760, name: 'MODAS', color: '#F6D6DC', awning: PALETTE.vermelho, items: 'roupas'},
  {x: 1100, w: 760, name: 'BRINQUEDOS', color: '#D8EEF7', awning: PALETTE.azulClaro, items: 'brinquedos'},
  {x: 1950, w: 620, name: 'CALÇADOS', color: '#E9E1F5', awning: PALETTE.roxo, items: 'calcados'},
  {x: SHOPPING.giftShop.x, w: SHOPPING.giftShop.w, name: 'PRESENTES', color: '#FFF0C9', awning: PALETTE.verde, items: 'presentes'},
  {x: 4500, w: 760, name: 'ELETRO', color: '#DDE6EE', awning: '#3A4A63', items: 'eletro'},
];

const StoreItems: React.FC<{s: Store}> = ({s}) => {
  const xs = [0.2, 0.42, 0.64, 0.86].map((k) => s.x + s.w * k);
  return (
    <g>
      {s.items === 'roupas' ? xs.map((x, i) => (
        <g key={i} transform={`translate(${x},860)`}>
          <path d="M-50,-60 L-20,-80 L20,-80 L50,-60 L40,-30 L30,-36 L30,60 L-30,60 L-30,-36 L-40,-30 Z" fill={[PALETTE.laranja, PALETTE.azulClaro, PALETTE.amarelo, PALETTE.roxo][i]} stroke={K} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )) : null}
      {s.items === 'brinquedos' ? xs.map((x, i) => (
        <g key={i} transform={`translate(${x},900)`}>
          {i % 2 ? <g><circle r={44} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} /><path d="M-44,0 Q0,30 44,0" fill="none" stroke={PALETTE.branco} strokeWidth={6} /></g>
            : <g><rect x={-50} y={-40} width={100} height={80} rx={10} fill={PALETTE.amarelo} stroke={K} strokeWidth={4} /><rect x={-10} y={-40} width={20} height={80} fill={PALETTE.vermelho} /></g>}
        </g>
      )) : null}
      {s.items === 'calcados' ? xs.slice(0, 3).map((x, i) => (
        <g key={i} transform={`translate(${x},920)`}>
          <path d="M-60,14 L-60,-14 Q-52,-32 -20,-30 L8,-8 Q38,-2 56,6 Q64,14 58,22 L-60,22 Z" fill={[PALETTE.vermelho, PALETTE.azulEscuro, PALETTE.verde][i]} stroke={K} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-62} y={18} width={124} height={12} rx={6} fill={PALETTE.branco} stroke={K} strokeWidth={3} />
        </g>
      )) : null}
      {s.items === 'presentes' ? xs.map((x, i) => (
        <g key={i} transform={`translate(${x},${900 - (i % 2) * 30})`}>
          <rect x={-54} y={-46} width={108} height={92} rx={8} fill={[PALETTE.vermelho, PALETTE.verde, PALETTE.azulClaro, PALETTE.roxo][i]} stroke={K} strokeWidth={4} />
          <rect x={-8} y={-46} width={16} height={92} fill={PALETTE.amarelo} />
          <rect x={-54} y={-8} width={108} height={16} fill={PALETTE.amarelo} />
          <path d="M0,-46 Q-30,-80 -10,-80 Q0,-70 0,-46 Q0,-70 10,-80 Q30,-80 0,-46" fill={PALETTE.amarelo} stroke={K} strokeWidth={3} />
        </g>
      )) : null}
      {s.items === 'eletro' ? xs.slice(0, 3).map((x, i) => (
        <g key={i} transform={`translate(${x},880)`}>
          <rect x={-80} y={-55} width={160} height={100} rx={8} fill="#22283A" stroke={K} strokeWidth={5} />
          <rect x={-68} y={-44} width={136} height={78} fill={[PALETTE.azulClaro, PALETTE.verde, PALETTE.amarelo][i]} opacity={0.8} />
          <rect x={-8} y={45} width={16} height={20} fill="#22283A" />
        </g>
      )) : null}
    </g>
  );
};

const Storefront: React.FC<{s: Store; t: number; promo?: number}> = ({s, t, promo = 0}) => (
  <g>
    {/* fachada */}
    <rect x={s.x} y={420} width={s.w} height={900} fill={WALL_DARK} stroke={K} strokeWidth={O} />
    <rect x={s.x + 30} y={600} width={s.w - 60} height={560} fill={s.color} stroke={K} strokeWidth={O} />
    {/* reflexo no vidro */}
    <path d={`M${s.x + 60},620 L${s.x + 160},620 L${s.x + 60},760 Z`} fill={PALETTE.branco} opacity={0.35} />
    <StoreItems s={s} />
    {/* toldo listrado */}
    {Array.from({length: Math.floor(s.w / 80)}).map((_, i) => (
      <path key={i} d={`M${s.x + i * 80},520 L${s.x + i * 80 + 80},520 L${s.x + i * 80 + 80},590 Q${s.x + i * 80 + 40},620 ${s.x + i * 80},590 Z`} fill={i % 2 ? PALETTE.branco : s.awning} stroke={K} strokeWidth={4} />
    ))}
    {/* letreiro genérico */}
    <rect x={s.x + s.w / 2 - 210} y={430} width={420} height={80} rx={16} fill={s.awning} stroke={K} strokeWidth={5} />
    <text x={s.x + s.w / 2} y={486} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={50} fill={PALETTE.branco}>{s.name}</text>
    {/* porta */}
    <rect x={s.x + s.w / 2 - 90} y={960} width={180} height={360} fill="#BFE6F5" stroke={K} strokeWidth={5} opacity={0.85} />
    {/* vitrine do parcelamento (só na loja de presentes) */}
    {s.items === 'presentes' ? (
      <g transform={`translate(${s.x + s.w / 2},760) rotate(-4)`}>
        {promo > 0 ? <rect x={-250} y={-90} width={500} height={180} rx={24} fill={PALETTE.amarelo} opacity={0.35 * promo} /> : null}
        <rect x={-220} y={-70} width={440} height={140} rx={18} fill={Math.sin(t * 6) > 0 || promo === 0 ? PALETTE.vermelho : '#B8222C'} stroke={K} strokeWidth={6} />
        <text y={10} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={70} fill={PALETTE.branco}>10× SEM</text>
        <text y={60} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={44} fill={PALETTE.amarelo}>JUROS</text>
      </g>
    ) : null}
  </g>
);

const Floor: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="shop-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={FLOOR_A} /><stop offset="1" stopColor={FLOOR_B} /></linearGradient>
    </defs>
    <rect x={-400} y={SHOPPING.floorY} width={6000} height={900} fill="url(#shop-floor)" />
    {Array.from({length: 40}).map((_, i) => <path key={i} d={`M${-400 + i * 160},${SHOPPING.floorY} L${-1200 + i * 220},2200`} stroke="#CDB894" strokeWidth={4} opacity={0.6} />)}
    {[1400, 1520, 1690, 1930].map((y) => <path key={y} d={`M-400,${y} L5600,${y}`} stroke="#CDB894" strokeWidth={4} opacity={0.6} />)}
    {/* faixa de reflexo do piso encerado */}
    <rect x={-400} y={SHOPPING.floorY + 10} width={6000} height={60} fill={PALETTE.branco} opacity={0.25} />
  </g>
);

const Tree: React.FC<{t: number}> = ({t}) => {
  const {x, base} = SHOPPING.tree;
  const tiers = [{w: 620, y: base - 120}, {w: 520, y: base - 360}, {w: 400, y: base - 580}, {w: 270, y: base - 770}];
  return (
    <g>
      <ellipse cx={x} cy={base - 400} rx={520} ry={600} fill={PALETTE.amarelo} opacity={0.12 + 0.04 * Math.sin(t * 2)} />
      <rect x={x - 50} y={base - 140} width={100} height={150} fill={PALETTE.marrom} stroke={K} strokeWidth={5} />
      <rect x={x - 150} y={base - 20} width={300} height={70} rx={10} fill={PALETTE.vermelho} stroke={K} strokeWidth={5} />
      {tiers.map((tr, i) => <path key={i} d={`M${x - tr.w / 2},${tr.y} L${x},${tr.y - 330} L${x + tr.w / 2},${tr.y} Z`} fill={i % 2 ? '#2F8A57' : PALETTE.verde} stroke={K} strokeWidth={O} strokeLinejoin="round" />)}
      {Array.from({length: 30}).map((_, i) => {
        const tr = tiers[i % 4];
        const k = hash(i + 4);
        const yy = tr.y - 30 - hash(i + 9) * 220;
        const half = ((tr.y - yy) / 330) * (tr.w / 2) * 0.9;
        return bulb(x + (k - 0.5) * 2 * half, yy, i, t, 12);
      })}
      <path d={`M${x},${base - 1160} l22,48 l52,6 l-40,34 l12,52 l-46,-28 l-46,28 l12,-52 l-40,-34 l52,-6 Z`} fill="#E8B923" stroke={K} strokeWidth={5} transform={`rotate(${Math.sin(t * 1.5) * 4},${x},${base - 1110})`} />
      {/* presentes ao pé da árvore */}
      {[-260, -150, 150, 270].map((dx, i) => (
        <g key={dx} transform={`translate(${x + dx},${base + 30})`}>
          <rect x={-50} y={-70} width={100} height={70} rx={6} fill={[PALETTE.azulClaro, PALETTE.roxo, PALETTE.laranja, PALETTE.vermelho][i]} stroke={K} strokeWidth={4} />
          <rect x={-7} y={-70} width={14} height={70} fill={PALETTE.amarelo} />
        </g>
      ))}
    </g>
  );
};

// Balcão do caixa (loja de presentes): prop de mundo (parallax 1), desenhado DEPOIS de quem fica atrás dele.
export const ShoppingCounter: React.FC<{x?: number; baseY?: number; height?: number; width?: number}> = ({x = SHOPPING.counter.x, baseY = SHOPPING.characterY + 10, height = 300, width = 560}) => {
  const top = baseY - height;
  return (
    <g>
      <ellipse cx={x} cy={baseY + 4} rx={width / 2 + 30} ry={22} fill={K} opacity={0.16} />
      <rect x={x - width / 2} y={top} width={width} height={height} rx={14} fill={PALETTE.verde} stroke={K} strokeWidth={O} />
      <rect x={x - width / 2 + 30} y={top + 50} width={width - 60} height={height - 90} rx={10} fill="#12704A" stroke={K} strokeWidth={4} />
      <rect x={x - width / 2 - 24} y={top - 30} width={width + 48} height={40} rx={10} fill={PALETTE.marrom} stroke={K} strokeWidth={5} />
      <text x={x} y={top + 150} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={64} fill={PALETTE.branco}>CAIXA</text>
      {[0, 1, 2].map((i) => <circle key={i} cx={x - 120 + i * 120} cy={top + 225} r={14} fill={['#E63946', '#FFD23F', '#FFFFFF'][i]} stroke={K} strokeWidth={4} />)}
    </g>
  );
};

export type ShoppingProps = {t?: number; promo?: number};

export const shoppingLayers = (p: ShoppingProps): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'shop-01-parede', parallax: 0.75, node: <g><rect x={-400} y={-300} width={6000} height={1700} fill={WALL} /><Ceiling t={t} /></g>},
      {id: 'shop-02-lojas', parallax: 0.9, node: <g>{STORES.map((s) => <Storefront key={s.name} s={s} t={t} promo={s.items === 'presentes' ? p.promo ?? 0 : 0} />)}</g>},
      {id: 'shop-03-piso', parallax: 0.97, node: <g><Floor /><Tree t={t} /></g>},
    ],
    foreground: [{id: 'shop-07-luz', parallax: 1, node: <rect x={-400} y={-300} width={6000} height={2500} fill="#FFE7A8" opacity={0.05} />}],
  };
};

// Maquininha de cartão genérica (segurada pelo vendedor ou sobre o balcão)
export const CardMachine: React.FC<{width?: number; screen?: string; ok?: number}> = ({width = 120, screen = 'R$ 1.500', ok = 0}) => {
  const k = width / 120;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-50} y={-90} width={100} height={180} rx={18} fill="#3A4A63" stroke={K} strokeWidth={5} />
      <rect x={-38} y={-76} width={76} height={50} rx={6} fill={ok > 0.5 ? PALETTE.verde : '#CFE8D8'} stroke={K} strokeWidth={3} />
      <text y={-44} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={screen.length > 8 ? 14 : 18} fill={ok > 0.5 ? PALETTE.branco : PALETTE.preto}>{ok > 0.5 ? 'À VISTA ✓' : screen}</text>
      {Array.from({length: 9}).map((_, i) => <rect key={i} x={-34 + (i % 3) * 24} y={-14 + Math.floor(i / 3) * 24} width={18} height={16} rx={4} fill="#E6EEF7" stroke={K} strokeWidth={2} />)}
      <rect x={-44} y={80} width={88} height={14} rx={4} fill="#22283A" />
    </g>
  );
};
