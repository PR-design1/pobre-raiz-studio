// Valores monetários em centavos inteiros (14.20) e formatação brasileira (13.20).
export type Cents = number;

export const reais = (valor: number): Cents => Math.round(valor * 100);

export const formatBRL = (cents: Cents, opts: {decimals?: boolean} = {}): string => {
  const decimals = opts.decimals ?? true;
  const v = cents / 100;
  const s = v.toLocaleString('pt-BR', {minimumFractionDigits: decimals ? 2 : 0, maximumFractionDigits: decimals ? 2 : 0});
  return `R$ ${s}`;
};

export const formatPercent = (value: number, decimals = 0): string =>
  `${value.toLocaleString('pt-BR', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}%`;
