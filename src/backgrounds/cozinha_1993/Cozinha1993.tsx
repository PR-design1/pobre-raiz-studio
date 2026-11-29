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

/** cadeira de madeira com encosto de ripas (vista de frente; fica atrás da mesa) */
const Cadeira: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x},0)`}>
    <rect x={-110} y={-640} width={22} height={420} rx={8} fill="#8E5A3A" stroke={K} strokeWidth={5} />
    <rect x={88} y={-640} width={22} height={420} rx={8} fill="#8E5A3A" stroke={K} strokeWidth={5} />
    <rect x={-120} y={-660} width={240} height={40} rx={14} fill="#A06A44" stroke={K} strokeWidth={5} />
    {[-60, 0, 60].map((sx) => <rect key={sx} x={sx - 9} y={-620} width={18} height={180} rx={6} fill="#A06A44" stroke={K} strokeWidth={4} />)}
    <rect x={-110} y={-450} width={220} height={22} rx={8} fill="#8E5A3A" stroke={K} strokeWidth={4} />
  </g>
);

/** garrafa térmica de bomba (anos 80/90) */
const GarrafaTermica: React.FC = () => (
  <g>
    <path d="M-36,0 L-40,-150 Q-40,-170 -20,-176 L20,-176 Q40,-170 40,-150 L36,0 Z" fill="#E63946" stroke={K} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-30} y={-120} width={60} height={60} rx={8} fill="#F4F1EA" opacity={0.9} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-14 + i * 14} cy={-90} r={6} fill="#F2B705" />)}
    <rect x={-26} y={-196} width={52} height={24} rx={8} fill="#2F3337" stroke={K} strokeWidth={4} />
    <path d="M26,-188 L58,-188 L58,-176" fill="none" stroke="#2F3337" strokeWidth={8} strokeLinecap="round" />
    <path d="M-24,-200 Q0,-226 24,-200" fill="#2F3337" stroke={K} strokeWidth={4} />
    <path d="M40,-140 Q70,-110 40,-60" fill="none" stroke="#C0392B" strokeWidth={10} strokeLinecap="round" />
    <path d="M-28,-160 L-30,-20" stroke="#FFFFFF" strokeWidth={6} opacity={0.4} strokeLinecap="round" />
  </g>
);
const Xicara: React.FC<{cor?: string}> = ({cor = '#FFFFFF'}) => (
  <g>
    <ellipse cx={0} cy={0} rx={46} ry={10} fill="#F4F1EA" stroke={K} strokeWidth={4} />
    <path d="M-28,-4 L-24,-42 L24,-42 L28,-4 Z" fill={cor} stroke={K} strokeWidth={4} strokeLinejoin="round" />
    <path d="M24,-34 Q44,-30 30,-14" fill="none" stroke={K} strokeWidth={5} />
    <ellipse cx={0} cy={-42} rx={24} ry={6} fill="#6B3E26" />
    {[0, 1].map((i) => <path key={i} d={`M${-8 + i * 14},-54 q-6,-14 0,-26`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} strokeLinecap="round" />)}
  </g>
);
const PratoPao: React.FC = () => (
  <g>
    <ellipse cx={0} cy={0} rx={80} ry={16} fill="#FFFFFF" stroke={K} strokeWidth={4} />
    {[-28, 22].map((dx, i) => (
      <g key={dx} transform={`translate(${dx},${-14 - i * 6}) rotate(${i ? 8 : -6})`}>
        <ellipse rx={36} ry={18} fill="#E0A458" stroke={K} strokeWidth={4} />
        <path d="M-14,-8 Q0,4 14,-8" fill="none" stroke="#B5763A" strokeWidth={4} />
      </g>
    ))}
  </g>
);
const Fruteira: React.FC = () => (
  <g>
    <path d="M-90,-40 Q0,20 90,-40 Z" fill="#8E5A3A" stroke={K} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-20} y={-12} width={40} height={14} rx={4} fill="#6B3E26" stroke={K} strokeWidth={4} />
    {[[-40, -56], [0, -62], [40, -54]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={24} fill="#F4A261" stroke={K} strokeWidth={4} />)}
    {[-1, 0, 1].map((i) => <path key={i} d={`M${-70 + i * 6},${-80 + i * 8} Q-10,${-30 + i * 8} ${50 + i * 6},${-100 + i * 8}`} fill="none" stroke="#F2C94C" strokeWidth={14} strokeLinecap="round" />)}
  </g>
);
const Acucareiro: React.FC = () => (
  <g>
    <path d="M-30,0 Q-36,-40 -24,-50 L24,-50 Q36,-40 30,0 Z" fill="#8ECAE6" stroke={K} strokeWidth={4} />
    <ellipse cx={0} cy={-52} rx={28} ry={7} fill="#6FB3D2" stroke={K} strokeWidth={4} />
    <circle cx={0} cy={-62} r={8} fill="#6FB3D2" stroke={K} strokeWidth={3} />
  </g>
);

/** mesa da cozinha (1993): madeira com pés torneados, toalha xadrez com babado e crochê, cadeiras e café posto */
export const MesaXadrez: React.FC<{x?: number; y?: number; posta?: boolean}> = ({x = COZ93.mesa.x, y = COZ93.characterY + 10, posta = true}) => {
  const id = React.useId().replace(/:/g, '');
  const topY = -330;
  const tampo = `M-400,${topY - 46} L400,${topY - 46} L440,${topY} L-440,${topY} Z`;
  const pano = `M-440,${topY} L440,${topY} L446,${topY + 150} L-446,${topY + 150} Z`;
  return (
    <g transform={`translate(${x},${y})`}>
      {/* cadeiras atrás */}
      <Cadeira x={-250} />
      <Cadeira x={250} />
      {/* pés torneados (aparecem abaixo da toalha) */}
      {[-370, 370].map((lx) => (
        <g key={lx} transform={`translate(${lx},0)`}>
          <path d={`M-16,${topY + 150} L-16,-120 Q-30,-100 -16,-80 L-14,-20 Q-26,-8 -14,0 L14,0 Q26,-8 14,-20 L16,-80 Q30,-100 16,-120 L16,${topY + 150} Z`} fill="#8E5A3A" stroke={K} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M-6,${topY + 160} L-6,-30`} stroke="#B07A4A" strokeWidth={4} opacity={0.7} />
        </g>
      ))}
      <rect x={-380} y={-150} width={760} height={18} rx={8} fill="#7A4A2E" stroke={K} strokeWidth={4} />
      {/* toalha: tampo em leve perspectiva + caimento com babado */}
      <clipPath id={`tp${id}`}><path d={tampo} /></clipPath>
      <clipPath id={`pn${id}`}><path d={pano} /></clipPath>
      <path d={tampo} fill="#FFFFFF" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <g clipPath={`url(#tp${id})`}>
        {Array.from({length: 24}).map((_, i) => <path key={i} d={`M${-470 + i * 40},${topY} L${-440 + i * 37.5},${topY - 46}`} stroke="#E63946" strokeWidth={18} opacity={0.55} />)}
        <rect x={-460} y={topY - 34} width={920} height={14} fill="#E63946" opacity={0.55} />
      </g>
      <path d={pano} fill="#FFFFFF" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <g clipPath={`url(#pn${id})`}>
        {Array.from({length: 23}).map((_, i) => <rect key={i} x={-446 + i * 40} y={topY} width={20} height={160} fill="#E63946" opacity={0.55} />)}
        {[0, 1, 2].map((r) => <rect key={r} x={-460} y={topY + 20 + r * 44} width={920} height={20} fill="#E63946" opacity={0.55} />)}
        <path d={`M-446,${topY + 4} L446,${topY + 4}`} stroke="#000" strokeWidth={14} opacity={0.08} />
      </g>
      {/* babado + crochê */}
      <path d={`M-446,${topY + 148} ${Array.from({length: 22}).map((_, i) => `q20,30 40,0`).join(' ')} L446,${topY + 148}`} fill="#FFFFFF" stroke={K} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: 22}).map((_, i) => <circle key={i} cx={-426 + i * 40} cy={topY + 176} r={6} fill="none" stroke="#E9C46A" strokeWidth={3} />)}
      {/* café posto */}
      {posta ? (
        <g transform={`translate(0,${topY - 20})`}>
          <g transform="translate(-300,0)"><GarrafaTermica /></g>
          <g transform="translate(-170,6)"><Xicara cor="#F6B7C3" /></g>
          <g transform="translate(-60,8)"><Xicara cor="#BFE3F5" /></g>
          <g transform="translate(70,6)"><PratoPao /></g>
          <g transform="translate(200,4)"><Acucareiro /></g>
          <g transform="translate(320,0)"><Fruteira /></g>
        </g>
      ) : null}
    </g>
  );
};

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

