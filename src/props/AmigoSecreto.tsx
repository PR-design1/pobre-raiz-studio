// Props do EP008 "Amigo secreto de R$ 50… e ele gastou R$ 600" (reaproveitáveis no CAUSOS005 e LONGO02): pote do
// sorteio com papeizinhos saindo, cartaz do valor combinado, caixa de presente gigante que "pesa" (afunda o chão),
// meias coloridas e a fila de parcelas que segue o Juninho pelos meses. Valores ilustrativos.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#3E2A22';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Pote de vidro com papeizinhos dobrados; `sorteio` 0..1 faz um papel subir girando e abrir com o nome. */
export const PoteSorteio: React.FC<{sorteio: number; nome?: string; s?: number}> = ({sorteio, nome = 'ZÉ', s = 1}) => {
  const sobe = interpolate(sorteio, [0, 0.6], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const abre = interpolate(sorteio, [0.6, 1], [0, 1], clamp);
  const cores = ['#FFF3A0', '#BDE3FF', '#FFC9D6', '#C8F0C0', '#FFFFFF'];
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={20} cy={200} rx={170} ry={20} fill={SOMBRA} opacity={0.16} />
      {Array.from({length: 14}).map((_, i) => (
        <rect key={i} x={-110 + (i % 5) * 46} y={120 - Math.floor(i / 5) * 34} width={44} height={26} rx={4} fill={cores[i % 5]} stroke={K} strokeWidth={3} transform={`rotate(${(i * 37) % 40 - 20} ${-88 + (i % 5) * 46} ${133 - Math.floor(i / 5) * 34})`} />
      ))}
      <path d="M-140,-40 L-140,170 Q-140,200 -110,200 L110,200 Q140,200 140,170 L140,-40" fill="#CFEFFB" fillOpacity={0.35} stroke={K} strokeWidth={8} />
      <rect x={-156} y={-70} width={312} height={40} rx={12} fill={PALETTE.vermelho} stroke={K} strokeWidth={7} />
      <path d="M-110,-20 L-110,150" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
      {sorteio > 0 ? (
        <g transform={`translate(${sobe * 60},${-60 - sobe * 260}) rotate(${(1 - abre) * sobe * 380})`}>
          <rect x={-40 - abre * 110} y={-20 - abre * 40} width={80 + abre * 220} height={40 + abre * 80} rx={6} fill="#FFFFFF" stroke={K} strokeWidth={5} />
          {abre > 0.6 ? <text y={14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.vermelho} opacity={interpolate(abre, [0.6, 1], [0, 1], clamp)}>{nome}</text> : null}
        </g>
      ) : null}
    </g>
  );
};

/** Cartaz do amigo secreto com o valor combinado. */
export const CartazAmigoSecreto: React.FC<{valor?: number; s?: number}> = ({valor = 50, s = 1}) => (
  <g transform={`scale(${s}) rotate(-3)`}>
    <rect x={-260} y={-110} width={520} height={220} rx={16} fill="#FFFDF5" stroke={K} strokeWidth={8} />
    <text y={-30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill={PALETTE.verde}>AMIGO SECRETO</text>
    <rect x={-170} y={8} width={340} height={72} rx={12} fill={PALETTE.amarelo} stroke={K} strokeWidth={6} />
    <text y={60} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={46} fill={K}>VALOR: R$ {valor}</text>
  </g>
);

/** Caixa de presente gigante e brilhante; `peso` 0..1 afunda o chão (rachaduras) e faz a caixa "assentar". */
export const PresenteGigante: React.FC<{peso?: number; t: number; s?: number}> = ({peso = 0, t, s = 1}) => {
  const afunda = interpolate(peso, [0, 1], [0, 30], {...clamp, easing: Easing.out(Easing.bounce)});
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={20} cy={14} rx={260} ry={24} fill={SOMBRA} opacity={0.2 + peso * 0.1} />
      {peso > 0.3 ? <path d="M-200,6 l40,-14 l30,20 l40,-18 M60,4 l40,-16 l30,18 l50,-12" fill="none" stroke={K} strokeWidth={5} opacity={peso} /> : null}
      <g transform={`translate(0,${afunda})`}>
        <rect x={-220} y={-380} width={440} height={380} rx={14} fill="#7B2FF7" stroke={K} strokeWidth={9} />
        <rect x={-30} y={-380} width={60} height={380} fill="#F2C14E" stroke={K} strokeWidth={5} />
        <rect x={-240} y={-430} width={480} height={70} rx={12} fill="#8E44FF" stroke={K} strokeWidth={9} />
        <rect x={-30} y={-430} width={60} height={70} fill="#F2C14E" stroke={K} strokeWidth={5} />
        <path d="M0,-430 q-110,-110 -150,-20 q50,40 150,20 q110,-110 150,-20 q-50,40 -150,20" fill="#F2C14E" stroke={K} strokeWidth={7} />
        <rect x={120} y={-370} width={90} height={360} fill="#000" opacity={0.12} />
        {[[-170, -300], [150, -200], [-120, -120]].map(([x, y], i) => {
          const k = 0.6 + 0.4 * Math.sin(t * 5 + i * 2);
          return <path key={i} transform={`translate(${x},${y}) scale(${k})`} d="M0,-22 Q4,-4 22,0 Q4,4 0,22 Q-4,4 -22,0 Q-4,-4 0,-22Z" fill="#FFFFFF" stroke={K} strokeWidth={3} />;
        })}
      </g>
    </g>
  );
};

/** Par de meias coloridas (o presente que o Juninho ganhou). */
export const ParDeMeias: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    {[[-50, '#E63946', -8], [50, '#3A86FF', 8]].map(([x, c, r], i) => (
      <g key={i} transform={`translate(${x},0) rotate(${r})`}>
        <path d="M-30,-140 L30,-140 L30,10 Q30,40 60,46 Q90,52 86,80 Q80,104 40,100 L-10,96 Q-34,94 -32,60 Z" fill={c as string} stroke={K} strokeWidth={7} strokeLinejoin="round" />
        {[-110, -80, -50].map((y) => <rect key={y} x={-30} y={y} width={60} height={14} fill="#FFFFFF" opacity={0.85} />)}
        <rect x={-34} y={-150} width={68} height={22} rx={6} fill="#FFFFFF" stroke={K} strokeWidth={5} />
      </g>
    ))}
  </g>
);

/** Fila de balões de parcela que segue o personagem (desenhar atrás dele). `n` parcelas pagas até agora,
 *  `total` parcelas; cada balão mostra "k/total · R$ valor"; os mais antigos ficam para trás e somem. */
export const FilaParcelas: React.FC<{pagas: number; total?: number; valor?: number; t: number; s?: number}> = ({pagas, total = 12, valor = 50, t, s = 1}) => {
  const vis = Math.min(total, Math.max(1, Math.ceil(pagas)));
  const items = Array.from({length: Math.min(4, total - vis + 1)}).map((_, k) => vis + k);
  return (
    <g transform={`scale(${s})`}>
      {items.map((n, k) => {
        const x = 60 - k * 270, y = -1080 + Math.sin(t * 2 + k) * 16 + k * 40;
        const atual = n === vis;
        return (
          <g key={n} transform={`translate(${x},${y}) scale(${atual ? 1.08 : 1})`} opacity={1 - k * 0.12}>
            <path d={`M0,78 Q${30 + k * 40},150 ${60 + k * 110},${210 - k * 40}`} fill="none" stroke={K} strokeWidth={4} />
            <rect x={-118} y={-78} width={236} height={156} rx={30} fill={atual ? '#FFE1E1' : '#FFFFFF'} stroke={K} strokeWidth={9} />
            <path d="M-12,78 L0,96 L12,78 Z" fill={atual ? '#FFE1E1' : '#FFFFFF'} stroke={K} strokeWidth={5} strokeLinejoin="round" />
            <text y={-6} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={60} fill={PALETTE.vermelho} stroke={K} strokeWidth={2} paintOrder="stroke">{n}/{total}</text>
            <text y={52} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={42} fill={K}>R$ {valor}</text>
          </g>
        );
      })}
    </g>
  );
};
