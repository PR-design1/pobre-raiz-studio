// EP010: o carro do Zé fazendo corrida por aplicativo, em VISTA LATERAL (o criador preferiu ao interior do carro):
// o SUV genérico (props/Carro) com o Zé dirigindo na janela da frente e uma passageira no banco de trás, adesivo
// genérico "APP" no vidro, e o carro andando (rodas girando, leve balanço). Frente para a esquerda.
import React from 'react';
import {Carro} from './Carro';
import {ZeRaiz} from '../characters/ZeRaiz';
import type {ZeExpression} from '../characters/ZeRaiz/expressions';
import {Figurante, type FiguranteLook} from '../characters/Elenco/Figurante';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const JANELA_FRENTE = 'M-182,-262 L-88,-364 Q-76,-376 -50,-376 L136,-378 L136,-262 Z';
const JANELA_TRAS = 'M160,-262 L160,-380 L296,-382 L296,-264 Z';

export const PASSAGEIRA: FiguranteLook = {pele: '#C98B5E', camisa: '#9B5DE5', calca: '#2C3E50', cabelo: '#2A1A12', hair: 'longo', brincos: '#E9C46A', sapato: '#222'};

export const CarroApp: React.FC<{roll: number; t: number; s?: number; expressao?: ZeExpression; passageiro?: boolean; faroisOn?: number}> = ({roll, t, s = 1, expressao = 'happy', passageiro = true, faroisOn = 0}) => {
  const id = React.useId().replace(/:/g, '');
  const balanco = Math.sin(t * 9) * 1.5;
  return (
    <g transform={`scale(${s})`}>
      <g transform={`translate(0,${balanco})`}>
        <Carro roll={roll} faroisOn={faroisOn} />
        <defs>
          <clipPath id={`jf${id}`}><path d={JANELA_FRENTE} /></clipPath>
          <clipPath id={`jt${id}`}><path d={JANELA_TRAS} /></clipPath>
        </defs>
        {/* Zé dirigindo (olha para a frente = esquerda) */}
        <g clipPath={`url(#jf${id})`}>
          <ZeRaiz positionX={10} positionY={-115} scale={0.5} facing={-1} expression={expressao} pose="standing" animation="idle" turn={1} shadow={false} />
        </g>
        {passageiro ? (
          <g clipPath={`url(#jt${id})`}>
            <Figurante look={PASSAGEIRA} positionX={235} positionY={-130} scale={0.46} facing={-1} expression="neutral" pose="holding_phone" turn={1} shadow={false} seed={95} />
          </g>
        ) : null}
        {/* vidro por cima (leve) + reflexo, para continuar parecendo vidro */}
        <path d={JANELA_FRENTE} fill="#3A86D6" opacity={0.18} />
        <path d={JANELA_TRAS} fill="#3A86D6" opacity={0.18} />
        <path d="M-130,-268 L-56,-368 M190,-268 L246,-376" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" opacity={0.25} />
        {/* adesivo genérico do app no vidro de trás */}
        <g transform="translate(395,-300) rotate(-4)">
          <rect x={-36} y={-20} width={72} height={40} rx={8} fill={PALETTE.verde} stroke={K} strokeWidth={4} />
          <text y={9} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={800} fontSize={24} fill="#FFFFFF">APP</text>
        </g>
      </g>
    </g>
  );
};
