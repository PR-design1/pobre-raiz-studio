// Teste (EP010): Zé dirigindo (dia e noite com chuva) + folha dos props (barras, bomba, colchão).
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {carroInteriorLayers, CARRO_INT, Painel, type CarroVariante} from '../../backgrounds/carro_ze_interior/CarroZeInterior';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {BarrasSemana, BombaCombustivel, Colchao} from '../../props/RendaVaria';
import {PALETTE} from '../../config/brand';

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const Dirigindo: React.FC<{v: CarroVariante}> = ({v}) => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const vire = Math.sin(t * 0.8) * 6;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`rotate(${vire * 0.15},${CARRO_INT.ze.x},${CARRO_INT.characterY})`}>
          <ZeRaiz positionX={CARRO_INT.ze.x} positionY={CARRO_INT.characterY} scale={CARRO_INT.ze.scale} expression={v === 'dia' ? 'happy' : 'worried'} pose="standing" armOverride={{left: {raise: 62, bend: -40, hand: 'fist'}, right: {raise: 62, bend: -40, hand: 'fist'}}} />
        </g>
        <g transform={`rotate(${vire},${CARRO_INT.volante.x},${CARRO_INT.volante.y})`}><Painel t={t} v={v} /></g>
      </g>
    ),
  };
  const l = carroInteriorLayers({t, variante: v});
  return <SceneView camera={vertical ? {x: 1800, y: 1060, zoom: 0.72} : {x: 1700, y: 860, zoom: 0.64}} base={{x: 1700, y: 1000}} layers={[...l.background, world, ...l.foreground]} />;
};
export const CarroDiaTeste: React.FC = () => <AbsoluteFill><Dirigindo v="dia" /></AbsoluteFill>;
export const CarroNoiteTeste: React.FC = () => <AbsoluteFill><Dirigindo v="noite_chuva" /></AbsoluteFill>;

export const RendaPropsTeste: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={1920} height={1080}>
        <g transform="translate(140,760)"><BarrasSemana cresce={interpolate(t, [0, 2], [0, 1], c)} bebe={interpolate(t, [2.2, 3.4], [0, 1], c)} linhaFraca={interpolate(t, [3.6, 4.4], [0, 1], c)} s={0.9} /></g>
        <g transform="translate(1180,780)"><BombaCombustivel bebendo={interpolate(t, [2.2, 3.4], [0, 1], c)} t={t} s={0.9} /></g>
        <g transform="translate(1600,980)"><Colchao moedas={interpolate(t, [3, 5], [0, 1], c)} quica={interpolate(t, [4.5, 5], [0, 1], c)} t={t} s={0.6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
