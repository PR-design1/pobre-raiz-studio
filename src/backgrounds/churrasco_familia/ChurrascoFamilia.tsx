// churrasco_familia v2 (D17 · CAUSOS003, pedido do criador: "melhore esse cenário"): quintal de casa de bairro num
// domingo de dezembro, organizado em planos:
//  fundo   → céu de fim de manhã (faixa estreita), telhados vizinhos, pé de manga por trás do muro;
//  muro    → muro chapiscado e portão de ferro; à esquerda, a casa (janela basculante, porta,
//            área de serviço com tanque e varal);
//  área    → ÁREA DE CHURRASCO COBERTA (telha colonial, vigas e pilares de madeira, pisca-pisca na viga): churrasqueira
//            de tijolo com chaminé, bancada de azulejo com pia, tábua de carne e pratos;
//  chão    → piso vermelho de quintal (vermelhão) com rejunte em perspectiva, vasos de planta;
//  centro  → mesa com toalha xadrez farta (travessa de carne, farofa, vinagrete, pão de alho, garrafa de refrigerante
//            genérica, copos), cadeiras de plástico, isopor com gelo e latinhas genéricas, caixa de som;
//  vida    → vira-lata caramelo deitado abanando o rabo, fumaça da churrasqueira, roupas e luzes balançando.
// Tudo genérico, sem marcas.
import React from 'react';
import {OUTLINE, PALETTE} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const CHURRASCO = {
  width: 3400,
  height: 1920,
  floorY: 1380,
  characterY: 1700,
  churrasqueira: {x: 2780},
  mesa: {x: 1650},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;

const Fundo: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="chu-ceu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6DBDEB" />
        <stop offset="1" stopColor="#CFEAF8" />
      </linearGradient>
    </defs>
    <rect x={-700} y={-600} width={CHURRASCO.width + 1400} height={CHURRASCO.floorY + 600} fill="url(#chu-ceu)" />
    {[[200, 120], [1500, 60]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x + ((t * 10 + i * 200) % 300) - 150},${y})`}>
        <path d="M-120,30 Q-120,-20 -60,-20 Q-40,-70 20,-60 Q70,-90 110,-40 Q160,-40 160,10 Q160,40 120,40 L-90,40 Q-120,40 -120,30 Z" fill="#FFFFFF" stroke={K} strokeWidth={O - 2} />
      </g>
    ))}
    {/* telhados vizinhos */}
    {[[350, 600, '#F2C9A0'], [820, 640, '#E9D7B8'], [1900, 610, '#F6DDB4']].map(([x, y, c], i) => (
      <g key={i}>
        <rect x={x as number} y={y as number} width={420} height={400} fill={c as string} stroke={K} strokeWidth={O - 1} />
        <path d={`M${(x as number) - 40},${y} L${(x as number) + 210},${(y as number) - 150} L${(x as number) + 460},${y} Z`} fill="#C0583B" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
        <rect x={(x as number) + 150} y={(y as number) + 90} width={110} height={90} fill="#BFE3F2" stroke={K} strokeWidth={4} />
        <path d={`M${(x as number) + 300},${(y as number) - 80} l0,-90 M${(x as number) + 270},${(y as number) - 150} l60,0`} stroke={K} strokeWidth={4} />
      </g>
    ))}
    {/* caixa d'água azul num telhado */}
    <g transform="translate(2050,470)">
      <path d="M-70,0 L70,0 L60,80 L-60,80 Z" fill="#3A86FF" stroke={K} strokeWidth={O - 2} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={72} ry={16} fill="#5C9DFF" stroke={K} strokeWidth={O - 2} />
    </g>
    {/* pé de manga por trás do muro */}
    <g transform="translate(1250,0)">
      <path d="M-30,1000 Q-40,820 -10,700 L30,700 Q50,820 40,1000 Z" fill="#7A4E2D" stroke={K} strokeWidth={O - 1} />
      {[[-220, 560, 170], [0, 470, 200], [210, 560, 170], [-110, 660, 150], [120, 660, 150]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#3E9A52' : '#2E8B57'} stroke={K} strokeWidth={O - 1} />
      ))}
      {[[-140, 600], [60, 520], [170, 640], [-40, 690]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y + Math.sin(t * 2 + i) * 2} rx={18} ry={24} fill="#F4A261" stroke={K} strokeWidth={3} />
      ))}
    </g>
  </g>
);

const Muro: React.FC = () => (
  <g>
    <rect x={-700} y={860} width={CHURRASCO.width + 1400} height={CHURRASCO.floorY - 860} fill="#E9DCC2" stroke={K} strokeWidth={O} />
    {Array.from({length: 200}).map((_, i) => (
      <circle key={i} cx={-650 + ((i * 197) % (CHURRASCO.width + 1300))} cy={890 + ((i * 89) % 470)} r={2.5 + (i % 3)} fill="#CDBFA3" />
    ))}
    <rect x={-700} y={840} width={CHURRASCO.width + 1400} height={30} fill="#D3C4A6" stroke={K} strokeWidth={O - 1} />
    {/* portão de ferro */}
    <g transform="translate(1000,0)">
      <rect x={-10} y={880} width={360} height={500} fill="#2F4858" opacity={0.15} />
      <rect x={-10} y={880} width={360} height={500} fill="none" stroke="#2F4858" strokeWidth={10} />
      {Array.from({length: 10}).map((_, i) => <path key={i} d={`M${20 + i * 34},890 L${20 + i * 34},1375`} stroke="#2F4858" strokeWidth={7} />)}
      <path d="M-10,1000 L350,1000 M-10,1260 L350,1260" stroke="#2F4858" strokeWidth={8} />
    </g>
    {/* casa à esquerda: parede, janela basculante, porta, área de serviço com tanque */}
    <rect x={-700} y={260} width={1100} height={CHURRASCO.floorY - 260} fill="#F6E7C1" stroke={K} strokeWidth={O} />
    <path d="M-760,280 L-150,0 L460,280 Z" fill="#C0583B" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${-700 + i * 150},${280 - (i < 4 ? i : 7 - i) * 0} q75,-22 150,0`} fill="none" stroke="#9E3F28" strokeWidth={4} opacity={0} />)}
    <g transform="translate(-480,500)">
      <rect x={0} y={0} width={340} height={260} rx={6} fill="#D6ECF5" stroke={K} strokeWidth={O} />
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={10} y={10 + i * 62} width={320} height={52} fill="#BFE3F2" stroke={K} strokeWidth={3} transform={`skewY(${i % 2 ? -2 : 2})`} /></g>)}
      <rect x={-14} y={258} width={368} height={20} fill="#E6D7B5" stroke={K} strokeWidth={4} />
    </g>
    <rect x={50} y={700} width={240} height={CHURRASCO.floorY - 700} rx={6} fill="#A0673A" stroke={K} strokeWidth={O} />
    <rect x={80} y={740} width={180} height={150} fill="#8E5A30" stroke={K} strokeWidth={3} />
    <circle cx={260} cy={1060} r={10} fill="#F2C14E" stroke={K} strokeWidth={3} />
    {/* tanque de lavar roupa */}
    <g transform="translate(-300,1080)">
      <rect x={-120} y={0} width={240} height={110} rx={10} fill="#D9D9D9" stroke={K} strokeWidth={O - 1} />
      <path d="M-100,20 L100,20 M-100,40 L100,40 M-100,60 L100,60" stroke="#B8B8B8" strokeWidth={4} />
      <rect x={-80} y={110} width={30} height={190} fill="#CFCFCF" stroke={K} strokeWidth={4} />
      <rect x={50} y={110} width={30} height={190} fill="#CFCFCF" stroke={K} strokeWidth={4} />
      <path d="M60,0 L60,-50 L20,-50" fill="none" stroke="#9E9E9E" strokeWidth={8} strokeLinecap="round" />
    </g>
  </g>
);

const Varal: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M400,560 L860,560" stroke={K} strokeWidth={3} />
    <path d="M860,520 L860,1380" stroke="#7B5A3A" strokeWidth={14} />
    {[[460, '#3A86FF', 'c'], [560, '#F2C14E', 't'], [660, '#E63946', 'c'], [770, '#FFFFFF', 't']].map(([x, cor, tipo], i) => {
      const sw = Math.sin(t * 2 + i) * 4;
      return (
        <g key={i} transform={`translate(${x},${566}) rotate(${sw})`}>
          {tipo === 'c'
            ? <path d="M-44,0 L44,0 L66,28 L48,42 L40,32 L40,110 L-40,110 L-40,32 L-48,42 L-66,28 Z" fill={cor as string} stroke={K} strokeWidth={4} strokeLinejoin="round" />
            : <rect x={-40} y={0} width={80} height={130} rx={6} fill={cor as string} stroke={K} strokeWidth={4} />}
          <rect x={-26} y={-10} width={9} height={18} fill="#2E8B57" stroke={K} strokeWidth={2} />
          <rect x={17} y={-10} width={9} height={18} fill="#2E8B57" stroke={K} strokeWidth={2} />
        </g>
      );
    })}
  </g>
);

/** Cobertura da área de churrasco: telha colonial na frente, vigas e pilares de madeira, pisca-pisca na viga. */
const Cobertura: React.FC<{t: number}> = ({t}) => {
  const x0 = 1380, x1 = 3800, y = 300;
  const cores = ['#E63946', '#F2C14E', '#2E8B57', '#3A86FF'];
  return (
    <g>
      {/* forro (madeira) visto por baixo */}
      <path d={`M${x0},${y} L${x1},${y} L${x1},${y + 150} L${x0},${y + 150} Z`} fill="#B98552" stroke={K} strokeWidth={O} />
      {Array.from({length: 18}).map((_, i) => <path key={i} d={`M${x0 + i * 140},${y + 10} L${x0 + i * 140 + 30},${y + 146}`} stroke="#8E6136" strokeWidth={5} />)}
      {/* telhas coloniais na beirada */}
      <path d={`M${x0 - 60},${y - 120} L${x1 + 60},${y - 120} L${x1 + 60},${y + 10} L${x0 - 60},${y + 10} Z`} fill="#C0583B" stroke={K} strokeWidth={O} />
      {Array.from({length: 26}).map((_, i) => (
        <path key={i} d={`M${x0 - 60 + i * 96},${y + 10} q48,40 96,0`} fill="#A94A31" stroke={K} strokeWidth={4} />
      ))}
      {Array.from({length: 26}).map((_, i) => <path key={i} d={`M${x0 - 12 + i * 96},${y - 118} L${x0 - 12 + i * 96},${y + 8}`} stroke="#9E3F28" strokeWidth={4} />)}
      {/* viga e pilares */}
      <rect x={x0 - 40} y={y + 150} width={x1 - x0 + 80} height={46} fill="#8E6136" stroke={K} strokeWidth={O} />
      {[x0, 3420].map((px) => (
        <g key={px}>
          <rect x={px - 26} y={y + 196} width={52} height={CHURRASCO.floorY - y - 196} fill="#9C6B3E" stroke={K} strokeWidth={O} />
          <path d={`M${px - 10},${y + 230} L${px - 10},${CHURRASCO.floorY - 30}`} stroke="#B98552" strokeWidth={6} />
          <path d={`M${px - 26},${y + 196} L${px - 110},${y + 150} M${px + 26},${y + 196} L${px + 110},${y + 150}`} stroke="#8E6136" strokeWidth={18} strokeLinecap="round" />
        </g>
      ))}
      {/* pisca-pisca pendurado na viga */}
      <path d={`M${x0},${y + 200} Q${(x0 + 2400) / 2},${y + 300} 2400,${y + 200} Q2900,${y + 300} 3420,${y + 200}`} fill="none" stroke={K} strokeWidth={4} />
      {Array.from({length: 24}).map((_, i) => {
        const u = i / 23, x = x0 + u * (3420 - x0);
        const seg = x < 2400 ? (x - x0) / (2400 - x0) : (x - 2400) / (3420 - 2400);
        const yy = y + 200 + Math.sin(seg * Math.PI) * 50;
        const on = Math.floor(t * 3 + i) % 3 !== 0;
        return <ellipse key={i} cx={x} cy={yy + 16} rx={10} ry={15} fill={cores[i % 4]} stroke={K} strokeWidth={3} opacity={on ? 1 : 0.35} />;
      })}
    </g>
  );
};

export const Churrasqueira: React.FC<{t: number; x?: number}> = ({t, x = CHURRASCO.churrasqueira.x}) => (
  <g transform={`translate(${x},0)`}>
    {/* fumaça (sai por cima do telhado) */}
    {Array.from({length: 6}).map((_, i) => {
      const k = (t * 0.35 + i / 6) % 1;
      return <circle key={i} cx={Math.sin(k * 6 + i) * 30 + k * 60} cy={120 - k * 380} r={30 + k * 50} fill="#FFFFFF" opacity={(1 - k) * 0.55} />;
    })}
    <rect x={-60} y={130} width={120} height={500} fill="#B5562F" stroke={K} strokeWidth={O} />
    {Array.from({length: 7}).map((_, r) => <path key={r} d={`M-60,${170 + r * 66} L60,${170 + r * 66}`} stroke="#9E4A2A" strokeWidth={3} />)}
    <path d="M-80,130 L80,130 L80,110 L-80,110 Z" fill="#9E4A2A" stroke={K} strokeWidth={O - 2} />
    <path d="M-230,630 L230,630 L270,760 L-270,760 Z" fill="#C8694A" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <rect x={-310} y={760} width={620} height={CHURRASCO.floorY - 760} fill="#C8694A" stroke={K} strokeWidth={O} />
    <clipPath id="chu-tijolos"><rect x={-306} y={764} width={612} height={CHURRASCO.floorY - 768} /></clipPath>
    <g clipPath="url(#chu-tijolos)">
      {Array.from({length: 9}).map((_, r) => Array.from({length: 8}).map((__, c) => (
        <rect key={`${r}${c}`} x={-349 + c * 98 + (r % 2) * 49} y={770 + r * 66} width={90} height={58} rx={4} fill="none" stroke="#9E4A2A" strokeWidth={3} />
      )))}
    </g>
    <rect x={-250} y={790} width={500} height={200} rx={10} fill="#2B1B16" stroke={K} strokeWidth={O} />
    {Array.from({length: 9}).map((_, i) => <circle key={i} cx={-210 + i * 52} cy={960} r={14 + (i % 3) * 3} fill={Math.floor(t * 4 + i) % 2 ? '#FF7A1A' : '#E63946'} opacity={0.9} />)}
    <path d="M-240,880 L240,880" stroke="#9A9A9A" strokeWidth={8} />
    {[-150, -30, 90].map((sx) => (
      <g key={sx} transform={`translate(${sx},868)`}>
        <path d="M-80,0 L120,0" stroke="#BDBDBD" strokeWidth={6} />
        {[-50, -10, 30, 70].map((px) => <rect key={px} x={px} y={-14} width={30} height={26} rx={10} fill="#8E3B2A" stroke={K} strokeWidth={3} />)}
      </g>
    ))}
    {/* lenha embaixo */}
    <rect x={-250} y={1080} width={500} height={240} rx={8} fill="#3B2A20" stroke={K} strokeWidth={O - 1} />
    {[[-180, 1270], [-60, 1280], [60, 1270], [-120, 1230], [10, 1230]].map(([lx, ly], i) => <rect key={i} x={lx} y={ly} width={120} height={36} rx={16} fill="#8B5A2B" stroke={K} strokeWidth={3} />)}
  </g>
);

const Bancada: React.FC = () => (
  <g>
    {/* bancada de azulejo à esquerda da churrasqueira, com pia, tábua de carne, faca e pratos */}
    <rect x={2120} y={960} width={340} height={CHURRASCO.floorY - 960} fill="#F4F1E8" stroke={K} strokeWidth={O} />
    {Array.from({length: 6}).map((_, r) => Array.from({length: 5}).map((__, c) => (
      <rect key={`${r}${c}`} x={2124 + c * 67} y={980 + r * 66} width={63} height={62} fill={(r + c) % 2 ? '#DDEFF4' : '#F4F1E8'} stroke="#BFCFD3" strokeWidth={2} />
    )))}
    <rect x={2100} y={930} width={380} height={40} fill="#9E9E9E" stroke={K} strokeWidth={O - 1} />
    <rect x={2140} y={936} width={140} height={22} rx={6} fill="#C9C9C9" stroke={K} strokeWidth={3} />
    <path d="M2210,936 L2210,880 L2250,880" fill="none" stroke="#BDBDBD" strokeWidth={8} strokeLinecap="round" />
    <rect x={2300} y={900} width={150} height={32} rx={6} fill="#C8925A" stroke={K} strokeWidth={4} />
    <path d="M2320,906 l60,0 l20,10 l-80,0 Z" fill="#D9D9D9" stroke={K} strokeWidth={3} />
    <rect x={2395} y={894} width={60} height={14} rx={6} fill="#8E3B2A" stroke={K} strokeWidth={3} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={2190} cy={924 - i * 8} rx={50} ry={10} fill="#FFFFFF" stroke={K} strokeWidth={3} />)}
  </g>
);

const Piso: React.FC = () => {
  const y0 = CHURRASCO.floorY;
  return (
    <g>
      <rect x={-700} y={y0} width={CHURRASCO.width + 1400} height={CHURRASCO.height - y0 + 900} fill="#B9503A" stroke={K} strokeWidth={O} />
      {Array.from({length: 26}).map((_, i) => <path key={i} d={`M${-700 + i * 190},${y0} L${-1500 + i * 300},${CHURRASCO.height + 800}`} stroke="#9C3F2C" strokeWidth={4} />)}
      {[90, 210, 360, 560, 820].map((dy) => <path key={dy} d={`M-700,${y0 + dy} L${CHURRASCO.width + 700},${y0 + dy}`} stroke="#9C3F2C" strokeWidth={4} />)}
      {/* brilho de piso encerado */}
      <path d={`M-700,${y0 + 40} L${CHURRASCO.width + 700},${y0 + 40}`} stroke="#D46A52" strokeWidth={10} opacity={0.5} />
      {/* canteiro de grama encostado no muro (esquerda da área) */}
      <rect x={430} y={y0} width={900} height={60} fill="#58B368" stroke={K} strokeWidth={O - 1} />
      {Array.from({length: 22}).map((_, i) => <path key={i} d={`M${440 + i * 40},${y0 + 6} l8,-26 l8,26`} fill="#3E9A52" stroke={K} strokeWidth={2} />)}
    </g>
  );
};

const Vaso: React.FC<{x: number; s?: number; tipo?: 'espada' | 'samambaia'}> = ({x, s = 1, tipo = 'espada'}) => (
  <g transform={`translate(${x},${CHURRASCO.floorY + 30}) scale(${s})`}>
    {tipo === 'espada'
      ? [-30, -12, 6, 24].map((dx, i) => <path key={i} d={`M${dx},-60 Q${dx - 10 + i * 6},-200 ${dx + (i - 1.5) * 18},-250 Q${dx + 20},-170 ${dx + 16},-60 Z`} fill={i % 2 ? '#3E9A52' : '#2E8B57'} stroke={K} strokeWidth={4} />)
      : Array.from({length: 9}).map((_, i) => <path key={i} d={`M0,-60 Q${(i - 4) * 30},-170 ${(i - 4) * 46},-${120 + (i % 3) * 20}`} fill="none" stroke="#3E9A52" strokeWidth={14} strokeLinecap="round" />)}
    <path d="M-60,-60 L60,-60 L46,40 L-46,40 Z" fill="#C0583B" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
    <rect x={-66} y={-70} width={132} height={20} rx={4} fill="#A94A31" stroke={K} strokeWidth={4} />
  </g>
);

export const MesaPlastico: React.FC<{x?: number}> = ({x = CHURRASCO.mesa.x}) => (
  <g transform={`translate(${x},0)`}>
    {/* cadeiras de plástico atrás */}
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 250},0)`}>
        <path d="M-80,1040 Q0,990 80,1040 L80,1210 L-80,1210 Z" fill="#F7F7F4" stroke={K} strokeWidth={O - 1} strokeLinejoin="round" />
        {[-40, 0, 40].map((sx) => <path key={sx} d={`M${sx},1050 L${sx},1150`} stroke="#DADAD4" strokeWidth={6} />)}
      </g>
    ))}
    {/* mesa com toalha xadrez */}
    <path d="M-360,1150 L360,1150 L380,1290 L-380,1290 Z" fill="#FFFFFF" stroke={K} strokeWidth={O} strokeLinejoin="round" />
    <clipPath id="chu-toalha"><path d="M-360,1150 L360,1150 L380,1290 L-380,1290 Z" /></clipPath>
    <g clipPath="url(#chu-toalha)">
      {Array.from({length: 16}).map((_, i) => <rect key={`v${i}`} x={-400 + i * 52} y={1140} width={26} height={160} fill="#E63946" opacity={0.55} />)}
      {Array.from({length: 4}).map((_, i) => <rect key={`h${i}`} x={-400} y={1150 + i * 40} width={800} height={20} fill="#E63946" opacity={0.55} />)}
    </g>
    <path d="M-380,1290 L-370,1330 L370,1330 L380,1290" fill="#FFFFFF" stroke={K} strokeWidth={O - 2} />
    <path d="M-330,1330 L-340,1390 M330,1330 L340,1390" stroke={K} strokeWidth={O + 2} />
    {/* comida */}
    <ellipse cx={-10} cy={1160} rx={120} ry={30} fill="#FFFFFF" stroke={K} strokeWidth={4} />
    {[-70, -30, 10, 50].map((cx, i) => <ellipse key={i} cx={cx} cy={1150 + (i % 2) * 6} rx={26} ry={14} fill="#8E3B2A" stroke={K} strokeWidth={3} />)}
    <ellipse cx={-220} cy={1170} rx={60} ry={18} fill="#E9C46A" stroke={K} strokeWidth={4} />
    <ellipse cx={180} cy={1172} rx={56} ry={17} fill="#E76F51" stroke={K} strokeWidth={4} />
    {[150, 170, 190].map((cx) => <circle key={cx} cx={cx} cy={1166} r={5} fill="#2E8B57" />)}
    <rect x={250} y={1150} width={90} height={26} rx={10} fill="#E9B872" stroke={K} strokeWidth={3} />
    <rect x={-330} y={1060} width={40} height={110} rx={10} fill="#5C2E1E" stroke={K} strokeWidth={4} opacity={0.9} />
    <rect x={-334} y={1050} width={48} height={20} rx={4} fill="#E63946" stroke={K} strokeWidth={3} />
    {[-270, -240, 290].map((cx) => <rect key={cx} x={cx} y={1124} width={26} height={40} rx={4} fill="#FFFFFF" stroke={K} strokeWidth={3} opacity={0.95} />)}
  </g>
);

const Isopor: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(2300,0)">
    <rect x={-120} y={1220} width={240} height={150} rx={10} fill="#FFFFFF" stroke={K} strokeWidth={O - 1} />
    {[-70, -30, 10, 50].map((x, i) => <rect key={i} x={x} y={1188} width={30} height={50} rx={6} fill={['#E63946', '#2E8B57', '#3A86FF', '#F2C14E'][i]} stroke={K} strokeWidth={3} />)}
    {Array.from({length: 6}).map((_, i) => <rect key={i} x={-100 + i * 36} y={1218} width={26} height={20} rx={4} fill="#DFF3FB" stroke={K} strokeWidth={2} />)}
    <rect x={-130} y={1236} width={260} height={18} rx={6} fill="#EDEDED" stroke={K} strokeWidth={3} opacity={0} />
    {/* caixa de som genérica no banquinho ao lado */}
    <g transform="translate(250,0)">
      <rect x={-60} y={1240} width={120} height={140} fill="#7B5A3A" stroke={K} strokeWidth={4} />
      <rect x={-70} y={1150} width={140} height={100} rx={14} fill="#2B2B2E" stroke={K} strokeWidth={4} />
      <circle cx={-30} cy={1200} r={26 + Math.sin(t * 12) * 2} fill="#555" stroke={K} strokeWidth={3} />
      <circle cx={34} cy={1200} r={20 + Math.sin(t * 12 + 1) * 2} fill="#555" stroke={K} strokeWidth={3} />
      {[0, 1].map((k) => {
        const u = (t * 0.9 + k / 2) % 1;
        return <text key={k} x={60 + u * 50} y={1150 - u * 120} fontSize={40} opacity={1 - u}>♪</text>;
      })}
    </g>
  </g>
);

/** Vira-lata caramelo deitado, abanando o rabo. */
export const Caramelo: React.FC<{t: number; x?: number; y?: number}> = ({t, x = 2330, y = CHURRASCO.floorY + 560}) => {
  const rabo = Math.sin(t * 9) * 22;
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx={0} cy={60} rx={160} ry={18} fill={K} opacity={0.12} />
      <g transform={`translate(120,10) rotate(${-30 + rabo})`}>
        <path d="M0,0 Q40,-50 90,-40" fill="none" stroke={K} strokeWidth={30} strokeLinecap="round" />
        <path d="M0,0 Q40,-50 90,-40" fill="none" stroke="#D9933D" strokeWidth={20} strokeLinecap="round" />
      </g>
      <path d="M-120,50 Q-130,-30 -20,-40 Q110,-50 130,20 Q140,58 100,58 L-100,58 Q-120,58 -120,50 Z" fill="#D9933D" stroke={K} strokeWidth={O} />
      <path d="M-40,58 Q-30,10 40,10 Q90,14 100,58" fill="#F2C98A" stroke="none" opacity={0.7} />
      <g transform="translate(-140,-20)">
        <ellipse cx={0} cy={0} rx={70} ry={56} fill="#D9933D" stroke={K} strokeWidth={O} />
        <path d="M-40,-36 Q-70,-90 -20,-60 Z M30,-40 Q60,-90 50,-30 Z" fill="#B87A2E" stroke={K} strokeWidth={4} />
        <ellipse cx={-48} cy={18} rx={34} ry={26} fill="#F2C98A" stroke={K} strokeWidth={4} />
        <ellipse cx={-70} cy={8} rx={12} ry={9} fill={K} />
        <path d="M-30,-12 Q-20,-20 -10,-12 M10,-14 Q20,-22 30,-14" fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" />
      </g>
      <ellipse cx={-90} cy={56} rx={34} ry={14} fill="#D9933D" stroke={K} strokeWidth={4} />
    </g>
  );
};

export const churrascoLayers = (p: {t?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0;
  return {
    background: [
      {id: 'chu-01-fundo', parallax: 0.7, node: <Fundo t={t} />},
      {id: 'chu-02-muro', parallax: 0.88, node: <g><Muro /><Varal t={t} /></g>},
      {id: 'chu-03-area', parallax: 1, node: (
        <g>
          <Piso />
          <Bancada />
          <Churrasqueira t={t} />
          <Cobertura t={t} />
          <Vaso x={560} tipo="espada" />
          <Vaso x={3560} s={1.1} tipo="samambaia" />
          <MesaPlastico />
          <Isopor t={t} />
          {/* sombra do telhado no piso */}
          <path d={`M1380,${CHURRASCO.floorY} L3800,${CHURRASCO.floorY} L3900,${CHURRASCO.floorY + 170} L1300,${CHURRASCO.floorY + 170} Z`} fill={K} opacity={0.08} />
          {/* tigela de água do cachorro */}
          <g transform={`translate(2090,${CHURRASCO.floorY + 600})`}>
            <ellipse cx={0} cy={10} rx={70} ry={22} fill="#3A86FF" stroke={K} strokeWidth={5} />
            <ellipse cx={0} cy={2} rx={56} ry={13} fill="#BFE3F2" stroke={K} strokeWidth={3} />
          </g>
          {/* chinelos largados no chão */}
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${1120 + i * 70},${CHURRASCO.floorY + 520}) rotate(${i ? 18 : -8})`}>
              <ellipse cx={0} cy={0} rx={30} ry={70} fill="#FFFFFF" stroke={K} strokeWidth={5} />
              <ellipse cx={0} cy={0} rx={22} ry={60} fill="#3A86FF" />
              <path d="M-18,-30 L0,-10 L18,-30" fill="none" stroke="#3A86FF" strokeWidth={8} strokeLinecap="round" />
            </g>
          ))}
          <Caramelo t={t} />
        </g>
      )},
    ],
    foreground: [{id: 'chu-07-sol', parallax: 1, node: <rect x={-700} y={-600} width={CHURRASCO.width + 1400} height={3200} fill="#FFE9A8" opacity={0.06} />}],
  };
};
