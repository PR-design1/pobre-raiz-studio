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

/** boleto (conta de luz genérica); falso: o canto descasca (peel 0..1) e revela o beneficiário estranho */
export const BoletoConta: React.FC<{w?: number; falso?: boolean; peel?: number; codigo?: string; beneficiario?: string; xis?: number}> = ({w = 520, falso = false, peel = 0, codigo, beneficiario, xis = 0}) => {
  const h = w * 0.62;
  const cod = codigo ?? (falso ? '99990.79001 01043.513 18 7' : '00000.00009 03013.000 21 4'); // códigos fictícios (não correspondem a banco real)
  const ben = beneficiario ?? (falso ? 'FULANO PAGAMENTOS ME' : 'COMPANHIA DE ENERGIA');
  const p = clamp01(peel);
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={PALETTE.branco} stroke={K} strokeWidth={O} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.2} rx={10} fill="#F2B705" stroke={K} strokeWidth={O - 2} />
      <text x={-w / 2 + 24} y={-h / 2 + h * 0.14} fontFamily={T} fontWeight={800} fontSize={w * 0.06} fill={K}>CONTA DE LUZ</text>
      <text x={-w / 2 + 24} y={-h * 0.12} fontFamily={T} fontWeight={700} fontSize={w * 0.035} fill="#6B7A8C">Beneficiário</text>
      {/* beneficiário: no falso, o rótulo "bonito" cobre o nome real até descascar */}
      <text x={-w / 2 + 24} y={-h * 0.02} fontFamily={T} fontWeight={800} fontSize={w * 0.045} fill={falso && p > 0.35 ? PALETTE.vermelho : K}>{ben}</text>
      {falso && p < 1 ? (
        <g>
          <path d={`M${-w / 2 + 16},${-h * 0.09} L${-w / 2 + 16 + w * 0.66 * (1 - p)},${-h * 0.09} L${-w / 2 + 16 + w * 0.66 * (1 - p) + 24 * p},${h * 0.03} L${-w / 2 + 16},${h * 0.03} Z`} fill="#FFFDF4" stroke="#C9CED6" strokeWidth={2} />
          {p < 0.6 ? <text x={-w / 2 + 24} y={-h * 0.02} fontFamily={T} fontWeight={800} fontSize={w * 0.045} fill={K}>COMPANHIA DE ENERGIA</text> : null}
          {p > 0 ? <path d={`M${-w / 2 + 16 + w * 0.66 * (1 - p)},${-h * 0.09} l${30 * p},${-26 * p} l${14 * p},${40 * p} Z`} fill="#E9ECEF" stroke={K} strokeWidth={3} /> : null}
        </g>
      ) : null}
      <text x={w / 2 - 24} y={-h * 0.02} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={w * 0.05} fill={K}>vence HOJE</text>
      {Array.from({length: 44}).map((_, i) => <rect key={i} x={-w * 0.42 + i * w * 0.019} y={h * 0.08} width={(i * 7) % 3 ? 3 : 7} height={h * 0.24} fill={K} />)}
      <text y={h * 0.43} textAnchor="middle" fontFamily={N} fontWeight={800} fontSize={w * 0.04} fill="#3A3F47">{cod}</text>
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
