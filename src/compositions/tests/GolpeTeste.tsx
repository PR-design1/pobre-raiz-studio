// Teste (EP009): golpista no quartinho, mensagem suspeita, lupa, checklist, boleto falso descascando e os dois boletos.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Golpista, QuartinhoEscuro, Lupa, Checklist, BoletoConta, MensagemSuspeita} from '../../props/GolpeBoleto';
import {PALETTE} from '../../config/brand';

export const GolpeTeste: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      <g transform="translate(330,560) scale(0.45)"><QuartinhoEscuro /><Golpista t={0.3} rub={1} /></g>
      <g transform="translate(330,800) scale(0.55)"><MensagemSuspeita destaque={1} /></g>
      <g transform="translate(930,250) scale(0.85)"><BoletoConta falso peel={0.8} /></g>
      <g transform="translate(1070,330)"><Lupa r={110}><g transform="translate(-140,-60) scale(1.6)"><BoletoConta falso peel={0.8} w={520} /></g></Lupa></g>
      <g transform="translate(800,700) scale(0.6)"><BoletoConta /></g>
      <g transform="translate(1150,700) scale(0.6)"><BoletoConta falso peel={1} xis={1} /></g>
      <g transform="translate(1620,420) scale(0.75)"><Checklist itens={['de onde veio', 'quem recebe', 'bate com o oficial']} marks={2.5} /></g>
    </svg>
  </AbsoluteFill>
);
