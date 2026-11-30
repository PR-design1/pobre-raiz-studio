// Props do CAUSOS004 "'Depois eu te pago': quem nunca ouviu?": calendário que folheia (toda semana escrito
// "semana que vem"), celular com o sinal sumindo, mensagem de combinado com ✔ e notificação de Pix recebido.
// Tudo genérico (sem marca de banco ou app). Valores ilustrativos.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';
import type {FiguranteLook} from '../characters/Elenco/Figurante';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#5A2E1A';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Beto: amigo boa-praça, boné virado para trás (verde-limão), camiseta laranja-queimado listrada, bermuda jeans. */
export const BETO: FiguranteLook = {pele: '#B07A55', camisa: '#E07A3F', estampa: 'listras', estampaCor: '#F6C28B', calca: '#4A6FA5', cabelo: '#1E1512', hair: 'curto', bone: '#9BC53D', sapato: '#3A3A3A'};

/** Calendário de parede que folheia sozinho. `p` 0..1 percorre `semanas` folhas; cada folha tem "semana que vem". */
export const CalendarioFolheia: React.FC<{p: number; semanas?: number; s?: number}> = ({p, semanas = 6, s = 1}) => {
  const pos = Math.min(p, 1) * (semanas - 1), atual = Math.min(semanas - 1, Math.floor(pos)), f = atual >= semanas - 1 ? 0 : pos - atual;
  const virando = interpolate(f, [0.55, 1], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const folha = (i: number, ang = 0) => (
    <g transform={`rotate(${ang},0,-200)`}>
      <rect x={-200} y={-200} width={400} height={360} rx={10} fill="#FFFDF5" stroke={K} strokeWidth={6} />
      <text y={-128} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill={K}>SEMANA {i + 1}</text>
      {Array.from({length: 7}).map((_, d) => <rect key={d} x={-180 + d * 52} y={-100} width={44} height={36} rx={4} fill={d === 6 ? '#FDE2E2' : '#EEF2F7'} stroke="#C9D3DE" strokeWidth={2} />)}
      <g transform="translate(0,40) rotate(-6)">
        <text textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={PALETTE.vermelho}>semana</text>
        <text y={52} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={PALETTE.vermelho}>que vem</text>
      </g>
    </g>
  );
  return (
    <g transform={`scale(${s})`}>
      <rect x={-188} y={-188} width={400} height={360} rx={10} fill={SOMBRA} opacity={0.15} />
      {atual + 1 < semanas ? folha(atual + 1) : null}
      <g transform={`translate(0,${-virando * 260}) scale(1,${1 - virando * 0.85})`} opacity={1 - virando * 0.6}>{folha(atual, -virando * 18)}</g>
      <rect x={-210} y={-240} width={420} height={56} rx={10} fill={PALETTE.vermelho} stroke={K} strokeWidth={6} />
      {[-120, 120].map((x) => <circle key={x} cx={x} cy={-212} r={14} fill="#FFFFFF" stroke={K} strokeWidth={4} />)}
    </g>
  );
};

/** Celular com barras de sinal: `sinal` 0..1 (barras sumindo); com 0 mostra um X vermelho e "SEM SINAL" piscando.
 *  Feito para se destacar do cenário: halo claro atrás, capinha colorida, tela clara e contorno grosso. */
export const CelularSinal: React.FC<{sinal: number; t: number; s?: number}> = ({sinal, t, s = 1}) => {
  const barras = Math.round(sinal * 4);
  const semSinal = barras === 0;
  const tremor = semSinal ? Math.sin(t * 40) * 3 : 0;
  return (
    <g transform={`scale(${s}) translate(${tremor},0)`}>
      {/* halo para separar do fundo */}
      <circle r={230} fill="#FFFFFF" opacity={0.22} />
      <circle r={175} fill="#FFFFFF" opacity={0.35} />
      <rect x={-92} y={-162} width={200} height={340} rx={34} fill={SOMBRA} opacity={0.25} />
      {/* capinha e aparelho */}
      <rect x={-104} y={-178} width={208} height={356} rx={38} fill="#9BC53D" stroke={K} strokeWidth={9} />
      <rect x={-84} y={-158} width={168} height={316} rx={22} fill="#1E1E22" stroke={K} strokeWidth={5} />
      <rect x={-72} y={-140} width={144} height={276} rx={14} fill="#FFFFFF" />
      <rect x={-20} y={-152} width={40} height={8} rx={4} fill="#444" />
      {/* barra de status */}
      <rect x={-72} y={-140} width={144} height={34} rx={14} fill="#E9EEF3" />
      {/* barras de sinal grandes */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-52 + i * 28} y={-10 - i * 22} width={22} height={40 + i * 22} rx={4} fill={i < barras ? PALETTE.verde : '#D5DCE2'} stroke={K} strokeWidth={4} />
      ))}
      {semSinal ? (
        <g>
          <path d="M-46,-70 L46,22 M46,-70 L-46,22" stroke={PALETTE.vermelho} strokeWidth={16} strokeLinecap="round" />
          {Math.floor(t * 3) % 2 === 0 ? <text y={92} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={25} fill={PALETTE.vermelho}>SEM SINAL</text> : null}
        </g>
      ) : <text y={92} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={26} fill="#2B3A67">chamando…</text>}
      <path d="M-62,-100 L-30,-130" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/** Balão de mensagem de combinado (estilo app de conversa genérico) com o ✔ aparecendo (`ok` 0..1). */
export const MensagemCombinado: React.FC<{ok: number; valor?: number; dia?: number; s?: number}> = ({ok, valor = 100, dia = 10, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-260,-90 L260,-90 Q290,-90 290,-60 L290,60 Q290,90 260,90 L-200,90 L-250,140 L-240,90 L-260,90 Q-290,90 -290,60 L-290,-60 Q-290,-90 -260,-90 Z" fill="#DCF8C6" stroke={K} strokeWidth={7} strokeLinejoin="round" />
    <text x={-250} y={-30} fontFamily={T} fontWeight={800} fontSize={40} fill={K}>Combinado:</text>
    <text x={-250} y={30} fontFamily={N} fontWeight={900} fontSize={40} fill={K}>R$ {valor} · dia {dia}</text>
    <g transform={`translate(220,50) scale(${interpolate(ok, [0, 1], [0, 1], {...clamp, easing: Easing.out(Easing.back(3))})})`}>
      <circle r={34} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
      <path d="M-14,0 L-3,12 L16,-12" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
);

/** Notificação "Pix recebido" descendo do topo (`p` 0..1). */
export const NotificacaoPix: React.FC<{p: number; valor?: number; data?: string; s?: number}> = ({p, valor = 100, data = 'dia 11', s = 1}) => {
  const y = interpolate(p, [0, 1], [-200, 0], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return (
    <g transform={`translate(0,${y}) scale(${s})`} opacity={interpolate(p, [0, 0.3], [0, 1], clamp)}>
      <rect x={-300} y={-70} width={600} height={140} rx={28} fill="#FFFFFF" stroke={K} strokeWidth={6} />
      <circle cx={-230} cy={0} r={40} fill={PALETTE.verde} stroke={K} strokeWidth={5} />
      <text x={-230} y={14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={36} fill="#FFFFFF">R$</text>
      <text x={-170} y={-10} fontFamily={T} fontWeight={800} fontSize={36} fill={K}>Pix recebido · R$ {valor}</text>
      <text x={-170} y={36} fontFamily={T} fontWeight={700} fontSize={28} fill="#6B7280">de Beto · {data}</text>
    </g>
  );
};
