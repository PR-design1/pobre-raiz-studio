// Objetos do EP002 (5.10 / 10.18): calculadora, cofrinho, controle de videogame genérico,
// contrato em rolo e plaquinha de preço. Desenhos genéricos, SEM marcas reais.
// Todos centralizados em (0,0), reutilizáveis por parâmetros.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const O = OUTLINE.objeto;
const N = fontFamily(FONTS.numeros);
const T = fontFamily(FONTS.titulo);

// Calculadora de mão: visor com texto livre e teclas (pressed = índice da tecla afundada)
export const Calculator: React.FC<{width?: number; display?: string; pressed?: number}> = ({width = 160, display = '0', pressed = -1}) => {
  const k = width / 160;
  return (
    <g transform={`scale(${k})`}>
      <rect x={-80} y={-115} width={160} height={230} rx={22} fill={PALETTE.azulEscuro} stroke={K} strokeWidth={O} />
      <rect x={-62} y={-96} width={124} height={50} rx={8} fill="#CFE8D8" stroke={K} strokeWidth={4} />
      <text x={54} y={-60} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={display.length > 8 ? 22 : 30} fill={PALETTE.preto}>{display}</text>
      {Array.from({length: 12}).map((_, i) => {
        const cx = -48 + (i % 3) * 48, cy = -12 + Math.floor(i / 3) * 34;
        const down = i === pressed;
        return <rect key={i} x={cx - 18} y={cy - 12 + (down ? 3 : 0)} width={36} height={24} rx={7} fill={i === 11 ? PALETTE.laranja : '#E6EEF7'} stroke={K} strokeWidth={3} />;
      })}
    </g>
  );
};

// Cofrinho (porquinho) amarelo; fill = 0..1 mostra moedas aparecendo pela barriga
export const PiggyBank: React.FC<{width?: number; fill?: number; bounce?: number}> = ({width = 220, fill = 0, bounce = 0}) => {
  const k = width / 220;
  const sq = 1 + bounce * 0.08;
  return (
    <g transform={`scale(${k * sq},${k / sq})`}>
      <path d="M-62,40 L-58,78 L-36,78 L-34,48 M34,48 L36,78 L58,78 L62,40" fill="#F2B533" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M90,-6 q26,-6 22,14 q-4,14 -16,4" fill="none" stroke={K} strokeWidth={O} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={100} ry={72} fill={PALETTE.amarelo} stroke={K} strokeWidth={O} />
      <path d="M-50,-58 L-38,-96 L-14,-66 Z" fill="#F2B533" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <ellipse cx={-98} cy={8} rx={22} ry={26} fill="#F2B533" stroke={K} strokeWidth={O} />
      <circle cx={-104} cy={2} r={4} fill={K} />
      <circle cx={-94} cy={14} r={4} fill={K} />
      <circle cx={-60} cy={-16} r={7} fill={K} />
      <rect x={-22} y={-70} width={50} height={10} rx={5} fill={K} />
      {fill > 0 ? (
        <g opacity={Math.min(1, fill * 3)}>
          <clipPath id="piggy-belly"><ellipse cx={0} cy={0} rx={88} ry={60} /></clipPath>
          <rect x={-90} y={60 - 120 * fill} width={180} height={120 * fill} fill="#F2B533" opacity={0.55} clipPath="url(#piggy-belly)" />
        </g>
      ) : null}
      <text x={10} y={22} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={46} fill="#C98A10">$</text>
    </g>
  );
};

// Controle de videogame genérico (sem marca)
export const GameController: React.FC<{width?: number; glow?: number}> = ({width = 200, glow = 0}) => {
  const k = width / 200;
  return (
    <g transform={`scale(${k})`}>
      {glow > 0 ? <ellipse rx={150} ry={100} fill={PALETTE.amarelo} opacity={0.35 * glow} /> : null}
      <path d="M-70,-44 L70,-44 C112,-44 128,-6 118,40 C110,76 76,80 58,52 L40,28 L-40,28 L-58,52 C-76,80 -110,76 -118,40 C-128,-6 -112,-44 -70,-44 Z" fill="#3A4A63" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d="M-78,-14 L-58,-14 L-58,-34 L-46,-34 L-46,-14 L-26,-14 L-26,-2 L-46,-2 L-46,18 L-58,18 L-58,-2 L-78,-2 Z" fill="#1E2838" stroke={K} strokeWidth={2} />
      <circle cx={58} cy={-22} r={10} fill={PALETTE.verde} stroke={K} strokeWidth={3} />
      <circle cx={80} cy={-4} r={10} fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
      <circle cx={36} cy={-4} r={10} fill={PALETTE.azulClaro} stroke={K} strokeWidth={3} />
      <circle cx={58} cy={14} r={10} fill={PALETTE.amarelo} stroke={K} strokeWidth={3} />
      <circle cx={-20} cy={40} r={14} fill="#1E2838" stroke={K} strokeWidth={3} />
      <circle cx={22} cy={40} r={14} fill="#1E2838" stroke={K} strokeWidth={3} />
    </g>
  );
};

// Contrato em rolo que se desenrola pelo chão (5.11): o rolo anda para a direita e deixa o papel.
// length = comprimento desenrolado em px (0 = enrolado). Desenhar com a base em y = 0 (chão).
export const ContractScroll: React.FC<{length: number; rollR?: number}> = ({length, rollR = 46}) => {
  const lines = Math.max(0, Math.floor((length - 30) / 34));
  return (
    <g>
      {length > 4 ? (
        <g>
          <path d={`M0,0 L${length},0 L${length},-22 L0,-22 Z`} fill={PALETTE.branco} stroke={K} strokeWidth={O - 1} strokeLinejoin="round" transform="skewX(-30)" />
          {Array.from({length: lines}).map((_, i) => (
            <path key={i} d={`M${24 + i * 34},-15 l20,0 M${24 + i * 34},-8 l14,0`} stroke="#9AA7B8" strokeWidth={3} transform="skewX(-30)" />
          ))}
        </g>
      ) : null}
      <g transform={`translate(${length},${-rollR})`}>
        <circle r={rollR} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
        <circle r={rollR * 0.62} fill="none" stroke="#C9D2DE" strokeWidth={3} />
        <circle r={rollR * 0.3} fill="#E6EEF7" stroke={K} strokeWidth={3} />
        <path d={`M${-rollR * 0.62},0 A${rollR * 0.62},${rollR * 0.62} 0 0 1 0,${-rollR * 0.62}`} fill="none" stroke="#9AA7B8" strokeWidth={3} transform={`rotate(${length * 1.2})`} />
      </g>
      <text x={length / 2} y={-34} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={26} fill="#6B7A90" opacity={length > 300 ? 1 : 0}>CONTRATO</text>
    </g>
  );
};

// Plaquinha de preço segurada pela haste (a mão fica no fim da haste, em y = 0)
export const PriceSign: React.FC<{lines: string[]; width?: number; highlight?: string}> = ({lines, width = 300, highlight = PALETTE.amarelo}) => {
  const h = 70 + lines.length * 64;
  return (
    <g>
      <rect x={-8} y={-120} width={16} height={120} rx={6} fill="#8B5E3C" stroke={K} strokeWidth={4} />
      <g transform={`translate(0,${-120 - h / 2})`}>
        <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={22} fill={highlight} stroke={K} strokeWidth={O} />
        {lines.map((l, i) => (
          <text key={i} y={-h / 2 + 78 + i * 64} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={i === 0 ? 62 : 40} fill={K}>{l}</text>
        ))}
      </g>
    </g>
  );
};
