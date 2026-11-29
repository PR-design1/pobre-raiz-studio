// Folha de revisão: mão 'grip' segurando objetos achatados (celular, calculadora, cartão, envelope, carteira).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Phone} from '../../props/Phone';
import {Calculator} from '../../props/LoanProps';
import {CreditCard} from '../../props/CreditCard';
import {Envelope} from '../../props/Envelope';
import {Wallet} from '../../props/Wallet';
import {PALETTE} from '../../config/brand';

export const GripSheet: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      <ZeRaiz positionX={200} positionY={1000} scale={1.1} pose="holding_phone" expression="happy" held={{right: <Phone />}} />
      <ZeRaiz positionX={580} positionY={1000} scale={1.1} pose="holding_phone" expression="thinking" heldSize={{right: 90}} held={{right: <Calculator width={90} display="12×279" />}} />
      <ZeRaiz positionX={960} positionY={1000} scale={1.1} pose="holding_phone" expression="confident" heldSize={{right: 110}} held={{right: <CreditCard width={110} />}} />
      <ZeRaiz positionX={1340} positionY={1000} scale={1.1} pose="holding_wallet" expression="happy" heldSize={{left: 117}} held={{left: <g transform="scale(0.45)"><Envelope label="Festas" color={PALETTE.azulClaro} fill={0} /></g>}} />
      <ZeRaiz positionX={1720} positionY={1000} scale={1.1} pose="holding_wallet" expression="happy" heldSize={{left: 96}} held={{left: <Wallet width={96} />}} />
    </svg>
  </AbsoluteFill>
);
