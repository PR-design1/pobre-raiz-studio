// Peças do EP009 "O boleto que não era do banco" (D17): o golpista (só silhueta, sem rosto, sem associar a nenhum
// grupo de pessoas) no quartinho escuro cheio de celulares, a lupa, o checklist de 3 itens, o boleto falso que
// descasca e revela o beneficiário estranho, e os dois boletos lado a lado. Tudo genérico, sem marcas.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';

const K = PALETTE.preto;
const O = OUTLINE.objeto;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** golpista: silhueta de capuz atrás de uma mesa com vários celulares acesos; esfrega as mãos (rub 0..1) */
export const Golpista: React.FC<{t: number; rub?: number; jogou?: number}> = ({t, rub = 0, jogou = 0}) => {
  const r = Math.sin(t * 14) * 10 * rub;
  return (
    <g>
      {/* brilho azul das telas no rosto escondido */}
      <ellipse cx={0} cy={-260} rx={260} ry={200} fill="#4FC3F7" opacity={0.12} />
      {/* corpo de capuz */}
      <path d="M-170,0 Q-190,-200 -120,-260 Q-150,-420 0,-440 Q150,-420 120,-260 Q190,-200 170,0 Z" fill="#14161A" stroke="#2A2E35" strokeWidth={6} />
      <path d="M-80,-300 Q0,-360 80,-300 Q70,-220 0,-210 Q-70,-220 -80,-300 Z" fill="#050608" />
      {/* mãos esfregando (luvas escuras) */}
      <g transform={`translate(${-34 + r},-150)`}><ellipse rx={36} ry={26} fill="#1E2126" stroke="#2A2E35" strokeWidth={4} /></g>
      <g transform={`translate(${34 - r},-150)`}><ellipse rx={36} ry={26} fill="#1E2126" stroke="#2A2E35" strokeWidth={4} /></g>
      {/* mesa e celulares (voam se jogou > 0) */}
      <rect x={-320} y={-60} width={640} height={60} rx={8} fill="#2A2E35" stroke={K} strokeWidth={6} />
      {[-240, -120, 0, 120, 240].map((x, i) => {
        const fly = clamp01(jogou * 1.4 - i * 0.08);
        return (
          <g key={x} transform={`translate(${x + fly * (x * 0.8)},${-90 - fly * (260 + i * 30) + fly * fly * 200}) rotate(${fly * (i % 2 ? 160 : -140)})`}>
            <rect x={-30} y={-52} width={60} height={104} rx={10} fill="#0E1116" stroke="#3A3F47" strokeWidth={4} />
            <rect x={-24} y={-44} width={48} height={84} rx={6} fill={['#4FC3F7', '#81C784', '#FFD54F', '#E57373', '#BA68C8'][i]} opacity={0.85} />
          </g>
        );
      })}
    </g>
  );
};

/** quartinho escuro (fundo da cena do golpista) */
export const QuartinhoEscuro: React.FC<{w?: number; h?: number}> = ({w = 1400, h = 1100}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#1B1F2A" />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={-w / 2 + i * (w / 12)} y={-h} width={4} height={h} fill="#232838" />)}
    <rect x={-w / 2} y={-140} width={w} height={140} fill="#14161D" />
    {/* janela gradeada com luz da rua */}
    <g transform={`translate(${w * 0.28},${-h + 280})`}>
      <rect x={-130} y={-110} width={260} height={220} fill="#2E3B5E" stroke="#3A3F47" strokeWidth={8} />
      {[-65, 0, 65].map((x) => <path key={x} d={`M${x},-110 L${x},110`} stroke="#3A3F47" strokeWidth={8} />)}
      <circle cx={70} cy={-50} r={26} fill="#FFE38A" opacity={0.6} />
    </g>
  </g>
);

/** lupa (aumenta o que está por baixo: passe o conteúdo como children, já ampliado) */
export const Lupa: React.FC<{r?: number; children?: React.ReactNode; rot?: number}> = ({r = 130, children, rot = -35}) => {
  const id = React.useId().replace(/:/g, '');
  return (
    <g>
      <clipPath id={`lp${id}`}><circle r={r} /></clipPath>
      <circle r={r} fill="#EAF6FF" />
      <g clipPath={`url(#lp${id})`}>{children}</g>
      <circle r={r} fill="#BFE3F5" opacity={0.15} />
      <path d={`M${-r * 0.6},${-r * 0.35} Q${-r * 0.4},${-r * 0.7} ${-r * 0.05},${-r * 0.72}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.08} strokeLinecap="round" opacity={0.8} />
      <circle r={r} fill="none" stroke="#2F3337" strokeWidth={r * 0.16} />
      <g transform={`rotate(${rot})`}><rect x={-r * 0.12} y={r * 1.02} width={r * 0.24} height={r * 0.9} rx={r * 0.1} fill="#8E5A3A" stroke={K} strokeWidth={6} /></g>
    </g>
  );
};

/** checklist de 3 itens que se marcam sozinhos (marks: quantos marcados, pode ser fracionário) */
export const Checklist: React.FC<{itens: string[]; marks: number; w?: number}> = ({itens, marks, w = 620}) => (
  <g>
    <rect x={-w / 2} y={-60} width={w} height={itens.length * 110 + 70} rx={26} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
    {itens.map((it, i) => {
      const k = clamp01(marks - i);
      return (
        <g key={i} transform={`translate(${-w / 2 + 70},${20 + i * 110})`}>
          <rect x={-34} y={-34} width={68} height={68} rx={14} fill={k > 0.5 ? PALETTE.verde : PALETTE.branco} stroke={K} strokeWidth={5} />
          {k > 0 ? <path d="M-18,0 L-4,16 L22,-18" fill="none" stroke={PALETTE.branco} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - k)} /> : null}
          <text x={60} y={14} fontFamily={T} fontWeight={800} fontSize={42} fill={PALETTE.azulEscuro}>{it}</text>
        </g>
      );
    })}
  </g>
);

/** boleto bancário de conta de luz, com o layout de um boleto de verdade (tudo fictício e genérico):
 *  cabeçalho do banco + linha digitável, campos (local de pagamento, vencimento, beneficiário, agência, nosso número,
 *  valor tarjado, pagador), código de barras e recibo destacável. Falso: carimbo de pressão "PAGUE HOJE" e o rótulo do
 *  beneficiário que descasca (peel 0..1) revelando o nome estranho. Campo do beneficiário centrado em (−110, −40). */
export const BoletoConta: React.FC<{w?: number; falso?: boolean; peel?: number; codigo?: string; beneficiario?: string; xis?: number}> = ({w = 520, falso = false, peel = 0, codigo, beneficiario, xis = 0}) => {
  const h = w * 0.62;
  const k = w / 520;
  const cod = codigo ?? (falso ? '99990.79001 01043.513 18 7' : '00000.00009 03013.000 21 4'); // fictícios
  const ben = beneficiario ?? (falso ? 'FULANO PAGAMENTOS ME' : 'COMPANHIA DE ENERGIA');
  const p = clamp01(peel);
  const L = -w / 2, Tp = -h / 2;
  const lbl = (x: number, y: number, t: string) => <text x={x} y={y} fontFamily={T} fontWeight={700} fontSize={11 * k} fill="#6B7A8C">{t}</text>;
  const val = (x: number, y: number, t: string, size = 17, cor: string = K, anchor: 'start' | 'end' = 'start') => <text x={x} y={y} textAnchor={anchor} fontFamily={T} fontWeight={800} fontSize={size * k} fill={cor}>{t}</text>;
  const linha = (y: number) => <path d={`M${L},${y} L${-L},${y}`} stroke="#3A3F47" strokeWidth={2 * k} />;
  const col = (x: number, y0: number, y1: number) => <path d={`M${x},${y0} L${x},${y1}`} stroke="#3A3F47" strokeWidth={2 * k} />;
  // faixas (em unidades do boleto de 520)
  const y1 = Tp + 52 * k, y2 = y1 + 40 * k, y3 = y2 + 46 * k, y4 = y3 + 40 * k, y5 = y4 + 38 * k;
  const xv = -L - 150 * k; // coluna da direita
  return (
    <g>
      {/* sombra de papel e folha */}
      <rect x={L + 6} y={Tp + 8} width={w} height={h} rx={8} fill={K} opacity={0.12} />
      <rect x={L} y={Tp} width={w} height={h} rx={8} fill={falso ? '#F1EFE8' : '#FFFEF8'} stroke={K} strokeWidth={O} />
      {falso ? (
        <g>
          {/* cara de cópia mal impressa: faixa de toner, borrões e marca d'água "cópia" */}
          <rect x={L + 2} y={Tp + 2} width={w - 4} height={h - 4} rx={6} fill="none" stroke="#B9B4A8" strokeWidth={1.5 * k} strokeDasharray={`${3 * k} ${4 * k}`} />
          <rect x={L + w * 0.62} y={Tp + 4} width={10 * k} height={h - 8} fill="#8E8A82" opacity={0.12} />
          <ellipse cx={L + w * 0.36} cy={Tp + h * 0.58} rx={34 * k} ry={14 * k} fill="#6E6A62" opacity={0.12} transform={`rotate(-12 ${L + w * 0.36} ${Tp + h * 0.58})`} />
          <circle cx={L + w * 0.9} cy={Tp + h * 0.22} r={7 * k} fill="#6E6A62" opacity={0.18} />
          <circle cx={L + w * 0.86} cy={Tp + h * 0.26} r={4 * k} fill="#6E6A62" opacity={0.15} />
        </g>
      ) : null}
      {/* cabeçalho: logo genérico do banco | código | linha digitável */}
      <g transform={`translate(${L + 14 * k},${Tp + 12 * k}) ${falso ? `rotate(-3) translate(${2 * k},${2 * k})` : ''}`}>
        <rect width={30 * k} height={30 * k} rx={6 * k} fill={falso ? '#3B7FC2' : '#2A6FB0'} stroke={K} strokeWidth={2.5 * k} />
        <path d={`M${7 * k},${21 * k} L${15 * k},${9 * k} L${23 * k},${21 * k}`} fill="none" stroke="#FFFFFF" strokeWidth={4 * k} strokeLinejoin="round" />
        {falso ? <rect x={1 * k} y={1 * k} width={30 * k} height={30 * k} rx={6 * k} fill="none" stroke="#3B7FC2" strokeWidth={2 * k} opacity={0.5} transform={`translate(${2.5 * k},${1.5 * k})`} /> : null}
        <text x={38 * k} y={22 * k} fontFamily={T} fontWeight={800} fontSize={17 * k} fill={falso ? '#2C2C2C' : K}>{falso ? 'Bamco' : 'Banco'}</text>
      </g>
      {col(L + 112 * k, Tp + 8 * k, y1)}
      {val(L + 122 * k, Tp + 36 * k, '999-9', 20)}
      {col(L + 186 * k, Tp + 8 * k, y1)}
      <text x={-L - 12 * k} y={Tp + 34 * k} textAnchor="end" fontFamily={N} fontWeight={800} fontSize={12.5 * k} fill="#3A3F47">{cod}</text>
      {linha(y1)}
      {/* local de pagamento | vencimento */}
      {col(xv, y1, y5)}
      {lbl(L + 10 * k, y1 + 13 * k, 'Local de pagamento')}
      {val(L + 10 * k, y1 + 31 * k, falso ? 'Pagavel em qualqer banco' : 'Pagável em qualquer banco', 14)}
      {lbl(xv + 8 * k, y1 + 13 * k, 'Vencimento')}
      {val(-L - 10 * k, y1 + 32 * k, falso ? 'HOJE!' : '10/12', 18, falso ? PALETTE.vermelho : K, 'end')}
      {linha(y2)}
      {/* beneficiário | agência/código */}
      {lbl(L + 10 * k, y2 + 13 * k, 'Beneficiário')}
      {val(L + 10 * k, y2 + 35 * k, ben, 18, falso && p > 0.35 ? PALETTE.vermelho : K)}
      {falso && p < 1 ? (
        <g>
          {/* rótulo "bonito" colado por cima do nome verdadeiro */}
          <path d={`M${L + 6 * k},${y2 + 16 * k} L${L + 6 * k + 300 * k * (1 - p)},${y2 + 16 * k} L${L + 6 * k + 300 * k * (1 - p) + 22 * k * p},${y2 + 44 * k} L${L + 6 * k},${y2 + 44 * k} Z`} fill="#FFFEF8" stroke="#C9CED6" strokeWidth={2} />
          {p < 0.6 ? val(L + 10 * k, y2 + 35 * k, 'COMPANHIA DE ENERGIA', 18) : null}
          {p > 0 ? <path d={`M${L + 6 * k + 300 * k * (1 - p)},${y2 + 16 * k} l${30 * k * p},${-24 * k * p} l${12 * k * p},${40 * k * p} Z`} fill="#E9ECEF" stroke={K} strokeWidth={2.5} /> : null}
        </g>
      ) : null}
      {lbl(xv + 8 * k, y2 + 13 * k, 'Agência / Código')}
      {val(-L - 10 * k, y2 + 34 * k, falso ? '9999 / 0000-0' : '0000 / 1234-5', 14, K, 'end')}
      {linha(y3)}
      {/* data | nosso número | valor (tarjado) */}
      {col(L + 120 * k, y3, y4)}
      {lbl(L + 10 * k, y3 + 13 * k, 'Data do doc.')}
      {val(L + 10 * k, y3 + 31 * k, '29/11', 14)}
      {lbl(L + 128 * k, y3 + 13 * k, 'Nosso número')}
      {val(L + 128 * k, y3 + 31 * k, falso ? '00000000-0' : '12345678-9', 14)}
      {lbl(xv + 8 * k, y3 + 13 * k, '(=) Valor do documento')}
      <rect x={xv + 40 * k} y={y3 + 18 * k} width={96 * k} height={16 * k} rx={4 * k} fill="#3A3F47" />
      {val(xv + 8 * k, y3 + 32 * k, 'R$', 14)}
      {linha(y4)}
      {/* pagador */}
      {lbl(L + 10 * k, y4 + 13 * k, 'Pagador')}
      {val(L + 10 * k, y4 + 30 * k, falso ? 'CLIENTE' : 'ZÉ RAIZ', 15)}
      {lbl(xv + 8 * k, y4 + 13 * k, 'Autenticação')}
      {linha(y5)}
      {/* código de barras */}
      {Array.from({length: 58}).map((_, i) => {
        const hh = h / 2 - y5 - 30 * k;
        const falha = falso && (i % 11 === 4 || i % 17 === 9);
        return <rect key={i} x={L + 12 * k + i * 8.4 * k + (falso && i > 30 ? 1.5 * k : 0)} y={y5 + 8 * k + (falha ? hh * 0.35 : 0)} width={((i * 7) % 3 ? 2.4 : 5) * k} height={falha ? hh * 0.65 : hh} fill={falso ? '#2A2A2A' : K} opacity={falso && i % 5 === 2 ? 0.55 : 1} />;
      })}
      {/* picote do recibo */}
      <path d={`M${L},${Tp + h - 18 * k} L${-L},${Tp + h - 18 * k}`} stroke="#9AA4AE" strokeWidth={2 * k} strokeDasharray={`${6 * k} ${5 * k}`} />
      <text x={-L - 10 * k} y={Tp + h - 5 * k} textAnchor="end" fontFamily={T} fontWeight={700} fontSize={10 * k} fill="#9AA4AE">✂ recibo do pagador</text>
      {/* falso: carimbo de pressão */}
      {falso ? (
        <g transform={`translate(${-L - 100 * k},${y5 + 40 * k}) rotate(-8)`} opacity={0.92}>
          <rect x={-78 * k} y={-20 * k} width={156 * k} height={40 * k} rx={6 * k} fill="#FFFEF8" stroke={PALETTE.vermelho} strokeWidth={4 * k} />
          <text y={9 * k} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={22 * k} fill={PALETTE.vermelho}>PAGUE HOJE!</text>
        </g>
      ) : (
        <g transform={`translate(${-L - 80 * k},${y5 + 40 * k}) rotate(-6)`}>
          <rect x={-58 * k} y={-16 * k} width={116 * k} height={32 * k} rx={6 * k} fill="#E8F6EC" stroke={PALETTE.verde} strokeWidth={3 * k} />
          <text y={7 * k} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={16 * k} fill={PALETTE.verde}>2ª via oficial</text>
        </g>
      )}
      {xis > 0 ? <path d={`M${-w * 0.42},${-h * 0.4} L${w * 0.42},${h * 0.4} M${w * 0.42},${-h * 0.4} L${-w * 0.42},${h * 0.4}`} stroke={PALETTE.vermelho} strokeWidth={22} strokeLinecap="round" strokeDasharray={w * 2.4} strokeDashoffset={w * 2.4 * (1 - clamp01(xis))} opacity={0.9} /> : null}
    </g>
  );
};

/** balão de mensagem suspeita no celular (pressa + ameaça) */
export const MensagemSuspeita: React.FC<{w?: number; destaque?: number}> = ({w = 560, destaque = 0}) => (
  <g>
    <rect x={-w / 2} y={-150} width={w} height={300} rx={30} fill="#DCF8C6" stroke={K} strokeWidth={O} />
    <text x={-w / 2 + 30} y={-96} fontFamily={T} fontWeight={800} fontSize={30} fill="#6B7A8C">+55 (00) 9 0000-0000</text>
    <text x={-w / 2 + 30} y={-40} fontFamily={T} fontWeight={800} fontSize={34} fill={K}>Sua conta de luz está</text>
    <text x={-w / 2 + 30} y={4} fontFamily={T} fontWeight={800} fontSize={34} fill={K}>ATRASADA. Pague HOJE</text>
    <text x={-w / 2 + 30} y={48} fontFamily={T} fontWeight={800} fontSize={34} fill={K}>para evitar o corte!</text>
    <rect x={-w / 2 + 30} y={74} width={220} height={50} rx={10} fill={PALETTE.branco} stroke={K} strokeWidth={4} />
    <text x={-w / 2 + 50} y={108} fontFamily={T} fontWeight={800} fontSize={26} fill="#3A86D6">boleto.pdf</text>
    {destaque > 0 ? (
      <g opacity={destaque}>
        <ellipse cx={-w / 2 + 170} cy={-104} rx={160} ry={34} fill="none" stroke={PALETTE.vermelho} strokeWidth={6} />
        <ellipse cx={-w / 2 + 230} cy={4} rx={130} ry={30} fill="none" stroke={PALETTE.vermelho} strokeWidth={6} />
      </g>
    ) : null}
  </g>
);
