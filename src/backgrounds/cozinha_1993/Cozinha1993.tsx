// cozinha_1993 (D17 · HISTORIA01): a cozinha da Dona Lurdes no começo dos anos 90, com detalhes de época.
// Azulejo amarelo estampado até meia parede, filtro de barro na bancada, fogão de 4 bocas com panela de pressão,
// rádio de pilha, calendário de parede (folhinha) com o ano, geladeira de cantos arredondados, mesa com toalha
// xadrez, cortina de chita na janela e o envelope de salário. Genérica, sem marcas.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const COZ93 = {
  width: 3600,
  height: 1920,
  floorY: 1400,
  characterY: 1700,
  mesa: {x: 2300},
  janela: {x: 1500},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);

const Azulejo: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={0} y={0} width={100} height={100} fill="#F6E7A8" stroke="#E2CF83" strokeWidth={3} />
    <g transform="translate(50,50)">
      {[0, 90, 180, 270].map((a) => <ellipse key={a} transform={`rotate(${a}) translate(0,-18)`} rx={9} ry={15} fill="#E07A3F" opacity={0.8} />)}
      <circle r={8} fill="#2A9D8F" />
    </g>
  </g>
);

/** filtro de barro (dois potes empilhados, torneirinha) */
export const FiltroBarro: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-80,0 Q-96,-80 -78,-150 L78,-150 Q96,-80 80,0 Z" fill="#C96F3F" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-74,-160 Q-92,-230 -70,-300 L70,-300 Q92,-230 74,-160 Z" fill="#D4804C" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-84} y={-168} width={168} height={22} rx={8} fill="#B85F31" stroke={K} strokeWidth={5} />
    <ellipse cx={0} cy={-304} rx={72} ry={14} fill="#B85F31" stroke={K} strokeWidth={5} />
    <circle cx={0} cy={-322} r={14} fill="#B85F31" stroke={K} strokeWidth={5} />
    <path d="M-50,-280 Q-60,-230 -48,-180 M-50,-130 Q-60,-80 -50,-20" stroke="#E8A070" strokeWidth={9} strokeLinecap="round" fill="none" />
    <path d="M70,-50 L104,-50 L104,-34 L86,-34" fill="#9AA4AE" stroke={K} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** fogão de 4 bocas com forno e panela de pressão */
const Fogao: React.FC<{x: number; t: number}> = ({x, t}) => {
  const base = COZ93.floorY + 40;
  return (
    <g transform={`translate(${x},${base})`}>
      <rect x={-260} y={-520} width={520} height={520} rx={14} fill="#F4F1EA" stroke={K} strokeWidth={O} />
      <rect x={-260} y={-560} width={520} height={50} rx={10} fill="#D9DEE3" stroke={K} strokeWidth={O} />
      {[-150, -50, 50, 150].map((bx) => <ellipse key={bx} cx={bx} cy={-560} rx={38} ry={10} fill="#3A3F47" />)}
      <rect x={-210} y={-440} width={420} height={260} rx={14} fill="#2F3337" stroke={K} strokeWidth={6} />
      <rect x={-180} y={-410} width={360} height={200} rx={10} fill="#4A5059" />
      <path d="M-160,-400 L-60,-220" stroke="#FFFFFF" strokeWidth={10} opacity={0.12} />
      <rect x={-150} y={-470} width={300} height={16} rx={8} fill="#9AA4AE" stroke={K} strokeWidth={4} />
      {[-180, -90, 0, 90, 180].map((kx) => <circle key={kx} cx={kx} cy={-490} r={14} fill="#2F3337" stroke={K} strokeWidth={4} />)}
      {/* panela de pressão com o pino chiando */}
      <g transform="translate(-90,-560)">
        <path d="M-110,0 L-100,-150 L100,-150 L110,0 Z" fill="#C9CED6" stroke={K} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-120,-150 Q0,-200 120,-150 Z" fill="#B5BCC6" stroke={K} strokeWidth={6} strokeLinejoin="round" />
        <rect x={-150} y={-176} width={300} height={22} rx={10} fill="#2F3337" stroke={K} strokeWidth={5} />
        <rect x={-12} y={-214} width={24} height={30} rx={6} fill="#2F3337" stroke={K} strokeWidth={4} />
        {[0, 1, 2].map((i) => {
          const k = (t * 0.8 + i / 3) % 1;
          return <circle key={i} cx={Math.sin(k * 6 + i) * 20} cy={-230 - k * 160} r={18 + k * 26} fill="#FFFFFF" opacity={0.5 * (1 - k)} />;
        })}
      </g>
    </g>
  );
};

/** geladeira de cantos arredondados (anos 80/90), cor creme-esverdeada */
const Geladeira: React.FC<{x: number}> = ({x}) => {
  const base = COZ93.floorY + 40;
  return (
    <g transform={`translate(${x},${base})`}>
      <rect x={-230} y={-1060} width={460} height={1060} rx={60} fill="#CFE3C9" stroke={K} strokeWidth={O} />
      <path d="M-230,-760 L230,-760" stroke={K} strokeWidth={6} />
      <rect x={160} y={-1000} width={22} height={180} rx={10} fill="#9AA4AE" stroke={K} strokeWidth={4} />
      <rect x={160} y={-700} width={22} height={260} rx={10} fill="#9AA4AE" stroke={K} strokeWidth={4} />
      <path d="M-180,-1020 Q-196,-900 -190,-800" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.4} fill="none" />
      {/* ímãs e um bilhete preso */}
      <rect x={-140} y={-640} width={150} height={110} fill="#FFFFFF" stroke={K} strokeWidth={4} transform="rotate(-6 -65 -585)" />
      <text x={-130} y={-596} fontFamily={T} fontWeight={700} fontSize={22} fill="#3A3F47" transform="rotate(-6 -65 -585)">compras</text>
      <path d="M-128,-574 L-30,-574 M-128,-552 L-50,-552" stroke="#6B7A8C" strokeWidth={3} transform="rotate(-6 -65 -585)" />
      <circle cx={-70} cy={-650} r={14} fill="#E63946" stroke={K} strokeWidth={3} />
      <circle cx={70} cy={-900} r={16} fill="#F2B705" stroke={K} strokeWidth={3} />
    </g>
  );
};

/** rádio de pilha com antena e alto-falante */
export const RadioPilha: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M60,-110 L150,-250" stroke="#9AA4AE" strokeWidth={6} strokeLinecap="round" />
    <rect x={-120} y={-120} width={240} height={120} rx={20} fill="#8E5A3A" stroke={K} strokeWidth={6} />
    <circle cx={-50} cy={-60} r={40} fill="#D9C2A3" stroke={K} strokeWidth={5} />
    {Array.from({length: 5}).map((_, i) => <path key={i} d={`M-80,${-84 + i * 12} L-20,${-84 + i * 12}`} stroke="#8E5A3A" strokeWidth={4} />)}
    <rect x={14} y={-96} width={86} height={26} rx={6} fill="#F2E3B3" stroke={K} strokeWidth={4} />
    <path d="M40,-92 L40,-74" stroke={PALETTE.vermelho} strokeWidth={4} />
    <circle cx={34} cy={-36} r={14} fill="#2F3337" stroke={K} strokeWidth={4} />
    <circle cx={80} cy={-36} r={14} fill="#2F3337" stroke={K} strokeWidth={4} />
  </g>
);

/** folhinha de parede (calendário de destacar) com o ano */
export const Folhinha: React.FC<{ano: string; mes?: string; s?: number}> = ({ano, mes = 'MARÇO', s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-120} y={-40} width={240} height={330} rx={8} fill="#FFFFFF" stroke={K} strokeWidth={6} />
    <rect x={-120} y={-40} width={240} height={120} rx={8} fill="#2A6FB0" stroke={K} strokeWidth={6} />
    <text y={26} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={56} fill={PALETTE.branco}>{ano}</text>
    <text y={124} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill={PALETTE.vermelho}>{mes}</text>
    {Array.from({length: 4}).map((_, r) => Array.from({length: 7}).map((__, c) => <rect key={`${r}${c}`} x={-100 + c * 29} y={146 + r * 32} width={22} height={22} rx={3} fill={r === 1 && c === 4 ? '#F6B7C3' : '#E9ECEF'} />))}
    <circle cx={0} cy={-56} r={10} fill="#6E7681" stroke={K} strokeWidth={4} />
  </g>
);

const Parede: React.FC<{t: number; ano: string}> = ({t, ano}) => (
  <g>
    <rect x={-700} y={-500} width={COZ93.width + 1400} height={COZ93.floorY + 500} fill="#E9DCC0" />
    {/* azulejo estampado até meia parede */}
    {Array.from({length: 50}).map((_, i) => Array.from({length: 7}).map((__, r) => <Azulejo key={`${i}-${r}`} x={-700 + i * 100} y={COZ93.floorY - 700 + r * 100} />))}
    <rect x={-700} y={COZ93.floorY - 716} width={COZ93.width + 1400} height={20} fill="#B85F31" />
    {/* janela com cortina de chita */}
    <g transform={`translate(${COZ93.janela.x},${COZ93.floorY - 1080})`}>
      <rect x={-280} y={-200} width={560} height={380} rx={10} fill="#BFE3F5" stroke={K} strokeWidth={O} />
      <path d="M0,-200 L0,180 M-280,-10 L280,-10" stroke={K} strokeWidth={8} />
      <circle cx={170} cy={-110} r={44} fill="#FFE38A" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 300},-230 Q${d * 230},-40 ${d * 300 - d * 30},200 L${d * 300 + d * 30},200 L${d * 300 + d * 30},-230 Z`} fill="#E63946" stroke={K} strokeWidth={6} strokeLinejoin="round" />
          {Array.from({length: 6}).map((_, i) => <circle key={i} cx={d * (290 + (i % 2) * 14)} cy={-190 + i * 64} r={10} fill="#F2B705" stroke={K} strokeWidth={2} />)}
        </g>
      ))}
      <rect x={-330} y={-246} width={660} height={20} rx={10} fill="#8E5A3A" stroke={K} strokeWidth={5} />
    </g>
    {/* prateleira com rádio e folhinha */}
    <g transform={`translate(${COZ93.janela.x + 620},${COZ93.floorY - 980})`}>
      <rect x={-180} y={0} width={360} height={24} rx={6} fill="#8E5A3A" stroke={K} strokeWidth={5} />
      <g transform="translate(-30,0)"><RadioPilha s={0.9} /></g>
      {[0, 1, 2].map((i) => { const k = (t * 0.7 + i / 3) % 1; return <text key={i} x={70 + k * 120} y={-150 - k * 90} fontFamily={T} fontWeight={800} fontSize={40} fill="#2A6FB0" opacity={1 - k}>♪</text>; })}
    </g>
    <g transform={`translate(${COZ93.janela.x - 640},${COZ93.floorY - 1100})`}><Folhinha ano={ano} /></g>
  </g>
);

const Piso: React.FC = () => (
  <g>
    <rect x={-700} y={COZ93.floorY} width={COZ93.width + 1400} height={2200} fill="#B8433A" />
    {Array.from({length: 40}).map((_, i) => Array.from({length: 14}).map((__, r) => <rect key={`${i}-${r}`} x={-700 + i * 130 + (r % 2) * 65} y={COZ93.floorY + r * 70} width={126} height={66} fill={(i + r) % 2 ? '#C24C42' : '#A93C33'} />))}
    <rect x={-700} y={COZ93.floorY} width={COZ93.width + 1400} height={12} fill={K} opacity={0.3} />
  </g>
);

const Bancada: React.FC<{t: number}> = ({t}) => (
  <g>
    {/* pia com bancada e filtro de barro */}
    <g transform={`translate(400,${COZ93.floorY + 40})`}>
      <rect x={-320} y={-420} width={640} height={420} fill="#F4F1EA" stroke={K} strokeWidth={O} />
      <rect x={-340} y={-450} width={680} height={40} rx={8} fill="#C9CED6" stroke={K} strokeWidth={O} />
      {[-240, -80, 80, 240].map((x) => <rect key={x} x={x - 60} y={-380} width={120} height={330} rx={8} fill="#E9E4D8" stroke={K} strokeWidth={4} />)}
      <g transform="translate(-180,-450)"><FiltroBarro s={1} /></g>
      <path d="M140,-450 L140,-560 Q140,-600 190,-600 L210,-600" fill="none" stroke="#9AA4AE" strokeWidth={14} strokeLinecap="round" />
    </g>
    <Fogao x={1050} t={t} />
    <Geladeira x={3150} />
  </g>
);

/** mesa com toalha xadrez (primeiro plano opcional) */
export const MesaXadrez: React.FC<{x?: number; y?: number}> = ({x = COZ93.mesa.x, y = COZ93.characterY + 10}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-420} y={-330} width={840} height={60} rx={10} fill="#E63946" stroke={K} strokeWidth={O} />
    <clipPath id="xadrez93"><path d="M-430,-300 L430,-300 L450,-120 L-450,-120 Z" /></clipPath>
    <path d="M-430,-300 L430,-300 L450,-120 L-450,-120 Z" fill="#FFFFFF" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <g clipPath="url(#xadrez93)">
      {Array.from({length: 18}).map((_, i) => <rect key={`v${i}`} x={-450 + i * 54} y={-300} width={27} height={200} fill="#E63946" opacity={0.6} />)}
      {Array.from({length: 4}).map((_, i) => <rect key={`h${i}`} x={-450} y={-300 + i * 54} width={900} height={27} fill="#E63946" opacity={0.6} />)}
    </g>
    <path d="M-380,-120 L-390,0 M380,-120 L390,0" stroke="#8E5A3A" strokeWidth={26} />
  </g>
);

/** envelope de salário (papel pardo, "SALÁRIO" escrito à mão) */
export const EnvelopeSalario: React.FC<{s?: number; aberto?: number}> = ({s = 1, aberto = 0}) => (
  <g transform={`scale(${s})`}>
    {aberto > 0 ? <g transform={`translate(0,${-40 * aberto})`}>{[-10, 6].map((r, i) => <rect key={r} x={-70} y={-90} width={140} height={70} rx={6} fill="#8FC79A" stroke={K} strokeWidth={3} transform={`rotate(${r}) translate(${i * 10},0)`} />)}</g> : null}
    <rect x={-110} y={-70} width={220} height={140} rx={8} fill="#C9A26B" stroke={K} strokeWidth={5} />
    <path d="M-110,-70 L0,10 L110,-70" fill="none" stroke={K} strokeWidth={4} />
    <text y={52} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={30} fill="#4A3418">SALÁRIO</text>
  </g>
);

export const coz93Layers = (p: {t?: number; ano?: string}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'c93-01-parede', parallax: 0.85, node: <Parede t={t} ano={p.ano ?? '1993'} />},
      {id: 'c93-02-piso', parallax: 1, node: <Piso />},
      {id: 'c93-03-moveis', parallax: 1, node: <Bancada t={t} />},
    ],
    foreground: [{id: 'c93-07-luz', parallax: 1, node: <rect x={-700} y={-500} width={COZ93.width + 1400} height={3000} fill="#FFD9A0" opacity={0.06} />}],
  };
};

