// Thumbnail do HISTORIA01 "Quando o preço mudava todo dia" (v3, a partir da referência enviada pelo criador):
// mercado de 1993 ao fundo (desfocado, luz quente), título "A ÉPOCA EM QUE O PREÇO MUDAVA TODO DIA!" com faixa,
// plaquinha de papel rasgado "1993", quadro de preço do arroz subindo mês a mês (valores ILUSTRATIVOS, coerentes com
// a inflação de 1993 ≈ ×25 no ano), TV de tubo com o telejornal (apresentador genérico), pilha de cédulas de cruzeiro
// real, o comerciante de bigode no caixa e a Dona Lurdes apavorada com a nota da compra. Sem marcas.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {Gondola, Registradora, LataOleo} from '../../backgrounds/supermercado_anos90/Supermercado90';
import {Cedula} from '../../props/HistoriaReal';
import {DONA_LURDES} from '../episodes/HISTORIA01';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const COMERCIANTE: FiguranteLook = {pele: '#F2C9A0', camisa: '#2E7D5B', calca: '#2F3E4E', cabelo: '#9A9590', hair: 'careca', bigode: '#6B6560', oculos: true, avental: '#E9DCC0'};

/** título em 3 linhas: branco / amarelo / branco, contorno grosso, faixa vermelha atrás e sublinhado amarelo */
const TituloRef: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const linha = (txt: string, yy: number, size: number, cor: string) => (
    <g transform={`translate(0,${yy}) rotate(-3)`}>
      <text textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={size} fill={K} stroke={K} strokeWidth={size * 0.24} strokeLinejoin="round" transform={`translate(${size * 0.04},${size * 0.06})`}>{txt}</text>
      <text textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={size} fill={cor} stroke={K} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">{txt}</text>
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-330,170 L330,150 L340,290 L-320,310 Z" fill="#C62828" stroke={K} strokeWidth={8} strokeLinejoin="round" transform="rotate(-3)" />
      {linha('A ÉPOCA EM QUE O', 0, 70, PALETTE.branco)}
      {linha('PREÇO MUDAVA', 128, 124, PALETTE.amarelo)}
      {linha('TODO DIA!', 262, 134, PALETTE.branco)}
      <path d="M-230,330 Q0,312 240,322" fill="none" stroke={PALETTE.amarelo} strokeWidth={18} strokeLinecap="round" transform="rotate(-3)" />
    </g>
  );
};

/** plaquinha de papel rasgado pregada com "1993" */
const Papel1993: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) rotate(-4) scale(${s})`}>
    <path d="M-150,-80 L-120,-92 L-80,-78 L-30,-94 L20,-80 L70,-95 L120,-82 L152,-90 L146,-40 L156,10 L148,60 L154,88 L110,80 L60,94 L10,82 L-40,96 L-90,80 L-140,92 L-152,40 L-144,-10 L-156,-50 Z" fill="#E9D3A6" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-120,-60 L120,-70" stroke="#C9A26B" strokeWidth={4} opacity={0.6} />
    <text y={36} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={110} fill="#1B1B1B">1993</text>
    <circle cx={0} cy={-74} r={9} fill="#8E5A3A" stroke={K} strokeWidth={3} />
  </g>
);

/** quadro de preço do arroz subindo mês a mês (ilustrativo, inflação de 1993 ≈ ×25 no ano) */
const QuadroArroz: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const linhas: [string, string][] = [['JAN', '1.250'], ['MAR', '2.100'], ['JUN', '4.600'], ['SET', '11.800'], ['DEZ', '32.000']];
  return (
    <g transform={`translate(${x},${y}) rotate(2) scale(${s})`}>
      <path d="M-60,-300 L0,-360 L60,-300" fill="none" stroke="#6E7681" strokeWidth={6} />
      <rect x={-230} y={-300} width={460} height={560} rx={12} fill="#8E5A3A" stroke={K} strokeWidth={8} />
      <rect x={-205} y={-276} width={410} height={512} rx={8} fill="#F7F3E8" stroke={K} strokeWidth={4} />
      <text y={-205} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={72} fill="#1B1B1B">ARROZ</text>
      {linhas.map(([m, v], i) => (
        <g key={m} transform={`translate(0,${-130 + i * 84})`}>
          <rect x={-190} y={-34} width={110} height={60} rx={6} fill="#FFF3A0" />
          <text x={-135} y={12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={42} fill="#1B1B1B">{m}:</text>
          <text x={-68} y={12} fontFamily={T} fontWeight={800} fontSize={44} fill="#1B1B1B">CR$ {v}</text>
          <path d="M160,18 L160,-22 M144,-6 L160,-24 L176,-6" fill="none" stroke="#D62828" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-190,34 L190,34" stroke="#D9CFBE" strokeWidth={3} />
        </g>
      ))}
      <text y={250} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={22} fill="#F7F3E8" opacity={0.85}>preços ilustrativos</text>
    </g>
  );
};

/** TV de tubo com antena e telejornal (apresentador genérico + gráfico subindo) */
const TvTubo: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) rotate(-3) scale(${s})`}>
    <path d="M-60,-250 L-140,-370 M60,-250 L150,-380" stroke="#4A4E58" strokeWidth={8} strokeLinecap="round" />
    <circle cx={-140} cy={-370} r={12} fill="#4A4E58" /><circle cx={150} cy={-380} r={12} fill="#4A4E58" />
    <rect x={-270} y={-260} width={540} height={420} rx={40} fill="#6B4E36" stroke={K} strokeWidth={8} />
    <rect x={-240} y={-230} width={380} height={340} rx={50} fill="#1C3F72" stroke={K} strokeWidth={8} />
    <rect x={-225} y={-215} width={350} height={310} rx={40} fill="#2E6FC2" />
    <circle cx={-130} cy={-20} r={44} fill="#F2C9A0" stroke={K} strokeWidth={4} />
    <path d="M-158,-46 Q-130,-80 -100,-46" fill="#3B2A1E" />
    <circle cx={-144} cy={-22} r={5} fill={K} /><circle cx={-116} cy={-22} r={5} fill={K} />
    <path d="M-140,4 Q-130,0 -120,4" stroke={K} strokeWidth={4} fill="none" />
    <path d="M-200,95 Q-200,30 -130,26 Q-60,30 -60,95 Z" fill="#1F2A44" stroke={K} strokeWidth={4} />
    <path d="M-136,30 L-130,70 L-124,30 Z" fill="#D62828" />
    <text x={20} y={-140} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={32} fill={PALETTE.branco}>INFLAÇÃO</text>
    <text x={20} y={-100} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={32} fill={PALETTE.branco}>DISPARA</text>
    <text x={20} y={-60} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={32} fill={PALETTE.branco}>DE NOVO</text>
    <path d="M-40,70 L0,40 L30,52 L90,-10" fill="none" stroke="#FFD23F" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M70,-14 L92,-12 L88,10" fill="none" stroke="#FFD23F" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-200,-200 Q-160,-220 -100,-210" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.3} fill="none" />
    {[-120, -40].map((cy) => <circle key={cy} cx={205} cy={cy} r={22} fill="#C9A26B" stroke={K} strokeWidth={5} />)}
    {Array.from({length: 5}).map((_, i) => <rect key={i} x={180} y={30 + i * 16} width={50} height={6} rx={3} fill="#4A3424" />)}
  </g>
);

const PilhaNotas: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <g key={i} transform={`translate(${Math.sin(i * 1.7) * 14},${-i * 22}) rotate(${-6 + Math.sin(i * 2.3) * 4})`}>
        <Cedula nome="CRUZEIRO REAL" simbolo="CR$" valor={['5.000', '1.000', '50.000', '10.000'][i % 4]} cor={['#F4A261', '#E07A8E', '#B39DDB', '#8ECAE6'][i % 4]} w={420} />
      </g>
    ))}
  </g>
);

/** saco de mantimento de pano */
const Saco: React.FC<{x: number; y: number; s: number; nome: string; faixa?: string}> = ({x, y, s, nome, faixa = '#D62828'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,0 Q-140,-200 -100,-260 Q-60,-290 0,-270 Q60,-290 100,-260 Q140,-200 120,0 Z" fill="#F1E6D0" stroke={K} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-80,-262 Q0,-230 80,-262" fill="none" stroke="#C9B38C" strokeWidth={6} />
    <text y={-150} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill="#2B2B2B">{nome}</text>
    <rect x={-110} y={-110} width={220} height={40} fill={faixa} />
  </g>
);

/** nota da compra (lista comprida) */
const NotaCompra: React.FC = () => (
  <g>
    <path d="M-60,-120 L60,-120 L60,120 L50,130 L40,120 L30,130 L20,120 L10,130 L0,120 L-10,130 L-20,120 L-30,130 L-40,120 L-50,130 L-60,120 Z" fill="#FFFDF4" stroke={K} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M-44,${-96 + i * 24} L${30 - (i % 3) * 14},${-96 + i * 24}`} stroke="#9AA4AE" strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

/** fundo: gôndolas do mercado desfocadas, luz quente */
const Fundo: React.FC<{w: number; h: number; s: number; ox: number; oy: number}> = ({w, h, s, ox, oy}) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill="#6E4A3A" />
    <defs><filter id="desfoque"><feGaussianBlur stdDeviation={6} /></filter></defs>
    <g filter="url(#desfoque)" opacity={0.85}>
      <g transform={`translate(${ox},${oy}) scale(${s})`}>
        <rect x={-800} y={-200} width={4000} height={2000} fill="#7A4E3A" />
        {[0, 800, 1600, 2400].map((x, i) => <Gondola key={x} x={x} seed={i} secao={i % 2 ? 'limpeza' : 'mercearia'} />)}
      </g>
    </g>
    <rect x={0} y={0} width={w} height={h} fill="#FF9A3C" opacity={0.16} />
    <rect x={0} y={0} width={w} height={h} fill="#3B2052" opacity={0.18} />
  </g>
);

export const HISTORIA01Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const lurdes = (x: number, y: number, s: number) => (
    <Figurante look={DONA_LURDES} positionX={x} positionY={y} scale={s} expression="scared" pose="holding_phone" armOverride={{left: {raise: 150, bend: 30, hand: 'open'}, right: {raise: 30, bend: -80, hand: 'grip'}}} held={{right: <NotaCompra />}} heldSize={{right: 120}} animation="none" shadow={false} />
  );
  if (vertical) {
    return (
      <AbsoluteFill style={{backgroundColor: '#6E4A3A'}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Fundo w={width} h={height} s={0.75} ox={140} oy={-100} />
          <QuadroArroz x={830} y={980} s={0.68} />
          <TvTubo x={210} y={830} s={0.55} />
          <Figurante look={COMERCIANTE} positionX={170} positionY={1400} scale={0.8} expression="worried" pose="hands_on_head" animation="none" shadow={false} />
          <g transform="translate(330,1330)"><Registradora visor="32.000" s={0.7} /></g>
          <rect x={0} y={1330} width={width} height={590} fill="#8E5A3A" stroke={K} strokeWidth={8} />
          <PilhaNotas x={200} y={1700} s={0.62} />
          <Saco x={900} y={1760} s={0.75} nome="ARROZ" />
          <g transform="translate(760,1760)"><LataOleo w={90} /></g>
          {lurdes(540, 2050, 1.7)}
          <TituloRef x={500} y={200} s={0.88} />
          <Papel1993 x={890} y={560} s={0.75} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{backgroundColor: '#6E4A3A'}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Fundo w={width} h={height} s={0.55} ox={60} oy={-260} />
        <QuadroArroz x={1095} y={340} s={0.66} />
        <TvTubo x={160} y={460} s={0.5} />
        <Figurante look={COMERCIANTE} positionX={330} positionY={705} scale={0.5} expression="worried" pose="hands_on_head" animation="none" shadow={false} />
        <g transform="translate(470,628)"><Registradora visor="32.000" s={0.5} /></g>
        <rect x={0} y={630} width={width} height={120} fill="#8E5A3A" stroke={K} strokeWidth={6} />
        <PilhaNotas x={190} y={690} s={0.42} />
        <Saco x={1020} y={735} s={0.5} nome="ARROZ" />
        <Saco x={1180} y={745} s={0.48} nome="AÇÚCAR" faixa="#3A86D6" />
        <g transform="translate(880,725)"><LataOleo w={64} /></g>
        {lurdes(690, 880, 0.74)}
        <TituloRef x={330} y={110} s={0.62} />
        <Papel1993 x={720} y={95} s={0.62} />
      </svg>
    </AbsoluteFill>
  );
};
