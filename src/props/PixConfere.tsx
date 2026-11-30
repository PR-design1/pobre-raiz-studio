// Props do EP011 "Confere isso antes de mandar o Pix": tela de confirmação de Pix GRANDE (app de banco genérico)
// com nome, valor e chave em letras grandes; dígito trocado e zero a mais piscando em vermelho; botão "Confirmar"
// com o dedo descendo em câmera lenta e parando no ar; ícone "desfazer" riscado; selo do MED; caixa de ferramentas
// do Seu Benedito. Lupa e checklist vêm do EP009 (props/GolpeBoleto). Valores e nomes fictícios.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';
import type {FiguranteLook} from '../characters/Elenco/Figurante';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#2A1E1A';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Seu Benedito, o eletricista: macacão azul (camisa e calça da mesma cor), crachá, bigode grisalho. */
export const SEU_BENEDITO: FiguranteLook = {pele: '#8D5A3B', camisa: '#2F5D9E', calca: '#2F5D9E', cabelo: '#BDBDBD', hair: 'curto', bigode: '#D9D9D9', cracha: 'ELETRICISTA', sapato: '#3A2A1A'};

export type DadosPix = {nome: string; valor: string; chave: string};
export const PIX_ERRADO: DadosPix = {nome: 'Fulana de Tal', valor: 'R$ 1.500,00', chave: '(11) 9 8765-4312'};
export const PIX_CERTO: DadosPix = {nome: 'Benedito S.', valor: 'R$ 150,00', chave: '(11) 9 8765-4321'};

/** Tela de confirmação do Pix (celular grande). `alerta` 0..1 pisca em vermelho os campos errados (`errados`).
 *  `dedo` 0..1 o dedo desce até quase tocar o botão e PARA (câmera lenta); `ok` 0..1 mostra "Pix enviado ✔". */
export const TelaPix: React.FC<{dados: DadosPix; t: number; alerta?: number; errados?: ('nome' | 'valor' | 'chave')[]; dedo?: number; ok?: number; s?: number}> = ({dados, t, alerta = 0, errados = [], dedo = 0, ok = 0, s = 1}) => {
  const pisca = alerta > 0 && Math.floor(t * 4) % 2 === 0;
  const campo = (rotulo: string, valor: string, y: number, chaveCampo: 'nome' | 'valor' | 'chave', tam = 52) => {
    const err = errados.includes(chaveCampo) && alerta > 0;
    return (
      <g>
        <text x={-230} y={y} fontFamily={T} fontWeight={700} fontSize={30} fill="#6B7280">{rotulo}</text>
        {err ? <rect x={-246} y={y + 14} width={492} height={tam + 26} rx={14} fill={pisca ? '#FFD6D6' : '#FFECEC'} stroke={PALETTE.vermelho} strokeWidth={6} /> : null}
        <text x={-230} y={y + tam + 16} fontFamily={chaveCampo === 'nome' ? T : N} fontWeight={900} fontSize={tam} fill={err ? PALETTE.vermelho : K}>{valor}</text>
      </g>
    );
  };
  const yDedo = interpolate(dedo, [0, 1], [-60, 228], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <g transform={`scale(${s})`}>
      <circle r={520} fill="#FFFFFF" opacity={0.18} />
      <rect x={-280} y={-560} width={600} height={1140} rx={60} fill={SOMBRA} opacity={0.2} />
      <rect x={-300} y={-580} width={600} height={1140} rx={60} fill="#1E1E22" stroke={K} strokeWidth={12} />
      <rect x={-270} y={-540} width={540} height={1060} rx={36} fill="#FFFFFF" />
      <rect x={-60} y={-566} width={120} height={18} rx={9} fill="#3A3A3E" />
      {/* topo do app */}
      <rect x={-270} y={-540} width={540} height={130} rx={36} fill="#2E8B57" />
      <rect x={-270} y={-450} width={540} height={40} fill="#2E8B57" />
      <text y={-460} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#FFFFFF">Confirmar Pix</text>
      {campo('Para', dados.nome, -360, 'nome')}
      {campo('Valor', dados.valor, -190, 'valor', 64)}
      {campo('Chave (celular)', dados.chave, -10, 'chave', 44)}
      {/* botão */}
      <rect x={-230} y={250} width={460} height={110} rx={55} fill={ok > 0 ? '#9CA3AF' : '#2E8B57'} stroke={K} strokeWidth={7} />
      <text y={322} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={50} fill="#FFFFFF">Confirmar</text>
      {ok > 0 ? (
        <g opacity={ok}>
          <rect x={-270} y={-540} width={540} height={1060} rx={36} fill="#FFFFFF" />
          <circle cx={0} cy={-120} r={110} fill="#2E8B57" stroke={K} strokeWidth={8} />
          <path d="M-50,-120 L-12,-80 L56,-160" fill="none" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
          <text y={70} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={K}>Pix enviado</text>
          <text y={150} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={52} fill="#2E8B57">{dados.valor}</text>
          <text y={220} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={40} fill="#2B3A67">para {dados.nome}</text>
        </g>
      ) : null}
      {/* dedo */}
      {dedo > 0 && ok <= 0 ? (
        <g transform={`translate(-150,${yDedo})`}>
          <path d="M-38,-150 L-38,-30 Q-38,10 0,10 Q38,10 38,-30 L38,-150 Z" fill="#FCE8D0" stroke={K} strokeWidth={8} strokeLinejoin="round" />
          <path d="M-20,-30 Q0,-14 20,-30" fill="none" stroke={K} strokeWidth={4} opacity={0.5} />
          <ellipse cx={0} cy={-16} rx={20} ry={14} fill="#FFFFFF" opacity={0.6} />
          {dedo >= 1 ? <text x={70} y={-30} fontFamily={T} fontWeight={800} fontSize={110} fill={PALETTE.vermelho} stroke={K} strokeWidth={5} paintOrder="stroke">?!</text> : null}
        </g>
      ) : null}
    </g>
  );
};

/** Ícone grande de "desfazer" riscado (Pix não tem botão de desfazer). */
export const SemDesfazer: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={160} fill="#FFFFFF" stroke={K} strokeWidth={10} />
    <path d="M60,40 A70,70 0 1 0 -30,-60" fill="none" stroke="#2B3A67" strokeWidth={26} strokeLinecap="round" />
    <path d="M-80,-110 L-20,-60 L-90,-20 Z" fill="#2B3A67" stroke="#2B3A67" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-120,-120 L120,120" stroke={PALETTE.vermelho} strokeWidth={30} strokeLinecap="round" />
    <text y={230} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={54} fill={K}>sem desfazer</text>
  </g>
);

/** Selo do MED: "MED = golpe e fraude" + "erro de digitação ✘". */
export const SeloMED: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s}) rotate(-4)`}>
    <rect x={-300} y={-120} width={600} height={240} rx={28} fill="#FFF7E0" stroke={K} strokeWidth={9} />
    <text y={-38} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill="#2E8B57">MED = golpe e fraude</text>
    <path d="M-250,-6 L250,-6" stroke="#E6D8B4" strokeWidth={4} />
    <text y={70} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill={PALETTE.vermelho}>erro de digitação ✘</text>
  </g>
);

/** Caixa de ferramentas do eletricista. */
export const CaixaFerramentas: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={20} cy={8} rx={190} ry={18} fill={SOMBRA} opacity={0.18} />
    <path d="M-60,-150 L-60,-190 L60,-190 L60,-150" fill="none" stroke={K} strokeWidth={14} />
    <rect x={-170} y={-150} width={340} height={150} rx={14} fill={PALETTE.vermelho} stroke={K} strokeWidth={8} />
    <path d="M-170,-100 L170,-100" stroke={K} strokeWidth={6} />
    <rect x={-30} y={-112} width={60} height={24} rx={6} fill="#D9D9D9" stroke={K} strokeWidth={4} />
    <path d="M-120,-150 L-100,-240 L-80,-150" fill="#F2C14E" stroke={K} strokeWidth={5} />
    <path d="M90,-150 L110,-230" stroke="#9E9E9E" strokeWidth={16} strokeLinecap="round" />
  </g>
);
