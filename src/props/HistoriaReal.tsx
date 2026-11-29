// Animações do HISTORIA01 (D17): cédulas que trocam de nome (com zeros caindo), etiqueta em duas colunas CR$ × URV
// e o salário que derrete como sorvete. Cédulas GENÉRICAS (sem reproduzir notas reais: só cor, nome da moeda e valor
// ilustrativo). Datas das moedas conferidas no Banco Central (Reformas monetárias).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const O = OUTLINE.objeto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const MOEDAS = [
  {ano: 'até 1986', nome: 'CRUZEIRO', simbolo: 'Cr$', cor: '#7FB069', valor: '10.000'},
  {ano: '1986', nome: 'CRUZADO', simbolo: 'Cz$', cor: '#E9C46A', valor: '100'},
  {ano: '1989', nome: 'CRUZADO NOVO', simbolo: 'NCz$', cor: '#F4A261', valor: '1'},
  {ano: '1990', nome: 'CRUZEIRO', simbolo: 'Cr$', cor: '#8ECAE6', valor: '1.000'},
  {ano: '1993', nome: 'CRUZEIRO REAL', simbolo: 'CR$', cor: '#B39DDB', valor: '5.000'},
  {ano: '1994', nome: 'REAL', simbolo: 'R$', cor: '#4FB477', valor: '1'},
] as const;

/** cédula genérica com nome da moeda e valor ilustrativo */
export const Cedula: React.FC<{nome: string; simbolo: string; valor: string; cor: string; w?: number}> = ({nome, simbolo, valor, cor, w = 360}) => {
  const h = w * 0.48;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={cor} stroke={K} strokeWidth={O} />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={8} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
      <circle cx={w * 0.25} cy={0} r={h * 0.3} fill="#FFFFFF" opacity={0.35} />
      <circle cx={w * 0.25} cy={0} r={h * 0.18} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
      <text x={-w / 2 + 30} y={-h * 0.16} fontFamily={T} fontWeight={800} fontSize={w * 0.075} fill={K}>{nome}</text>
      <text x={-w / 2 + 30} y={h * 0.3} fontFamily={N} fontWeight={900} fontSize={w * 0.13} fill={K}>{simbolo} {valor}</text>
    </g>
  );
};

/** linha do tempo das moedas: k = posição (0..MOEDAS.length-1, contínua); a nota atual "vira" a próxima e os zeros caem */
export const NotasTrocandoNome: React.FC<{k: number; w?: number}> = ({k, w = 420}) => {
  const i = Math.min(MOEDAS.length - 1, Math.floor(k));
  const f = k - i;
  const cur = MOEDAS[i];
  const nxt = MOEDAS[Math.min(MOEDAS.length - 1, i + 1)];
  const flip = clamp01((f - 0.55) / 0.35); // gira no fim de cada etapa
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const show = flip < 0.5 ? cur : nxt;
  return (
    <g>
      {/* linha do tempo embaixo */}
      <g transform={`translate(0,${w * 0.5})`}>
        <path d={`M${-w * 1.1},0 L${w * 1.1},0`} stroke={K} strokeWidth={6} />
        {MOEDAS.map((m, j) => {
          const x = -w * 1.1 + (j * w * 2.2) / (MOEDAS.length - 1);
          const on = j <= k + 0.001;
          return (
            <g key={j} transform={`translate(${x},0)`}>
              <circle r={on ? 18 : 12} fill={on ? m.cor : PALETTE.branco} stroke={K} strokeWidth={5} />
              <text y={56} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.065} fill={PALETTE.azulEscuro}>{m.ano}</text>
            </g>
          );
        })}
      </g>
      {/* zeros caindo na troca */}
      {flip > 0 && flip < 1 && i < MOEDAS.length - 1 ? [0, 1, 2].map((z) => (
        <text key={z} x={-w * 0.1 + z * 40} y={flip * 300} fontFamily={N} fontWeight={900} fontSize={w * 0.14} fill={PALETTE.vermelho} opacity={1 - flip} transform={`rotate(${flip * (z - 1) * 40})`}>0</text>
      )) : null}
      <g transform={`scale(${Math.max(0.04, sx)},1)`}>
        <Cedula nome={show.nome} simbolo={show.simbolo} valor={show.valor} cor={show.cor} w={w} />
      </g>
    </g>
  );
};

/** etiqueta em duas colunas (março a junho de 1994): CR$ sobe a cada dia, URV fica parada */
export const EtiquetaURV: React.FC<{crs: string; urv: string; pulso?: number; w?: number}> = ({crs, urv, pulso = 0, w = 520}) => {
  const h = w * 0.55;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
      <path d={`M0,${-h / 2 + 14} L0,${h / 2 - 14}`} stroke="#C9CED6" strokeWidth={4} strokeDasharray="10 8" />
      <text x={-w / 4} y={-h * 0.22} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.07} fill="#6B7A8C">CR$</text>
      <text x={w / 4} y={-h * 0.22} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.07} fill="#1E8A5A">URV</text>
      <g transform={`translate(${-w / 4},${h * 0.16}) scale(${1 + 0.12 * pulso})`}>
        <text textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={w * 0.1} fill={PALETTE.vermelho}>{crs}</text>
      </g>
      <text x={w / 4} y={h * 0.16} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={w * 0.12} fill="#1E8A5A">{urv}</text>
      {pulso > 0 ? <path d={`M${-w / 4 + w * 0.17},${h * 0.02} l14,-22 l14,22`} fill="none" stroke={PALETTE.vermelho} strokeWidth={6} strokeLinecap="round" opacity={pulso} /> : null}
    </g>
  );
};

/** salário derretendo como sorvete na mão (k 0..1) */
export const SalarioDerretendo: React.FC<{k: number; w?: number}> = ({k, w = 260}) => {
  const h = w * 0.5;
  const m = clamp01(k);
  return (
    <g>
      {/* poça no chão */}
      <ellipse cx={0} cy={h * 1.9} rx={w * 0.35 * m + 4} ry={w * 0.07 * m + 1} fill="#7FB069" opacity={0.8} />
      {[0, 1, 2].map((i) => {
        const dk = clamp01(m * 1.4 - i * 0.2);
        if (dk <= 0) return null;
        const x = (-0.25 + i * 0.25) * w;
        return <path key={i} d={`M${x - 10},${h * 0.4} Q${x},${h * 0.4 + dk * h * 1.3} ${x + 10},${h * 0.4} Z`} fill="#7FB069" stroke={K} strokeWidth={3} />;
      })}
      <g transform={`scale(1,${1 - 0.55 * m}) translate(0,${m * h * 0.4})`}>
        <path d={`M${-w / 2},${-h / 2} L${w / 2},${-h / 2} L${w / 2},${h / 2 - 10} Q${w * 0.3},${h / 2 + 20 * m} ${w * 0.1},${h / 2} Q${-w * 0.1},${h / 2 + 30 * m} ${-w * 0.3},${h / 2} Q${-w * 0.45},${h / 2 + 14 * m} ${-w / 2},${h / 2 - 10} Z`} fill="#8FC79A" stroke={K} strokeWidth={O} strokeLinejoin="round" />
        <text y={10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.13} fill="#1E5A3A">SALÁRIO</text>
      </g>
    </g>
  );
};

/** bola de neve rolando com etiquetas grudando nela (aluguel, salário, preço…); k 0..1 cresce, rot gira */
export const BolaDeNeve: React.FC<{k: number; rot: number; rotulos: {txt: string; on: number}[]}> = ({k, rot, rotulos}) => {
  const r = 90 + 140 * clamp01(k);
  return (
    <g>
      <ellipse cx={0} cy={r + 6} rx={r * 0.9} ry={r * 0.12} fill={K} opacity={0.15} />
      <g transform={`rotate(${rot})`}>
        <circle r={r} fill="#F4F8FB" stroke={K} strokeWidth={O} />
        <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.25} fill="#FFFFFF" />
        {[0.2, 0.5, 0.8].map((a, i) => <circle key={i} cx={Math.cos(a * 7) * r * 0.55} cy={Math.sin(a * 7) * r * 0.55} r={r * 0.08} fill="#DCE6EE" />)}
        {rotulos.map((l, i) => {
          const s = clamp01(l.on);
          if (s <= 0) return null;
          const a = (i * 115 + 30) * (Math.PI / 180);
          return (
            <g key={i} transform={`translate(${Math.cos(a) * r * 0.78},${Math.sin(a) * r * 0.78}) rotate(${(a * 180) / Math.PI + 90}) scale(${s})`}>
              <rect x={-80} y={-28} width={160} height={56} rx={8} fill="#FFF3C4" stroke={K} strokeWidth={4} />
              <text y={12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill={PALETTE.vermelho}>{l.txt}</text>
            </g>
          );
        })}
      </g>
    </g>
  );
};

/** porta de cofre de banco com correntes e cadeado (o dinheiro guardado bloqueado em 1990); trava 0..1 */
export const CofreBloqueado: React.FC<{trava: number}> = ({trava}) => {
  const k = clamp01(trava);
  return (
    <g>
      <rect x={-260} y={-260} width={520} height={520} rx={30} fill="#8E98A3" stroke={K} strokeWidth={O} />
      <circle r={190} fill="#AEB7C0" stroke={K} strokeWidth={O} />
      <circle r={60} fill="#6F7A86" stroke={K} strokeWidth={6} />
      {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={-8} y={-150} width={16} height={90} rx={8} fill="#6F7A86" stroke={K} strokeWidth={4} transform={`rotate(${a})`} />)}
      <text y={240} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill={PALETTE.branco}>POUPANÇA</text>
      {k > 0 ? (
        <g opacity={Math.min(1, k * 1.5)}>
          {[-1, 1].map((d) => <path key={d} d={`M${-300 * d},${-300} L${300 * d},${300}`} stroke="#5A5F66" strokeWidth={26} strokeDasharray="40 14" strokeLinecap="round" />)}
          <g transform={`translate(0,${-40 + (1 - k) * -200})`}>
            <path d="M-50,-40 L-50,-100 Q-50,-150 0,-150 Q50,-150 50,-100 L50,-40" fill="none" stroke="#5A5F66" strokeWidth={22} />
            <rect x={-80} y={-50} width={160} height={130} rx={18} fill="#F2B705" stroke={K} strokeWidth={6} />
            <circle cx={0} cy={4} r={16} fill={K} />
            <rect x={-6} y={4} width={12} height={36} fill={K} />
          </g>
        </g>
      ) : null}
    </g>
  );
};

/** a "régua" da URV: uma régua grande com o nome; vira cédula de real com virar 0..1 */
export const ReguaURV: React.FC<{virar?: number; w?: number}> = ({virar = 0, w = 760}) => {
  const v = clamp01(virar);
  const sx = Math.abs(Math.cos(v * Math.PI));
  return (
    <g transform={`scale(${Math.max(0.04, sx)},1)`}>
      {v < 0.5 ? (
        <g>
          <rect x={-w / 2} y={-70} width={w} height={140} rx={14} fill="#F2D16B" stroke={K} strokeWidth={O} />
          {Array.from({length: 31}).map((_, i) => <path key={i} d={`M${-w / 2 + 20 + i * ((w - 40) / 30)},-70 l0,${i % 5 ? 28 : 50}`} stroke={K} strokeWidth={4} />)}
          <text y={50} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill="#1E5A3A">URV</text>
        </g>
      ) : (
        <Cedula nome="REAL" simbolo="R$" valor="1" cor="#4FB477" w={w * 0.7} />
      )}
    </g>
  );
};
