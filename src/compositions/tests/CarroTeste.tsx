// Folha de teste do carro (comparação com a referência do criador).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Carro} from '../../props/Carro';

export const CarroTeste: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#FFFFFF'}}>
    <svg width={1680} height={940}>
      <g transform="translate(840,760)"><Carro s={1.5} faroisOn={0.6} /></g>
    </svg>
  </AbsoluteFill>
);
