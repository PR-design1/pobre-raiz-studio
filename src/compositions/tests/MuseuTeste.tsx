// Teste (CAUSOS002): museu dos tipos com vitrines, plaquinhas e o elenco novo (Mágico e Dona Cida).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {museuLayers, MUSEU, VitrineFundo, VitrineVidro, Plaquinha, Cordao} from '../../backgrounds/museu_dos_tipos/MuseuDosTipos';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {TAVINHO_CASUAL} from '../episodes/CAUSOS001';

export const MAGICO: FiguranteLook = {pele: '#E8B98F', camisa: '#6A3FA0', calca: '#2C2C34', cabelo: '#4A2E1A', hair: 'curto', cartola: '#1E1E22', capa: '#1E1E22', sapato: '#111'};
export const DONA_CIDA: FiguranteLook = {pele: '#C98B5E', camisa: '#F4A6B7', calca: '#7B4F9E', saia: true, cabelo: '#C9C3BA', hair: 'coque', oculos: true, avental: '#7FB069', sapato: '#5A3A22'};

const Y = MUSEU.characterY;
export const MuseuTeste: React.FC = () => {
  const vs = MUSEU.vitrines;
  const world: SceneLayer = {
    id: 'vitrines',
    node: (
      <g>
        {vs.map((x, i) => <VitrineFundo key={x} x={x} lit={i === 4 ? 1 : 0.8} ouro={i === 4} />)}
        <Figurante look={TAVINHO_CASUAL} positionX={vs[0]} positionY={Y} scale={0.95} expression="happy" pose="presenting" animation="none" />
        <Figurante look={{pele: '#F2C9A0', camisa: '#C0392B', calca: '#2C3E50', cabelo: '#7A4A20', hair: 'cacheado', gorro: '#C0392B'}} positionX={vs[1]} positionY={Y} scale={0.95} expression="excited" pose="celebrating" animation="none" />
        <Figurante look={MAGICO} positionX={vs[2]} positionY={Y} scale={0.95} expression="surprised" pose="checking_pockets" animation="none" />
        <Figurante look={{pele: '#8D5A3B', camisa: '#3E7CC9', calca: '#1F2A44', cabelo: '#161616', hair: 'curto'}} positionX={vs[3]} positionY={Y} scale={0.95} expression="worried" pose="hands_on_head" animation="none" />
        <Figurante look={DONA_CIDA} positionX={vs[4]} positionY={Y} scale={0.95} expression="happy" pose="thumbs_up" animation="none" />
        {vs.map((x, i) => <VitrineVidro key={x} x={x} lit={1} />)}
        <Plaquinha x={vs[0]} titulo="O ADIANTADO" sub="habitat: o crediário" flip={1} lit={1} />
        <Plaquinha x={vs[1]} titulo="O PAPAI NOEL" sub="dá presente até pro vizinho" flip={1} lit={1} />
        <Plaquinha x={vs[2]} titulo="O MÁGICO" sub="caiu na sexta, sumiu na segunda" flip={1} lit={1} />
        <Plaquinha x={vs[3]} titulo="O SURPRESO DE JANEIRO" sub="esqueceu os boletos" flip={1} lit={1} />
        <Plaquinha x={vs[4]} titulo="DONA CIDA" sub="espécie rara" flip={1} lit={1} ouro />
        <Cordao x0={0} x1={3900} />
      </g>
    ),
  };
  const {background} = museuLayers({t: 0});
  return (
    <AbsoluteFill>
      <SceneView camera={{x: 1950, y: 1180, zoom: 0.48}} base={{x: 1950, y: 1180}} layers={[...background, world]} />
    </AbsoluteFill>
  );
};
