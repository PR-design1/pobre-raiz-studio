// Vaso de planta caprichado (reutilizável): vaso de cerâmica com borda, faixa decorada, brilho e sombra quente;
// planta escolhida pelo tipo. Sempre desenhar INTEIRO no quadro (guia de preferências).
import React from 'react';
import {PALETTE} from '../config/brand';

const K = PALETTE.preto;
export type TipoPlanta = 'palmeira' | 'flores' | 'espada';

export const VasoPlanta: React.FC<{tipo?: TipoPlanta; cor?: string; faixa?: string; t?: number; s?: number}> = ({tipo = 'palmeira', cor = '#C8693F', faixa = '#F2C14E', t = 0, s = 1}) => {
  const balanco = Math.sin(t * 1.2) * 2;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={20} cy={8} rx={150} ry={18} fill="#3A2418" opacity={0.22} />
      <g transform={`rotate(${balanco},0,-150)`}>
        {tipo === 'palmeira' ? [-70, -40, -12, 14, 42, 70].map((a, i) => (
          <g key={a} transform={`rotate(${a},0,-150)`}>
            <path d="M0,-150 Q-10,-300 0,-420" fill="none" stroke="#2E7A45" strokeWidth={8} />
            {Array.from({length: 7}).map((_, k) => (
              <path key={k} d={`M0,${-190 - k * 32} q${i % 2 ? 46 : -46},10 ${i % 2 ? 70 : -70},40 M0,${-190 - k * 32} q${i % 2 ? -46 : 46},10 ${i % 2 ? -70 : 70},40`} fill="none" stroke={k % 2 ? '#3FA05A' : '#2E8B57'} strokeWidth={12} strokeLinecap="round" />
            ))}
          </g>
        )) : null}
        {tipo === 'espada' ? <g transform="scale(1.9,1) translate(-16,0)">{[-34, -14, 6, 26, 44].map((dx, i) => (
          <g key={dx}>
            <path d={`M${dx},-150 Q${dx - 14 + i * 6},-340 ${dx + (i - 2) * 22},-420 Q${dx + 26},-300 ${dx + 22},-150 Z`} fill={i % 2 ? '#4CA457' : '#2E8B57'} stroke={K} strokeWidth={3.5} />
            <path d={`M${dx + 6},-170 L${dx + (i - 2) * 18 + 4},-380`} stroke="#E9E39A" strokeWidth={4} opacity={0.6} />
          </g>
        ))}</g> : null}
        {tipo === 'flores' ? (
          <g>
            {[-80, -45, -10, 25, 60, 90].map((dx, i) => <path key={dx} d={`M0,-150 Q${dx * 0.6},-230 ${dx},-${260 + (i % 3) * 30}`} fill="none" stroke="#2E8B57" strokeWidth={8} />)}
            {[-70, -20, 30, 80].map((dx, i) => <ellipse key={dx} cx={dx * 0.7} cy={-200 - (i % 2) * 20} rx={34} ry={16} fill="#3FA05A" stroke={K} strokeWidth={4} transform={`rotate(${dx / 2},${dx * 0.7},${-200 - (i % 2) * 20})`} />)}
            {[-80, -45, -10, 25, 60, 90].map((dx, i) => (
              <g key={dx} transform={`translate(${dx},-${270 + (i % 3) * 30})`}>
                {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-16} rx={12} ry={18} fill={['#E63946', '#F4A6B7', '#F2C14E'][i % 3]} stroke={K} strokeWidth={3} transform={`rotate(${a})`} />)}
                <circle r={9} fill="#F2C14E" stroke={K} strokeWidth={3} />
              </g>
            ))}
          </g>
        ) : null}
      </g>
      {/* vaso: corpo arredondado, borda grossa, faixa decorada, brilho */}
      <path d="M-110,-150 L110,-150 Q120,-60 80,0 L-80,0 Q-120,-60 -110,-150 Z" fill={cor} stroke={K} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-126} y={-176} width={252} height={36} rx={10} fill={cor} stroke={K} strokeWidth={8} />
      <path d="M-108,-104 L108,-104" stroke={faixa} strokeWidth={16} />
      {[-80, -40, 0, 40, 80].map((x) => <circle key={x} cx={x} cy={-104} r={6} fill="#FFFFFF" opacity={0.8} />)}
      <path d="M-82,-136 Q-96,-70 -64,-20" fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
      <path d="M40,-150 L110,-150 Q120,-60 80,0 L30,0 Z" fill="#3A2418" opacity={0.14} />
    </g>
  );
};
