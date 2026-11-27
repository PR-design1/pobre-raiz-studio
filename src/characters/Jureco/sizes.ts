// Mecânica oficial de tamanho do Jureco (8.6 / 13.14). Alturas relativas à altura do Zé Raiz.
// Os estados são referências narrativas, sem equivalência monetária universal.

export const ZE_HEIGHT_UNITS = 662; // altura do Zé (pés → botão do boné) em unidades locais, escala 1

export type DebtState = 0 | 1 | 2 | 3 | 4;
export const DEBT_STATE_NAMES = ['absent', 'miniature', 'small', 'medium', 'giant'] as const;

// fração da altura do Zé por estado; o gigante varia de 1,8 a 3,0 (padrão 2,2)
export const heightFactor = (state: number, giantFactor = 2.2): number => {
  const table = [0, 0.2, 0.45, 0.8, Math.max(1.8, Math.min(3, giantFactor))];
  if (state <= 0) return 0;
  if (state >= 4) return table[4];
  const i = Math.floor(state);
  const f = state - i;
  return table[i] + (table[i + 1] - table[i]) * f;
};

// Transição elástica entre estados (crescer/encolher a partir da base).
// Retorna o estado contínuo e uma deformação (squash) moderada para o efeito elástico (2.6).
export const elasticStateTransition = (frame: number, start: number, duration: number, from: number, to: number, intensity = 1) => {
  const t = Math.max(0, Math.min(1, (frame - start) / duration));
  const overshoot = 1 + Math.sin(t * Math.PI) * 0.12 * intensity * (1 - t);
  const eased = 1 - Math.pow(1 - t, 3);
  const state = from + (to - from) * eased * (t < 1 ? overshoot : 1);
  const squash = Math.sin(t * Math.PI * 3) * (1 - t) * 0.12 * intensity * Math.sign(to - from);
  return {state, squash, done: t >= 1};
};
