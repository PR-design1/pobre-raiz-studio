// Thumbnail do HISTORIA01 "Quando o preço mudava todo dia" (v2, pedido do criador: referências da época).
// Fachada de mercadinho de bairro dos anos 90 (tijolinho, toldo listrado, letreiro pintado à mão, vitrine com cartazes
// de preço em CR$), orelhão na calçada, carro popular genérico de época, cédulas de cruzeiro real voando, folhinha de
// 1993 e a Dona Lurdes assustada com a pilha de etiquetas. Moldura com cantos de foto antiga. Tudo genérico.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Figurante} from '../../characters/Elenco/Figurante';
import {PilhaEtiquetas, Etiquetadora} from '../../props/Etiquetadora';
import {Cedula} from '../../props/HistoriaReal';
import {DONA_LURDES} from '../episodes/HISTORIA01';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';
import {Title} from './EP001Thumbnail';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);

/** orelhão (telefone público em forma de concha) */
const Orelhao: React.FC = () => (
  <g>
    <rect x={-14} y={-560} width={28} height={560} fill="#8E98A3" stroke={K} strokeWidth={6} />
    <path d="M-150,-560 Q-170,-780 0,-800 Q170,-780 150,-560 Q120,-470 70,-450 L-70,-450 Q-120,-470 -150,-560 Z" fill="#F28C28" stroke={K} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-110,-580 Q-120,-740 0,-756 Q120,-740 110,-580 Q90,-500 50,-488 L-50,-488 Q-90,-500 -110,-580 Z" fill="#F7B267" />
    <rect x={-58} y={-690} width={116} height={170} rx={14} fill="#E9ECEF" stroke={K} strokeWidth={6} />
    {Array.from({length: 4}).map((_, r) => Array.from({length: 3}).map((__, c) => <rect key={`${r}${c}`} x={-40 + c * 28} y={-640 + r * 26} width={20} height={18} rx={4} fill="#5E6A76" />))}
    <rect x={-70} y={-700} width={30} height={90} rx={12} fill="#2F3337" stroke={K} strokeWidth={5} />
    <path d="M-55,-610 Q-80,-560 -40,-530" fill="none" stroke="#2F3337" strokeWidth={6} />
    <path d="M-120,-720 Q-90,-770 -20,-780" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
  </g>
);

/** carro popular genérico de época (sedã quadradinho, lado), frente para a direita */
const CarroEpoca: React.FC = () => (
  <g>
    <path d="M-330,-60 L-330,-150 L-200,-160 L-130,-250 L150,-250 L230,-160 L330,-150 L330,-60 Z" fill="#C0392B" stroke={K} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-110,-235 L-60,-170 L60,-170 L60,-235 Z M80,-235 L80,-170 L200,-170 L145,-235 Z" fill="#BFE3F5" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-340} y={-90} width={680} height={24} rx={8} fill="#D9DEE3" stroke={K} strokeWidth={5} />
    <rect x={310} y={-140} width={24} height={30} rx={6} fill="#FFE08A" stroke={K} strokeWidth={4} />
    {[-200, 200].map((x) => <g key={x} transform={`translate(${x},-50)`}><circle r={58} fill="#1E1E1E" stroke={K} strokeWidth={6} /><circle r={26} fill="#C9CED6" stroke={K} strokeWidth={4} /></g>)}
    <path d="M-300,-140 L300,-140" stroke="#E57373" strokeWidth={6} opacity={0.6} />
  </g>
);

/** fachada do mercadinho (tijolinho + toldo + letreiro + vitrine com cartazes) */
const Fachada: React.FC<{w: number; h: number; nome?: string}> = ({w, h, nome = 'MERCADINHO DO BAIRRO'}) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill="#B85F3E" />
    {Array.from({length: Math.ceil(h / 40)}).map((_, r) => Array.from({length: Math.ceil(w / 90) + 1}).map((__, c) => (
      <rect key={`${r}-${c}`} x={c * 90 - (r % 2) * 45} y={r * 40} width={84} height={34} rx={3} fill="#C96F4B" />
    )))}
    {/* letreiro pintado à mão */}
    <rect x={w * 0.08} y={h * 0.06} width={w * 0.84} height={h * 0.2} rx={10} fill="#F4E4BC" stroke={K} strokeWidth={8} />
    <text x={w / 2} y={h * 0.21} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={h * 0.13} fill="#1E6B4A" letterSpacing={6}>{nome}</text>
    {/* toldo listrado */}
    <g transform={`translate(0,${h * 0.28})`}>
      {Array.from({length: Math.ceil(w / 80)}).map((_, i) => <path key={i} d={`M${i * 80},0 L${i * 80 + 80},0 L${i * 80 + 80},70 Q${i * 80 + 40},100 ${i * 80},70 Z`} fill={i % 2 ? '#F4F1EA' : '#2E8B57'} stroke={K} strokeWidth={4} />)}
    </g>
    {/* vitrine com cartazes de preço */}
    <rect x={w * 0.06} y={h * 0.46} width={w * 0.88} height={h * 0.5} fill="#BFE3F5" opacity={0.7} stroke={K} strokeWidth={8} />
    {[['ARROZ', '2.390'], ['FEIJÃO', '1.780'], ['ÓLEO', '1.250']].map(([n, v], i) => (
      <g key={n} transform={`translate(${w * (0.2 + i * 0.3)},${h * 0.7}) rotate(${(i - 1) * 4})`}>
        <rect x={-110} y={-90} width={220} height={180} fill="#FFF36B" stroke={K} strokeWidth={5} />
        <text y={-32} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={38} fill={PALETTE.vermelho}>{n}</text>
        <text y={36} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={K}>CR$ {v}</text>
        <path d="M-80,58 L80,58" stroke={PALETTE.vermelho} strokeWidth={5} />
      </g>
    ))}
  </g>
);

/** moldura de foto antiga (cantoneiras + vinheta sépia) */
const MolduraAntiga: React.FC<{w: number; h: number}> = ({w, h}) => (
  <g>
    <defs>
      <radialGradient id="vinheta" cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.6" stopColor="#6B4226" stopOpacity={0} />
        <stop offset="1" stopColor="#3B2507" stopOpacity={0.55} />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={w} height={h} fill="url(#vinheta)" />
    <rect x={12} y={12} width={w - 24} height={h - 24} fill="none" stroke="#F4E4BC" strokeWidth={10} />
    {[[0, 0, 0], [w, 0, 90], [w, h, 180], [0, h, 270]].map(([x, y, r], i) => (
      <path key={i} transform={`translate(${x},${y}) rotate(${r})`} d="M8,8 L90,8 L8,90 Z" fill="#2B1A12" opacity={0.85} />
    ))}
  </g>
);

const Notas: React.FC<{items: [number, number, number, number][]}> = ({items}) => (
  <g>{items.map(([x, y, r, s], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><Cedula nome="CRUZEIRO REAL" simbolo="CR$" valor={['5.000', '1.000', '50.000'][i % 3]} cor={['#B39DDB', '#8ECAE6', '#F4A261'][i % 3]} w={300} /></g>)}</g>
);

const Selo: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) rotate(-8) scale(${s})`}>
    <rect x={-130} y={-56} width={260} height={112} rx={16} fill="#2A6FB0" stroke={K} strokeWidth={7} />
    <text y={26} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={82} fill={PALETTE.branco}>1993</text>
  </g>
);

export const HISTORIA01Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const precos = ['1.250', '1.480', '1.730', '2.040', '2.390'];
  if (vertical) {
    return (
      <AbsoluteFill style={{backgroundColor: '#F4A261'}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <rect x={0} y={0} width={width} height={height} fill="#E9A15E" />
          <g transform="translate(0,560)"><Fachada w={width} h={980} nome="MERCADINHO" /></g>
          <rect x={0} y={1540} width={width} height={380} fill="#CFC8BD" />
          <rect x={0} y={1530} width={width} height={24} fill="#9A938A" />
          <g transform="translate(890,1640) scale(1.0)"><Orelhao /></g>
          <Notas items={[[200, 470, -18, 0.75], [560, 430, 8, 0.6]]} />
          <Figurante look={DONA_LURDES} positionX={300} positionY={1900} scale={1.3} expression="surprised" pose="hands_on_head" animation="none" />
          <g transform="translate(700,1720) rotate(6)"><PilhaEtiquetas precos={precos} n={5} w={260} /></g>
          <Title x={540} y={210} size={120} lines={['O PREÇO', 'MUDAVA TODO DIA']} />
          <Selo x={850} y={420} s={0.8} />
          <MolduraAntiga w={width} h={height} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{backgroundColor: '#E9A15E'}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <g transform="translate(0,150) scale(0.62)"><Fachada w={2070} h={900} /></g>
        <rect x={0} y={700} width={width} height={20} fill="#9A938A" />
        <rect x={0} y={640} width={width} height={80} fill="#CFC8BD" />
        <g transform="translate(990,705) scale(0.36)"><CarroEpoca /></g>
        <g transform="translate(1195,705) scale(0.56)"><Orelhao /></g>
        <Notas items={[[130, 140, -16, 0.55], [1120, 120, 18, 0.5]]} />
        <Figurante look={DONA_LURDES} positionX={230} positionY={780} scale={0.66} expression="surprised" pose="hands_on_head" animation="none" shadow={false} />
        <g transform="translate(520,520) rotate(-8) scale(0.8)"><Etiquetadora s={1} aperto={1} /></g>
        <g transform="translate(700,470) rotate(6)"><PilhaEtiquetas precos={precos} n={5} w={190} /></g>
        <Title x={720} y={110} size={80} lines={['O PREÇO MUDAVA TODO DIA']} />
        <Selo x={960} y={330} s={0.62} />
                <MolduraAntiga w={width} h={height} />
      </svg>
    </AbsoluteFill>
  );
};
