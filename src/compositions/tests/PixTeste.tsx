// Teste (EP011): sala do Zé com o Seu Benedito guardando as ferramentas + a tela do Pix (errada → lupa → dedo para →
// certa → enviado), ícone "sem desfazer", selo do MED e o checklist (do EP009).
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Figurante} from '../../characters/Elenco/Figurante';
import {CaixaFerramentas, PIX_CERTO, PIX_ERRADO, SEU_BENEDITO, SeloMED, SemDesfazer, TelaPix} from '../../props/PixConfere';
import {Checklist} from '../../props/GolpeBoleto';
import {PALETTE} from '../../config/brand';

const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const PixSalaTeste: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const vertical = height > width;
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(2550,${SALA.characterY})`}><CaixaFerramentas s={0.8} /></g>
        <Figurante look={SEU_BENEDITO} positionX={2280} positionY={SALA.characterY} scale={1} facing={-1} expression="happy" pose="thumbs_up" seed={103} />
        <ZeRaiz positionX={1500} positionY={SALA.characterY} scale={1} expression="thinking" pose="holding_phone" />
      </g>
    ),
  };
  const l = casaRaizSalaLayers({t, variant: 'dia', calendar: {month: 'DEZ'}});
  return (
    <AbsoluteFill>
      <SceneView camera={vertical ? {x: 1820, y: 1150, zoom: 0.8} : {x: 1800, y: 1050, zoom: 0.58}} base={{x: 1700, y: 1000}} layers={[...l.background, world, ...l.foreground]} />
    </AbsoluteFill>
  );
};

export const PixTelaTeste: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const errado = t < 4.2;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={1920} height={1080}>
        <g transform="translate(520,560)"><TelaPix dados={errado ? PIX_ERRADO : PIX_CERTO} t={t} dedo={interpolate(t, [0.3, 2.2], [0, 1], c)} alerta={errado && t > 2.4 ? 1 : 0} errados={['nome', 'valor', 'chave']} ok={interpolate(t, [5, 5.4], [0, 1], c)} s={0.82} /></g>
        <g transform="translate(1100,330)"><SemDesfazer s={0.8} /></g>
        <g transform="translate(1520,330)"><SeloMED s={0.62} /></g>
        <g transform="translate(1440,690)"><Checklist itens={['nome', 'valor', 'chave']} marks={interpolate(t, [4.4, 5.6], [0, 3], c)} w={560} /></g>
      </svg>
    </AbsoluteFill>
  );
};
