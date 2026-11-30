// Thumbnail do EP009 "O boleto que não era do banco" (v2, estilo vetorial dos vídeos + composição forte):
// ponto de ônibus ao entardecer (desfocado), título "ESSE BOLETO ERA GOLPE!" com faixa vermelha, o Zé apavorado,
// o boleto falso gigante com a lupa revelando o beneficiário estranho, seta vermelha, a mensagem "PAGUE HOJE!" e o
// golpista em silhueta ao fundo. Canto inferior direito livre (duração do YouTube). Tudo fictício, sem marcas.
import {MAOS_NO_ROSTO} from './poses';
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {BoletoConta, Lupa, Golpista} from '../../props/GolpeBoleto';
import {pontoLayers} from '../../backgrounds/ponto_onibus/PontoOnibus';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const K1 = 820 / 520;

const Titulo: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const linha = (txt: string, yy: number, size: number, cor: string) => (
    <g transform={`translate(0,${yy}) rotate(-3)`}>
      <text textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={size} fill={K} stroke={K} strokeWidth={size * 0.24} strokeLinejoin="round" transform={`translate(${size * 0.04},${size * 0.06})`}>{txt}</text>
      <text textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={size} fill={cor} stroke={K} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">{txt}</text>
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-320,40 L320,22 L330,170 L-310,188 Z" fill="#C62828" stroke={K} strokeWidth={8} strokeLinejoin="round" transform="rotate(-3)" />
      {linha('ESSE BOLETO', 0, 112, PALETTE.branco)}
      {linha('ERA GOLPE!', 140, 132, PALETTE.amarelo)}
      <path d="M-230,210 Q0,192 240,202" fill="none" stroke={PALETTE.amarelo} strokeWidth={18} strokeLinecap="round" transform="rotate(-3)" />
    </g>
  );
};

/** balão da mensagem de pressão */
const BalaoPressao: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) rotate(6) scale(${s})`}>
    <path d="M-200,-70 L200,-70 Q230,-70 230,-40 L230,40 Q230,70 200,70 L-60,70 L-110,120 L-100,70 L-200,70 Q-230,70 -230,40 L-230,-40 Q-230,-70 -200,-70 Z" fill="#DCF8C6" stroke={K} strokeWidth={7} strokeLinejoin="round" />
    <text y={-10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={K}>PAGUE HOJE</text>
    <text y={44} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={36} fill={PALETTE.vermelho}>ou será cortada!</text>
  </g>
);

const Alerta: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) rotate(-8) scale(${s})`}>
    <path d="M0,-90 L90,70 L-90,70 Z" fill={PALETTE.amarelo} stroke={K} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-9} y={-40} width={18} height={60} rx={8} fill={K} />
    <circle cx={0} cy={44} r={11} fill={K} />
  </g>
);

const BoletoLupa: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) rotate(-5) scale(${s})`}>
    <BoletoConta falso peel={1} w={820} />
    <g transform={`translate(${-142 * K1},${-40 * K1})`}>
      <Lupa r={170} rot={-40}><g transform={`scale(1.8) translate(${142 * K1},${40 * K1})`}><BoletoConta falso peel={1} w={820} /></g></Lupa>
    </g>
    {/* seta vermelha apontando para o nome */}
    <g transform={`translate(${120 * K1},${-150 * K1}) rotate(150)`}>
      <path d="M0,-22 L120,-22 L120,-55 L190,0 L120,55 L120,22 L0,22 Z" fill={PALETTE.vermelho} stroke={K} strokeWidth={7} strokeLinejoin="round" />
    </g>
  </g>
);

const Fundo: React.FC<{w: number; h: number; s: number; ox: number; oy: number}> = ({w, h, s, ox, oy}) => {
  const l = pontoLayers({t: 3});
  return (
    <g>
      <defs><filter id="desf9"><feGaussianBlur stdDeviation={5} /></filter></defs>
      <g filter="url(#desf9)">
        <g transform={`translate(${ox},${oy}) scale(${s})`}>{l.background.map((x) => <g key={x.id}>{x.node}</g>)}</g>
      </g>
      <rect x={0} y={0} width={w} height={h} fill="#1F1A3A" opacity={0.25} />
    </g>
  );
};

export const EP009Thumbnail: React.FC = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  if (vertical) {
    return (
      <AbsoluteFill style={{backgroundColor: '#3D2E5A'}}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Fundo w={width} h={height} s={0.6} ox={-480} oy={420} />
          <g transform="translate(850,1830) scale(0.72)" opacity={0.97}><Golpista t={0.3} rub={1} /></g>
          <BoletoLupa x={540} y={880} s={1.0} />
          <ZeRaiz positionX={330} positionY={2060} scale={1.55} expression="scared" pose="hands_on_head" armOverride={MAOS_NO_ROSTO} animation="none" shadow={false} />
          <BalaoPressao x={770} y={1290} s={0.85} />
          <Titulo x={540} y={220} s={1.0} />
          <Alerta x={930} y={170} s={0.8} />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{backgroundColor: '#3D2E5A'}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Fundo w={width} h={height} s={0.42} ox={-180} oy={50} />
        <g transform="translate(1135,335) scale(0.46)" opacity={0.97}><Golpista t={0.3} rub={1} /></g>
        <BoletoLupa x={720} y={400} s={0.55} />
        <ZeRaiz positionX={215} positionY={930} scale={0.72} expression="scared" pose="hands_on_head" armOverride={MAOS_NO_ROSTO} animation="none" shadow={false} />
        <BalaoPressao x={560} y={640} s={0.5} />
        <Titulo x={330} y={110} s={0.62} />
        <Alerta x={600} y={90} s={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
