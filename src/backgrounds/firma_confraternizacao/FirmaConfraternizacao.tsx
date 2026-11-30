// firma_confraternizacao (D17 · EP008 e LONGO02, padrão de cenário v3 · D28): salinha de uma firma pequena no dia
// da confraternização de fim de ano. Luz fria-quente das lâmpadas do teto + luz de fim de tarde pela janela (direita).
// Camadas: 0.85 parede com a cidade vista pela janela (quadro de avisos, relógio, janela, faixa, bexigas)
//          1.00 área (piso vinílico em perspectiva, mesa de salgadinhos, bebedouro, cadeiras em roda)
//          1.00 vida (bexigas balançando, serpentina)   1.15 primeiro plano (planta de escritório e cadeira)
// Genérico, sem marca de empresa.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const FIRMA = {
  width: 3400,
  height: 1920,
  floorY: 1380,
  characterY: 1700,
  mesa: {x: 1150},
  horizonte: 980,
  fugaX: 1700,
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const SOMBRA = '#3E2A22';

const Cidade: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="fc-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F7A86B" />
        <stop offset="1" stopColor="#FDE3B0" />
      </linearGradient>
    </defs>
    <rect x={1900} y={200} width={2000} height={1200} fill="url(#fc-ceu)" />
    {[[2000, 520, 260, '#8A7FB0'], [2300, 420, 220, '#A196C4'], [2560, 560, 300, '#7D73A3'], [2900, 460, 240, '#9A8FBF'], [3180, 600, 260, '#857AAE']].map(([x, y, w, c], i) => (
      <g key={i}>
        <rect x={x as number} y={y as number} width={w as number} height={900} fill={c as string} stroke={K} strokeWidth={4} />
        {Array.from({length: 12}).map((_, k) => <rect key={k} x={(x as number) + 30 + (k % 3) * ((w as number) / 3.4)} y={(y as number) + 40 + Math.floor(k / 3) * 90} width={34} height={44} fill={k % 4 ? '#FFE28A' : '#5E5582'} />)}
      </g>
    ))}
  </g>
);

const Parede: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-1200} y={-600} width={FIRMA.width + 2400} height={FIRMA.floorY + 600} fill="#E6EDE4" stroke={K} strokeWidth={O} />
    <rect x={-1200} y={900} width={FIRMA.width + 2400} height={FIRMA.floorY - 900} fill="#CFDCCB" stroke={K} strokeWidth={O - 2} />
    <rect x={-1200} y={890} width={FIRMA.width + 2400} height={20} fill="#B8C9B3" stroke={K} strokeWidth={4} />
    <rect x={-1200} y={FIRMA.floorY - 46} width={FIRMA.width + 2400} height={46} fill="#8E9A8A" stroke={K} strokeWidth={O - 2} />
    {/* janela (direita) — o vidro é recortado no layer para mostrar a cidade */}
    <rect x={2000} y={260} width={1200} height={600} rx={8} fill="none" stroke="#7D8A86" strokeWidth={26} />
    <path d="M2600,260 L2600,860 M2000,560 L3200,560" stroke="#7D8A86" strokeWidth={14} />
    <path d="M2060,300 L2240,480 M2100,300 L2280,480" stroke="#FFFFFF" strokeWidth={10} opacity={0.5} />
    {/* persiana meio levantada */}
    <rect x={2000} y={260} width={1200} height={120} fill="#E9E3D3" stroke={K} strokeWidth={4} />
    {[290, 320, 350].map((y) => <path key={y} d={`M2000,${y} L3200,${y}`} stroke="#CFC6AF" strokeWidth={4} />)}
    {/* quadro de avisos */}
    <g transform="translate(-200,360)">
      <rect x={0} y={0} width={520} height={360} rx={10} fill="#C8925A" stroke={K} strokeWidth={O} />
      <rect x={20} y={20} width={480} height={320} rx={6} fill="#D9A86C" />
      {[[50, 50, '#FFF3A0', -4], [230, 60, '#BDE3FF', 3], [380, 40, '#FFC9D6', -2], [80, 190, '#C8F0C0', 2], [270, 200, '#FFFFFF', -3]].map(([x, y, c, r], i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
          <rect x={0} y={0} width={130} height={110} fill={c as string} stroke={K} strokeWidth={4} />
          {[30, 52, 74].map((ly) => <path key={ly} d={`M16,${ly} L${100 - ly / 3},${ly}`} stroke="#8A8A8A" strokeWidth={4} />)}
          <circle cx={65} cy={8} r={9} fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
        </g>
      ))}
    </g>
    {/* relógio */}
    <g transform="translate(860,330)">
      <circle r={90} fill="#FFFFFF" stroke={K} strokeWidth={O} />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M${Math.sin((i * Math.PI) / 6) * 70},${-Math.cos((i * Math.PI) / 6) * 70} L${Math.sin((i * Math.PI) / 6) * 80},${-Math.cos((i * Math.PI) / 6) * 80}`} stroke={K} strokeWidth={4} />)}
      <path d="M0,0 L0,-55 M0,0 L42,10" stroke={K} strokeWidth={7} strokeLinecap="round" />
    </g>
    {/* faixa "Feliz Natal, equipe!" com bexigas */}
    <g transform="translate(1250,140)">
      <path d="M-560,0 Q0,60 560,0 L540,130 Q0,180 -540,130 Z" fill={PALETTE.vermelho} stroke={K} strokeWidth={O} />
      <text y={108} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={66} fill={PALETTE.branco} stroke={K} strokeWidth={6} paintOrder="stroke">Feliz Natal, equipe!</text>
    </g>
    {[[640, '#F2C14E'], [700, '#3A86FF'], [1810, '#2E8B57'], [1870, '#E63946']].map(([x, c], i) => (
      <g key={i} transform={`translate(${x},${190 + Math.sin(t * 1.6 + i) * 8}) rotate(${Math.sin(t * 1.3 + i) * 5})`}>
        <path d="M0,60 Q10,140 -6,220" fill="none" stroke={K} strokeWidth={3} />
        <ellipse cx={0} cy={0} rx={52} ry={64} fill={c as string} stroke={K} strokeWidth={6} />
        <path d="M-6,64 l6,10 l6,-10 Z" fill={c as string} stroke={K} strokeWidth={3} />
        <ellipse cx={-18} cy={-22} rx={12} ry={18} fill="#FFFFFF" opacity={0.5} />
      </g>
    ))}
    {/* serpentina */}
    <path d="M-200,40 Q200,120 600,60 T1400,70 T2200,60 T3000,80" fill="none" stroke="#F2C14E" strokeWidth={10} strokeDasharray="30 18" />
  </g>
);

const Piso: React.FC = () => {
  const y0 = FIRMA.floorY, H = FIRMA.horizonte, VX = FIRMA.fugaX, yb = 2900;
  const fiadas: number[] = [];
  for (let k = 1; k < 12; k++) { const y = H + (y0 - H) * Math.pow(1.34, k); if (y > yb) break; fiadas.push(y); }
  return (
    <g>
      <rect x={-1200} y={y0} width={FIRMA.width + 2400} height={yb - y0} fill="#C9C3B5" stroke={K} strokeWidth={O} />
      {Array.from({length: 27}).map((_, i) => {
        const x0 = VX + (i - 13) * 220, xb = VX + ((x0 - VX) * (yb - H)) / (y0 - H);
        return <path key={i} d={`M${x0},${y0} L${xb},${yb}`} stroke="#B3AC9C" strokeWidth={4} />;
      })}
      {fiadas.map((y) => <path key={y} d={`M-1200,${y} L${FIRMA.width + 1200},${y}`} stroke="#B3AC9C" strokeWidth={4} />)}
      <ellipse cx={2600} cy={y0 + 200} rx={600} ry={80} fill="#FFD9A0" opacity={0.25} />
    </g>
  );
};

const MesaSalgados: React.FC = () => (
  <g transform={`translate(${FIRMA.mesa.x},0)`}>
    <ellipse cx={60} cy={FIRMA.floorY + 14} rx={560} ry={26} fill={SOMBRA} opacity={0.16} />
    <rect x={-500} y={1080} width={1000} height={44} rx={8} fill="#FFFFFF" stroke={K} strokeWidth={O} />
    <path d="M-500,1124 L-480,1260 L480,1260 L500,1124 Z" fill="#E63946" stroke={K} strokeWidth={O - 1} />
    {Array.from({length: 10}).map((_, i) => <path key={i} d={`M${-470 + i * 100},1124 l50,40 l50,-40`} fill="none" stroke="#FFFFFF" strokeWidth={5} />)}
    <path d="M-440,1260 L-450,1380 M440,1260 L450,1380" stroke={K} strokeWidth={O + 4} />
    {/* bandejas de salgadinhos, bolo e refrigerante genérico */}
    {[-330, -110].map((x, k) => (
      <g key={x}>
        <ellipse cx={x} cy={1078} rx={110} ry={26} fill="#E9E9E9" stroke={K} strokeWidth={4} />
        {Array.from({length: 7}).map((_, i) => <circle key={i} cx={x - 70 + i * 23} cy={1064 - (i % 2) * 10} r={14} fill={k ? '#E9B872' : '#D98C4A'} stroke={K} strokeWidth={3} />)}
      </g>
    ))}
    <g transform="translate(130,1080)">
      <rect x={-90} y={-90} width={180} height={90} rx={10} fill="#F6E2C0" stroke={K} strokeWidth={5} />
      <path d="M-90,-60 Q-60,-40 -30,-60 T30,-60 T90,-60" fill="none" stroke="#E78FB3" strokeWidth={10} />
      <rect x={-8} y={-130} width={16} height={40} fill="#3A86FF" stroke={K} strokeWidth={3} />
      <path d="M0,-150 q8,10 0,20 q-8,-10 0,-20" fill="#F2C14E" />
    </g>
    {[320, 380].map((x, i) => (
      <g key={x}>
        <rect x={x - 22} y={950} width={44} height={130} rx={12} fill={i ? '#2E8B57' : '#5C2E1E'} stroke={K} strokeWidth={4} opacity={0.92} />
        <rect x={x - 26} y={940} width={52} height={18} rx={4} fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
      </g>
    ))}
    {[440, 470].map((x) => <rect key={x} x={x - 14} y={1040} width={26} height={40} rx={4} fill="#FFFFFF" stroke={K} strokeWidth={3} />)}
  </g>
);

const Bebedouro: React.FC = () => (
  <g transform="translate(-380,0)">
    <ellipse cx={30} cy={FIRMA.floorY + 10} rx={130} ry={16} fill={SOMBRA} opacity={0.16} />
    <rect x={-90} y={1020} width={180} height={360} rx={14} fill="#F2F2F2" stroke={K} strokeWidth={O} />
    <path d="M-70,830 Q-80,1010 0,1020 Q80,1010 70,830 Q70,800 0,800 Q-70,800 -70,830 Z" fill="#BFE6FA" stroke={K} strokeWidth={O - 1} opacity={0.95} />
    <path d="M-40,850 L-40,990" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />
    <rect x={-50} y={1080} width={100} height={60} rx={6} fill="#D9D9D9" stroke={K} strokeWidth={4} />
    <circle cx={-20} cy={1110} r={10} fill="#3A86FF" stroke={K} strokeWidth={3} />
    <circle cx={20} cy={1110} r={10} fill={PALETTE.vermelho} stroke={K} strokeWidth={3} />
  </g>
);

const Cadeira: React.FC<{x: number; s?: number; cor?: string}> = ({x, s = 1, cor = '#2B3A67'}) => (
  <g transform={`translate(${x},${FIRMA.floorY}) scale(${s})`}>
    <ellipse cx={20} cy={8} rx={120} ry={14} fill={SOMBRA} opacity={0.16} />
    <rect x={-80} y={-420} width={160} height={200} rx={24} fill={cor} stroke={K} strokeWidth={O} />
    <rect x={-100} y={-230} width={200} height={50} rx={14} fill={cor} stroke={K} strokeWidth={O} />
    <path d="M0,-180 L0,-60 M-90,-10 L0,-60 L90,-10" stroke={K} strokeWidth={14} strokeLinecap="round" fill="none" />
    {[-90, 0, 90].map((cx) => <circle key={cx} cx={cx} cy={-4} r={12} fill="#444" stroke={K} strokeWidth={3} />)}
  </g>
);

const Planta: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={30} cy={50} rx={130} ry={18} fill={SOMBRA} opacity={0.18} />
    {[-70, -35, 0, 35, 70].map((a, i) => (
      <g key={i} transform={`rotate(${a + Math.sin(t * 1.1 + i) * 2})`}>
        <path d="M0,-60 Q-60,-220 0,-360 Q60,-220 0,-60 Z" fill={i % 2 ? '#3E9A52' : '#2E8B57'} stroke={K} strokeWidth={6} />
      </g>
    ))}
    <path d="M-90,-60 L90,-60 L70,50 L-70,50 Z" fill="#F2F2F2" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <path d="M30,-60 L90,-60 L70,50 L20,50 Z" fill={SOMBRA} opacity={0.12} />
  </g>
);

export const firmaLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'fc-01-parede', parallax: 0.85, node: (
        <g>
          <clipPath id="fc-vidro"><rect x={2000} y={380} width={1200} height={480} /></clipPath>
          <g clipPath="url(#fc-vidro)"><Cidade /></g>
          <mask id="fc-mask"><rect x={-2000} y={-2000} width={8000} height={6000} fill="white" /><rect x={2000} y={380} width={1200} height={480} fill="black" /></mask>
          <g mask="url(#fc-mask)"><Parede t={t} /></g>
          <rect x={2000} y={380} width={1200} height={480} fill="#BFE3F2" opacity={0.15} />
        </g>
      )},
      {id: 'fc-02-area', parallax: 1, node: (
        <g>
          <Piso />
          {/* luz da janela no chão */}
          <path d={`M2000,${FIRMA.floorY} L3200,${FIRMA.floorY} L3500,${FIRMA.floorY + 360} L1800,${FIRMA.floorY + 360} Z`} fill="#FFD9A0" opacity={0.18} />
          <Bebedouro />
          <Cadeira x={2350} s={0.9} />
          <Cadeira x={2780} s={0.9} cor="#7A3F2B" />
          <MesaSalgados />
        </g>
      )},
    ],
    foreground: [
      {id: 'fc-08-frente', parallax: 1.15, node: <Planta x={3350} y={2020} s={1.2} t={t} />},
      {id: 'fc-09-tom', parallax: 1, node: <rect x={-1200} y={-800} width={FIRMA.width + 2400} height={3800} fill="#FFD58A" opacity={0.06} />},
    ],
  };
};
