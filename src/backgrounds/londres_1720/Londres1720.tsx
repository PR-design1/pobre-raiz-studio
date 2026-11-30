// londres_1720 (D17 · HISTORIA02, padrão de cenário v3 · D28): "Exchange Alley", a viela dos cafés onde se negociavam
// ações em 1720. Manhã nublada-dourada. Camadas: 0.25 céu com a cúpula da catedral ao longe (silhueta genérica) ·
// 0.6 fileira de prédios georgianos · 0.9 fachada do CAFÉ (placa pendurada com xícara, janelas de vidrinhos,
// lousa "AÇÕES"), lampiões a óleo · 1.0 rua de pedra em perspectiva com papéis de ações voando · 1.12 primeiro
// plano (carroça de entrega). Genérico: nenhum café ou companhia real nomeada na fachada.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const LONDRES = {width: 3400, height: 1920, floorY: 1380, characterY: 1700, horizonte: 980, fugaX: 1700} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const SOMBRA = '#3A2A22';

const Ceu: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="lo-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9DB3C9" />
        <stop offset="1" stopColor="#F2DDB6" />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-800} width={5800} height={2300} fill="url(#lo-ceu)" />
    {/* cúpula ao longe (genérica) */}
    <g transform="translate(2600,760)" opacity={0.55}>
      <rect x={-260} y={-120} width={520} height={260} fill="#8E9AAE" />
      <path d="M-200,-120 Q-200,-360 0,-380 Q200,-360 200,-120 Z" fill="#8E9AAE" />
      <rect x={-24} y={-470} width={48} height={100} fill="#8E9AAE" />
      <path d="M-10,-470 L0,-520 L10,-470 Z" fill="#8E9AAE" />
    </g>
    {[[500, 200], [1700, 120], [3100, 240]].map(([x, y], i) => (
      <path key={i} transform={`translate(${x + ((t * 8 + i * 300) % 400) - 200},${y}) scale(1.2)`} d="M-130,30 Q-130,-20 -66,-20 Q-44,-74 20,-62 Q74,-94 118,-42 Q172,-42 172,10 Q172,42 128,42 L-98,42 Q-130,42 -130,30 Z" fill="#F4F1EA" stroke={K} strokeWidth={O - 3} />
    ))}
  </g>
);

const PredioGeorgiano: React.FC<{x: number; w: number; h: number; cor: string}> = ({x, w, h, cor}) => {
  const y0 = 1380 - h;
  return (
    <g>
      <rect x={x} y={y0} width={w} height={h} fill={cor} stroke={K} strokeWidth={O - 1} />
      <rect x={x - 14} y={y0 - 30} width={w + 28} height={34} fill="#D8CDB8" stroke={K} strokeWidth={5} />
      <rect x={x + w * 0.15} y={y0 - 110} width={60} height={80} fill={cor} stroke={K} strokeWidth={5} />
      <rect x={x + w * 0.7} y={y0 - 90} width={50} height={60} fill={cor} stroke={K} strokeWidth={5} />
      {Array.from({length: 3}).map((_, r) => Array.from({length: 3}).map((__, c) => (
        <rect key={`${r}${c}`} x={x + 40 + c * ((w - 80) / 3)} y={y0 + 50 + r * 140} width={(w - 80) / 3 - 40} height={100} fill="#E9E1CF" stroke={K} strokeWidth={4} />
      )))}
      <rect x={x + w - 50} y={y0} width={50} height={h} fill={SOMBRA} opacity={0.12} />
    </g>
  );
};

const Fileira: React.FC = () => (
  <g>
    <PredioGeorgiano x={-900} w={480} h={720} cor="#A35D44" />
    <PredioGeorgiano x={-400} w={460} h={780} cor="#C9B48F" />
    <PredioGeorgiano x={80} w={480} h={700} cor="#8C4B3A" />
    <PredioGeorgiano x={3200} w={500} h={740} cor="#B6A27C" />
    <PredioGeorgiano x={3720} w={460} h={700} cor="#9A5640" />
  </g>
);

/** Fachada do café: madeira escura, janelas de vidrinhos, porta, placa com xícara balançando, lousa de "AÇÕES". */
const Cafe: React.FC<{t: number}> = ({t}) => {
  const x0 = 640, x1 = 3160, yb = 1380, yt = 460;
  return (
    <g>
      <rect x={x0} y={yt} width={x1 - x0} height={yb - yt} fill="#D9C7A6" stroke={K} strokeWidth={O} />
      {/* andar de cima: janelas */}
      {Array.from({length: 5}).map((_, i) => (
        <g key={i}>
          <rect x={x0 + 120 + i * 470} y={yt + 70} width={250} height={240} fill="#F3EAD8" stroke={K} strokeWidth={6} />
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={x0 + 130 + i * 470 + c * 78} y={yt + 80 + r * 76} width={72} height={70} fill="#C9DDE6" stroke={K} strokeWidth={3} />))}
          <rect x={x0 + 105 + i * 470} y={yt + 310} width={280} height={24} fill="#B8A684" stroke={K} strokeWidth={5} />
        </g>
      ))}
      <rect x={x0 - 20} y={yt + 380} width={x1 - x0 + 40} height={40} fill="#3B2A20" stroke={K} strokeWidth={6} />
      {/* térreo de madeira escura */}
      <rect x={x0} y={yt + 420} width={x1 - x0} height={yb - yt - 420} fill="#3E2A20" stroke={K} strokeWidth={O} />
      <rect x={x0 + 60} y={yt + 440} width={x1 - x0 - 120} height={70} fill="#2B1B14" stroke="#C9A24B" strokeWidth={6} />
      <text x={(x0 + x1) / 2} y={yt + 492} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={50} fill="#E9C46A">CAFÉ DA VIELA · NEGÓCIOS</text>
      {/* vitrines com vidrinhos e luz quente */}
      {[x0 + 120, x0 + 1640].map((wx) => (
        <g key={wx}>
          <rect x={wx} y={yt + 560} width={720} height={300} fill="#FFE2A0" stroke={K} strokeWidth={O} />
          {Array.from({length: 3}).map((_, r) => Array.from({length: 6}).map((__, c) => <rect key={`${r}${c}`} x={wx + 8 + c * 118} y={yt + 568 + r * 96} width={112} height={90} fill="none" stroke={K} strokeWidth={3} />))}
          {/* silhuetas de gente tomando café lá dentro */}
          {[120, 330, 560].map((sx, k) => (
            <g key={sx} opacity={0.35}>
              <circle cx={wx + sx} cy={yt + 680} r={34} fill="#3B2A20" />
              <rect x={wx + sx - 40} y={yt + 714} width={80} height={110} rx={20} fill="#3B2A20" />
              {k === 1 ? <path d={`M${wx + sx - 56},${yt + 650} L${wx + sx + 56},${yt + 650} L${wx + sx},${yt + 610} Z`} fill="#3B2A20" /> : null}
            </g>
          ))}
        </g>
      ))}
      {/* porta */}
      <rect x={x0 + 1040} y={yt + 560} width={420} height={yb - yt - 560} fill="#2B1B14" stroke={K} strokeWidth={O} />
      <rect x={x0 + 1070} y={yt + 590} width={160} height={200} fill="#FFE2A0" stroke={K} strokeWidth={4} />
      <rect x={x0 + 1270} y={yt + 590} width={160} height={200} fill="#FFE2A0" stroke={K} strokeWidth={4} />
      <circle cx={x0 + 1250} cy={yt + 760} r={12} fill="#C9A24B" stroke={K} strokeWidth={4} />
      {/* lousa "AÇÕES" ao lado da porta */}
      <g transform={`translate(${x0 + 1960},${yt + 560})`}>
        <rect x={0} y={0} width={0} height={0} />
      </g>
      <rect x={x0} y={yb - 40} width={x1 - x0} height={40} fill={SOMBRA} opacity={0.18} />
      {/* placa pendurada com xícara */}
      <path d={`M${x0 + 1250},${yt + 360} L${x0 + 1250},${yt + 340}`} stroke={K} strokeWidth={6} />
      <path d={`M${x1},${yt + 520} L${x1 + 160},${yt + 520}`} stroke="#3B2A20" strokeWidth={12} />
      <g transform={`translate(${x1 + 140},${yt + 530}) rotate(${Math.sin(t * 1.4) * 4})`}>
        <path d="M-40,0 L-40,36 M40,0 L40,36" stroke={K} strokeWidth={5} />
        <ellipse cx={0} cy={120} rx={110} ry={90} fill="#2B1B14" stroke="#C9A24B" strokeWidth={8} />
        <path d="M-46,90 L46,90 L36,160 L-36,160 Z" fill="#F3EAD8" stroke={K} strokeWidth={5} />
        <path d="M46,104 Q80,110 46,136" fill="none" stroke="#F3EAD8" strokeWidth={8} />
        <path d="M-14,80 q8,-20 0,-36 M14,80 q8,-20 0,-36" fill="none" stroke="#F3EAD8" strokeWidth={5} />
      </g>
      {/* lampiões a óleo */}
      {[x0 + 980, x0 + 1520].map((lx) => (
        <g key={lx} transform={`translate(${lx},${yt + 520})`}>
          <path d="M0,0 L0,40" stroke={K} strokeWidth={6} />
          <path d="M-30,40 L30,40 L24,120 L-24,120 Z" fill="#FFE08A" stroke={K} strokeWidth={6} strokeLinejoin="round" />
          <circle cx={0} cy={80} r={50} fill="#FFE9A8" opacity={0.25} />
        </g>
      ))}
    </g>
  );
};

/** Lousa de cotação das ações da "Companhia dos Mares do Sul" (o nome aparece só na narração): o preço sobe e cai.
 *  `valor` em libras (ex.: 128 → 1000 → 150). */
export const LousaAcoes: React.FC<{valor: number; subindo?: boolean; s?: number}> = ({valor, subindo = true, s = 1}) => {
  // lousa de cavalete detalhada: moldura de madeira com veios, giz com manchas, gráfico de giz (sobe ou sobe-e-despenca),
  // bandeja com giz e apagador. Cores com contorno escuro (padrão v3).
  const giz = '#F5F1E6';
  const cor = subindo ? '#9BE3B0' : '#FF8A80';
  const linha = subindo ? 'M-170,60 L-110,30 L-60,40 L0,0 L60,-10 L120,-50 L170,-70' : 'M-170,60 L-110,30 L-60,0 L-10,-40 L40,-70 L80,-80 L110,40 L170,70';
  return (
    <g transform={`scale(${s})`}>
      {/* cavalete */}
      <path d="M-180,330 L-140,-10 M180,330 L140,-10 M0,330 L0,120" stroke={K} strokeWidth={30} strokeLinecap="round" />
      <path d="M-180,330 L-140,-10 M180,330 L140,-10 M0,330 L0,120" stroke="#6B4528" strokeWidth={18} strokeLinecap="round" />
      <path d="M-165,230 L165,230" stroke={K} strokeWidth={22} strokeLinecap="round" />
      <path d="M-165,230 L165,230" stroke="#6B4528" strokeWidth={12} strokeLinecap="round" />
      {/* moldura */}
      <rect x={-262} y={-322} width={524} height={460} rx={16} fill="#8E6136" stroke={K} strokeWidth={9} />
      <path d="M-245,-300 Q-120,-310 0,-302 Q120,-296 245,-304 M-248,118 Q-100,110 0,118 Q120,124 248,114" fill="none" stroke="#6B4528" strokeWidth={5} opacity={0.7} />
      <rect x={-236} y={-296} width={472} height={408} rx={8} fill="#2F3B33" stroke={K} strokeWidth={6} />
      {/* manchas de giz apagado */}
      <ellipse cx={-120} cy={-40} rx={90} ry={30} fill={giz} opacity={0.06} transform="rotate(-12,-120,-40)" />
      <ellipse cx={130} cy={70} rx={80} ry={24} fill={giz} opacity={0.06} transform="rotate(8,130,70)" />
      <text y={-246} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={38} fill={giz}>AÇÃO · MARES DO SUL</text>
      <path d="M-190,-230 L190,-230" stroke={giz} strokeWidth={3} opacity={0.5} strokeDasharray="10 8" />
      <text y={-128} textAnchor="middle" fontFamily={T} fontWeight={900} fontSize={112} fill={cor}>£ {Math.round(valor)}</text>
      {/* gráfico de giz */}
      <g transform="translate(0,-14)">
        <path d="M-180,90 L-180,-90 M-180,90 L190,90" stroke={giz} strokeWidth={4} opacity={0.6} />
        <path d={linha} fill="none" stroke={cor} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        {subindo
          ? <path d="M150,-82 L174,-72 L158,-52" fill="none" stroke={cor} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          : <path d="M150,52 L172,72 L146,82" fill="none" stroke={cor} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />}
      </g>
      {/* bandeja com giz e apagador */}
      <rect x={-250} y={128} width={500} height={26} rx={6} fill="#7A5232" stroke={K} strokeWidth={6} />
      <rect x={-170} y={112} width={60} height={18} rx={8} fill={giz} stroke={K} strokeWidth={4} />
      <rect x={-90} y={116} width={40} height={14} rx={6} fill="#F7D6D0" stroke={K} strokeWidth={4} />
      <g transform="translate(120,112)"><rect x={-50} y={-14} width={100} height={30} rx={6} fill="#C9A47A" stroke={K} strokeWidth={5} /><rect x={-50} y={6} width={100} height={10} fill="#5A5A60" /></g>
    </g>
  );
};

/** Papéis de ações voando pela rua (vento). */
const PapeisVoando: React.FC<{t: number}> = ({t}) => (
  <g>
    {Array.from({length: 8}).map((_, i) => {
      const k = (t * 0.25 + i / 8) % 1;
      const x = -400 + k * 4400, y = 1100 + Math.sin(k * 12 + i) * 140 - i * 30;
      return (
        <g key={i} transform={`translate(${x},${y}) rotate(${Math.sin(t * 3 + i) * 40})`}>
          <rect x={-40} y={-28} width={80} height={56} fill="#F7EFD9" stroke={K} strokeWidth={4} />
          <path d="M-28,-12 L28,-12 M-28,2 L20,2 M-28,16 L10,16" stroke="#8A7A5A" strokeWidth={3} />
        </g>
      );
    })}
  </g>
);

const Rua: React.FC = () => {
  const y0 = LONDRES.floorY, H = LONDRES.horizonte, VX = LONDRES.fugaX, yb = 2900;
  const fiadas: number[] = [];
  for (let k = 1; k < 14; k++) { const y = H + (y0 - H) * Math.pow(1.22, k); if (y > yb) break; fiadas.push(y); }
  return (
    <g>
      <rect x={-1200} y={y0} width={5800} height={yb - y0} fill="#9A9284" stroke={K} strokeWidth={O} />
      {fiadas.map((y) => <path key={y} d={`M-1200,${y} L4600,${y}`} stroke="#7C7568" strokeWidth={4} />)}
      {Array.from({length: 40}).map((_, i) => {
        const x0 = VX + (i - 20) * 140, xb = VX + ((x0 - VX) * (yb - H)) / (y0 - H);
        return <path key={i} d={`M${x0},${y0} L${xb},${yb}`} stroke="#7C7568" strokeWidth={3} strokeDasharray="36 26" />;
      })}
      <rect x={-1200} y={y0} width={5800} height={50} fill="#B5AD9E" stroke={K} strokeWidth={4} />
    </g>
  );
};

export const londresLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'lo-00-ceu', parallax: 0.25, node: <Ceu t={t} />},
      {id: 'lo-02-fileira', parallax: 0.6, node: <Fileira />},
      {id: 'lo-03-cafe', parallax: 0.9, node: <Cafe t={t} />},
      {id: 'lo-04-rua', parallax: 1, node: <Rua />},
    ],
    foreground: [
      {id: 'lo-07-papeis', parallax: 1.05, node: <PapeisVoando t={t} />},
      {id: 'lo-09-luz', parallax: 1, node: <rect x={-1200} y={-800} width={5800} height={3800} fill="#FFD58A" opacity={0.07} />},
    ],
  };
};
