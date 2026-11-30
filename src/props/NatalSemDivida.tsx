// Props do LONGO02 "O Natal da família Raiz: tudo pago, sem parcelar nada": dinheiro do 13º entrando e se dividindo em
// 3 envelopes (JANEIRO, RESERVA, NATAL) com valores grandes, calculadora da viagem somando itens, e o selo final
// "R$ 1.000 à vista". Valores ilustrativos (somas conferidas no roteiro).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const brl = (v: number) => `R$ ${Math.round(v).toLocaleString('pt-BR')}`;

const Envelope: React.FC<{rotulo: string; valor: number; cor: string; cheio: number; icones?: string[]}> = ({rotulo, valor, cor, cheio, icones = []}) => (
  <g>
    <rect x={-170} y={-120} width={340} height={240} rx={16} fill="#FFF7E0" stroke={K} strokeWidth={8} />
    <path d="M-170,-120 L0,10 L170,-120" fill="none" stroke={K} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-170} y={-200} width={340} height={70} rx={14} fill={cor} stroke={K} strokeWidth={7} />
    <text y={-150} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#FFFFFF">{rotulo}</text>
    <text y={90} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={60} fill={K} opacity={cheio}>{brl(valor * cheio)}</text>
    {icones.map((ic, i) => (
      <g key={ic} transform={`translate(${-110 + i * 110},${170})`} opacity={cheio}>
        <rect x={-48} y={-26} width={96} height={52} rx={10} fill="#FFFFFF" stroke={K} strokeWidth={4} />
        <text y={10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={24} fill="#2B3A67">{ic}</text>
      </g>
    ))}
  </g>
);

/** 13º + guardado entram (cédulas voando) e se dividem em JANEIRO / RESERVA / NATAL. `p` 0..1. */
export const EnvelopesDecimo: React.FC<{p: number; t: number}> = ({p, t}) => {
  const entra = interpolate(p, [0, 0.25], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const env = (i: number) => interpolate(p, [0.3 + i * 0.2, 0.5 + i * 0.2], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
  return (
    <g>
      {/* total no topo */}
      <g transform={`translate(0,-300) scale(${0.6 + 0.4 * entra})`} opacity={entra}>
        <rect x={-280} y={-70} width={560} height={140} rx={20} fill={PALETTE.verde} stroke={K} strokeWidth={8} />
        <text y={-10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill="#FFFFFF">13º + guardado</text>
        <text y={50} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={60} fill="#FFFFFF">R$ 2.400</text>
      </g>
      {/* cédulas descendo para cada envelope */}
      {[0, 1, 2].map((i) => {
        const k = env(i);
        if (k <= 0 || k >= 1) return null;
        return Array.from({length: 4}).map((_, j) => (
          <rect key={`${i}${j}`} x={(i - 1) * 520 * k - 40 + j * 12} y={-220 + k * 300 + Math.sin(t * 8 + j) * 10} width={80} height={40} rx={6} fill="#B7E4A0" stroke={K} strokeWidth={4} transform={`rotate(${Math.sin(t * 6 + j) * 20})`} />
        ));
      })}
      <g transform="translate(-520,200)"><Envelope rotulo="JANEIRO" valor={1000} cor="#3A86FF" cheio={env(0)} icones={['IPVA', 'escola', 'luz']} /></g>
      <g transform="translate(0,200)"><Envelope rotulo="RESERVA" valor={400} cor="#9B5DE5" cheio={env(1)} /></g>
      <g transform="translate(520,200)"><Envelope rotulo="NATAL" valor={1000} cor={PALETTE.vermelho} cheio={env(2)} /></g>
      {p > 0.95 ? <text y={520} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={K}>1º janeiro e reserva · depois o Natal</text> : null}
    </g>
  );
};

/** Calculadora da viagem: itens aparecendo e somando até R$ 300. `p` 0..1. */
export const CalculadoraViagem: React.FC<{p: number}> = ({p}) => {
  const itens: [string, number][] = [['Passagens (ida e volta)', 200], ['Lanche na estrada', 40], ['Ajuda na casa da mãe', 40], ['Imprevisto', 20]];
  const n = Math.min(itens.length, Math.floor(p * (itens.length + 1)));
  const soma = itens.slice(0, n).reduce((a, b) => a + b[1], 0);
  return (
    <g>
      <rect x={-330} y={-360} width={660} height={720} rx={40} fill="#2B2B2E" stroke={K} strokeWidth={10} />
      <rect x={-290} y={-320} width={580} height={130} rx={14} fill="#B9E3C6" stroke={K} strokeWidth={6} />
      <text x={260} y={-228} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={84} fill="#1E1E22">{brl(soma)}</text>
      {itens.map(([nome, v], i) => (
        <g key={nome} opacity={i < n ? 1 : 0.15} transform={`translate(0,${-130 + i * 110})`}>
          <rect x={-290} y={-40} width={580} height={86} rx={14} fill="#3A3A3E" stroke={K} strokeWidth={4} />
          <text x={-264} y={14} fontFamily={T} fontWeight={800} fontSize={34} fill="#FFFFFF">{nome}</text>
          <text x={264} y={14} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={38} fill="#FFD86B">+{v}</text>
        </g>
      ))}
      {n === itens.length ? (
        <g transform="translate(0,330) rotate(-6)">
          <rect x={-200} y={-50} width={400} height={100} rx={16} fill={PALETTE.verde} stroke={K} strokeWidth={7} />
          <text y={18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill="#FFFFFF">CABE! ✔</text>
        </g>
      ) : null}
    </g>
  );
};
