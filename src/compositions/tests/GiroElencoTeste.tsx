// Teste: giro do elenco dos Causos de frente (0) → 3/4 (1) → perfil (2).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figurante, type FiguranteLook} from '../../characters/Elenco/Figurante';
import {DONA_LURDES, REMARCADOR} from '../episodes/HISTORIA01';
import {DONA_CIDA, MAGICO} from '../episodes/CAUSOS002';
import {PALETTE} from '../../config/brand';

const TAVINHO: FiguranteLook = {pele: '#D9A07A', camisa: '#3E7CC9', calca: '#1F2A44', cabelo: '#2A1A12', hair: 'topete'};
const GARCOM: FiguranteLook = {pele: '#8D5A3B', camisa: '#F7F7F2', calca: '#151515', cabelo: '#161616', hair: 'curto', social: true, gravataBorboleta: '#151515'};
const ELENCO: FiguranteLook[] = [DONA_LURDES, DONA_CIDA, TAVINHO, GARCOM, MAGICO, REMARCADOR];
const TURNS = [0, 1, 1.5, 2];
export const GiroElencoTeste: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      {ELENCO.map((lk, c) => TURNS.map((tu, r) => (
        <Figurante key={`${c}-${tu}`} look={lk} positionX={170 + c * 315} positionY={250 + r * 262} scale={0.26} expression={r === 3 ? 'surprised' : 'happy'} pose="standing" animation="none" turn={tu} seed={11 + c} />
      )))}
    </svg>
  </AbsoluteFill>
);
