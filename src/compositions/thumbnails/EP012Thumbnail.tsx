// Capa do EP012 "1 pé de manga explica 🥭": Zé de chapéu de palha apontando a mangueira carregada, na fazenda.
import React from 'react';
import {Thumb} from './Semana2Thumbnails';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import {fazendaLayers, FAZENDA} from '../../backgrounds/fazenda/Fazenda';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {MangueiraCresce, BaldeMangas} from '../../props/PeDeManga';

const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;
/** título completo do vídeo na capa (pedido do criador 02/12): a pergunta + "1 pé de manga explica" */
const TituloCompleto: React.FC = () => {
  const L = (txt: string, y: number, size: number, cor: string = '#FFFFFF') => (
    <g key={txt}>
      <text x={540 + 5} y={y + 7} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={size} fill={K} stroke={K} strokeWidth={22} strokeLinejoin="round">{txt}</text>
      <text x={540} y={y} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={size} fill={cor} stroke={K} strokeWidth={16} strokeLinejoin="round" paintOrder="stroke">{txt}</text>
    </g>
  );
  return (
    <g>
      {L('POR QUE TEM GENTE QUE', 150, 70)}
      {L('TRABALHA A VIDA TODA', 236, 70)}
      {L('E NÃO SAI DO LUGAR?', 322, 70, PALETTE.amarelo)}
      <g transform="translate(540,450) rotate(-3)">
        <path d="M-400,-70 L400,-78 L410,150 L-390,158 Z" fill={PALETTE.vermelho} stroke={K} strokeWidth={8} strokeLinejoin="round" />
        <text y={6} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={84} fill="#FFFFFF" stroke={K} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">1 PÉ DE MANGA</text>
        <text y={112} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={84} fill={PALETTE.amarelo} stroke={K} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">EXPLICA 🥭</text>
      </g>
    </g>
  );
};

export const EP012Thumbnail: React.FC = () => {
  const Y = FAZENDA.characterY;
  const C = {x: FAZENDA.canteiro.x + 180, y: FAZENDA.canteiro.y};
  return (
    <Thumb layers={fazendaLayers({t: 1})}
      camH={{x: 2100, y: 1150, zoom: 0.6}} camV={{x: 2200, y: Y - 600, zoom: 0.82}}
      titulo={[]}
      frente={(v) => (v ? <TituloCompleto /> : null)}
      mundo={(
        <g>
          <g transform={`translate(${C.x},${C.y})`}><MangueiraCresce k={1} mangas={1} t={0.4} s={1.05} /></g>
          <g transform={`translate(${C.x + 280},${C.y + 90}) scale(0.7)`}><BaldeMangas cheio={1} /></g>
          <ZeRaiz positionX={1800} positionY={Y + 40} scale={1.1} facing={1} expression="excited" pose="presenting" accessoryState={{hat: 'palha'}} />
        </g>
      )} />
  );
};
