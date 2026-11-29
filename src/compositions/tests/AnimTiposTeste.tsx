// Teste (CAUSOS002): as 4 animações novas lado a lado, em 7 s.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {DinheiroFumaca, PilhaPresentes, ChuvaBoletos, GuardaChuvaPequeno, CoelhoPelucia} from '../../props/CausosTipos';
import {Envelope} from '../../props/Envelope';
import {Plaquinha} from '../../backgrounds/museu_dos_tipos/MuseuDosTipos';
import {FPS} from '../../config/video';
import {PALETTE} from '../../config/brand';

const kk = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
export const AnimTiposTeste: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const env = [['JANEIRO', PALETTE.amarelo], ['RESERVA', '#8FD0F2'], ['PRA MIM ♥', '#F6B7C3']] as const;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={1920} height={1080}>
        <g transform="translate(240,520)"><DinheiroFumaca k={interpolate(t, [1, 3.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} /></g>
        <g transform={`translate(240,${900 - 260 * kk(t, 3.6, 4.6)})`} opacity={t > 3.6 ? 1 : 0}><CoelhoPelucia s={1.1} /></g>
        <g transform="translate(720,1000) scale(0.55)"><PilhaPresentes n={Math.min(8, t * 1.6)} /></g>
        <g transform="translate(1200,1080)"><ChuvaBoletos t={t} t0={0.5} spread={520} height={1200} /></g>
        <g transform="translate(1200,780)"><GuardaChuvaPequeno k={kk(t, 1, 1.6)} /></g>
        {env.map(([l, c], i) => (
          <g key={l} transform={`translate(1680,${260 + i * 260}) scale(${kk(t, 1 + i * 0.8, 1.5 + i * 0.8)})`}><Envelope label={l} color={c} width={300} fill={1} /></g>
        ))}
        <g transform="translate(960,90) scale(0.8)"><Plaquinha x={0} y={0} titulo="O MÁGICO" sub="caiu na sexta, sumiu na segunda" flip={Math.min(1, t / 1)} lit={kk(t, 0.9, 1.3)} /></g>
      </svg>
    </AbsoluteFill>
  );
};
