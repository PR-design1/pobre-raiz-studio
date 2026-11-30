// loja_natal (D17 · EP007/EP008, padrão de cenário v3 · D28): loja de presentes do bairro decorada para o Natal.
// Luz quente das luminárias de teto (de cima) e luz de tarde entrando pela vitrine (à esquerda). Camadas:
//   0.40 rua vista pela vitrine (calçada, árvore, casas)   0.85 parede: vitrine, prateleiras de presentes, placas
//   1.00 área: piso em perspectiva, árvore de Natal, gôndola central, balcão do caixa, pilha de presentes
//   1.00 vida: pisca-pisca, brilhos da árvore   1.15 primeiro plano: guirlanda no alto
// Tudo genérico (sem marcas). Placas com "10x sem juros" e "promoção" para a história do teto de gastos.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const LOJA_NATAL = {
  width: 3400,
  height: 1920,
  floorY: 1380,
  characterY: 1700,
  caixa: {x: 2650},
  arvore: {x: 1300},
  horizonte: 980,
  fugaX: 1700,
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const SOMBRA = '#5A2E1A';

/* 0.40 · rua pela vitrine */
const Rua: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="ln-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8CCBEF" />
        <stop offset="1" stopColor="#FDE2B5" />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-600} width={LOJA_NATAL.width + 2400} height={2200} fill="url(#ln-ceu)" />
    {[[-300, '#F4D6A8'], [200, '#CFE3C2'], [700, '#E8C6D6']].map(([x, c], i) => (
      <g key={i}>
        <rect x={x as number} y={520} width={440} height={600} fill={c as string} stroke={K} strokeWidth={O - 2} />
        <rect x={(x as number) + 140} y={640} width={150} height={110} rx={4} fill="#CFEAF6" stroke={K} strokeWidth={4} />
        <path d={`M${(x as number) - 30},520 L${(x as number) + 220},400 L${(x as number) + 470},520 Z`} fill="#C9603F" stroke={K} strokeWidth={O - 2} strokeLinejoin="round" />
      </g>
    ))}
    <circle cx={450} cy={600} r={150} fill="#4E9A55" stroke={K} strokeWidth={O - 2} />
    <path d="M440,740 L440,1100" stroke="#7A4E2D" strokeWidth={26} />
    <rect x={-1200} y={1080} width={3000} height={120} fill="#C9C2B4" stroke={K} strokeWidth={O - 2} />
    {/* pessoinha passando na calçada (silhueta simples) */}
    <g transform={`translate(${-200 + ((t * 70) % 1600)},1060)`} opacity={0.7}>
      <circle cx={0} cy={-150} r={30} fill="#7A6A8E" />
      <rect x={-26} y={-120} width={52} height={100} rx={20} fill="#7A6A8E" />
    </g>
  </g>
);

/* 0.85 · parede com vitrine e prateleiras */
const Presente: React.FC<{x: number; y: number; w: number; h: number; cor: string; fita: string}> = ({x, y, w, h, cor, fita}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={4} fill={cor} stroke={K} strokeWidth={4} />
    <rect x={x + w / 2 - 7} y={y} width={14} height={h} fill={fita} />
    <rect x={x} y={y + h / 2 - 6} width={w} height={12} fill={fita} opacity={0.9} />
    <path d={`M${x + w / 2},${y} q-22,-22 -30,-4 q12,10 30,4 q22,-22 30,-4 q-12,10 -30,4`} fill={fita} stroke={K} strokeWidth={3} />
    <rect x={x + w - 16} y={y + 4} width={12} height={h - 8} fill={SOMBRA} opacity={0.12} />
  </g>
);

const Parede: React.FC = () => {
  const cores = ['#E63946', '#2E8B57', '#3A86FF', '#F2C14E', '#9B5DE5', '#F4A261'];
  return (
    <g>
      <rect x={-1200} y={-600} width={LOJA_NATAL.width + 2400} height={LOJA_NATAL.floorY + 600} fill="#F6E6C8" stroke={K} strokeWidth={O} />
      {/* listras verticais suaves no papel de parede */}
      {Array.from({length: 40}).map((_, i) => <rect key={i} x={-1200 + i * 130} y={-600} width={40} height={LOJA_NATAL.floorY + 600} fill="#EFD9B4" opacity={0.6} />)}
      {/* rodapé */}
      <rect x={-1200} y={LOJA_NATAL.floorY - 50} width={LOJA_NATAL.width + 2400} height={50} fill="#B98552" stroke={K} strokeWidth={O - 1} />
      {/* prateleiras com presentes (direita) */}
      {[0, 1, 2].map((r) => {
        const y = 420 + r * 290;
        return (
          <g key={r}>
            <rect x={1450} y={y + 220} width={1900} height={30} fill="#C2905E" stroke={K} strokeWidth={O - 1} />
            <rect x={1450} y={y + 246} width={1900} height={16} fill={SOMBRA} opacity={0.12} />
            {Array.from({length: 9}).map((_, i) => {
              const w = 150 + ((i * 37 + r * 11) % 60), h = 110 + ((i * 53 + r * 7) % 90);
              return <Presente key={i} x={1480 + i * 206} y={y + 220 - h} w={w} h={h} cor={cores[(i + r * 2) % 6]} fita={cores[(i + r * 2 + 3) % 6]} />;
            })}
          </g>
        );
      })}
      {/* placas de promoção */}
      <g transform="translate(1950,300) rotate(-4)">
        <rect x={-200} y={-70} width={400} height={130} rx={14} fill={PALETTE.amarelo} stroke={K} strokeWidth={O} />
        <text y={10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} paintOrder="stroke">10x SEM JUROS</text>
      </g>
      <g transform="translate(2950,300) rotate(5)">
        <rect x={-170} y={-64} width={340} height={118} rx={14} fill={PALETTE.vermelho} stroke={K} strokeWidth={O} />
        <text y={14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={56} fill={PALETTE.branco}>PROMOÇÃO</text>
      </g>
    </g>
  );
};

/* 1.00 · área */
const Piso: React.FC = () => {
  const y0 = LOJA_NATAL.floorY, H = LOJA_NATAL.horizonte, VX = LOJA_NATAL.fugaX, yb = 2900;
  const fiadas: number[] = [];
  for (let k = 1; k < 12; k++) { const y = H + (y0 - H) * Math.pow(1.32, k); if (y > yb) break; fiadas.push(y); }
  return (
    <g>
      <rect x={-1200} y={y0} width={LOJA_NATAL.width + 2400} height={yb - y0} fill="#EFE4D0" stroke={K} strokeWidth={O} />
      {Array.from({length: 27}).map((_, i) => {
        const x0 = VX + (i - 13) * 200, xb = VX + ((x0 - VX) * (yb - H)) / (y0 - H);
        return <path key={i} d={`M${x0},${y0} L${xb},${yb}`} stroke="#D6C6A8" strokeWidth={4} />;
      })}
      {fiadas.map((y) => <path key={y} d={`M-1200,${y} L${LOJA_NATAL.width + 1200},${y}`} stroke="#D6C6A8" strokeWidth={4} />)}
      {/* reflexo das luminárias no piso */}
      {[700, 1700, 2700].map((x) => <ellipse key={x} cx={x} cy={y0 + 160} rx={260} ry={40} fill="#FFF3D6" opacity={0.5} />)}
      {/* tapete vermelho da entrada */}
      <path d={`M-200,${y0 + 40} L600,${y0 + 40} L760,${y0 + 400} L-360,${y0 + 400} Z`} fill="#C0392B" stroke={K} strokeWidth={O - 1} />
      <path d={`M-150,${y0 + 70} L570,${y0 + 70} L705,${y0 + 370} L-300,${y0 + 370} Z`} fill="none" stroke="#F2C14E" strokeWidth={5} strokeDasharray="14 10" />
    </g>
  );
};

const ArvoreNatal: React.FC<{t: number; x?: number}> = ({t, x = LOJA_NATAL.arvore.x}) => {
  const cores = ['#E63946', '#F2C14E', '#3A86FF', '#FFFFFF'];
  return (
    <g transform={`translate(${x},0)`}>
      <ellipse cx={40} cy={LOJA_NATAL.floorY + 14} rx={300} ry={26} fill={SOMBRA} opacity={0.16} />
      <rect x={-40} y={1250} width={80} height={120} fill="#7A4E2D" stroke={K} strokeWidth={O - 1} />
      <path d="M-120,1300 L120,1300 L100,1380 L-100,1380 Z" fill="#C0392B" stroke={K} strokeWidth={O - 1} />
      {[[0, 520, 170], [0, 720, 250], [0, 960, 330]].map(([cx, cy, w], i) => (
        <path key={i} d={`M${cx},${cy - 200} L${cx + w},${cy + 140 + i * 30} Q${cx},${cy + 190 + i * 30} ${cx - w},${cy + 140 + i * 30} Z`} fill={i % 2 ? '#2E8B57' : '#3FA05A'} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      ))}
      <path d="M40,330 L330,1240 L120,1260 Z" fill={SOMBRA} opacity={0.1} />
      {/* festão dourado */}
      {[600, 820, 1060].map((y, i) => <path key={y} d={`M${-150 - i * 70},${y + 30} Q0,${y + 90} ${150 + i * 70},${y}`} fill="none" stroke="#F2C14E" strokeWidth={10} strokeLinecap="round" />)}
      {/* bolas e luzinhas */}
      {Array.from({length: 18}).map((_, i) => {
        const yy = 420 + (i % 6) * 140 + Math.floor(i / 6) * 40, half = 80 + ((yy - 420) / 800) * 220;
        const xx = (((i * 73) % 200) / 100 - 1) * half * 0.8;
        const on = Math.floor(t * 3 + i) % 3 !== 0;
        return i % 2
          ? <circle key={i} cx={xx} cy={yy} r={22} fill={cores[i % 4]} stroke={K} strokeWidth={4} />
          : <g key={i}>{on ? <circle cx={xx} cy={yy} r={20} fill="#FFE9A8" opacity={0.35} /> : null}<circle cx={xx} cy={yy} r={8} fill="#FFF3B0" stroke={K} strokeWidth={2} /></g>;
      })}
      {/* estrela */}
      <g transform={`translate(0,300) rotate(${Math.sin(t * 2) * 4})`}>
        <circle r={70} fill="#FFE9A8" opacity={0.35 + Math.sin(t * 4) * 0.1} />
        <path d="M0,-60 L16,-18 L60,-18 L24,8 L38,52 L0,26 L-38,52 L-24,8 L-60,-18 L-16,-18 Z" fill="#F2C14E" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
      </g>
      {/* presentes ao pé da árvore */}
      <Presente x={-260} y={1260} w={150} h={110} cor="#3A86FF" fita="#F2C14E" />
      <Presente x={120} y={1230} w={170} h={140} cor="#E63946" fita="#FFFFFF" />
      <Presente x={-90} y={1300} w={120} h={74} cor="#9B5DE5" fita="#F2C14E" />
    </g>
  );
};

const Gondola: React.FC = () => (
  <g transform="translate(1850,0)">
    <ellipse cx={30} cy={LOJA_NATAL.floorY + 12} rx={330} ry={22} fill={SOMBRA} opacity={0.16} />
    <rect x={-300} y={960} width={600} height={LOJA_NATAL.floorY - 960} rx={10} fill="#E9E2D3" stroke={K} strokeWidth={O} />
    {[1060, 1220].map((y) => <rect key={y} x={-300} y={y} width={600} height={20} fill="#C9BFA9" stroke={K} strokeWidth={4} />)}
    {[[-270, 980], [-120, 990], [40, 975], [170, 985], [-260, 1140], [-100, 1150], [60, 1135], [190, 1145]].map(([x, y], i) => (
      <Presente key={i} x={x} y={y} w={110} h={80} cor={['#F2C14E', '#2E8B57', '#E63946', '#3A86FF'][i % 4]} fita={['#E63946', '#FFFFFF', '#F2C14E', '#FFFFFF'][i % 4]} />
    ))}
    <rect x={180} y={962} width={118} height={LOJA_NATAL.floorY - 964} fill={SOMBRA} opacity={0.1} />
    <g transform="translate(0,900) rotate(-3)">
      <rect x={-130} y={-40} width={260} height={70} rx={10} fill={PALETTE.branco} stroke={K} strokeWidth={5} />
      <text y={10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={36} fill={PALETTE.vermelho}>a partir de R$ 29</text>
    </g>
  </g>
);

const Caixa: React.FC = () => (
  <g transform={`translate(${LOJA_NATAL.caixa.x},0)`}>
    <ellipse cx={40} cy={LOJA_NATAL.floorY + 14} rx={420} ry={26} fill={SOMBRA} opacity={0.18} />
    <rect x={-380} y={1060} width={760} height={LOJA_NATAL.floorY - 1060} rx={10} fill="#B98552" stroke={K} strokeWidth={O} />
    <rect x={-400} y={1030} width={800} height={44} rx={8} fill="#8E6136" stroke={K} strokeWidth={O} />
    <rect x={240} y={1074} width={138} height={LOJA_NATAL.floorY - 1076} fill={SOMBRA} opacity={0.12} />
    {[1150, 1260].map((y) => <path key={y} d={`M-360,${y} L360,${y}`} stroke="#A0703F" strokeWidth={5} />)}
    {/* faixa "CAIXA" */}
    <rect x={-150} y={1110} width={300} height={70} rx={10} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
    <text y={1160} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.branco}>CAIXA</text>
    {/* maquininha, registradora e sacolinha */}
    <g transform="translate(-220,980)">
      <rect x={-40} y={-30} width={80} height={80} rx={10} fill="#2B2B2E" stroke={K} strokeWidth={4} />
      <rect x={-28} y={-20} width={56} height={30} rx={4} fill="#9BE3B0" stroke={K} strokeWidth={3} />
    </g>
    <g transform="translate(60,950)">
      <rect x={-110} y={-60} width={220} height={140} rx={14} fill="#D9D9D9" stroke={K} strokeWidth={O - 1} />
      <rect x={-80} y={-40} width={160} height={50} rx={6} fill="#2B2B2E" stroke={K} strokeWidth={4} />
      <text y={-4} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill="#9BE3B0">R$ 0,00</text>
    </g>
    <g transform="translate(280,940)">
      <path d="M-60,-40 L60,-40 L50,90 L-50,90 Z" fill="#F7E7C6" stroke={K} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-30,-40 Q-30,-90 0,-90 Q30,-90 30,-40" fill="none" stroke={K} strokeWidth={5} />
      <circle cx={0} cy={20} r={22} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} />
    </g>
  </g>
);

const PiscaTeto: React.FC<{t: number}> = ({t}) => {
  const cores = ['#E63946', '#F2C14E', '#2E8B57', '#3A86FF'];
  return (
    <g>
      {/* luminárias de teto (luz quente) */}
      {[700, 1700, 2700].map((x) => (
        <g key={x}>
          <path d={`M${x},-200 L${x},40`} stroke={K} strokeWidth={5} />
          <path d={`M${x - 90},110 L${x + 90},110 L${x + 50},40 L${x - 50},40 Z`} fill="#3E5A4C" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
          <ellipse cx={x} cy={112} rx={70} ry={14} fill="#FFF3C4" stroke={K} strokeWidth={3} />
          <path d={`M${x - 70},120 L${x - 380},1300 L${x + 380},1300 L${x + 70},120 Z`} fill="#FFE9B0" opacity={0.08} />
        </g>
      ))}
      <path d="M-200,150 Q700,250 1700,150 Q2700,250 3600,150" fill="none" stroke={K} strokeWidth={4} />
      {Array.from({length: 30}).map((_, i) => {
        const x = -200 + (i / 29) * 3800, seg = x < 1700 ? (x + 200) / 1900 : (x - 1700) / 1900;
        const y = 150 + Math.sin(seg * Math.PI) * 50;
        const on = Math.floor(t * 2.5 + i) % 3 !== 0;
        return <g key={i}>{on ? <circle cx={x} cy={y + 16} r={22} fill={cores[i % 4]} opacity={0.2} /> : null}<ellipse cx={x} cy={y + 16} rx={9} ry={14} fill={cores[i % 4]} stroke={K} strokeWidth={3} opacity={on ? 1 : 0.4} /></g>;
      })}
    </g>
  );
};

/* 1.15 · primeiro plano */
const Guirlanda: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-600,-80 Q400,120 1700,-40 Q2900,120 4000,-80" fill="none" stroke="#2E8B57" strokeWidth={70} strokeLinecap="round" />
    <path d="M-600,-80 Q400,120 1700,-40 Q2900,120 4000,-80" fill="none" stroke="#3FA05A" strokeWidth={40} strokeLinecap="round" strokeDasharray="30 26" />
    {[200, 1100, 2300, 3200].map((x, i) => (
      <g key={x} transform={`translate(${x},${40 + (i % 2) * 20}) rotate(${Math.sin(t * 1.5 + i) * 4})`}>
        <path d="M0,0 L-30,90 M0,0 L30,90" stroke="#C0392B" strokeWidth={14} strokeLinecap="round" />
        <path d="M0,0 q-50,-40 -60,0 q20,26 60,0 q50,-40 60,0 q-20,26 -60,0" fill="#E63946" stroke={K} strokeWidth={5} />
        <circle cx={0} cy={110} r={26} fill={['#F2C14E', '#3A86FF', '#E63946', '#FFFFFF'][i]} stroke={K} strokeWidth={5} />
      </g>
    ))}
  </g>
);

export const lojaNatalLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      // a rua só aparece pelo vidro da vitrine (recorte)
      {id: 'ln-00-rua', parallax: 0.4, node: (
        <g>
          <clipPath id="ln-vidro"><rect x={-40} y={380} width={900} height={820} rx={8} /></clipPath>
          <g clipPath="url(#ln-vidro)"><g transform="translate(260,0)"><Rua t={t} /></g></g>
        </g>
      )},
      {id: 'ln-01-parede', parallax: 0.85, node: (
        <g>
          <mask id="ln-mask"><rect x={-2000} y={-2000} width={8000} height={6000} fill="white" /><rect x={-40} y={380} width={900} height={820} rx={8} fill="black" /></mask>
          <g mask="url(#ln-mask)"><Parede /></g>
          <g><rect x={-40} y={380} width={900} height={820} rx={8} fill="#BFE3F2" opacity={0.18} /><Vitrine /></g>
        </g>
      )},
      {id: 'ln-02-area', parallax: 1, node: <g><Piso /><Gondola /><Caixa /><ArvoreNatal t={t} /></g>},
      {id: 'ln-03-luz', parallax: 1, node: <PiscaTeto t={t} />},
    ],
    foreground: [
      {id: 'ln-08-guirlanda', parallax: 1.15, node: <Guirlanda t={t} />},
      {id: 'ln-09-tom', parallax: 1, node: <rect x={-1200} y={-800} width={LOJA_NATAL.width + 2400} height={3800} fill="#FFD58A" opacity={0.07} />},
    ],
  };
};

/** Moldura da vitrine e o letreiro, desenhados por cima do vidro. */
const Vitrine: React.FC = () => (
  <g>
    <rect x={-40} y={380} width={900} height={820} rx={8} fill="none" stroke="#8E6136" strokeWidth={30} />
    <rect x={-40} y={380} width={900} height={820} rx={8} fill="none" stroke={K} strokeWidth={O} />
    <path d="M410,380 L410,1200" stroke="#8E6136" strokeWidth={18} />
    <path d="M0,420 L180,600 M40,420 L220,600 M470,420 L650,600" stroke="#FFFFFF" strokeWidth={10} opacity={0.5} />
    <g transform="translate(410,470)">
      <path d="M-260,0 Q0,40 260,0 L240,110 Q0,140 -240,110 Z" fill="#E63946" stroke={K} strokeWidth={O - 1} />
      <text y={82} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill={PALETTE.branco} stroke={K} strokeWidth={6} paintOrder="stroke">FELIZ NATAL!</text>
    </g>
    {/* neve de spray no canto do vidro */}
    {Array.from({length: 14}).map((_, i) => <circle key={i} cx={-20 + ((i * 97) % 300)} cy={1180 - ((i * 53) % 90)} r={8 + (i % 3) * 4} fill="#FFFFFF" opacity={0.85} />)}
  </g>
);
