// nova_york_1929 (D17 · HISTORIA02, padrão de cenário v3 · D28): rua de bolsa de valores em Nova York, outubro de 1929,
// fim de tarde. Camadas: 0.25 céu · 0.45 arranha-céus art déco ao longe · 0.7 prédios de pedra com colunas (genérico,
// sem nome real) · 0.9 calçada com banca de jornal e a CADEIRA DE ENGRAXATE · 1.0 calçada larga de pedra em perspectiva · 1.05 FITA DE COTAÇÕES (papel picado caindo) · 1.12 primeiro plano (poste de luz e hidrante).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const NOVA_YORK = {width: 3400, height: 1920, floorY: 1380, characterY: 1700, engraxate: {x: 2500}, horizonte: 980, fugaX: 1700} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const SOMBRA = '#2A2230';

const Ceu: React.FC<{t: number; crash: number}> = ({t, crash}) => (
  <g>
    <defs>
      <linearGradient id="ny-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={crash > 0.5 ? '#6B7A8F' : '#8FB8DE'} />
        <stop offset="1" stopColor={crash > 0.5 ? '#B9B2A6' : '#F7D9A8'} />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-800} width={5800} height={2300} fill="url(#ny-ceu)" />
    {[[500, 160], [2300, 110]].map(([x, y], i) => (
      <path key={i} transform={`translate(${x + ((t * 10 + i * 300) % 400) - 200},${y}) scale(1.2)`} d="M-130,30 Q-130,-20 -66,-20 Q-44,-74 20,-62 Q74,-94 118,-42 Q172,-42 172,10 Q172,42 128,42 L-98,42 Q-130,42 -130,30 Z" fill="#F4F1EA" stroke={K} strokeWidth={O - 3} />
    ))}
  </g>
);

const ArranhaCeus: React.FC = () => (
  <g>
    {[[-700, 260, 360, '#8E8AA8'], [-250, 120, 300, '#A39FBA'], [150, 340, 380, '#7F7B99'], [2500, 180, 320, '#958FB0'], [2950, 60, 280, '#A9A4C0'], [3400, 300, 360, '#857F9F']].map(([x, y, w, c], i) => (
      <g key={i}>
        <rect x={x as number} y={y as number} width={w as number} height={1400} fill={c as string} stroke={K} strokeWidth={4} />
        {/* topo escalonado art déco */}
        <rect x={(x as number) + (w as number) * 0.15} y={(y as number) - 80} width={(w as number) * 0.7} height={80} fill={c as string} stroke={K} strokeWidth={4} />
        <rect x={(x as number) + (w as number) * 0.32} y={(y as number) - 160} width={(w as number) * 0.36} height={80} fill={c as string} stroke={K} strokeWidth={4} />
        <path d={`M${(x as number) + (w as number) / 2},${(y as number) - 160} L${(x as number) + (w as number) / 2},${(y as number) - 280}`} stroke={K} strokeWidth={6} />
        {Array.from({length: 10}).map((_, r) => Array.from({length: 4}).map((__, k) => (
          <rect key={`${r}${k}`} x={(x as number) + 26 + k * (((w as number) - 40) / 4)} y={(y as number) + 30 + r * 90} width={22} height={50} fill={(r + k + i) % 3 ? '#E9E1B0' : '#5E5A78'} />
        )))}
      </g>
    ))}
  </g>
);

/** Prédio de pedra com colunas (estilo "bolsa", genérico) ocupando o centro. */
const PredioBolsa: React.FC = () => {
  const x0 = 550, x1 = 2900, yb = 1380, yt = 520;
  return (
    <g>
      <rect x={x0} y={yt} width={x1 - x0} height={yb - yt} fill="#E3DCCB" stroke={K} strokeWidth={O} />
      <path d={`M${x0 - 60},${yt} L${(x0 + x1) / 2},${yt - 220} L${x1 + 60},${yt} Z`} fill="#D8CFBA" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      <path d={`M${x0 + 120},${yt - 20} L${(x0 + x1) / 2},${yt - 180} L${x1 - 120},${yt - 20} Z`} fill="none" stroke="#B9AE96" strokeWidth={6} />
      <rect x={x0 - 60} y={yt} width={x1 - x0 + 120} height={60} fill="#CFC5AE" stroke={K} strokeWidth={6} />
      <text x={(x0 + x1) / 2} y={yt + 46} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#6B5E44">B O L S A  ·  D E  ·  V A L O R E S</text>
      {Array.from({length: 7}).map((_, i) => {
        const cx = x0 + 180 + i * ((x1 - x0 - 360) / 6);
        return (
          <g key={i}>
            <rect x={cx - 60} y={yt + 60} width={120} height={yb - yt - 160} fill="#F2ECDD" stroke={K} strokeWidth={6} />
            {[-30, 0, 30].map((dx) => <path key={dx} d={`M${cx + dx},${yt + 80} L${cx + dx},${yb - 120}`} stroke="#D6CCB4" strokeWidth={6} />)}
            <rect x={cx - 80} y={yt + 60} width={160} height={30} fill="#E3DCCB" stroke={K} strokeWidth={5} />
            <rect x={cx - 80} y={yb - 110} width={160} height={30} fill="#E3DCCB" stroke={K} strokeWidth={5} />
            <rect x={cx + 30} y={yt + 92} width={30} height={yb - yt - 200} fill={SOMBRA} opacity={0.1} />
          </g>
        );
      })}
      {/* escadaria */}
      {[0, 1, 2].map((k) => <rect key={k} x={x0 - 40 - k * 30} y={yb - 80 + k * 26} width={x1 - x0 + 80 + k * 60} height={28} fill="#D6CCB4" stroke={K} strokeWidth={5} />)}
    </g>
  );
};

/** Painel da fita de cotações (letreiro corrido) na fachada: números passando; `crash` deixa tudo vermelho e caindo. */
export const PainelCotacoes: React.FC<{t: number; crash: number; w?: number}> = ({t, crash, w = 1500}) => {
  const itens = ['AÇO +4', 'RÁDIO +7', 'CARROS +3', 'FERROVIA +2', 'ELETRICIDADE +5', 'PETRÓLEO +3'];
  const itensC = ['AÇO −22', 'RÁDIO −35', 'CARROS −28', 'FERROVIA −19', 'ELETRICIDADE −31', 'PETRÓLEO −25'];
  const txt = (crash > 0.5 ? itensC : itens).join('   •   ');
  const passo = txt.length * 31 + 120;
  const off = (t * 260) % passo;
  return (
    <g>
      <rect x={-w / 2} y={-55} width={w} height={110} rx={10} fill="#141414" stroke={K} strokeWidth={8} />
      <clipPath id="ny-painel"><rect x={-w / 2 + 10} y={-45} width={w - 20} height={90} /></clipPath>
      <g clipPath="url(#ny-painel)">
        {[0, 1, 2].map((k) => <text key={k} x={-w / 2 + 20 - off + k * passo} y={22} fontFamily={N} fontWeight={900} fontSize={56} fill={crash > 0.5 ? '#FF5A4F' : '#6CFF8E'} style={{whiteSpace: 'pre'}}>{txt}</text>)}
      </g>
    </g>
  );
};

/** Fita de papel (ticker tape) e papel picado caindo (comemoração da alta / pânico da queda). */
export const FitaCaindo: React.FC<{t: number; quantidade?: number}> = ({t, quantidade = 1}) => (
  <g>
    {Array.from({length: Math.round(26 * quantidade)}).map((_, i) => {
      const k = (t * 0.22 + i / 26) % 1;
      const x = ((i * 271) % 3800) - 200 + Math.sin(k * 10 + i) * 60, y = -200 + k * 1800;
      return i % 3 === 0
        ? <path key={i} d={`M${x},${y} q20,30 0,60 t0,60 t0,60`} fill="none" stroke="#F7EFD9" strokeWidth={10} strokeLinecap="round" opacity={0.95} />
        : <rect key={i} x={x} y={y} width={18} height={12} fill={['#F7EFD9', '#E9E1B0', '#FFFFFF'][i % 3]} stroke={K} strokeWidth={1.5} transform={`rotate(${t * 120 + i * 40},${x},${y})`} />;
    })}
  </g>
);

const Calcada: React.FC = () => (
  <g>
    {/* banca de jornal */}
    <g transform="translate(320,0)">
      <rect x={-170} y={1060} width={340} height={320} fill="#2E6B4E" stroke={K} strokeWidth={O} />
      <rect x={-190} y={1020} width={380} height={50} fill="#1F4A36" stroke={K} strokeWidth={6} />
      {[-120, -40, 40, 120].map((x, i) => (
        <g key={x}>
          <rect x={x - 34} y={1100} width={68} height={90} fill="#F7EFD9" stroke={K} strokeWidth={4} />
          <path d={`M${x - 24},${1116} l48,0 M${x - 24},1130 l40,0 M${x - 24},1144 l44,0`} stroke={K} strokeWidth={3} />
          {i === 1 ? <text x={x} y={1176} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={20} fill={PALETTE.vermelho}>QUEDA!</text> : null}
        </g>
      ))}
    </g>
  </g>
);

/** Banca de engraxate bem reconhecível: placa "ENGRAXATE" com sapato brilhando, cadeira alta de couro com braços
 *  sobre tablado com degrau, apoios de pé de metal em forma de sola, e a caixa de engraxar com escova, latas de
 *  graxa e flanela. */
export const CadeiraEngraxate: React.FC = () => {
  const Sapato: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-70,10 L-70,-30 Q-70,-50 -40,-50 L0,-50 Q20,-24 60,-20 Q84,-16 84,4 L84,10 Z" fill="#2B1B14" stroke={K} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-74,10 L88,10" stroke={K} strokeWidth={10} strokeLinecap="round" />
      <path d="M-30,-40 Q0,-44 20,-30" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>
  );
  return (
    <g transform={`translate(${NOVA_YORK.engraxate.x},0)`}>
      <ellipse cx={40} cy={1386} rx={300} ry={22} fill={SOMBRA} opacity={0.2} />
      {/* placa */}
      <path d="M-200,1010 L-200,760 M200,1010 L200,760" stroke="#5A3A22" strokeWidth={16} />
      <rect x={-250} y={640} width={500} height={150} rx={16} fill="#F3E7CC" stroke={K} strokeWidth={O} />
      <rect x={-236} y={654} width={472} height={122} rx={10} fill="none" stroke="#C9A24B" strokeWidth={5} />
      <text x={60} y={736} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill="#7A2E3A">ENGRAXATE</text>
      <Sapato x={-192} y={735} s={0.45} />
      {[[-205, 680], [-170, 668]].map(([x, y], k) => <path key={k} transform={`translate(${x},${y})`} d="M0,-12 Q2,-2 12,0 Q2,2 0,12 Q-2,2 -12,0 Q-2,-2 0,-12Z" fill="#F2C14E" stroke={K} strokeWidth={2} />)}
      {/* tablado com degrau */}
      <rect x={-200} y={1240} width={400} height={140} fill="#8B5A2B" stroke={K} strokeWidth={O} />
      <rect x={-250} y={1310} width={500} height={70} fill="#9C6B3E" stroke={K} strokeWidth={O} />
      {/* cadeira alta de couro */}
      <rect x={-130} y={1010} width={260} height={200} rx={26} fill="#7A2E3A" stroke={K} strokeWidth={O} />
      {[[-80, 1040], [0, 1040], [80, 1040], [-80, 1110], [0, 1110], [80, 1110]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={8} fill="#C9A24B" stroke={K} strokeWidth={3} />)}
      <rect x={-150} y={1190} width={300} height={56} rx={18} fill="#8E3A48" stroke={K} strokeWidth={O} />
      {[-1, 1].map((d) => <path key={d} d={`M${d * 150},1200 L${d * 175},1120 L${d * 130},1110`} fill="none" stroke="#C9A24B" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />)}
      {/* apoios de pé em forma de sola */}
      {[-70, 70].map((x) => (
        <g key={x}>
          <path d={`M${x},1246 L${x},1290`} stroke="#9E9E9E" strokeWidth={12} />
          <path d={`M${x - 46},1300 Q${x - 50},1278 ${x - 20},1276 L${x + 40},1278 Q${x + 56},1290 ${x + 40},1304 Z`} fill="#C9C9C9" stroke={K} strokeWidth={5} />
        </g>
      ))}
      {/* caixa de engraxar com escova, latas e flanela */}
      <g transform="translate(-380,1384)">
        <path d="M-90,0 L-90,-90 L90,-90 L90,0 Z" fill="#6B4226" stroke={K} strokeWidth={6} />
        <path d="M-90,-90 L0,-150 L90,-90" fill="none" stroke="#5A3A22" strokeWidth={10} />
        <rect x={-70} y={-130} width={70} height={26} rx={6} fill="#8B5A2B" stroke={K} strokeWidth={4} />
        {[-60, -46, -32, -18].map((x) => <path key={x} d={`M${x},-130 l0,-16`} stroke="#2B1B14" strokeWidth={4} />)}
        {[30, 66].map((x, k) => (
          <g key={x}>
            <ellipse cx={x} cy={-104} rx={20} ry={8} fill={k ? '#2B1B14' : '#7A2E3A'} stroke={K} strokeWidth={3} />
            <rect x={x - 20} y={-104} width={40} height={14} fill={k ? '#2B1B14' : '#7A2E3A'} stroke={K} strokeWidth={3} />
          </g>
        ))}
        <path d="M60,-50 Q110,-40 100,10 L80,10 Q90,-20 50,-30 Z" fill="#F4F1E6" stroke={K} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Calçada larga de pedra (praça em frente à bolsa) em perspectiva, onde ficam as pessoas. */
const Rua: React.FC<{t: number}> = () => {
  const y0 = NOVA_YORK.floorY, H = NOVA_YORK.horizonte, VX = NOVA_YORK.fugaX, yb = 2900;
  const fiadas: number[] = [];
  for (let k = 1; k < 14; k++) { const y = H + (y0 - H) * Math.pow(1.24, k); if (y > yb) break; fiadas.push(y); }
  return (
    <g>
      <rect x={-1200} y={y0} width={5800} height={yb - y0} fill="#B8B0A2" stroke={K} strokeWidth={O} />
      {fiadas.map((y) => <path key={y} d={`M-1200,${y} L4600,${y}`} stroke="#9C9486" strokeWidth={4} />)}
      {Array.from({length: 34}).map((_, i) => {
        const x0 = VX + (i - 17) * 180, xb = VX + ((x0 - VX) * (yb - H)) / (y0 - H);
        return <path key={i} d={`M${x0},${y0} L${xb},${yb}`} stroke="#9C9486" strokeWidth={3} />;
      })}
      <ellipse cx={1700} cy={y0 + 260} rx={1000} ry={90} fill="#FFE2A8" opacity={0.18} />
    </g>
  );
};

const PrimeiroPlano: React.FC = () => (
  <g>
    <g transform="translate(-40,2020)">
      <rect x={-20} y={-1000} width={40} height={1000} fill="#2B3A33" stroke={K} strokeWidth={O} />
      <path d="M0,-1000 Q60,-1060 120,-1000" fill="none" stroke="#2B3A33" strokeWidth={20} />
      <path d="M90,-1000 L150,-1000 L140,-930 L100,-930 Z" fill="#FFE9A8" stroke={K} strokeWidth={6} />
    </g>
  </g>
);

export const novaYorkLayers = (p: {t?: number; crash?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0, crash = p.crash ?? 0;
  return {
    background: [
      {id: 'ny-00-ceu', parallax: 0.25, node: <Ceu t={t} crash={crash} />},
      {id: 'ny-01-arranha', parallax: 0.45, node: <ArranhaCeus />},
      {id: 'ny-02-bolsa', parallax: 0.75, node: <g><PredioBolsa /><g transform="translate(1725,420)"><PainelCotacoes t={t} crash={crash} /></g></g>},
      {id: 'ny-03-calcada', parallax: 0.95, node: <g><Calcada /><CadeiraEngraxate /></g>},
      {id: 'ny-04-rua', parallax: 1, node: <Rua t={t} />},
    ],
    foreground: [
      {id: 'ny-07-fita', parallax: 1.05, node: <FitaCaindo t={t} quantidade={crash > 0.5 ? 1.4 : 0.8} />},
      {id: 'ny-08-frente', parallax: 1.12, node: <PrimeiroPlano />},
      {id: 'ny-09-luz', parallax: 1, node: <rect x={-1200} y={-800} width={5800} height={3800} fill={crash > 0.5 ? '#4B5A70' : '#FFD58A'} opacity={crash > 0.5 ? 0.12 : 0.07} />},
    ],
  };
};
