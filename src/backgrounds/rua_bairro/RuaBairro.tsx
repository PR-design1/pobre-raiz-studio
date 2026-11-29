// rua_bairro (Cap. 10, nº "cidade/rua"): a rua do bairro do Zé no fim de tarde. Céu laranja/rosa com sol baixo,
// prédios distantes em silhueta, casinhas coloridas com janelas que acendem, padaria e mercadinho GENÉRICOS
// (sem marcas), ponto de ônibus, árvores, fiação, calçada e rua. Postes acendem com `lights` (0..1).
// Mundo largo (5600 × 1920) para o travelling da caminhada; calçada a partir de y = 1360.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const RUA = {
  width: 5600,
  height: 1920,
  sidewalkY: 1360,
  characterY: 1640,
  characterScale: 1.0,
  zeHouse: {x: 4700}, // a casa do Zé (porta azul) no fim da rua
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);

const Sky: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="rua-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6C7FD8" />
        <stop offset="0.45" stopColor="#F49AA0" />
        <stop offset="0.8" stopColor="#FFC27A" />
        <stop offset="1" stopColor="#FFDFA0" />
      </linearGradient>
      <radialGradient id="rua-sol">
        <stop offset="0" stopColor="#FFF3C2" />
        <stop offset="0.5" stopColor="#FFD76A" stopOpacity="0.9" />
        <stop offset="1" stopColor="#FFB45A" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-800} y={-400} width={RUA.width + 1600} height={2000} fill="url(#rua-ceu)" />
    <circle cx={3300} cy={930} r={420} fill="url(#rua-sol)" />
    <circle cx={3300} cy={930} r={120} fill="#FFE9A8" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const x = ((i * 900 + t * 18) % (RUA.width + 1200)) - 600;
      const y = 220 + ((i * 173) % 300);
      return (
        <g key={i} transform={`translate(${x},${y})`} opacity={0.8}>
          <ellipse rx={150} ry={34} fill="#FFE1C9" />
          <ellipse cx={-80} cy={10} rx={90} ry={26} fill="#FFE1C9" />
          <ellipse cx={90} cy={12} rx={80} ry={22} fill="#FFE1C9" />
        </g>
      );
    })}
  </g>
);

// silhueta da cidade ao longe
const FarCity: React.FC = () => (
  <g fill="#9C7FB8" opacity={0.75}>
    {Array.from({length: 26}).map((_, i) => {
      const w = 150 + ((i * 53) % 120);
      const h = 220 + ((i * 97) % 340);
      const x = -600 + i * 260;
      return <rect key={i} x={x} y={1180 - h} width={w} height={h + 200} />;
    })}
  </g>
);

type Casa = {x: number; w: number; h: number; cor: string; telhado: string; porta: string; tipo?: 'padaria' | 'mercadinho' | 'ze'};
const CASAS: Casa[] = [
  {x: -300, w: 620, h: 430, cor: '#F6C85F', telhado: '#B5523B', porta: '#7A4A2B'},
  {x: 400, w: 760, h: 480, cor: '#F2F2F2', telhado: '#8E3B2E', porta: '#2C67A3', tipo: 'padaria'},
  {x: 1240, w: 560, h: 410, cor: '#9AD3C4', telhado: '#5C4A8A', porta: '#7A4A2B'},
  {x: 1880, w: 640, h: 450, cor: '#F4A3A8', telhado: '#8E3B2E', porta: '#168A55'},
  {x: 2600, w: 820, h: 470, cor: '#FFE08A', telhado: '#B5523B', porta: '#7A4A2B', tipo: 'mercadinho'},
  {x: 3500, w: 580, h: 420, cor: '#C9B8F0', telhado: '#5C4A8A', porta: '#B05A9E'},
  {x: 4160, w: 1100, h: 460, cor: '#BFE3F5', telhado: '#8E3B2E', porta: '#2C67A3', tipo: 'ze'},
  {x: 5340, w: 640, h: 440, cor: '#F6C85F', telhado: '#B5523B', porta: '#7A4A2B'},
];

const Janela: React.FC<{x: number; y: number; w: number; h: number; lit: number}> = ({x, y, w, h, lit}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill={lit > 0.5 ? '#FFE7A0' : '#BFD9EE'} stroke={K} strokeWidth={O} />
    {lit > 0.5 ? <rect x={x - 20} y={y - 20} width={w + 40} height={h + 40} rx={20} fill="#FFE7A0" opacity={0.25} /> : null}
    <path d={`M${x + w / 2},${y} L${x + w / 2},${y + h} M${x},${y + h / 2} L${x + w},${y + h / 2}`} stroke={K} strokeWidth={4} />
  </g>
);

const Fachada: React.FC<{c: Casa; i: number; lights: number}> = ({c, i, lights}) => {
  const base = RUA.sidewalkY;
  const top = base - c.h;
  const lit = lights > (i % 3) * 0.25 + 0.1 ? 1 : 0;
  const placa = c.tipo === 'padaria' ? 'PADARIA' : c.tipo === 'mercadinho' ? 'MERCADINHO' : null;
  return (
    <g>
      <rect x={c.x} y={top} width={c.w} height={c.h} fill={c.cor} stroke={K} strokeWidth={O} />
      <path d={`M${c.x - 30},${top + 6} L${c.x + c.w / 2},${top - 150} L${c.x + c.w + 30},${top + 6} Z`} fill={c.telhado} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      {placa ? (
        <g>
          <rect x={c.x + 60} y={top + 30} width={c.w - 120} height={80} rx={14} fill={c.tipo === 'padaria' ? '#B5523B' : PALETTE.verde} stroke={K} strokeWidth={O} />
          <text x={c.x + c.w / 2} y={top + 88} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill={PALETTE.branco}>{placa}</text>
          {/* toldo listrado e vitrine */}
          {Array.from({length: 8}).map((_, k) => <path key={k} d={`M${c.x + 40 + k * ((c.w - 80) / 8)},${top + 140} l${(c.w - 80) / 8},0 l0,50 q${-(c.w - 80) / 16},26 ${-(c.w - 80) / 8},0 Z`} fill={k % 2 ? PALETTE.branco : c.tipo === 'padaria' ? '#B5523B' : PALETTE.verde} stroke={K} strokeWidth={3} />)}
          <rect x={c.x + 70} y={top + 220} width={c.w - 300} height={c.h - 220} fill={lit ? '#FFE7A0' : '#CFE6F2'} stroke={K} strokeWidth={O} />
          {c.tipo === 'padaria'
            ? [0, 1, 2, 3].map((k) => <ellipse key={k} cx={c.x + 140 + k * 100} cy={top + 330} rx={40} ry={20} fill="#D89A4E" stroke={K} strokeWidth={3} />)
            : [0, 1, 2, 3, 4].map((k) => <rect key={k} x={c.x + 110 + k * 80} y={top + 300} width={50} height={70} rx={6} fill={[PALETTE.vermelho, PALETTE.amarelo, PALETTE.azulClaro, PALETTE.laranja, PALETTE.roxo][k]} stroke={K} strokeWidth={3} />)}
          <rect x={c.x + c.w - 200} y={base - 260} width={130} height={260} rx={8} fill={c.porta} stroke={K} strokeWidth={O} />
        </g>
      ) : (
        <g>
          <Janela x={c.x + 60} y={top + 90} w={150} h={130} lit={lit} />
          {c.w > 640 ? <Janela x={c.x + c.w - 230} y={top + 90} w={150} h={130} lit={lit} /> : null}
          <rect x={c.x + c.w / 2 - 70} y={base - 250} width={140} height={250} rx={10} fill={c.porta} stroke={K} strokeWidth={O} />
          <circle cx={c.x + c.w / 2 + 40} cy={base - 120} r={9} fill={PALETTE.amarelo} stroke={K} strokeWidth={3} />
          {c.tipo === 'ze' ? (
            <g>
              {/* a casa do Zé: muro baixo, plantinha e número */}
              <rect x={c.x + 40} y={base - 90} width={c.w / 2 - 140} height={90} fill="#E7D7BF" stroke={K} strokeWidth={O} />
              <rect x={c.x + c.w / 2 + 100} y={base - 90} width={c.w / 2 - 140} height={90} fill="#E7D7BF" stroke={K} strokeWidth={O} />
              <circle cx={c.x + 120} cy={base - 120} r={46} fill={PALETTE.verde} stroke={K} strokeWidth={O} />
              <rect x={c.x + c.w / 2 - 34} y={top + 40} width={68} height={50} rx={8} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
              <text x={c.x + c.w / 2} y={top + 78} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill={K}>27</text>
            </g>
          ) : null}
        </g>
      )}
    </g>
  );
};

const Arvore: React.FC<{x: number}> = ({x}) => (
  <g>
    <rect x={x - 22} y={RUA.sidewalkY - 260} width={44} height={270} fill="#7A4A2B" stroke={K} strokeWidth={O} />
    <circle cx={x} cy={RUA.sidewalkY - 330} r={130} fill="#3FA45E" stroke={K} strokeWidth={O} />
    <circle cx={x - 90} cy={RUA.sidewalkY - 270} r={80} fill="#3FA45E" stroke={K} strokeWidth={O} />
    <circle cx={x + 90} cy={RUA.sidewalkY - 280} r={86} fill="#3FA45E" stroke={K} strokeWidth={O} />
    <ellipse cx={x - 30} cy={RUA.sidewalkY - 380} rx={50} ry={26} fill="#5CC07A" />
  </g>
);

const PontoOnibus: React.FC<{x: number}> = ({x}) => (
  <g>
    <rect x={x - 220} y={RUA.sidewalkY - 300} width={440} height={30} rx={10} fill="#2C67A3" stroke={K} strokeWidth={O} />
    <rect x={x - 200} y={RUA.sidewalkY - 270} width={14} height={270} fill="#5A6577" stroke={K} strokeWidth={3} />
    <rect x={x + 186} y={RUA.sidewalkY - 270} width={14} height={270} fill="#5A6577" stroke={K} strokeWidth={3} />
    <rect x={x - 170} y={RUA.sidewalkY - 110} width={340} height={26} rx={8} fill="#8B5E3C" stroke={K} strokeWidth={3} />
    <rect x={x + 220} y={RUA.sidewalkY - 380} width={90} height={90} rx={45} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
    <text x={x + 265} y={RUA.sidewalkY - 318} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#2C67A3">P</text>
    <rect x={x + 258} y={RUA.sidewalkY - 290} width={14} height={290} fill="#5A6577" stroke={K} strokeWidth={3} />
  </g>
);

const Poste: React.FC<{x: number; lights: number}> = ({x, lights}) => (
  <g>
    {lights > 0 ? <ellipse cx={x + 90} cy={RUA.sidewalkY + 40} rx={220} ry={50} fill="#FFE7A0" opacity={0.35 * lights} /> : null}
    {lights > 0 ? <path d={`M${x + 90},${RUA.sidewalkY - 610} L${x - 60},${RUA.sidewalkY + 40} L${x + 240},${RUA.sidewalkY + 40} Z`} fill="#FFE7A0" opacity={0.14 * lights} /> : null}
    <rect x={x - 12} y={RUA.sidewalkY - 640} width={24} height={660} fill="#4A5568" stroke={K} strokeWidth={3} />
    <path d={`M${x},${RUA.sidewalkY - 630} Q${x + 40},${RUA.sidewalkY - 680} ${x + 90},${RUA.sidewalkY - 640}`} fill="none" stroke="#4A5568" strokeWidth={14} strokeLinecap="round" />
    <ellipse cx={x + 90} cy={RUA.sidewalkY - 620} rx={40} ry={16} fill={lights > 0.3 ? '#FFF2B8' : '#D9D9D9'} stroke={K} strokeWidth={4} />
  </g>
);

const Chao: React.FC = () => {
  const y = RUA.sidewalkY;
  return (
    <g>
      <rect x={-800} y={y} width={RUA.width + 1600} height={330} fill="#D8CFC4" stroke={K} strokeWidth={O} />
      {Array.from({length: 40}).map((_, i) => <path key={i} d={`M${-800 + i * 180},${y} l-40,330`} stroke="#BDB2A4" strokeWidth={4} />)}
      <rect x={-800} y={y + 330} width={RUA.width + 1600} height={34} fill="#A79C8E" stroke={K} strokeWidth={O} />
      <rect x={-800} y={y + 364} width={RUA.width + 1600} height={1800} fill="#5B5F6B" />
      {Array.from({length: 30}).map((_, i) => <rect key={i} x={-800 + i * 260} y={y + 500} width={130} height={14} rx={7} fill="#F2E28A" />)}
    </g>
  );
};

// fiação entre os postes (camada da frente, bem fina)
const Fios: React.FC<{xs: number[]}> = ({xs}) => (
  <g fill="none" stroke="#3A3F4B" strokeWidth={4} opacity={0.8}>
    {xs.slice(0, -1).map((x, i) => <path key={i} d={`M${x},${RUA.sidewalkY - 600} Q${(x + xs[i + 1]) / 2},${RUA.sidewalkY - 520} ${xs[i + 1]},${RUA.sidewalkY - 600}`} />)}
  </g>
);

export type RuaProps = {t?: number; lights?: number};

export const ruaBairroLayers = (p: RuaProps): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  const lights = p.lights ?? 0;
  const postes = [600, 1900, 3200, 4500, 5800];
  return {
    background: [
      {id: 'rua-01-ceu', parallax: 0.3, node: <Sky t={t} />},
      {id: 'rua-02-cidade', parallax: 0.55, node: <FarCity />},
      {id: 'rua-03-casas', parallax: 0.92, node: <g>{CASAS.map((c, i) => <Fachada key={i} c={c} i={i} lights={lights} />)}<Arvore x={1210} /><Arvore x={3460} /><PontoOnibus x={2280} /></g>},
      {id: 'rua-04-chao', parallax: 1, node: <Chao />},
      // postes e fiação ficam na borda de trás da calçada: o personagem passa NA FRENTE deles
      {id: 'rua-05-postes', parallax: 1, node: <g><Fios xs={postes} />{postes.map((x) => <Poste key={x} x={x} lights={lights} />)}</g>},
    ],
    foreground: [],
  };
};
