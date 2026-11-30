// Teste (CAUSOS005): museu dos tipos com decoração de Natal, os 5 tipos do amigo secreto nas vitrines, visitantes
// andando no saguão e os props de cada tipo.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {museuLayers, MUSEU, VitrineFundo, VitrineVidro, Plaquinha, Cordao} from '../../backgrounds/museu_dos_tipos/MuseuDosTipos';
import {Figurante} from '../../characters/Elenco/Figurante';
import {MAGICO, DONA_CIDA} from '../episodes/CAUSOS002';
import {TAVINHO_CASUAL} from '../episodes/CAUSOS001';
import {ArvoreSaguao, CaixaReembalada, DecoracaoNatalMuseu, KitSabonete, MOCA_DO_PIX, PresenteCombinado, PresenteEtiquetaEstica, QrGigante, REPASSADOR} from '../../props/AmigoSecretoTipos';

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const VX = MUSEU.vitrines;
const TIPOS = ['O ESQUECIDO', 'O ESTOURADO', 'O REPASSADOR', 'A DO PIX', 'A COMBINADA'];

export const MuseuNatalTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const Y = MUSEU.characterY;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        {VX.map((x, i) => <VitrineFundo key={x} x={x} lit={1} ouro={i === 4} />)}
        <Figurante look={MAGICO} positionX={VX[0] - 40} positionY={Y} scale={0.62} expression="scared" pose="holding_phone" held={{right: <KitSabonete s={0.5} />}} heldSize={{right: 80}} seed={41} />
        <Figurante look={TAVINHO_CASUAL} positionX={VX[1] - 110} positionY={Y} scale={0.6} expression="confident" pose="presenting" seed={13} />
        <g transform={`translate(${VX[1] - 10},${Y}) scale(0.5)`}><PresenteEtiquetaEstica estica={interpolate(t, [0.5, 1.6], [0, 1], c)} t={t} /></g>
        <Figurante look={REPASSADOR} positionX={VX[2] - 90} positionY={Y} scale={0.6} expression="happy" pose="standing" seed={99} />
        <g transform={`translate(${VX[2] + 70},${Y}) scale(0.55)`}><CaixaReembalada cartao={interpolate(t, [1, 2], [0, 1], c)} /></g>
        <Figurante look={MOCA_DO_PIX} positionX={VX[3] - 110} positionY={Y} scale={0.6} expression="excited" pose="presenting" seed={100} />
        <g transform={`translate(${VX[3] + 70},${Y - 230}) scale(0.42)`}><QrGigante t={t} /></g>
        <Figurante look={DONA_CIDA} positionX={VX[4] - 70} positionY={Y} scale={0.62} expression="happy" pose="standing" seed={31} />
        <g transform={`translate(${VX[4] + 90},${Y}) scale(0.55)`}><PresenteCombinado /></g>
        {VX.map((x, i) => <VitrineVidro key={`v${x}`} x={x} lit={1} />)}
        {VX.map((x, i) => <Plaquinha key={`p${x}`} x={x} titulo={TIPOS[i]} sub="amigo secreto" flip={1} lit={1} ouro={i === 4} />)}
        <g transform={`translate(${MUSEU.width + 60},${MUSEU.floorY + 40}) scale(0.8)`}><ArvoreSaguao t={t} /></g>
        {/* visitantes andando no saguão */}
        <Figurante look={{pele: '#F2C9A0', camisa: '#E76F51', calca: '#2C3E50', cabelo: '#7A4A20', hair: 'longo', gorro: '#C0392B'}} positionX={400 + ((t * 150) % 3400)} positionY={MUSEU.floorY + 220} scale={0.55} facing={1} expression="happy" pose="standing" animation="walk" walkDistance={(t * 150) / 0.55} seed={101} />
        <Figurante look={{pele: '#8D5A3B', camisa: '#2E8B57', calca: '#3A3F4B', cabelo: '#161616', hair: 'curto'}} positionX={3500 - ((t * 120) % 3200)} positionY={MUSEU.floorY + 240} scale={0.56} facing={-1} expression="neutral" pose="holding_phone" animation="walk" walkDistance={(t * 120) / 0.56} seed={102} />
        <Cordao x0={0} x1={MUSEU.width} />
      </g>
    ),
  };
  const l = museuLayers({t});
  const deco: SceneLayer = {id: 'mus-natal', parallax: 0.9, node: <DecoracaoNatalMuseu t={t} />};
  const cam = vertical ? {x: VX[1] + 40, y: MUSEU.pedestalTop - 260, zoom: 1.6} : {x: 1950, y: 1150, zoom: 0.5};
  return (
    <AbsoluteFill>
      <SceneView camera={cam} base={{x: 1950, y: 1100}} layers={[...l.background, deco, world, ...l.foreground]} />
    </AbsoluteFill>
  );
};
