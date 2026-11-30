// holanda_1637 (D17 · HISTORIA02, padrão de cenário v3 · D28 + guia de preferências): cidade holandesa no inverno de
// 1636–37, fim de tarde dourado. Camadas: 0.25 céu · 0.4 moinho e campo de tulipas ao longe · 0.6 casas com empenas
// em escada à beira do canal (com barquinho) · 0.9 fachada da TAVERNA (placa pendurada) e o QUADRO-NEGRO de preços
// · 1.0 rua de pedra em perspectiva · 1.12 primeiro plano (barril e caixote de bulbos). Genérico, sem marcas.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const HOLANDA = {width: 3400, height: 1920, floorY: 1380, characterY: 1700, quadro: {x: 3000, y: 960}, horizonte: 980, fugaX: 1700} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#4A2A1A';

const Ceu: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="ho-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7FB2D9" />
        <stop offset="0.6" stopColor="#F6D6A2" />
        <stop offset="1" stopColor="#F4B27A" />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-800} width={5800} height={2300} fill="url(#ho-ceu)" />
    <circle cx={3000} cy={420} r={110} fill="#FFE08A" stroke={K} strokeWidth={O - 2} />
    {[[600, 220], [1900, 140]].map(([x, y], i) => (
      <path key={i} transform={`translate(${x + ((t * 10 + i * 300) % 400) - 200},${y})`} d="M-130,30 Q-130,-20 -66,-20 Q-44,-74 20,-62 Q74,-94 118,-42 Q172,-42 172,10 Q172,42 128,42 L-98,42 Q-130,42 -130,30 Z" fill="#FFF8EC" stroke={K} strokeWidth={O - 3} />
    ))}
  </g>
);

const Moinho: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-80,0 L-50,-300 L50,-300 L80,0 Z" fill="#B98552" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <path d="M-70,-300 L0,-380 L70,-300 Z" fill="#7A4E2D" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <rect x={-20} y={-70} width={40} height={70} fill="#5A3A22" stroke={K} strokeWidth={5} />
    <g transform={`translate(0,-300) rotate(${t * 30})`}>
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0,0 L0,-260" stroke="#5A3A22" strokeWidth={14} />
          <rect x={4} y={-250} width={60} height={200} fill="#F3E7CC" stroke={K} strokeWidth={5} />
          {[-210, -170, -130, -90].map((yy) => <path key={yy} d={`M4,${yy} L64,${yy}`} stroke={K} strokeWidth={3} />)}
        </g>
      ))}
      <circle r={20} fill="#5A3A22" stroke={K} strokeWidth={5} />
    </g>
  </g>
);

const Campo: React.FC<{t: number}> = ({t}) => {
  const cores = ['#E63946', '#F2C14E', '#E78FB3', '#9B5DE5', '#F4A261'];
  return (
    <g>
      <path d="M-1200,900 Q600,820 1700,880 Q2800,820 4600,900 L4600,1400 L-1200,1400 Z" fill="#7CC07A" stroke={K} strokeWidth={O - 2} />
      {/* faixas de tulipas (plantação) */}
      {cores.map((c, i) => <path key={c} d={`M-1200,${930 + i * 46} Q1700,${900 + i * 46} 4600,${930 + i * 46}`} fill="none" stroke={c} strokeWidth={30} opacity={0.9} />)}
      <Moinho t={t} x={1350} y={930} s={0.75} />
    </g>
  );
};

/** Casa holandesa com empena em escada. */
const CasaEmpena: React.FC<{x: number; w: number; h: number; cor: string; jan?: string}> = ({x, w, h, cor, jan = '#FFF1C9'}) => {
  const y0 = 1380 - h, deg = w / 6;
  const top = `M${x},${y0} L${x},${y0 - 60} L${x + deg},${y0 - 60} L${x + deg},${y0 - 130} L${x + 2 * deg},${y0 - 130} L${x + 2 * deg},${y0 - 200} L${x + 4 * deg},${y0 - 200} L${x + 4 * deg},${y0 - 130} L${x + 5 * deg},${y0 - 130} L${x + 5 * deg},${y0 - 60} L${x + w},${y0 - 60} L${x + w},${y0}`;
  return (
    <g>
      <path d={`${top} L${x + w},1380 L${x},1380 Z`} fill={cor} stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <rect x={x + w - 50} y={y0 - 60} width={50} height={h + 60} fill={SOMBRA} opacity={0.12} />
      {Array.from({length: 3}).map((_, r) => Array.from({length: 2}).map((__, c) => (
        <g key={`${r}${c}`}>
          <rect x={x + w * 0.2 + c * w * 0.38} y={y0 + 30 + r * 150} width={w * 0.22} height={100} rx={6} fill={jan} stroke={K} strokeWidth={5} />
          <path d={`M${x + w * 0.31 + c * w * 0.38},${y0 + 30 + r * 150} l0,100 M${x + w * 0.2 + c * w * 0.38},${y0 + 80 + r * 150} l${w * 0.22},0`} stroke={K} strokeWidth={3} />
        </g>
      )))}
      <circle cx={x + w / 2} cy={y0 - 120} r={18} fill="#FFFFFF" stroke={K} strokeWidth={4} />
    </g>
  );
};

const Canal: React.FC<{t: number}> = ({t}) => (
  <g>
    <CasaEmpena x={-900} w={420} h={560} cor="#B5523B" />
    <CasaEmpena x={-460} w={380} h={620} cor="#7A3F2B" />
    <CasaEmpena x={-60} w={400} h={540} cor="#C97B4A" />
    <CasaEmpena x={360} w={360} h={600} cor="#8E4A33" />
    <CasaEmpena x={3300} w={420} h={580} cor="#A9573B" />
    {/* canal: mureta de pedra na beira, água com reflexo das casas, ondinhas e barquinho à vela */}
    <rect x={-1200} y={1170} width={2120} height={210} fill="#3F7FB8" stroke={K} strokeWidth={O - 2} />
    {[[-900, 420, '#B5523B'], [-460, 380, '#7A3F2B'], [-60, 400, '#C97B4A'], [360, 360, '#8E4A33']].map(([x, w, c]) => (
      <rect key={x as number} x={x as number} y={1200} width={w as number} height={150} fill={c as string} opacity={0.28} />
    ))}
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M${-1100 + i * 300 + ((t * 40) % 120)},${1230 + (i % 3) * 45} q30,-12 60,0 t60,0`} fill="none" stroke="#CFE8F5" strokeWidth={6} strokeLinecap="round" />)}
    <rect x={-1200} y={1140} width={2120} height={40} fill="#A89F8E" stroke={K} strokeWidth={O - 2} />
    {Array.from({length: 18}).map((_, i) => <path key={i} d={`M${-1180 + i * 118},1140 l0,40`} stroke="#8A8272" strokeWidth={4} />)}
    <rect x={900} y={1140} width={40} height={240} fill="#A89F8E" stroke={K} strokeWidth={O - 2} />
    <g transform={`translate(${200 + Math.sin(t * 0.6) * 60},1300) rotate(${Math.sin(t * 2) * 2})`}>
      <path d="M-150,-10 L150,-10 L115,45 L-115,45 Z" fill="#7A4E2D" stroke={K} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-150,-10 L150,-10" stroke="#C8925A" strokeWidth={8} />
      <path d="M0,-10 L0,-210" stroke="#5A3A22" strokeWidth={10} />
      <path d="M8,-200 L110,-30 L8,-30 Z" fill="#F3E7CC" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-8,-170 L-80,-40 L-8,-40 Z" fill="#E9DCC0" stroke={K} strokeWidth={5} strokeLinejoin="round" />
      <path d="M0,-210 l40,10 l-40,10 Z" fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
    </g>
  </g>
);

/** Fachada da taverna: prédio holandês de 2 andares com empena em escada, tijolinho aparente, janelas com
 *  venezianas e floreiras, porta arredondada, vitrine com bulbos, lampião e placa da tulipa balançando. */
const Taverna: React.FC<{t: number}> = ({t}) => {
  const x0 = 1560, x1 = 3160, w = x1 - x0, yb = 1380, yt = 620, d = w / 8;
  const empena = `M${x0},${yt} L${x0},${yt - 70} L${x0 + d},${yt - 70} L${x0 + d},${yt - 150} L${x0 + 2 * d},${yt - 150} L${x0 + 2 * d},${yt - 230} L${x0 + 3 * d},${yt - 230} L${x0 + 3 * d},${yt - 310} L${x0 + 5 * d},${yt - 310} L${x0 + 5 * d},${yt - 230} L${x0 + 6 * d},${yt - 230} L${x0 + 6 * d},${yt - 150} L${x0 + 7 * d},${yt - 150} L${x0 + 7 * d},${yt - 70} L${x1},${yt - 70} L${x1},${yt}`;
  const Janela: React.FC<{x: number; y: number}> = ({x, y}) => (
    <g>
      <rect x={x - 120} y={y} width={60} height={200} fill="#2E6B4E" stroke={K} strokeWidth={5} />
      <rect x={x + 60} y={y} width={60} height={200} fill="#2E6B4E" stroke={K} strokeWidth={5} />
      {[0, 1].map((k) => <path key={k} d={`M${x - 112 + k * 180},${y + 40} l44,0 M${x - 112 + k * 180},${y + 100} l44,0 M${x - 112 + k * 180},${y + 160} l44,0`} stroke="#1F4A36" strokeWidth={5} />)}
      <rect x={x - 60} y={y} width={120} height={200} fill="#FFE7A8" stroke={K} strokeWidth={6} />
      <path d={`M${x},${y} L${x},${y + 200} M${x - 60},${y + 100} L${x + 60},${y + 100}`} stroke={K} strokeWidth={4} />
      <rect x={x - 80} y={y + 200} width={160} height={40} rx={6} fill="#7A4E2D" stroke={K} strokeWidth={5} />
      {[-50, -20, 10, 40].map((fx, i) => <circle key={fx} cx={x + fx + 6} cy={y + 194} r={14} fill={['#E63946', '#F2C14E', '#E78FB3', '#9B5DE5'][i]} stroke={K} strokeWidth={3} />)}
    </g>
  );
  return (
    <g>
      <path d={`${empena} L${x1},${yb} L${x0},${yb} Z`} fill="#B5523B" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <clipPath id="ho-tav"><path d={`${empena} L${x1},${yb} L${x0},${yb} Z`} /></clipPath>
      <g clipPath="url(#ho-tav)">
        {Array.from({length: 30}).map((_, r) => Array.from({length: 18}).map((__, c) => (
          <rect key={`${r}${c}`} x={x0 - 60 + c * 100 + (r % 2) * 50} y={yt - 320 + r * 42} width={94} height={36} rx={4} fill={(r * 3 + c) % 5 ? '#B5523B' : '#A8482F'} stroke="#8E3A24" strokeWidth={2} />
        )))}
        <rect x={x1 - 160} y={yt - 320} width={160} height={1100} fill={SOMBRA} opacity={0.12} />
      </g>
      {/* friso branco entre andares e na empena */}
      <rect x={x0 - 20} y={yt + 330} width={w + 40} height={30} fill="#F3E7CC" stroke={K} strokeWidth={5} />
      <path d={empena} fill="none" stroke="#F3E7CC" strokeWidth={14} />
      <path d={empena} fill="none" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <circle cx={x0 + w / 2} cy={yt - 200} r={36} fill="#F3E7CC" stroke={K} strokeWidth={6} />
      <path d={`M${x0 + w / 2},${yt - 200} l0,-24 M${x0 + w / 2},${yt - 200} l16,8`} stroke={K} strokeWidth={4} />
      {/* andar de cima */}
      <Janela x={x0 + 300} y={yt + 70} />
      <Janela x={x0 + 800} y={yt + 70} />
      <Janela x={x0 + 1300} y={yt + 70} />
      {/* térreo: porta, vitrine com bulbos e letreiro */}
      <path d={`M${x0 + 140},${yb} L${x0 + 140},${yb - 360} Q${x0 + 250},${yb - 470} ${x0 + 360},${yb - 360} L${x0 + 360},${yb} Z`} fill="#6B4226" stroke={K} strokeWidth={O} />
      <path d={`M${x0 + 250},${yb - 430} L${x0 + 250},${yb}`} stroke="#5A3A22" strokeWidth={5} />
      <circle cx={x0 + 330} cy={yb - 180} r={12} fill="#F2C14E" stroke={K} strokeWidth={4} />
      <rect x={x0 + 520} y={yb - 400} width={620} height={300} rx={10} fill="#FFE7A8" stroke={K} strokeWidth={O} />
      <path d={`M${x0 + 830},${yb - 400} L${x0 + 830},${yb - 100}`} stroke={K} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} transform={`translate(${x0 + 580 + k * 120},${yb - 130})`}>
          <ellipse cx={0} cy={-26} rx={28} ry={32} fill="#C8925A" stroke={K} strokeWidth={4} />
          <path d={`M0,-58 Q${k % 2 ? 12 : -12},-96 0,-120`} fill="none" stroke="#3E9A52" strokeWidth={7} />
          {k % 2 ? <path d="M-16,-120 Q-20,-150 -6,-144 L0,-160 L6,-144 Q20,-150 16,-120 Q0,-110 -16,-120 Z" fill="#E63946" stroke={K} strokeWidth={4} /> : null}
        </g>
      ))}
      <rect x={x0 + 520} y={yb - 480} width={620} height={66} rx={10} fill="#2E6B4E" stroke={K} strokeWidth={6} />
      <text x={x0 + 830} y={yb - 432} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#F3E7CC">TAVERNA DA TULIPA</text>
      <rect x={x0} y={yb - 40} width={w} height={40} fill={SOMBRA} opacity={0.14} />
      {/* lampião */}
      <g transform={`translate(${x0 + 1360},${yb - 420})`}>
        <path d="M0,0 L60,0 L60,40" fill="none" stroke={K} strokeWidth={8} />
        <path d="M40,40 L80,40 L74,110 L46,110 Z" fill="#FFE08A" stroke={K} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={60} cy={76} r={40} fill="#FFE9A8" opacity={0.3} />
      </g>
      {/* placa pendurada balançando */}
      <path d={`M${x0},${yt + 420} L${x0 - 130},${yt + 420}`} stroke="#3B2A20" strokeWidth={12} />
      <g transform={`translate(${x0 - 110},${yt + 430}) rotate(${Math.sin(t * 1.5) * 4})`}>
        <path d="M-50,0 L-50,40 M50,0 L50,40" stroke={K} strokeWidth={5} />
        <rect x={-110} y={40} width={220} height={170} rx={14} fill="#F3E7CC" stroke={K} strokeWidth={O} />
        <path d="M0,180 L0,110" stroke="#2E8B57" strokeWidth={8} />
        <path d="M-34,110 Q-40,60 -14,70 L0,50 L14,70 Q40,60 34,110 Q0,130 -34,110 Z" fill="#E63946" stroke={K} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Quadro-negro de preços da taverna: os números SOBEM (risca e escreve maior). `subida` 0..1; `crash` 0..1 risca tudo. */
export const QuadroPrecos: React.FC<{subida: number; crash?: number; s?: number}> = ({subida, crash = 0, s = 1}) => {
  const precos = [500, 1200, 2500, 5000];
  const n = Math.min(precos.length, Math.floor(subida * precos.length) + 1);
  return (
    <g transform={`scale(${s})`}>
      <path d="M-200,300 L-160,-20 M200,300 L160,-20" stroke="#6B4226" strokeWidth={18} strokeLinecap="round" />
      <rect x={-230} y={-300} width={460} height={420} rx={14} fill="#2F3B33" stroke="#8E6136" strokeWidth={22} />
      <text y={-224} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={42} fill="#F5F1E6">TULIPA RARA</text>
      {precos.slice(0, n).map((p, i) => {
        const atual = i === n - 1;
        return (
          <g key={p}>
            <text y={-150 + i * 70} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={atual ? 66 : 44} fill={atual ? '#FFE08A' : '#C9C9C9'}>{p.toLocaleString('pt-BR')} florins</text>
            {!atual ? <path d={`M-150,${-162 + i * 70} L150,${-162 + i * 70}`} stroke="#F5F1E6" strokeWidth={6} /> : null}
          </g>
        );
      })}
      {crash > 0 ? (
        <g opacity={crash}>
          <path d="M-200,-260 L200,100 M200,-260 L-200,100" stroke={PALETTE.vermelho} strokeWidth={22} strokeLinecap="round" />
          <rect x={-170} y={20} width={340} height={80} rx={12} fill={PALETTE.vermelho} stroke={K} strokeWidth={6} />
          <text y={76} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill="#FFFFFF">NINGUÉM COMPRA</text>
        </g>
      ) : null}
    </g>
  );
};

const Rua: React.FC = () => {
  const y0 = HOLANDA.floorY, H = HOLANDA.horizonte, VX = HOLANDA.fugaX, yb = 2900;
  const fiadas: number[] = [];
  for (let k = 1; k < 14; k++) { const y = H + (y0 - H) * Math.pow(1.22, k); if (y > yb) break; fiadas.push(y); }
  return (
    <g>
      <rect x={-1200} y={y0} width={5800} height={yb - y0} fill="#B7A48A" stroke={K} strokeWidth={O} />
      {fiadas.map((y, i) => <path key={y} d={`M-1200,${y} L4600,${y}`} stroke="#94826A" strokeWidth={4} />)}
      {Array.from({length: 40}).map((_, i) => {
        const x0 = VX + (i - 20) * 150, xb = VX + ((x0 - VX) * (yb - H)) / (y0 - H);
        return <path key={i} d={`M${x0},${y0} L${xb},${yb}`} stroke="#94826A" strokeWidth={3} strokeDasharray="40 30" />;
      })}
      <ellipse cx={2300} cy={y0 + 220} rx={900} ry={90} fill="#FFD9A0" opacity={0.2} />
    </g>
  );
};

const PrimeiroPlano: React.FC = () => (
  <g>
    <g transform="translate(260,1850) scale(0.85)">
      <ellipse cx={30} cy={10} rx={150} ry={18} fill={SOMBRA} opacity={0.2} />
      <path d="M-110,0 Q-130,-140 -110,-280 L110,-280 Q130,-140 110,0 Z" fill="#9C6B3E" stroke={K} strokeWidth={O} />
      {[-240, -140, -40].map((y) => <path key={y} d={`M-120,${y} Q0,${y + 16} 120,${y}`} fill="none" stroke="#5A3A22" strokeWidth={10} />)}
    </g>
    <g transform="translate(3180,1850) scale(0.9)">
      <ellipse cx={30} cy={10} rx={170} ry={18} fill={SOMBRA} opacity={0.2} />
      <rect x={-150} y={-160} width={300} height={160} fill="#C8925A" stroke={K} strokeWidth={O} />
      {[-110, -60, -10, 40, 90].map((x) => <ellipse key={x} cx={x} cy={-170} rx={26} ry={22} fill="#B07A45" stroke={K} strokeWidth={4} />)}
      <text y={-60} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill="#3B2507">BULBOS</text>
    </g>
  </g>
);

export const holandaLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'ho-00-ceu', parallax: 0.25, node: <Ceu t={t} />},
      {id: 'ho-01-campo', parallax: 0.4, node: <Campo t={t} />},
      {id: 'ho-02-canal', parallax: 0.6, node: <Canal t={t} />},
      {id: 'ho-03-taverna', parallax: 0.9, node: <Taverna t={t} />},
      {id: 'ho-04-rua', parallax: 1, node: <Rua />},
    ],
    foreground: [
      {id: 'ho-08-frente', parallax: 1.12, node: <PrimeiroPlano />},
      {id: 'ho-09-luz', parallax: 1, node: <rect x={-1200} y={-800} width={5800} height={3800} fill="#FFC870" opacity={0.08} />},
    ],
  };
};
