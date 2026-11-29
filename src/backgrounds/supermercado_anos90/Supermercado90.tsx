// supermercado_anos90 (D17 · HISTORIA01): mercado de bairro do começo dos anos 90, desenhado com cuidado de época.
// Azulejo branco com faixa verde, luminárias de tubo fluorescente, placas de seção penduradas por correntes, gôndolas
// de metal com produtos da época (óleo em LATA, leite em SAQUINHO, arroz e feijão em pacote, sabão em barra, café em
// pacote a vácuo, macarrão), etiquetas de papel na borda das prateleiras, piso de granilite e o caixa com a máquina
// registradora mecânica. Tudo genérico, sem marcas. Preços na tela são ILUSTRATIVOS (cruzeiros reais, 1993).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

// Planta (esquerda → direita): entrada · mercearia · limpeza · ilha de promoção · laticínios (refrigerador) ·
// hortifrúti · caixa. As placas de seção ficam penduradas exatamente sobre cada setor.
export const SUPER90 = {
  width: 4600,
  height: 1920,
  floorY: 1400,
  characterY: 1700,
  entrada: {x: -60},
  gondolas: [700, 1550],
  ilha: {x: 2020},
  refrigerador: {x: 2600},
  horti: {x: 3300},
  caixa: {x: 4050},
  janela: {x: 4350},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
export type Hora = 'manha' | 'tarde';

// ---------------- produtos (todos genéricos) ----------------
export const PacoteArroz: React.FC<{w?: number}> = ({w = 70}) => (
  <g>
    <path d={`M${-w / 2},0 L${-w / 2 + 4},${-w * 1.25} Q0,${-w * 1.36} ${w / 2 - 4},${-w * 1.25} L${w / 2},0 Z`} fill="#F7F5EE" stroke={K} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-w / 2 + 2} y={-w * 0.8} width={w - 4} height={w * 0.3} fill="#D62828" />
    <text y={-w * 0.58} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.2} fill={PALETTE.branco}>ARROZ</text>
    <text y={-w * 0.25} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={w * 0.16} fill="#6B7A8C">5 kg</text>
  </g>
);
export const PacoteFeijao: React.FC<{w?: number}> = ({w = 56}) => (
  <g>
    <path d={`M${-w / 2},0 L${-w / 2 + 3},${-w * 1.2} L${w / 2 - 3},${-w * 1.2} L${w / 2},0 Z`} fill="#E8D9C2" stroke={K} strokeWidth={3} strokeLinejoin="round" opacity={0.95} />
    {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-w * 0.3 + ((i * 37) % 10) * w * 0.065} cy={-w * 0.15 - ((i * 13) % 7) * w * 0.07} rx={w * 0.06} ry={w * 0.04} fill="#5A2E1A" />)}
    <rect x={-w / 2 + 3} y={-w * 1.2} width={w - 6} height={w * 0.28} fill="#2A9D8F" />
    <text y={-w * 1.0} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.18} fill={PALETTE.branco}>FEIJÃO</text>
  </g>
);
export const LataOleo: React.FC<{w?: number}> = ({w = 46}) => (
  <g>
    <rect x={-w / 2} y={-w * 1.6} width={w} height={w * 1.6} rx={4} fill="#E9C46A" stroke={K} strokeWidth={3} />
    <ellipse cx={0} cy={-w * 1.6} rx={w / 2} ry={w * 0.12} fill="#C9CED6" stroke={K} strokeWidth={3} />
    <rect x={-w / 2} y={-w * 1.1} width={w} height={w * 0.5} fill="#F4A261" />
    <text y={-w * 0.75} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.24} fill="#5A2E1A">ÓLEO</text>
    <path d={`M${-w / 2 + 6},${-w * 1.5} L${-w / 2 + 6},${-w * 0.1}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.5} />
  </g>
);
export const LeiteSaquinho: React.FC<{w?: number}> = ({w = 60}) => (
  <g>
    <path d={`M${-w / 2},0 Q${-w * 0.6},${-w * 0.5} ${-w / 2 + 6},${-w * 0.95} L${w / 2 - 6},${-w * 0.95} Q${w * 0.6},${-w * 0.5} ${w / 2},0 Z`} fill="#FFFFFF" stroke={K} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-w * 0.38} y={-w * 0.7} width={w * 0.76} height={w * 0.28} rx={4} fill="#3A86D6" />
    <text y={-w * 0.5} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.17} fill={PALETTE.branco}>LEITE</text>
  </g>
);
export const SabaoBarra: React.FC<{w?: number}> = ({w = 80}) => (
  <g>
    <rect x={-w / 2} y={-w * 0.42} width={w} height={w * 0.42} rx={6} fill="#6FB7E8" stroke={K} strokeWidth={3} />
    <path d={`M${-w / 2},${-w * 0.42} L${-w / 2 + 10},${-w * 0.52} L${w / 2 + 10},${-w * 0.52} L${w / 2},${-w * 0.42} Z`} fill="#9DD0F2" stroke={K} strokeWidth={3} strokeLinejoin="round" />
    <text y={-w * 0.14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.16} fill="#1F3A5F">SABÃO</text>
  </g>
);
export const PacoteCafe: React.FC<{w?: number}> = ({w = 44}) => (
  <g>
    <rect x={-w / 2} y={-w * 1.45} width={w} height={w * 1.45} rx={3} fill="#6B3E26" stroke={K} strokeWidth={3} />
    <rect x={-w / 2} y={-w * 0.95} width={w} height={w * 0.34} fill="#E9C46A" />
    <text y={-w * 0.7} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.22} fill="#3B2012">CAFÉ</text>
  </g>
);
export const PacoteMacarrao: React.FC<{w?: number}> = ({w = 66}) => (
  <g>
    <path d={`M${-w / 2},0 L${-w / 2},${-w * 0.9} L${w / 2},${-w * 0.9} L${w / 2},0 Z`} fill="#FFF3C4" stroke={K} strokeWidth={3} />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M${-w * 0.36 + i * w * 0.12},${-w * 0.15} q${w * 0.05},${-w * 0.2} 0,${-w * 0.4}`} fill="none" stroke="#E0A800" strokeWidth={4} strokeLinecap="round" />)}
    <rect x={-w / 2} y={-w * 0.9} width={w} height={w * 0.22} fill="#C0392B" />
  </g>
);

export const CaixaSabaoPo: React.FC<{w?: number}> = ({w = 60}) => (
  <g>
    <rect x={-w / 2} y={-w * 1.3} width={w} height={w * 1.3} rx={4} fill="#F4F1EA" stroke={K} strokeWidth={3} />
    <circle cx={0} cy={-w * 0.75} r={w * 0.3} fill="#3A86D6" />
    <circle cx={0} cy={-w * 0.75} r={w * 0.16} fill="#9DD0F2" />
    <rect x={-w / 2} y={-w * 0.32} width={w} height={w * 0.2} fill="#E63946" />
    <text y={-w * 0.17} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.15} fill={PALETTE.branco}>SABÃO</text>
  </g>
);
export const Detergente: React.FC<{w?: number}> = ({w = 34}) => (
  <g>
    <path d={`M${-w / 2},0 L${-w / 2},${-w * 2.2} Q${-w / 2},${-w * 2.6} ${-w * 0.2},${-w * 2.7} L${-w * 0.12},${-w * 3.1} L${w * 0.12},${-w * 3.1} L${w * 0.2},${-w * 2.7} Q${w / 2},${-w * 2.6} ${w / 2},${-w * 2.2} L${w / 2},0 Z`} fill="#F2B705" stroke={K} strokeWidth={3} strokeLinejoin="round" opacity={0.95} />
    <rect x={-w * 0.4} y={-w * 1.6} width={w * 0.8} height={w * 0.7} rx={3} fill={PALETTE.branco} />
    <path d={`M${-w * 0.3},${-w * 2.4} L${-w * 0.3},${-w * 0.3}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.6} />
  </g>
);
export const Manteiga: React.FC<{w?: number}> = ({w = 70}) => (
  <g>
    <path d={`M${-w / 2},0 L${-w / 2 + 6},${-w * 0.5} L${w / 2 - 6},${-w * 0.5} L${w / 2},0 Z`} fill="#FFE08A" stroke={K} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={0} cy={-w * 0.5} rx={w / 2 - 6} ry={w * 0.1} fill="#F2B705" stroke={K} strokeWidth={3} />
    <text y={-w * 0.17} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={w * 0.16} fill="#7A4A10">MANTEIGA</text>
  </g>
);
export const Iogurte: React.FC<{w?: number}> = ({w = 34}) => (
  <g>
    <path d={`M${-w / 2},${-w * 1.3} L${w / 2},${-w * 1.3} L${w * 0.4},0 L${-w * 0.4},0 Z`} fill="#FFFFFF" stroke={K} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-w / 2 - 2} y={-w * 1.4} width={w + 4} height={w * 0.14} rx={2} fill="#E85D75" stroke={K} strokeWidth={2} />
    <circle cx={0} cy={-w * 0.65} r={w * 0.2} fill="#E85D75" />
  </g>
);

// etiqueta de papel na borda da prateleira (com preço ILUSTRATIVO)
export const EtiquetaPapel: React.FC<{preco: string; w?: number; cor?: string; rot?: number}> = ({preco, w = 96, cor = '#FFFFFF', rot = 0}) => (
  <g transform={`rotate(${rot})`}>
    <rect x={-w / 2} y={-w * 0.32} width={w} height={w * 0.62} rx={4} fill={cor} stroke={K} strokeWidth={3} />
    <text y={-w * 0.12} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={w * 0.13} fill="#6B7A8C">CR$</text>
    <text y={w * 0.17} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={w * 0.24} fill={K}>{preco}</text>
  </g>
);

export type Secao = 'mercearia' | 'limpeza' | 'laticinios';
const PRODUTOS: Record<Secao, React.FC<{w?: number}>[]> = {
  mercearia: [PacoteArroz, PacoteFeijao, LataOleo, PacoteMacarrao, PacoteCafe],
  limpeza: [SabaoBarra, CaixaSabaoPo, Detergente, CaixaSabaoPo, Detergente],
  laticinios: [LeiteSaquinho, Manteiga, Iogurte, LeiteSaquinho, Iogurte],
};
/** gôndola de metal: 4 prateleiras abastecidas; vazia = prateleiras vazias com plaquinha "EM FALTA" (congelamento) */
export const Gondola: React.FC<{x: number; seed?: number; vazia?: number; secao?: Secao}> = ({x, seed = 0, vazia = 0, secao = 'mercearia'}) => {
  const base = SUPER90.floorY + 60;
  const w = 720, h = 900;
  const shelves = [0, 1, 2, 3].map((i) => base - 120 - i * 205);
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={-w / 2} y={base - h} width={w} height={h} fill="#D9DEE3" stroke={K} strokeWidth={O} />
      <rect x={-w / 2 + 16} y={base - h + 16} width={w - 32} height={h - 40} fill="#BFC7CF" />
      {Array.from({length: 10}).map((_, i) => <circle key={i} cx={-w / 2 + 40 + i * 72} cy={base - h + 40} r={5} fill="#8E98A3" />)}
      {shelves.map((sy, i) => (
        <g key={i}>
          {vazia < 1 ? (
            <g opacity={1 - vazia}>
              {Array.from({length: 7}).map((_, j) => {
                const lista = PRODUTOS[secao]; const P = lista[(i * 2 + j + seed) % lista.length];
                return <g key={j} transform={`translate(${-w / 2 + 70 + j * 96},${sy})`}><P /></g>;
              })}
            </g>
          ) : null}
          <rect x={-w / 2 - 10} y={sy} width={w + 20} height={22} fill="#9AA4AE" stroke={K} strokeWidth={4} />
          <rect x={-w / 2 - 10} y={sy + 22} width={w + 20} height={30} fill="#F4F1EA" stroke={K} strokeWidth={3} />
          {Array.from({length: 4}).map((_, j) => <g key={j} transform={`translate(${-w / 2 + 90 + j * 180},${sy + 38})`}><EtiquetaPapel preco={['1.250', '890', '2.300', '640', '1.780', '3.150'][(i + j + seed) % 6]} w={70} /></g>)}
        </g>
      ))}
      {vazia > 0.5 ? (
        <g transform={`translate(0,${shelves[2] - 70}) rotate(-4)`} opacity={(vazia - 0.5) * 2}>
          <rect x={-150} y={-40} width={300} height={80} rx={10} fill={PALETTE.branco} stroke={PALETTE.vermelho} strokeWidth={8} />
          <text y={18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill={PALETTE.vermelho}>EM FALTA</text>
        </g>
      ) : null}
      <rect x={-w / 2 - 16} y={base - 10} width={w + 32} height={20} rx={6} fill="#7D8792" stroke={K} strokeWidth={4} />
    </g>
  );
};

const PlacaSecao: React.FC<{x: number; txt: string; cor: string}> = ({x, txt, cor}) => (
  <g transform={`translate(${x},250)`}>
    <path d="M-150,-120 L-150,-60 M150,-120 L150,-60" stroke="#6E7681" strokeWidth={5} strokeDasharray="10 6" />
    <rect x={-220} y={-60} width={440} height={110} rx={12} fill={cor} stroke={K} strokeWidth={O} />
    <text y={12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={58} fill={PALETTE.branco}>{txt}</text>
  </g>
);

const Luminaria: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-170} y={-18} width={340} height={36} rx={8} fill="#E9ECEF" stroke={K} strokeWidth={5} />
    <rect x={-150} y={-6} width={300} height={12} rx={6} fill="#FFFDF2" />
    <path d="M-170,18 L-260,260 L260,260 L170,18 Z" fill="#FFFBE6" opacity={0.08} />
  </g>
);


const Parede: React.FC<{hora: Hora}> = ({hora}) => {
  const tarde = hora === 'tarde';
  return (
    <g>
      <rect x={-700} y={-500} width={SUPER90.width + 1400} height={SUPER90.floorY + 500} fill="#F4F1EA" />
      {/* azulejos */}
      {Array.from({length: 46}).map((_, i) => <path key={`v${i}`} d={`M${-700 + i * 120},${-500} L${-700 + i * 120},${SUPER90.floorY}`} stroke="#E2DED3" strokeWidth={3} />)}
      {Array.from({length: 17}).map((_, i) => <path key={`h${i}`} d={`M-700,${-500 + i * 120} L${SUPER90.width + 700},${-500 + i * 120}`} stroke="#E2DED3" strokeWidth={3} />)}
      {/* faixa verde dos anos 90 */}
      <rect x={-700} y={560} width={SUPER90.width + 1400} height={70} fill="#1E8A5A" />
      <rect x={-700} y={640} width={SUPER90.width + 1400} height={16} fill="#F2B705" />
      {/* teto e luminárias */}
      <rect x={-700} y={-500} width={SUPER90.width + 1400} height={420} fill="#E3E0D6" />
      {Array.from({length: 46}).map((_, i) => <path key={`t${i}`} d={`M${-700 + i * 120},-500 L${-700 + i * 120},-80`} stroke="#CFCABD" strokeWidth={3} />)}
      {[300, 1100, 1900, 2700, 3500].map((x) => <Luminaria key={x} x={x} y={-60} />)}
      {/* janela do fundo (manhã / fim de tarde) */}
      <g transform={`translate(${SUPER90.janela.x},420)`}>
        <rect x={-260} y={-200} width={520} height={360} rx={10} fill={tarde ? '#F6A55A' : '#BFE3F5'} stroke={K} strokeWidth={O} />
        <circle cx={tarde ? -140 : 150} cy={tarde ? 90 : -90} r={50} fill={tarde ? '#FF7B3A' : '#FFE38A'} />
        <path d="M0,-200 L0,160 M-260,-20 L260,-20" stroke={K} strokeWidth={8} />
      </g>
      {/* placas de seção e cartazes de oferta */}
      <Bandeirolas />
      <PlacaSecao x={SUPER90.gondolas[0]} txt="MERCEARIA" cor="#C0392B" />
      <PlacaSecao x={SUPER90.gondolas[1]} txt="LIMPEZA" cor="#2A6FB0" />
      <PlacaSecao x={SUPER90.refrigerador.x} txt="LATICÍNIOS" cor="#1E8A5A" />
      <PlacaSecao x={SUPER90.horti.x} txt="HORTIFRÚTI" cor="#E07A3F" />
      <Relogio x={3700} y={420} />
    </g>
  );
};

const Piso: React.FC = () => {
  const y0 = SUPER90.floorY;
  return (
    <g>
      <rect x={-700} y={y0} width={SUPER90.width + 1400} height={2200} fill="#D7D3CB" />
      {Array.from({length: 600}).map((_, i) => {
        const x = -700 + ((i * 97) % (SUPER90.width + 1400)), y = y0 + 20 + ((i * 53) % 900);
        return <circle key={i} cx={x} cy={y} r={3 + (i % 4)} fill={['#8E8A82', '#B5B0A6', '#6F6A62', '#C9C4BA'][i % 4]} />;
      })}
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M-700,${y0 + i * 160} L${SUPER90.width + 700},${y0 + i * 160}`} stroke="#BDB8AE" strokeWidth={4} />)}
      <rect x={-700} y={y0} width={SUPER90.width + 1400} height={12} fill={K} opacity={0.3} />
    </g>
  );
};

/** máquina registradora mecânica (teclas redondas, visor de números, manivela) */
export const Registradora: React.FC<{visor?: string; s?: number}> = ({visor = '0', s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-150,0 L-130,-200 L130,-200 L150,0 Z" fill="#8E9AA6" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-110} y={-280} width={220} height={80} rx={10} fill="#5E6A76" stroke={K} strokeWidth={6} />
    <rect x={-90} y={-266} width={180} height={50} rx={6} fill="#1F2A1F" />
    <text x={80} y={-228} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={36} fill="#7CFF6B">{visor}</text>
    {Array.from({length: 4}).map((_, r) => Array.from({length: 6}).map((__, c) => <circle key={`${r}${c}`} cx={-100 + c * 40} cy={-170 + r * 36} r={13} fill={c === 5 ? '#E63946' : '#F4F1EA'} stroke={K} strokeWidth={3} />))}
    <rect x={150} y={-150} width={18} height={70} rx={8} fill="#5E6A76" stroke={K} strokeWidth={4} />
    <circle cx={159} cy={-160} r={16} fill="#E63946" stroke={K} strokeWidth={4} />
    <rect x={-160} y={-12} width={320} height={40} rx={6} fill="#6B7684" stroke={K} strokeWidth={5} />
  </g>
);

const Caixa: React.FC = () => (
  <g transform={`translate(${SUPER90.caixa.x},${SUPER90.floorY + 60})`}>
    <rect x={-320} y={-330} width={640} height={330} rx={10} fill="#B5643A" stroke={K} strokeWidth={O} />
    <rect x={-320} y={-350} width={640} height={36} rx={8} fill="#2F3337" stroke={K} strokeWidth={O} />
    <path d="M-300,-200 L300,-200" stroke="#9A532E" strokeWidth={6} />
    <g transform="translate(150,-350)"><Registradora visor="1.250" s={0.85} /></g>
    <g transform="translate(-200,-620)">
      <path d="M0,-200 L0,-60" stroke="#6E7681" strokeWidth={6} />
      <rect x={-70} y={-60} width={140} height={70} rx={12} fill="#F2B705" stroke={K} strokeWidth={5} />
      <text y={-12} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={34} fill={K}>CAIXA 1</text>
    </g>
  </g>
);

/** carrinho de compras de ferro (cheio: 0..1) */
export const CarrinhoFerro: React.FC<{cheio?: number; roll?: number}> = ({cheio = 0, roll = 0}) => (
  <g>
    {cheio > 0 ? (
      <g opacity={Math.min(1, cheio * 2)}>
        <g transform="translate(-90,-170)"><PacoteArroz w={80} /></g>
        <g transform="translate(-10,-160)"><PacoteFeijao w={60} /></g>
        <g transform="translate(60,-168)"><LataOleo w={46} /></g>
        {cheio > 0.5 ? <g transform="translate(-50,-260)"><LeiteSaquinho w={64} /></g> : null}
        {cheio > 0.5 ? <g transform="translate(40,-250)"><PacoteCafe w={44} /></g> : null}
      </g>
    ) : null}
    <path d="M-170,-250 L150,-250 L120,-90 L-140,-90 Z" fill="none" stroke="#9AA4AE" strokeWidth={10} strokeLinejoin="round" />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${-160 + i * 36},-250 L${-132 + i * 30},-90`} stroke="#9AA4AE" strokeWidth={4} />)}
    {[-210, -170, -130].map((y) => <path key={y} d={`M${-165 + (y + 250) * 0.15},${y} L${145 - (y + 250) * 0.15},${y}`} stroke="#9AA4AE" strokeWidth={4} />)}
    <path d="M-170,-250 L-230,-300" stroke="#9AA4AE" strokeWidth={10} strokeLinecap="round" />
    <rect x={-250} y={-318} width={50} height={22} rx={8} fill="#C0392B" stroke={K} strokeWidth={4} />
    <path d="M-140,-90 L-130,-20 M120,-90 L110,-20" stroke="#9AA4AE" strokeWidth={8} />
    {[-130, 110].map((x) => (
      <g key={x} transform={`translate(${x},-12) rotate(${roll})`}>
        <circle r={16} fill="#2F3337" stroke={K} strokeWidth={4} />
        <path d="M-10,0 L10,0" stroke="#8E98A3" strokeWidth={3} />
      </g>
    ))}
  </g>
);

// ---------------- setores e detalhes novos ----------------
/** refrigerador de laticínios com portas de vidro, luz interna e prateleiras */
export const Refrigerador: React.FC<{x: number}> = ({x}) => {
  const base = SUPER90.floorY + 60;
  const w = 760, h = 960;
  const itens = [LeiteSaquinho, Manteiga, Iogurte, LeiteSaquinho, Iogurte, Manteiga];
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={-w / 2} y={base - h} width={w} height={h} rx={16} fill="#E9ECEF" stroke={K} strokeWidth={O} />
      <rect x={-w / 2 + 20} y={base - h + 60} width={w - 40} height={h - 180} rx={8} fill="#DFF2FB" />
      <rect x={-w / 2} y={base - h} width={w} height={60} rx={14} fill="#2A6FB0" stroke={K} strokeWidth={O} />
      <text y={base - h + 44} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill={PALETTE.branco}>GELADOS ❄</text>
      {[0, 1, 2, 3].map((r) => {
        const sy = base - h + 260 + r * 190;
        return (
          <g key={r}>
            {Array.from({length: 7}).map((_, j) => { const P = itens[(r + j) % itens.length]; return <g key={j} transform={`translate(${-w / 2 + 75 + j * 102},${sy})`}><P w={P === LeiteSaquinho ? 56 : undefined} /></g>; })}
            <rect x={-w / 2 + 20} y={sy} width={w - 40} height={14} fill="#B5C2CC" stroke={K} strokeWidth={3} />
          </g>
        );
      })}
      {/* portas de vidro com reflexo e puxadores */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <rect x={d < 0 ? -w / 2 + 20 : 0} y={base - h + 60} width={w / 2 - 20} height={h - 180} fill="#BFE3F5" opacity={0.25} stroke="#8E98A3" strokeWidth={8} />
          <path d={`M${d * 60},${base - h + 120} L${d * 160},${base - h + 520}`} stroke="#FFFFFF" strokeWidth={22} opacity={0.35} strokeLinecap="round" />
          <rect x={d * 30 - 8} y={base - h + 380} width={16} height={180} rx={8} fill="#8E98A3" stroke={K} strokeWidth={4} />
        </g>
      ))}
      <rect x={-w / 2} y={base - 120} width={w} height={120} rx={8} fill="#C9CED6" stroke={K} strokeWidth={O} />
      {Array.from({length: 9}).map((_, i) => <rect key={i} x={-w / 2 + 40 + i * 78} y={base - 90} width={50} height={8} rx={4} fill="#8E98A3" />)}
    </g>
  );
};

const Tomate: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}><circle r={22} fill="#E63946" stroke={K} strokeWidth={3} /><path d="M-8,-20 L0,-14 L8,-20" stroke="#2A9D8F" strokeWidth={5} fill="none" /></g>;
const Laranja: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}><circle r={22} fill="#F4A261" stroke={K} strokeWidth={3} /><circle cx={-6} cy={-6} r={5} fill="#FFFFFF" opacity={0.4} /></g>;
const Batata: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}><ellipse rx={26} ry={18} fill="#C9A26B" stroke={K} strokeWidth={3} /><circle cx={-6} cy={-2} r={2} fill="#7A5A30" /><circle cx={8} cy={4} r={2} fill="#7A5A30" /></g>;
const Banana: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}>{[-1, 0, 1].map((i) => <path key={i} d={`M${-34 + i * 6},${-10 + i * 8} Q0,${24 + i * 8} ${34 + i * 6},${-14 + i * 8}`} fill="none" stroke="#F2C94C" strokeWidth={14} strokeLinecap="round" />)}<path d="M-34,-10 Q0,24 34,-14" fill="none" stroke={K} strokeWidth={3} opacity={0.4} /></g>;
/** banca de hortifrúti: caixotes de madeira inclinados com frutas e legumes, plaquinhas e balança pendurada */
export const BancaHortifruti: React.FC<{x: number}> = ({x}) => {
  const base = SUPER90.floorY + 60;
  const caixotes: {dx: number; nome: string; F: React.FC<{x: number; y: number}>}[] = [
    {dx: -270, nome: 'TOMATE', F: Tomate}, {dx: -90, nome: 'BANANA', F: Banana}, {dx: 90, nome: 'LARANJA', F: Laranja}, {dx: 270, nome: 'BATATA', F: Batata},
  ];
  return (
    <g transform={`translate(${x},0)`}>
      <path d={`M-380,${base - 360} L380,${base - 360} L400,${base} L-400,${base} Z`} fill="#8E5A3A" stroke={K} strokeWidth={O} strokeLinejoin="round" />
      {caixotes.map((c) => (
        <g key={c.nome} transform={`translate(${c.dx},${base - 360})`}>
          <path d="M-80,-10 L80,-10 L86,-90 L-86,-90 Z" fill="#C9935A" stroke={K} strokeWidth={5} strokeLinejoin="round" />
          {[-60, -20, 20, 60].map((fx, i) => <c.F key={i} x={fx} y={-80 - (i % 2) * 18} />)}
          {[-30, 30].map((fx) => <c.F key={fx} x={fx} y={-112} />)}
          <path d="M-80,-40 L80,-40" stroke="#A9773F" strokeWidth={4} />
          <g transform="translate(0,40)"><rect x={-70} y={-24} width={140} height={48} rx={6} fill={PALETTE.branco} stroke={K} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={24} fill="#1E8A5A">{c.nome}</text></g>
        </g>
      ))}
      {/* balança de prato pendurada */}
      <g transform={`translate(330,${base - 820})`}>
        <path d="M0,-300 L0,-120" stroke="#6E7681" strokeWidth={6} />
        <circle cx={0} cy={-70} r={60} fill={PALETTE.branco} stroke={K} strokeWidth={6} />
        <path d="M0,-70 L30,-100" stroke={PALETTE.vermelho} strokeWidth={6} strokeLinecap="round" />
        <path d="M-90,30 Q0,90 90,30 Z" fill="#C9CED6" stroke={K} strokeWidth={5} />
        <path d="M0,-10 L-80,30 M0,-10 L80,30" stroke="#6E7681" strokeWidth={4} />
      </g>
    </g>
  );
};

/** ilha de promoção: pirâmide de latas de óleo com cartaz de oferta (preço ilustrativo) */
export const IlhaPromocao: React.FC<{x: number}> = ({x}) => {
  const base = SUPER90.floorY + 120;
  const rows = [6, 5, 4, 3, 2, 1];
  return (
    <g transform={`translate(${x},${base})`}>
      <rect x={-200} y={-40} width={400} height={40} rx={8} fill="#C0392B" stroke={K} strokeWidth={5} />
      {rows.map((n, r) => Array.from({length: n}).map((_, i) => <g key={`${r}-${i}`} transform={`translate(${(i - (n - 1) / 2) * 62},${-40 - r * 74})`}><LataOleo w={48} /></g>))}
      <g transform="translate(0,-560)">
        <path d="M0,-40 L0,80" stroke="#6E7681" strokeWidth={6} />
        <rect x={-150} y={-150} width={300} height={130} rx={12} fill="#FFF36B" stroke={K} strokeWidth={6} transform="rotate(-4)" />
        <text y={-98} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill={PALETTE.vermelho} transform="rotate(-4)">OFERTA!</text>
        <text y={-46} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={42} fill={K} transform="rotate(-4)">CR$ 990</text>
      </g>
    </g>
  );
};

/** entrada com porta de vidro, tapete e pilha de cestinhas */
const Entrada: React.FC<{x: number}> = ({x}) => {
  const base = SUPER90.floorY + 40;
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={-200} y={base - 760} width={400} height={760} fill="#BFE3F5" opacity={0.6} stroke="#8E98A3" strokeWidth={14} />
      <path d={`M0,${base - 760} L0,${base}`} stroke="#8E98A3" strokeWidth={10} />
      <path d={`M-150,${base - 700} L-60,${base - 380}`} stroke="#FFFFFF" strokeWidth={22} opacity={0.5} strokeLinecap="round" />
      <rect x={-240} y={base - 830} width={480} height={70} rx={10} fill="#1E8A5A" stroke={K} strokeWidth={6} />
      <text y={base - 782} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={40} fill={PALETTE.branco}>ENTRADA</text>
      <rect x={-210} y={base + 10} width={420} height={50} rx={10} fill="#8E1B2B" stroke={K} strokeWidth={5} />
      <text y={base + 46} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill="#F2E3B3">BEM-VINDO</text>
      <g transform={`translate(330,${base + 40})`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(0,${-i * 34})`}>
            <path d="M-80,0 L80,0 L95,-60 L-95,-60 Z" fill="#E63946" stroke={K} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-60,-60 Q0,-120 60,-60" fill="none" stroke="#2F3337" strokeWidth={8} />
          </g>
        ))}
      </g>
    </g>
  );
};

/** caixas de papelão do estoque em cima da gôndola */
const EstoqueTopo: React.FC<{x: number}> = ({x}) => {
  const top = SUPER90.floorY + 60 - 900;
  const cx = [[-260, 120, 90], [-120, 150, 110], [40, 110, 80], [180, 160, 120], [300, 100, 70]];
  return (
    <g transform={`translate(${x},${top})`}>
      {cx.map(([dx, w, h], i) => (
        <g key={i} transform={`translate(${dx},0)`}>
          <rect x={-w / 2} y={-h} width={w} height={h} fill="#C9935A" stroke={K} strokeWidth={4} />
          <path d={`M${-w / 2},${-h + 18} L${w / 2},${-h + 18} M0,${-h} L0,${-h + 18}`} stroke="#8E6234" strokeWidth={4} />
          <text y={-h * 0.35} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={18} fill="#6B4226">FRÁGIL</text>
        </g>
      ))}
    </g>
  );
};

const Relogio: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={70} fill={PALETTE.branco} stroke={K} strokeWidth={8} />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={-3} y={-62} width={6} height={12} fill={K} transform={`rotate(${i * 30})`} />)}
    <path d="M0,0 L0,-40 M0,0 L30,12" stroke={K} strokeWidth={7} strokeLinecap="round" />
    <circle r={6} fill={PALETTE.vermelho} />
  </g>
);

const Bandeirolas: React.FC = () => {
  const cores = ['#E63946', '#F2B705', '#2A9D8F', '#3A86D6', '#F4A261'];
  const xs = Array.from({length: 46}).map((_, i) => -400 + i * 110);
  return (
    <g>
      <path d={`M-400,120 Q${SUPER90.width / 2},220 ${SUPER90.width + 400},120`} fill="none" stroke="#6E7681" strokeWidth={4} />
      {xs.map((x, i) => {
        const tt = (x + 400) / (SUPER90.width + 800);
        const y = 120 + 4 * 100 * tt * (1 - tt);
        return <path key={i} d={`M${x - 40},${y} L${x + 40},${y} L${x},${y + 70} Z`} fill={cores[i % cores.length]} stroke={K} strokeWidth={3} />;
      })}
      <g transform={`translate(${SUPER90.ilha.x + 55},420)`}>
        <rect x={-260} y={-50} width={520} height={100} rx={14} fill={PALETTE.vermelho} stroke={K} strokeWidth={6} />
        <text y={18} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={52} fill={PALETTE.branco}>OFERTAS DO MÊS</text>
      </g>
    </g>
  );
};

export const super90Layers = (p: {t?: number; hora?: Hora; vazia?: number}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const hora = p.hora ?? 'manha';
  return {
    background: [
      {id: 'sup-01-parede', parallax: 0.85, node: <Parede hora={hora} />},
      {id: 'sup-02-piso', parallax: 1, node: <Piso />},
      {id: 'sup-03-setores', parallax: 1, node: (
        <g>
          <Entrada x={SUPER90.entrada.x} />
          {SUPER90.gondolas.map((x, i) => <g key={x}><Gondola x={x} seed={i * 2} vazia={p.vazia ?? 0} secao={(['mercearia', 'limpeza'] as Secao[])[i]} /><EstoqueTopo x={x} /></g>)}
          <Refrigerador x={SUPER90.refrigerador.x} />
          <BancaHortifruti x={SUPER90.horti.x} />
          <Caixa />
          <IlhaPromocao x={SUPER90.ilha.x} />
        </g>
      )},
    ],
    foreground: hora === 'tarde' ? [{id: 'sup-07-tarde', parallax: 1, node: <rect x={-700} y={-500} width={SUPER90.width + 1400} height={3000} fill="#FF9A3C" opacity={0.1} />}] : [],
  };
};
