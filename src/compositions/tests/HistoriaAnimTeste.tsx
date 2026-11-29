// Teste (HISTORIA01): cédulas trocando de nome, etiqueta CR$ × URV e o salário derretendo (6 s).
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {NotasTrocandoNome, EtiquetaURV, SalarioDerretendo} from '../../props/HistoriaReal';
import {PALETTE} from '../../config/brand';

export const HistoriaAnimTeste: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const dia = Math.floor(t * 2);
  const crs = (1000 + dia * 37).toLocaleString('pt-BR');
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={1920} height={1080}>
        <g transform="translate(560,420)"><NotasTrocandoNome k={interpolate(t, [0, 6], [0, 5], {extrapolateRight: 'clamp'})} /></g>
        <g transform="translate(1420,330)"><EtiquetaURV crs={crs} urv="1,42" pulso={(t * 2) % 1 < 0.3 ? 1 : 0} /></g>
        <g transform="translate(1420,760)"><SalarioDerretendo k={interpolate(t, [0.5, 5.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} /></g>
      </svg>
    </AbsoluteFill>
  );
};
