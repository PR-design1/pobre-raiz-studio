// ambiente_digital (10.15): telas de um app bancário FICTÍCIO e genérico.
// Nada de interface, marca ou logotipo reais. Todos os valores, datas e textos são parâmetros.
// Telas desenhadas em 600 × 1140 (proporção de celular); centralizadas em (0,0).
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {formatBRL, type Cents} from '../../utils/money';

export const SCREEN = {w: 600, h: 1140} as const;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const BG = '#10203A'; // variação escura do azul-escuro
const CARD = '#1C3150';

const Header: React.FC<{title: string}> = ({title}) => (
  <g>
    <rect x={-SCREEN.w / 2} y={-SCREEN.h / 2} width={SCREEN.w} height={150} fill={PALETTE.azulEscuro} />
    <circle cx={-SCREEN.w / 2 + 70} cy={-SCREEN.h / 2 + 88} r={26} fill={PALETTE.verde} stroke={PALETTE.branco} strokeWidth={4} />
    <text x={-SCREEN.w / 2 + 70} y={-SCREEN.h / 2 + 97} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={26} fill={PALETTE.branco}>$</text>
    <text x={-SCREEN.w / 2 + 116} y={-SCREEN.h / 2 + 98} fontFamily={T} fontWeight={600} fontSize={32} fill={PALETTE.branco}>{title}</text>
  </g>
);

const Base: React.FC<{title: string; children: React.ReactNode}> = ({title, children}) => (
  <g>
    <rect x={-SCREEN.w / 2} y={-SCREEN.h / 2} width={SCREEN.w} height={SCREEN.h} fill={BG} />
    <Header title={title} />
    {children}
  </g>
);

export const Button: React.FC<{y: number; label: string; sub?: string; variant: 'primary' | 'ghost' | 'danger' | 'success'; scale?: number; glow?: number}> = ({y, label, sub, variant, scale = 1, glow = 0}) => {
  const fill = variant === 'primary' ? PALETTE.amarelo : variant === 'danger' ? PALETTE.vermelho : variant === 'success' ? PALETTE.verde : 'none';
  const color = variant === 'primary' ? PALETTE.preto : variant === 'ghost' ? '#8FA4C2' : PALETTE.branco;
  return (
    <g transform={`translate(0,${y}) scale(${scale})`}>
      {glow > 0 ? <rect x={-250} y={-82} width={500} height={164} rx={50} fill={fill} opacity={0.25 * glow} /> : null}
      <rect x={-230} y={-66} width={460} height={132} rx={36} fill={fill} stroke={variant === 'ghost' ? '#3A5072' : PALETTE.preto} strokeWidth={variant === 'ghost' ? 5 : OUTLINE.objeto} />
      <text y={sub ? -6 : 14} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={38} fill={color}>{label}</text>
      {sub ? <text y={40} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={32} fill={color}>{sub}</text> : null}
    </g>
  );
};

export type InvoiceScreenProps = {total: Cents; minimum: Cents; due?: string; highlightMinimum?: number; pressMinimum?: number; showTotalButton?: boolean};
export const InvoiceScreen: React.FC<InvoiceScreenProps> = ({total, minimum, due = 'Vence dia 10', highlightMinimum = 0, pressMinimum = 0, showTotalButton = true}) => (
  <Base title="Fatura do cartão">
    <text y={-330} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={34} fill="#8FA4C2">Total da fatura</text>
    <text y={-250} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={84} fill={PALETTE.branco}>{formatBRL(total)}</text>
    <text y={-196} textAnchor="middle" fontFamily={N} fontWeight={800} fontSize={30} fill="#8FA4C2">{due}</text>
    <rect x={-250} y={-150} width={500} height={150} rx={26} fill={CARD} />
    <text x={-220} y={-92} fontFamily={N} fontWeight={800} fontSize={30} fill="#8FA4C2">Pagamento mínimo</text>
    <text x={-220} y={-38} fontFamily={N} fontWeight={900} fontSize={48} fill={PALETTE.amarelo}>{formatBRL(minimum)}</text>
    {showTotalButton ? <Button y={140} label="PAGAR TOTAL" sub={formatBRL(total)} variant="ghost" /> : null}
    <Button y={330} label="PAGAR MÍNIMO" sub={formatBRL(minimum)} variant="primary" scale={(1 + 0.08 * highlightMinimum) * (1 - 0.06 * pressMinimum)} glow={highlightMinimum} />
  </Base>
);

export const PurchaseApprovedScreen: React.FC<{amount: Cents; description?: string}> = ({amount, description = 'Compra no crédito'}) => (
  <Base title="Compra aprovada">
    <circle cy={-200} r={110} fill={PALETTE.verde} stroke={PALETTE.branco} strokeWidth={8} />
    <path d="M-50,-200 L-12,-160 L56,-238" fill="none" stroke={PALETTE.branco} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    <text y={20} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={84} fill={PALETTE.branco}>{formatBRL(amount)}</text>
    <text y={80} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={34} fill="#8FA4C2">{description}</text>
  </Base>
);

export const PaymentDoneScreen: React.FC<{paid: Cents; of?: Cents; partialReveal?: number}> = ({paid, of, partialReveal = 0}) => (
  <Base title="Pagamento">
    <circle cy={-220} r={100} fill={PALETTE.verde} stroke={PALETTE.branco} strokeWidth={8} />
    <path d="M-46,-220 L-10,-184 L52,-256" fill="none" stroke={PALETTE.branco} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
    <text y={-40} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={48} fill={PALETTE.branco}>Pagamento realizado</text>
    <text y={50} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={76} fill={PALETTE.verde}>{formatBRL(paid)}</text>
    {of !== undefined && partialReveal > 0 ? (
      <g opacity={partialReveal}>
        <rect x={-250} y={110} width={500} height={120} rx={26} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
        <text y={186} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={44} fill={PALETTE.branco}>de {formatBRL(of)}</text>
      </g>
    ) : null}
  </Base>
);

export const InstallmentScreen: React.FC<{balance: Cents; accepted?: number}> = ({balance, accepted = 0}) => (
  <Base title="Parcelar saldo">
    <text y={-320} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={34} fill="#8FA4C2">Saldo da fatura</text>
    <text y={-240} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={80} fill={PALETTE.branco}>{formatBRL(balance)}</text>
    <rect x={-250} y={-170} width={500} height={170} rx={26} fill={CARD} />
    <text y={-104} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={32} fill="#8FA4C2">Parcelamento com juros</text>
    <text y={-50} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={28} fill="#8FA4C2">confira o custo total antes</text>
    <Button y={170} label={accepted > 0.5 ? 'PARCELADO ✓' : 'PARCELAR'} variant={accepted > 0.5 ? 'success' : 'primary'} />
  </Base>
);

// Oferta de empréstimo pré-aprovado (EP002). declined > 0,5 mostra a oferta recusada.
export const LoanOfferScreen: React.FC<{amount: Cents; installments: number; installment: Cents; highlightAccept?: number; pressAccept?: number; declined?: number}> = ({amount, installments, installment, highlightAccept = 0, pressAccept = 0, declined = 0}) => (
  <Base title="Oferta especial">
    <rect x={-170} y={-420} width={340} height={64} rx={32} fill={PALETTE.verde} stroke={PALETTE.branco} strokeWidth={4} />
    <text y={-376} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={34} fill={PALETTE.branco}>PRÉ-APROVADO</text>
    <text y={-290} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={34} fill="#8FA4C2">Empréstimo na hora</text>
    <text y={-200} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={96} fill={PALETTE.branco}>{formatBRL(amount, {decimals: false})}</text>
    <rect x={-250} y={-150} width={500} height={130} rx={26} fill={CARD} />
    <text y={-100} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={30} fill="#8FA4C2">em apenas</text>
    <text y={-46} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={50} fill={PALETTE.amarelo}>{installments}× de {formatBRL(installment)}</text>
    {declined > 0.5 ? (
      <g>
        <circle cy={170} r={80} fill={PALETTE.verde} stroke={PALETTE.branco} strokeWidth={6} />
        <path d="M-36,170 L-8,198 L40,142" fill="none" stroke={PALETTE.branco} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        <text y={310} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={42} fill={PALETTE.branco}>Oferta recusada</text>
      </g>
    ) : (
      <g>
        <Button y={130} label="QUERO AGORA" variant="primary" scale={(1 + 0.08 * highlightAccept) * (1 - 0.06 * pressAccept)} glow={highlightAccept} />
        <Button y={310} label="Agora não" variant="ghost" />
      </g>
    )}
    <text y={480} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={24} fill="#5C7090">Oferta fictícia · confira o CET</text>
  </Base>
);

// Tela de saldo (EP004). split 0..1 separa o "saldo disponível" em saldo próprio + limite do cheque especial.
export const BalanceScreen: React.FC<{available: Cents; own: Cents; limit: Cents; split?: number; glow?: number; painted?: number}> = ({available, own, limit, split = 0, glow = 0, painted = 0}) => (
  <Base title="Minha conta">
    <text y={-360} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={36} fill={painted > 0 ? PALETTE.amarelo : '#8FA4C2'}>Saldo disponível</text>
    {glow > 0 ? <rect x={-260} y={-330} width={520} height={130} rx={30} fill={PALETTE.amarelo} opacity={0.18 * glow} /> : null}
    <text y={-240} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={96} fill={PALETTE.branco} opacity={1 - split}>{formatBRL(available)}</text>
    {split > 0 ? (
      <g opacity={split}>
        <rect x={-250} y={-330} width={500} height={110} rx={22} fill={PALETTE.verde} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} transform={`translate(0,${-split * 10})`} />
        <text y={-292 - split * 10} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={28} fill={PALETTE.branco}>Seu saldo</text>
        <text y={-240 - split * 10} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={52} fill={PALETTE.branco}>{formatBRL(own)}</text>
        <rect x={-250} y={-200} width={500} height={110} rx={22} fill={PALETTE.vermelho} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} transform={`translate(0,${split * 20})`} />
        <text y={-162 + split * 20} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={28} fill={PALETTE.branco}>Limite do cheque especial</text>
        <text y={-110 + split * 20} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={52} fill={PALETTE.branco}>{formatBRL(limit)}</text>
      </g>
    ) : null}
    <rect x={-250} y={20} width={500} height={110} rx={22} fill={CARD} />
    <text x={-220} y={88} fontFamily={T} fontWeight={600} fontSize={32} fill="#8FA4C2">Extrato</text>
    <rect x={-250} y={160} width={500} height={110} rx={22} fill={CARD} />
    <text x={-220} y={228} fontFamily={T} fontWeight={600} fontSize={32} fill="#8FA4C2">Pix e transferências</text>
  </Base>
);

// Notificação de celular (banner), para cenas na sala
export const Notification: React.FC<{title: string; body: string; width?: number}> = ({title, body, width = 560}) => (
  <g>
    <rect x={-width / 2} y={-70} width={width} height={140} rx={34} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
    <circle cx={-width / 2 + 66} cy={0} r={34} fill={PALETTE.verde} stroke={PALETTE.preto} strokeWidth={4} />
    <text x={-width / 2 + 66} y={11} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={32} fill={PALETTE.branco}>$</text>
    <text x={-width / 2 + 120} y={-10} fontFamily={T} fontWeight={700} fontSize={32} fill={PALETTE.azulEscuro}>{title}</text>
    <text x={-width / 2 + 120} y={34} fontFamily={N} fontWeight={800} fontSize={28} fill={PALETTE.azulEscuro}>{body}</text>
  </g>
);

// Celular em close: moldura + tela
export const PhoneCloseUp: React.FC<{children: React.ReactNode; scale?: number}> = ({children, scale = 1}) => (
  <g transform={`scale(${scale})`}>
    <rect x={-SCREEN.w / 2 - 30} y={-SCREEN.h / 2 - 40} width={SCREEN.w + 60} height={SCREEN.h + 80} rx={70} fill={PALETTE.preto} stroke={PALETTE.preto} strokeWidth={OUTLINE.objeto} />
    <clipPath id="phone-screen-clip"><rect x={-SCREEN.w / 2} y={-SCREEN.h / 2} width={SCREEN.w} height={SCREEN.h} rx={40} /></clipPath>
    <g clipPath="url(#phone-screen-clip)">{children}</g>
    <rect x={-60} y={-SCREEN.h / 2 - 26} width={120} height={14} rx={7} fill="#333" />
  </g>
);
