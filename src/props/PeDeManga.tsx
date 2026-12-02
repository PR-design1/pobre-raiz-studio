// Props do EP012 "1 pé de manga explica": muda no vasinho, mangueira que cresce (muda → árvore carregada),
// fatia de pizza, balde de mangas e o cofrinho onde as moedas "brotam" (juros compostos). Cartoon 2D, contorno escuro.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FONTS, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#3A2A22';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Manga: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${r})`}>
    <path d="M0,-8 L0,-22" stroke="#5A3A22" strokeWidth={5} strokeLinecap="round" />
    <path d="M0,-6 Q26,-8 24,22 Q20,46 0,46 Q-22,44 -22,18 Q-22,-6 0,-6 Z" fill="#F4A261" stroke={K} strokeWidth={5} />
    <path d="M6,-2 Q22,6 18,28" fill="none" stroke="#E76F51" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
    <ellipse cx={-8} cy={8} rx={6} ry={9} fill="#FFFFFF" opacity={0.55} />
  </g>
);

/** Muda pequena num vasinho de barro (origem = fundo do vaso). */
export const MudaVaso: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M0,-70 Q-4,-120 2,-150" fill="none" stroke="#5A3A22" strokeWidth={8} strokeLinecap="round" />
    {[[-1, -150], [1, -130], [-1, -112]].map(([d, y], i) => (
      <path key={i} d={`M2,${y} q${d * 40},-26 ${d * 64},-4 q${d * -30},20 ${d * -64},4 Z`} fill={i % 2 ? '#45A355' : '#38934E'} stroke={K} strokeWidth={4} strokeLinejoin="round" />
    ))}
    <path d="M-50,-74 L50,-74 L40,0 L-40,0 Z" fill="#C0643A" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-56} y={-86} width={112} height={18} rx={5} fill="#A8532F" stroke={K} strokeWidth={5} />
    <ellipse cx={0} cy={-80} rx={46} ry={6} fill="#5A3A22" />
  </g>
);

/** Mangueira plantada no chão (origem = base do tronco). `k` 0..1 cresce de muda a árvore;
 *  `mangas` 0..1 quantas mangas aparecem; `t` balanço das folhas. */
export const MangueiraCresce: React.FC<{k: number; mangas?: number; t: number; s?: number}> = ({k, mangas = 0, t, s = 1}) => {
  const g = interpolate(k, [0, 1], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const H = interpolate(g, [0, 1], [140, 520], clamp);
  const copa = interpolate(g, [0, 1], [0.3, 1], clamp);
  const sway = Math.sin(t * 1.6) * 2 * copa;
  const MANGAS: [number, number][] = [[-150, -40], [60, -110], [170, 10], [-40, 40], [120, -40], [-170, 60], [10, -60], [-90, -100]];
  const nm = Math.round(mangas * MANGAS.length);
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={40} cy={8} rx={60 + 240 * copa} ry={14 + 16 * copa} fill={SOMBRA} opacity={0.18} />
      {/* terra mexida */}
      <ellipse cx={0} cy={0} rx={70} ry={16} fill="#7A5232" stroke={K} strokeWidth={4} />
      {/* tronco */}
      <path d={`M${-10 - 26 * g},0 Q${-14 - 20 * g},${-H * 0.6} ${-4 - 6 * g},${-H} L${4 + 6 * g},${-H} Q${14 + 22 * g},${-H * 0.6} ${10 + 28 * g},0 Z`} fill="#7A4E2D" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      {g > 0.4 ? <path d={`M${-2},${-H * 0.62} Q${-60 * g},${-H * 0.8} ${-110 * g},${-H * 0.9}`} fill="none" stroke="#7A4E2D" strokeWidth={16 * g} strokeLinecap="round" /> : null}
      {/* copa */}
      <g transform={`translate(0,${-H}) rotate(${sway}) scale(${copa})`}>
        {[[-200, 60, 170], [0, -30, 210], [200, 60, 170], [-100, 150, 150], [110, 150, 150], [0, 90, 170]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={['#38934E', '#45A355', '#3E9A52'][i % 3]} stroke={K} strokeWidth={7} />
        ))}
        <circle cx={-90} cy={-20} r={90} fill="#FFF3C4" opacity={0.16} />
        <circle cx={130} cy={150} r={130} fill={SOMBRA} opacity={0.1} />
        {MANGAS.slice(0, nm).map(([mx, my], i) => <Manga key={i} x={mx} y={my + 120} r={1.5} rot={Math.sin(t * 2 + i) * 6} />)}
      </g>
    </g>
  );
};

/** Fatia de pizza. */
export const FatiaPizza: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M0,90 L-80,-70 Q0,-100 80,-70 Z" fill="#F2C14E" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-80,-70 Q0,-100 80,-70 L74,-56 Q0,-84 -74,-56 Z" fill="#C98A4B" stroke={K} strokeWidth={5} />
    {[[-20, -30], [22, -40], [0, 10], [-30, 0]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#E63946" stroke={K} strokeWidth={3} />)}
  </g>
);

/** Balde de mangas; `cheio` 0..1. */
export const BaldeMangas: React.FC<{cheio: number; s?: number}> = ({cheio, s = 1}) => {
  const n = Math.round(cheio * 9);
  const pos: [number, number][] = [[-50, -20], [0, -24], [50, -20], [-26, -50], [26, -50], [-60, -50], [60, -50], [0, -78], [-34, -86]];
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={14} cy={6} rx={110} ry={14} fill={SOMBRA} opacity={0.18} />
      {pos.slice(0, n).map(([x, y], i) => <Manga key={i} x={x} y={y - 60} r={1.1} rot={(i % 3 - 1) * 14} />)}
      <path d="M-90,-110 L90,-110 L72,0 L-72,0 Z" fill="#3A86FF" stroke={K} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-90,-110 Q0,-200 90,-110" fill="none" stroke="#9AA3AD" strokeWidth={6} />
      <path d="M-70,-80 L-60,-14" stroke="#FFFFFF" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
    </g>
  );
};

/** Cofrinho de onde as moedas "brotam": `k` 0..1. Geração 1 (moedas guardadas) brota a geração 2, que brota a 3. */
export const CofrinhoBrota: React.FC<{k: number; t: number; s?: number}> = ({k, t, s = 1}) => {
  const ger = (i: number) => interpolate(k, [i * 0.3, i * 0.3 + 0.3], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.5))});
  const Moeda: React.FC<{x: number; y: number; r: number; on: number; cor?: string}> = ({x, y, r, on, cor = PALETTE.amarelo}) => on <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${on})`}>
      <path d={`M0,${r} L0,${r + 50}`} stroke="#3E9A52" strokeWidth={8} />
      <path d={`M0,${r + 30} q-30,-10 -40,-34 q30,4 40,34 Z M0,${r + 24} q30,-10 40,-34 q-30,4 -40,34 Z`} fill="#45A355" stroke={K} strokeWidth={3} />
      <circle r={r} fill={cor} stroke={K} strokeWidth={5} />
      <text y={r * 0.36} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={r} fill="#8A5D0C">$</text>
    </g>
  );
  const bal = Math.sin(t * 2) * 2;
  return (
    <g transform={`scale(${s})`}>
      {/* brotos: geração 1 (no cofrinho), 2 e 3 (crescendo das anteriores) */}
      <g transform={`rotate(${bal})`}>
        {[-60, 0, 60].map((x, i) => <Moeda key={`a${i}`} x={x} y={-250} r={30} on={ger(0)} />)}
        {[-140, -40, 40, 140].map((x, i) => <Moeda key={`b${i}`} x={x} y={-380} r={30} on={ger(1)} cor="#FFD54F" />)}
        {[-190, -100, 0, 100, 190].map((x, i) => <Moeda key={`c${i}`} x={x} y={-510} r={30} on={ger(2)} cor="#FFE082" />)}
      </g>
      {/* porquinho (cofre de cerâmica): corpo com volume, sombra, brilho, focinho, orelhas, olho com brilho, bochecha, rabinho */}
      <ellipse cx={30} cy={14} rx={240} ry={22} fill={SOMBRA} opacity={0.2} />
      {/* pernas de trás (mais escuras) */}
      {[-120, 70].map((x) => <path key={x} d={`M${x - 26},-50 L${x - 22},6 Q${x},16 ${x + 22},6 L${x + 26},-50 Z`} fill="#E58FA3" stroke={K} strokeWidth={6} strokeLinejoin="round" />)}
      {/* corpo */}
      <path d="M-200,-130 C-200,-240 -90,-280 10,-276 C140,-272 210,-210 214,-130 C218,-50 140,-10 10,-10 C-120,-10 -200,-40 -200,-130 Z" fill="#F7A8BA" stroke={K} strokeWidth={8} strokeLinejoin="round" />
      <path d="M40,-20 C150,-26 206,-80 210,-140 C200,-90 140,-50 60,-44 Z" fill="#D9798F" opacity={0.55} />
      <path d="M-150,-200 C-120,-245 -60,-262 0,-262" fill="none" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
      <ellipse cx={-120} cy={-140} rx={30} ry={18} fill="#FFFFFF" opacity={0.25} />
      {/* pernas da frente */}
      {[-80, 110].map((x) => <path key={x} d={`M${x - 28},-46 L${x - 24},10 Q${x},22 ${x + 24},10 L${x + 28},-46 Z`} fill="#F7A8BA" stroke={K} strokeWidth={6} strokeLinejoin="round" />)}
      {[-80, 110].map((x) => <path key={`c${x}`} d={`M${x - 22},6 Q${x},18 ${x + 22},6`} fill="none" stroke="#B5576C" strokeWidth={5} />)}
      {/* orelhas */}
      <path d="M70,-250 Q80,-320 140,-300 Q130,-250 110,-232 Z" fill="#F7A8BA" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M86,-256 Q94,-300 128,-290" fill="none" stroke="#E58FA3" strokeWidth={10} strokeLinecap="round" />
      <path d="M150,-232 Q190,-290 230,-250 Q206,-222 176,-210 Z" fill="#E58FA3" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      {/* focinho */}
      <ellipse cx={214} cy={-150} rx={48} ry={56} fill="#F7BFCB" stroke={K} strokeWidth={7} />
      <ellipse cx={206} cy={-168} rx={9} ry={14} fill="#8E3B4E" />
      <ellipse cx={230} cy={-166} rx={9} ry={14} fill="#8E3B4E" />
      <path d="M196,-122 Q214,-108 232,-122" fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" />
      {/* olho e bochecha */}
      <ellipse cx={128} cy={-188} rx={14} ry={18} fill={K} />
      <circle cx={133} cy={-195} r={5} fill="#FFFFFF" />
      <path d="M108,-214 Q126,-226 146,-216" fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={140} cy={-136} rx={26} ry={16} fill="#F27A96" opacity={0.6} />
      {/* fenda da moeda */}
      <rect x={-70} y={-282} width={110} height={22} rx={11} fill="#5A2E3A" stroke={K} strokeWidth={5} />
      {/* rabinho enrolado */}
      <path d="M-198,-150 q-50,-6 -44,-44 q6,-30 32,-16 q18,14 -2,28" fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" />
      <path d="M-198,-150 q-50,-6 -44,-44 q6,-30 32,-16 q18,14 -2,28" fill="none" stroke="#F7A8BA" strokeWidth={3} strokeLinecap="round" />
      {/* coraçãozinho pintado na lateral */}
      <path d="M-40,-140 q-24,-30 -48,-8 q-12,22 48,52 q60,-30 48,-52 q-24,-22 -48,8 Z" fill="#FFFFFF" opacity={0.85} stroke="#D9798F" strokeWidth={4} />
      <text x={-40} y={-104} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={34} fill="#D94A6A">R$</text>
    </g>
  );
};
