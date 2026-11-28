// Thumbnails das BOAS-VINDAS (15.24) — 3 variações para o criador escolher:
//  A "QUEM SÃO ELES?": turma conhecida em cores na frente + 3 silhuetas com contorno de luz e "?" num palco escuro.
//  B "O SALÁRIO SUMIU?": o rosto do Zé em choque, carteira aberta com moedas voando; silhuetas "EM BREVE" no canto.
//  C "CONHEÇA A TURMA": o Zé abre a cortina e revela as silhuetas; o Jureco espia; Sr. Juros sorrindo.
// Personagens ainda não apresentados (Dona Raiz, Juninho, Seu Real) aparecem SÓ em silhueta.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {SrJuros} from '../../characters/SrJuros';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {Wallet} from '../../props/Wallet';
import {Coin} from '../../props/Money';
import {ShoppingBag} from '../../props/Envelope';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import {Title} from './EP001Thumbnail';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const PRETO: Omit<FiguranteLook, 'hair'> = {pele: '#000', camisa: '#000', calca: '#000', cabelo: '#000'};

type Sil = {x: number; y: number; s: number; look: FiguranteLook; held?: {left?: React.ReactNode; right?: React.ReactNode}; pose?: 'standing' | 'holding_phone'; arms?: {left?: {raise: number; bend: number; hand: 'hold' | 'open' | 'fist'}; right?: {raise: number; bend: number; hand: 'hold' | 'open' | 'fist'}}; lean?: number};
// silhuetas com contorno inconfundível: Dona Raiz (coque, saia, prancheta) · Juninho (boné para trás, sacolas
// afastadas do corpo) · Seu Real (bengala apoiada no chão, levemente curvado)
const silhuetas = (x0: number, y: number, s: number, gap: number): Sil[] => [
  {x: x0, y, s, look: {...PRETO, hair: 'coque', saia: true}, pose: 'holding_phone', held: {right: <rect x={-60} y={-80} width={120} height={150} rx={10} fill="#000" />}},
  {x: x0 + gap, y, s, look: {...PRETO, hair: 'careca', bone: '#000'}, arms: {left: {raise: 32, bend: 6, hand: 'hold'}, right: {raise: 32, bend: 6, hand: 'hold'}}, held: {left: <ShoppingBag width={130} color="#000" />, right: <ShoppingBag width={130} color="#000" />}},
  {x: x0 + gap * 2, y, s, look: {...PRETO, hair: 'curto'}, lean: -6, arms: {right: {raise: 26, bend: -8, hand: 'hold'}}, held: {right: <g><rect x={-9} y={-6} width={18} height={300} rx={8} fill="#000" /><path d="M0,-6 Q0,-50 40,-50 Q70,-50 70,-20" fill="none" stroke="#000" strokeWidth={18} strokeLinecap="round" /></g>}},
];

const Interrogacao: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <text textAnchor="middle" y={40} fontFamily={T} fontWeight={800} fontSize={130} fill={PALETTE.amarelo} stroke={K} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">?</text>
  </g>
);

const Silhuetas: React.FC<{list: Sil[]; glow?: string; question?: boolean}> = ({list, glow = 'rgba(255,236,170,1)', question = true}) => (
  <g>
    {list.map((sl, i) => (
      <g key={i}>
        <ellipse cx={sl.x} cy={sl.y - 330 * sl.s} rx={250 * sl.s} ry={430 * sl.s} fill="#FFF3C4" opacity={0.18} />
        <g style={{filter: `drop-shadow(0 0 ${10 * sl.s + 4}px ${glow}) drop-shadow(0 0 ${4}px ${glow})`}}>
          <Figurante look={sl.look} positionX={sl.x} positionY={sl.y} scale={sl.s} rotation={sl.lean ?? 0} pose={sl.pose ?? 'standing'} armOverride={sl.arms} expression="neutral" held={sl.held} shadow={false} animation="none" />
        </g>
        {question ? <Interrogacao x={sl.x} y={sl.y - 780 * sl.s} s={sl.s * 1.25} rot={(i - 1) * 10} /> : null}
      </g>
    ))}
  </g>
);

const Raios: React.FC<{w: number; h: number; cx: number; cy: number; color: string; op: number; n?: number}> = ({w, h, cx, cy, color, op, n = 22}) => {
  const r = Math.hypot(w, h);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const a0 = (i / n) * Math.PI * 2, a1 = a0 + Math.PI / n;
        return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} L${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`} fill={color} opacity={op} />;
      })}
    </g>
  );
};

const Holofote: React.FC<{x: number; top: number; base: number; w: number}> = ({x, top, base, w}) => (
  <g>
    <path d={`M${x - 40},${top} L${x + 40},${top} L${x + w / 2},${base} L${x - w / 2},${base} Z`} fill="#FFF3C4" opacity={0.16} />
    <ellipse cx={x} cy={base} rx={w / 2} ry={w * 0.09} fill="#FFF3C4" opacity={0.28} />
  </g>
);

// seta grossa vermelha (curva) de (x1,y1) até (x2,y2)
const Seta: React.FC<{x1: number; y1: number; x2: number; y2: number; bend?: number}> = ({x1, y1, x2, y2, bend = 80}) => {
  const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2 - bend * 0.3;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const head = (s: number) => `${x2 + Math.cos(ang + s * 2.6) * 46},${y2 + Math.sin(ang + s * 2.6) * 46}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke={K} strokeWidth={30} />
      <path d={`M${head(1)} L${x2},${y2} L${head(-1)}`} fill="none" stroke={K} strokeWidth={30} />
      <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke={PALETTE.vermelho} strokeWidth={18} />
      <path d={`M${head(1)} L${x2},${y2} L${head(-1)}`} fill="none" stroke={PALETTE.vermelho} strokeWidth={18} />
    </g>
  );
};

export const BoasVindasThumbnail: React.FC<{variant?: 'A' | 'B' | 'C'}> = ({variant = 'A'}) => {
  const {width: w, height: h} = useVideoConfig();

  if (variant === 'B') {
    return (
      <AbsoluteFill style={{background: 'radial-gradient(circle at 32% 55%, #FFE39A 0%, #FF9A3C 45%, #C8321E 100%)'}}>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          <Raios w={w} h={h} cx={360} cy={420} color="#FFF3C4" op={0.16} />
          <ZeRaiz positionX={360} positionY={1250} scale={1.62} expression="scared" pose="hands_on_head" animation="none" />
          {/* carteira aberta e moedas fugindo */}
          <g transform="translate(700,560) rotate(-12) scale(2.1)"><Wallet open={1} width={110} /></g>
          {[[760, 430, 1.2, -20], [860, 360, 1.0, 30], [800, 280, 0.85, 60], [930, 470, 0.9, 10], [700, 330, 0.75, 80]].map(([x, y, s, r], i) => (
            <g key={i} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><Coin r={42} spin={0.3} /></g>
          ))}
          <path d="M740,520 Q770,470 760,430 M830,470 Q860,410 860,360" fill="none" stroke={PALETTE.branco} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
          {/* silhuetas "em breve" no canto */}
          <g transform="translate(0,0)">
            <rect x={960} y={430} width={300} height={270} rx={22} fill="#1B1F3A" stroke={K} strokeWidth={6} opacity={0.92} />
            <Silhuetas list={silhuetas(1030, 690, 0.26, 80)} question={false} />
            <g transform="translate(1110,455) rotate(-6)"><rect x={-95} y={-26} width={190} height={52} rx={12} fill={PALETTE.amarelo} stroke={K} strokeWidth={5} /><text textAnchor="middle" y={12} fontFamily={T} fontWeight={800} fontSize={32} fill={PALETTE.vermelho}>EM BREVE</text></g>
          </g>
          <Title x={985} y={150} size={98} lines={['O SALÁRIO', 'SUMIU?']} />
        </svg>
      </AbsoluteFill>
    );
  }

  if (variant === 'C') {
    return (
      <AbsoluteFill style={{background: 'radial-gradient(circle at 58% 45%, #3A2A6B 0%, #1C1440 60%, #0C0820 100%)'}}>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          {/* palco: piso e holofotes */}
          <rect x={0} y={600} width={w} height={120} fill="#6B3F1F" />
          <rect x={0} y={596} width={w} height={14} fill="#F2C14E" opacity={0.8} />
          <Holofote x={650} top={-20} base={610} w={240} />
          <Holofote x={815} top={-20} base={610} w={240} />
          <Holofote x={980} top={-20} base={610} w={240} />
          <Silhuetas list={silhuetas(650, 625, 0.36, 165)} />
          {/* cortina vermelha (esquerda), sendo aberta pelo Zé */}
          <path d="M-20,-20 L440,-20 Q400,160 480,300 Q420,480 460,720 L-20,720 Z" fill="#B3122E" stroke={K} strokeWidth={8} />
          {[70, 160, 250, 340].map((x) => <path key={x} d={`M${x},-20 Q${x - 30 + x * 0.1},360 ${x + x * 0.12},720`} fill="none" stroke="#7E0B20" strokeWidth={12} opacity={0.8} />)}
          {/* cortina da direita */}
          <path d="M1300,-20 L1215,-20 Q1190,300 1235,720 L1300,720 Z" fill="#B3122E" stroke={K} strokeWidth={8} />
          {/* bambinela */}
          <path d="M-20,-20 L1300,-20 L1300,40 Q640,90 -20,40 Z" fill="#B3122E" stroke={K} strokeWidth={8} />
          {/* Sr. Juros apresenta pela direita; Jureco travesso na beira do palco */}
          <SrJuros positionX={1150} positionY={790} scale={0.5} facing={-1} expression="simpatia" pose="bow" animation="none" />
          <Jureco positionX={500} positionY={705} scale={0.58} debtState={1.4} expression="mischievous" animation="none" shadow={false} />
          <ZeRaiz positionX={300} positionY={1000} scale={0.95} expression="excited" pose="presenting" animation="none" />
          {/* faixa discreta "boas-vindas" sobre a bambinela */}
          <g transform="translate(800,62) rotate(-2)">
            <rect x={-150} y={-24} width={300} height={48} rx={24} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
            <text textAnchor="middle" y={11} fontFamily={T} fontWeight={800} fontSize={30} fill={PALETTE.branco} letterSpacing={2}>BOAS-VINDAS!</text>
          </g>
          <Title x={800} y={175} size={84} lines={['CONHEÇA', 'A TURMA!']} />
        </svg>
      </AbsoluteFill>
    );
  }

  // A — "QUEM SÃO ELES?"
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 55%, #2E3F86 0%, #18214F 55%, #090D24 100%)'}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <Raios w={w} h={h} cx={880} cy={460} color="#8FA8FF" op={0.08} />
        <rect x={0} y={640} width={w} height={80} fill="#2A2342" />
        <Holofote x={760} top={-20} base={640} w={230} />
        <Holofote x={930} top={-20} base={640} w={230} />
        <Holofote x={1100} top={-20} base={640} w={230} />
        <Silhuetas list={silhuetas(760, 640, 0.46, 170)} />
        <SrJuros positionX={615} positionY={815} scale={0.52} facing={-1} expression="ganancia" pose="rubbing_hands" animation="none" />
        <ZeRaiz positionX={225} positionY={1050} scale={1.08} expression="surprised" pose="hands_on_head" animation="none" />
        <Jureco positionX={455} positionY={728} scale={0.6} debtState={1.4} expression="greedy" animation="none" shadow={false} />
        <Title x={410} y={130} size={96} lines={['QUEM SÃO', 'ELES?']} />
        <Seta x1={650} y1={175} x2={680} y2={330} bend={60} />
      </svg>
    </AbsoluteFill>
  );
};
