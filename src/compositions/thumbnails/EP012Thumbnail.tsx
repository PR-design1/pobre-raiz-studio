// Capa do EP012 "1 pé de manga explica 🥭": Zé de chapéu de palha apontando a mangueira carregada, na fazenda.
import React from 'react';
import {Thumb} from './Semana2Thumbnails';
import {PALETTE} from '../../config/brand';
import {fazendaLayers, FAZENDA} from '../../backgrounds/fazenda/Fazenda';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {MangueiraCresce, BaldeMangas} from '../../props/PeDeManga';

export const EP012Thumbnail: React.FC = () => {
  const Y = FAZENDA.characterY;
  const C = {x: FAZENDA.canteiro.x + 180, y: FAZENDA.canteiro.y};
  return (
    <Thumb layers={fazendaLayers({t: 1})}
      camH={{x: 2100, y: 1150, zoom: 0.6}} camV={{x: 2200, y: Y - 420, zoom: 0.82}}
      titulo={[{txt: '1 PÉ DE MANGA'}, {txt: 'EXPLICA 🥭', cor: PALETTE.amarelo, faixa: true}]}
      mundo={(
        <g>
          <g transform={`translate(${C.x},${C.y})`}><MangueiraCresce k={1} mangas={1} t={0.4} s={1.05} /></g>
          <g transform={`translate(${C.x + 280},${C.y + 90}) scale(0.7)`}><BaldeMangas cheio={1} /></g>
          <ZeRaiz positionX={1800} positionY={Y + 40} scale={1.1} facing={1} expression="excited" pose="presenting" accessoryState={{hat: 'palha'}} />
        </g>
      )} />
  );
};
