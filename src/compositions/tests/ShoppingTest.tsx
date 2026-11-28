// Folha de revisão (D17): shopping de Natal, travelling com o Zé caminhando e figurantes.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {shoppingLayers, SHOPPING, CardMachine, ShoppingCounter} from '../../backgrounds/shopping/Shopping';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Figurante, ELENCO} from '../../characters/Elenco/Figurante';
import {ShoppingBag} from '../../props/Envelope';

export const ShoppingTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const zx = 600 + t * 260; // caminhada
  const shop = shoppingLayers({t, promo: 1});
  const Y = SHOPPING.characterY;
  const world: SceneLayer = {
    id: 'personagens',
    node: (
      <g>
        <Figurante look={ELENCO.clienteSacolas} positionX={1500 - t * 120} positionY={Y + 40} scale={1} facing={-1} pose="standing" armOverride={{left: {raise: 10, bend: 4, hand: 'hold'}, right: {raise: 10, bend: 4, hand: 'hold'}}} animation="walk" expression="happy" held={{left: <ShoppingBag width={110} color="#E85D75" />, right: <ShoppingBag width={110} color={PALETTE_V} />}} />
        <Figurante look={ELENCO.clienteApressado} positionX={1900 + t * 60} positionY={Y + 60} scale={1} pose="holding_phone" animation="walk" expression="worried" />
        <Figurante look={ELENCO.vendedora} positionX={SHOPPING.counter.x + 40} positionY={Y - 70} scale={1} facing={-1} pose="holding_phone" expression="happy" held={{right: <CardMachine width={90} />}} />
        <ShoppingCounter />
        <Figurante look={ELENCO.senhora} positionX={4300} positionY={Y + 20} scale={0.98} pose="presenting" expression="happy" />
        <ZeRaiz positionX={zx} positionY={Y} scale={SHOPPING.characterScale} animation="walk" expression="excited" pose="standing" />
      </g>
    ),
  };
  const cam = {x: Math.min(4400, Math.max(900, zx + 200)), y: 1050, zoom: 0.95};
  return <AbsoluteFill><SceneView camera={cam} base={cam} layers={[...shop.background, world, ...shop.foreground]} /></AbsoluteFill>;
};
const PALETTE_V = '#168A55';
