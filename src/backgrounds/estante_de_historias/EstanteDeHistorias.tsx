// estante_de_historias (NOVO, D17): a "casa" da linha Causos do Dinheiro. Biblioteca aconchegante com uma estante
// de madeira cheia de livros, luminária de luz quente, tapete e poltrona. Dois volumes de destaque saem da estante
// e se abrem: "COMÉDIA" e "DINHEIRO NA HISTÓRIA". Ilustrações genéricas (sem marcas, sem moedas reais copiadas).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const ESTANTE = {
  width: 3400,
  height: 1920,
  floorY: 1460,
  shelf: {x: 700, y: 260, w: 2000, h: 1200, rows: 4},
  // posição (na estante) dos dois volumes de destaque
  comedia: {x: 1250, row: 1},
  historia: {x: 2050, row: 2},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const WOOD = '#8B5E3C';
const WOOD_D = '#6B4428';
const BOOK_COLORS = ['#C0392B', '#2C67A3', '#168A55', '#E8A33A', '#7952B3', '#D35400', '#1F6F78', '#B05A9E', '#5D6D7E', '#A04000'];

const rowY = (r: number) => ESTANTE.shelf.y + 40 + r * (ESTANTE.shelf.h / ESTANTE.shelf.rows);
const ROW_H = ESTANTE.shelf.h / ESTANTE.shelf.rows;

const Parede: React.FC = () => (
  <g>
    <rect x={-600} y={-400} width={ESTANTE.width + 1200} height={ESTANTE.floorY + 400} fill="#F3E3C7" />
    {Array.from({length: 30}).map((_, i) => <rect key={i} x={-600 + i * 160} y={-400} width={70} height={ESTANTE.floorY + 400} fill="#EBD6B3" />)}
    <rect x={-600} y={ESTANTE.floorY - 60} width={ESTANTE.width + 1200} height={60} fill="#D9BE94" stroke={K} strokeWidth={O} />
  </g>
);

const Piso: React.FC = () => (
  <g>
    <rect x={-600} y={ESTANTE.floorY} width={ESTANTE.width + 1200} height={700} fill="#B07A4A" />
    {Array.from({length: 20}).map((_, i) => <path key={i} d={`M${-600 + i * 260},${ESTANTE.floorY} l-120,700`} stroke="#94633A" strokeWidth={5} />)}
    {/* tapete */}
    <ellipse cx={1700} cy={ESTANTE.floorY + 230} rx={1000} ry={170} fill="#B03A48" stroke={K} strokeWidth={O} />
    <ellipse cx={1700} cy={ESTANTE.floorY + 230} rx={860} ry={130} fill="none" stroke="#F2C14E" strokeWidth={10} strokeDasharray="30 22" />
  </g>
);

// lombadas: altura/largura variadas e pseudo-aleatórias (determinísticas)
const Lombadas: React.FC<{row: number; skip?: number[]}> = ({row, skip = []}) => {
  const {x, w} = ESTANTE.shelf;
  const base = rowY(row) + ROW_H - 70;
  const out: React.ReactNode[] = [];
  let cx = x + 50;
  let i = 0;
  while (cx < x + w - 80) {
    const bw = 46 + ((i * 37 + row * 11) % 40);
    const bh = 170 + ((i * 53 + row * 29) % 90);
    const lean = (i * 7 + row) % 11 === 0 ? 8 : 0;
    const hide = skip.some((s) => Math.abs(s - cx) < 90);
    if (!hide) {
      const c = BOOK_COLORS[(i + row * 3) % BOOK_COLORS.length];
      out.push(
        <g key={i} transform={`rotate(${lean},${cx},${base})`}>
          <rect x={cx} y={base - bh} width={bw} height={bh} rx={6} fill={c} stroke={K} strokeWidth={4} />
          <rect x={cx + 6} y={base - bh + 22} width={bw - 12} height={10} fill="#F2C14E" opacity={0.85} />
          <rect x={cx + 6} y={base - 40} width={bw - 12} height={8} fill="#F2C14E" opacity={0.6} />
        </g>,
      );
    }
    cx += bw + 6;
    i++;
  }
  return <g>{out}</g>;
};

const Estante: React.FC<{gaps: Record<number, number[]>}> = ({gaps}) => {
  const {x, y, w, h, rows} = ESTANTE.shelf;
  return (
    <g>
      <rect x={x - 40} y={y - 40} width={w + 80} height={h + 120} rx={16} fill={WOOD} stroke={K} strokeWidth={O} />
      <rect x={x} y={y} width={w} height={h} fill={WOOD_D} />
      {Array.from({length: rows}).map((_, r) => (
        <g key={r}>
          <Lombadas row={r} skip={gaps[r]} />
          <rect x={x - 20} y={rowY(r) + ROW_H - 70} width={w + 40} height={34} fill={WOOD} stroke={K} strokeWidth={5} />
        </g>
      ))}
      <rect x={x - 70} y={y - 80} width={w + 140} height={56} rx={12} fill={WOOD} stroke={K} strokeWidth={O} />
    </g>
  );
};

const Luminaria: React.FC<{x: number}> = ({x}) => (
  <g>
    <ellipse cx={x} cy={ESTANTE.floorY - 10} rx={300} ry={60} fill="#FFE7A0" opacity={0.35} />
    <path d={`M${x - 90},${ESTANTE.floorY - 760} L${x + 90},${ESTANTE.floorY - 760} L${x + 300},${ESTANTE.floorY} L${x - 300},${ESTANTE.floorY} Z`} fill="#FFE7A0" opacity={0.12} />
    <rect x={x - 10} y={ESTANTE.floorY - 760} width={20} height={760} fill="#4A3B2E" stroke={K} strokeWidth={3} />
    <ellipse cx={x} cy={ESTANTE.floorY} rx={80} ry={18} fill="#4A3B2E" stroke={K} strokeWidth={4} />
    <path d={`M${x - 110},${ESTANTE.floorY - 760} L${x - 70},${ESTANTE.floorY - 900} L${x + 70},${ESTANTE.floorY - 900} L${x + 110},${ESTANTE.floorY - 760} Z`} fill="#F2C14E" stroke={K} strokeWidth={O} strokeLinejoin="round" />
  </g>
);

const Poltrona: React.FC<{x: number}> = ({x}) => (
  <g>
    <rect x={x - 200} y={ESTANTE.floorY - 420} width={400} height={330} rx={70} fill="#2C67A3" stroke={K} strokeWidth={O} />
    <rect x={x - 230} y={ESTANTE.floorY - 220} width={460} height={170} rx={50} fill="#3478BE" stroke={K} strokeWidth={O} />
    <rect x={x - 260} y={ESTANTE.floorY - 300} width={90} height={250} rx={40} fill="#2C67A3" stroke={K} strokeWidth={O} />
    <rect x={x + 170} y={ESTANTE.floorY - 300} width={90} height={250} rx={40} fill="#2C67A3" stroke={K} strokeWidth={O} />
    <rect x={x - 200} y={ESTANTE.floorY - 50} width={30} height={50} fill={WOOD_D} />
    <rect x={x + 170} y={ESTANTE.floorY - 50} width={30} height={50} fill={WOOD_D} />
  </g>
);

export type EstanteProps = {t?: number; pulled?: {comedia?: boolean; historia?: boolean}};

export const estanteLayers = (p: EstanteProps): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const gaps: Record<number, number[]> = {};
  if (p.pulled?.comedia) gaps[ESTANTE.comedia.row] = [ESTANTE.comedia.x];
  if (p.pulled?.historia) gaps[ESTANTE.historia.row] = [...(gaps[ESTANTE.historia.row] ?? []), ESTANTE.historia.x];
  return {
    background: [
      {id: 'est-01-parede', parallax: 0.85, node: <Parede />},
      {id: 'est-02-estante', parallax: 0.95, node: <Estante gaps={gaps} />},
      {id: 'est-03-piso', parallax: 1, node: <g><Piso /><Luminaria x={420} /><Poltrona x={3030} /></g>},
    ],
    foreground: [{id: 'est-07-luz', parallax: 1, node: <rect x={-600} y={-400} width={ESTANTE.width + 1200} height={2600} fill="#FFB85C" opacity={0.06} />}],
  };
};

// ---------------- volume de destaque ----------------
// closed→open: 0 = fechado (capa), 1 = aberto (páginas com `children`). Coordenadas centradas no livro.
export const LivroCauso: React.FC<{titulo: string[]; cor: string; icone: React.ReactNode; open?: number; w?: number; left?: React.ReactNode; children?: React.ReactNode}> = ({titulo, cor, icone, open = 0, w = 520, left, children}) => {
  const h = w * 1.32;
  const o = Math.max(0, Math.min(1, open));
  const coverScale = Math.cos(o * Math.PI); // a capa gira sobre a lombada (esquerda) e vira para a esquerda
  const pages = (
    <g>
      <rect x={-w} y={-h / 2} width={w} height={h} rx={14} fill="#FFF8E7" stroke={K} strokeWidth={O} />
      <rect x={0} y={-h / 2} width={w} height={h} rx={14} fill="#FFF8E7" stroke={K} strokeWidth={O} />
      <path d={`M0,${-h / 2} L0,${h / 2}`} stroke={K} strokeWidth={6} />
      {left ? <g transform={`translate(${-w / 2},0)`}>{left}</g> : Array.from({length: 6}).map((_, i) => <path key={i} d={`M${-w + 50},${-h / 2 + 90 + i * 60} L${-60},${-h / 2 + 90 + i * 60}`} stroke="#D9CBAE" strokeWidth={8} strokeLinecap="round" />)}
      <g transform={`translate(${w / 2},0)`}>{children}</g>
    </g>
  );
  const cover = (
    <g transform={`scale(${coverScale},1)`}>
      <rect x={0} y={-h / 2} width={w} height={h} rx={18} fill={coverScale >= 0 ? cor : '#E9DCC0'} stroke={K} strokeWidth={O} />
      {coverScale >= 0 ? (
        <g>
          <rect x={26} y={-h / 2 + 26} width={w - 52} height={h - 52} rx={12} fill="none" stroke="#F2C14E" strokeWidth={8} />
          <g transform={`translate(${w / 2},${-h * 0.12})`}>{icone}</g>
          {titulo.map((l, i) => (
            <text key={i} x={w / 2} y={h * 0.2 + i * w * 0.13} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.12} fill={PALETTE.branco} stroke={K} strokeWidth={6} paintOrder="stroke">{l}</text>
          ))}
        </g>
      ) : null}
    </g>
  );
  return (
    <g>
      <ellipse cx={0} cy={h / 2 + 40} rx={w * 0.9} ry={40} fill={K} opacity={0.18} />
      {o > 0.02 ? pages : null}
      {o < 0.98 ? cover : null}
    </g>
  );
};

// ícones das capas
export const IconeRisada: React.FC = () => (
  <g>
    <circle r={110} fill="#FFD447" stroke={K} strokeWidth={O} />
    <path d="M-52,-30 q16,-22 32,0 M20,-30 q16,-22 32,0" fill="none" stroke={K} strokeWidth={9} strokeLinecap="round" />
    <path d="M-62,18 Q0,100 62,18 Z" fill="#7A1E1E" stroke={K} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-80,-10 q-24,30 -10,56 M80,-10 q24,30 10,56" fill="none" stroke="#69C5E8" strokeWidth={8} strokeLinecap="round" />
  </g>
);
export const IconeAmpulhetaMoeda: React.FC = () => (
  <g>
    <circle r={110} fill="#F2C14E" stroke={K} strokeWidth={O} />
    <circle r={82} fill="none" stroke="#B7892E" strokeWidth={8} />
    <path d="M-40,-62 L40,-62 L6,0 L40,62 L-40,62 L-6,0 Z" fill="#FFF3D1" stroke={K} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-22,48 L22,48 L0,20 Z M-16,-50 L16,-50 L0,-26 Z" fill="#D89A4E" />
  </g>
);

// ilustração de "Comédia": a casca de banana e o tombo (estrelinhas), clássico de humor físico, sem personagem real
export const CascaTombo: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <g transform="translate(0,40)">
      <ellipse cx={0} cy={62} rx={120} ry={14} fill={K} opacity={0.15} />
      {/* casca aberta: 3 abas caídas + miolo com o cabinho */}
      <path d="M-14,0 C-60,10 -100,40 -112,58 C-80,62 -46,52 -16,30 Z" fill="#FFD447" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M14,0 C60,10 100,40 112,58 C80,62 46,52 16,30 Z" fill="#FFD447" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-12,20 C-20,46 -10,62 0,64 C10,62 20,46 12,20 Z" fill="#F2C14E" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-18,4 C-22,-40 -14,-70 -4,-86 L6,-84 C12,-66 18,-40 18,4 Z" fill="#FFE27A" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-6} y={-102} width={12} height={20} rx={4} fill="#7A4A2B" stroke={K} strokeWidth={4} />
      <path d="M-60,30 Q-84,44 -96,54 M60,30 Q84,44 96,54" fill="none" stroke="#D9A520" strokeWidth={4} strokeLinecap="round" />
    </g>
    {[0, 1, 2, 3, 4].map((i) => {
      const a = t * 3 + (i / 5) * Math.PI * 2;
      return <path key={i} transform={`translate(${Math.cos(a) * 90},${-80 + Math.sin(a) * 26})`} d="M0,-18 L5,-5 L18,-5 L8,3 L12,17 L0,9 L-12,17 L-8,3 L-18,-5 L-5,-5 Z" fill="#FFD447" stroke={K} strokeWidth={3} />;
    })}
    <text y={170} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={PALETTE.vermelho}>KKKK</text>
  </g>
);

// ilustrações de "Dinheiro na História"
// 1) etiqueta de preço trocando sem parar (inflação: "o preço mudava todo dia")
export const EtiquetaTrocando: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const vals = ['120', '180', '260', '390', '580', '870'];
  const k = Math.floor(t * 4) % vals.length;
  return (
    <g transform={`scale(${s})`}>
      <path d="M-120,-60 L90,-60 L130,0 L90,60 L-120,60 Z" fill={PALETTE.amarelo} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={92} cy={0} r={10} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
      <text x={-20} y={22} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={64} fill={PALETTE.vermelho}>{vals[k]}</text>
      <path d="M150,-40 l26,-18 M150,0 l32,0 M150,40 l26,18" stroke={PALETTE.vermelho} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};
// 2) cédula antiga (genérica) virando cédula nova (troca de moeda)
export const CedulaTroca: React.FC<{k: number; s?: number}> = ({k, s = 1}) => {
  const a = Math.max(0, Math.min(1, k));
  const nota = (cor: string, txt: string, simb: string) => (
    <g>
      <rect x={-150} y={-70} width={300} height={140} rx={12} fill={cor} stroke={K} strokeWidth={6} />
      <circle cx={-80} cy={0} r={40} fill="none" stroke={K} strokeWidth={4} opacity={0.5} />
      <text x={60} y={14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={46} fill={K} opacity={0.8}>{txt}</text>
      <text x={-80} y={14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill={K} opacity={0.6}>{simb}</text>
    </g>
  );
  return (
    <g transform={`scale(${s})`}>
      <g transform={`scale(${Math.max(0.01, 1 - 2 * a)},1)`}>{a < 0.5 ? nota('#C9B79C', 'ANTIGA', '?') : null}</g>
      <g transform={`scale(${Math.max(0.01, 2 * a - 1)},1)`}>{a >= 0.5 ? nota('#9FD8B5', 'NOVA', '✓') : null}</g>
    </g>
  );
};
// 3) uma flor numa balança pesando mais que uma casinha (tulipas, 1637)
export const TulipaBalanca: React.FC<{tilt?: number; s?: number}> = ({tilt = 1, s = 1}) => {
  const ang = -12 * tilt; // o lado da flor desce
  return (
    <g transform={`scale(${s})`}>
      <path d="M-20,120 L20,120 L8,-40 L-8,-40 Z" fill="#8E8E8E" stroke={K} strokeWidth={5} />
      <rect x={-70} y={116} width={140} height={20} rx={8} fill="#6E6E6E" stroke={K} strokeWidth={5} />
      <g transform={`translate(0,-46) rotate(${ang})`}>
        <rect x={-180} y={-8} width={360} height={16} rx={8} fill="#8E8E8E" stroke={K} strokeWidth={5} />
        <g transform={`translate(-160,0) rotate(${-ang})`}>
          <path d="M-50,40 L50,40 L30,70 L-30,70 Z" fill="#B8B8B8" stroke={K} strokeWidth={4} />
          <path d="M0,40 L0,-20" stroke={PALETTE.verde} strokeWidth={8} />
          <path d="M-22,-20 Q-26,-62 0,-58 Q26,-62 22,-20 Q0,-6 -22,-20 Z" fill="#E63946" stroke={K} strokeWidth={5} />
          <path d="M0,-58 L0,-24" stroke={K} strokeWidth={3} opacity={0.5} />
        </g>
        <g transform={`translate(160,0) rotate(${-ang})`}>
          <path d="M-50,40 L50,40 L30,70 L-30,70 Z" fill="#B8B8B8" stroke={K} strokeWidth={4} />
          <rect x={-28} y={0} width={56} height={40} fill="#F6C85F" stroke={K} strokeWidth={4} />
          <path d="M-36,2 L0,-30 L36,2 Z" fill="#B5523B" stroke={K} strokeWidth={4} strokeLinejoin="round" />
        </g>
      </g>
    </g>
  );
};
