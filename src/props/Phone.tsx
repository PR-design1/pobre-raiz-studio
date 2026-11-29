// Celular reutilizável (10.18). Conteúdo da tela é independente (13.16).
import React from 'react';
import {OUTLINE, PALETTE} from '../config/brand';

// grip (padrão): o aparelho fica AO LADO do punho, do lado de DENTRO (perto do corpo); a mão o segura pela borda de fora — o punho nunca cobre a tela nem o rosto.
// side: 'back' (padrão quando não há conteúdo de tela) = o personagem olha a tela e o público vê o VERSO do aparelho.
export type PhoneProps = {width?: number; screen?: React.ReactNode; screenColor?: string; rotation?: number; grip?: boolean; side?: 'front' | 'back'; caseColor?: string};

export const Phone: React.FC<PhoneProps> = ({width = 74, screen, screenColor = PALETTE.azulEscuro, rotation = 0, grip = false, side, caseColor = '#2F6F8F'}) => {
  const h = width * 1.9;
  const back = (side ?? (screen ? 'front' : 'back')) === 'back';
  return (
    <g transform={`rotate(${rotation}) translate(${grip ? -width * 0.46 : 0},${grip ? h * 0.08 : 0})`}>
      {back ? (
        <g>
          {/* verso: capa colorida, módulo de câmeras no alto (lado esquerdo de quem vê o verso), brilho suave */}
          <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={width * 0.18} fill={caseColor} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
          <rect x={-width / 2 + 5} y={-h / 2 + 6} width={width * 0.16} height={h - 30} rx={width * 0.08} fill="#FFFFFF" opacity={0.14} />
          <rect x={-width / 2 + 8} y={-h / 2 + 9} width={width * 0.46} height={width * 0.5} rx={width * 0.12} fill="#22495C" stroke={PALETTE.preto} strokeWidth={3} />
          <circle cx={-width / 2 + 8 + width * 0.13} cy={-h / 2 + 9 + width * 0.14} r={width * 0.085} fill="#111" stroke="#555" strokeWidth={2} />
          <circle cx={-width / 2 + 8 + width * 0.13} cy={-h / 2 + 9 + width * 0.36} r={width * 0.085} fill="#111" stroke="#555" strokeWidth={2} />
          <circle cx={-width / 2 + 8 + width * 0.33} cy={-h / 2 + 9 + width * 0.14} r={width * 0.045} fill="#FFF1B8" />
        </g>
      ) : (
        <g>
          <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={width * 0.16} fill={PALETTE.preto} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
          <rect x={-width / 2 + 6} y={-h / 2 + 10} width={width - 12} height={h - 20} rx={width * 0.1} fill={screenColor} />
          <g transform={`translate(0,0)`}>{screen}</g>
          <rect x={-width * 0.14} y={-h / 2 + 4} width={width * 0.28} height={4} rx={2} fill="#333" />
        </g>
      )}
    </g>
  );
};
