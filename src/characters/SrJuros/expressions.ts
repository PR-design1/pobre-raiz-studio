// Expressões oficiais do Sr. Juros (5.8), baseadas na folha de referência.
// A boca expressa emoção e nunca simula fala (5.12).
import type {FaceDef} from '../ZeRaiz/expressions';

export const SR_JUROS_EXPRESSIONS = {
  // padrão da referência: olhos semicerrados, sobrancelhas arqueadas e sorriso largo
  persuasao: {eyes: 'half', brows: {inner: 6, outer: -18}, mouth: 'grin', look: {x: 0.25, y: 0}, headTilt: -5, effects: []},
  simpatia: {eyes: 'closed_happy', brows: {inner: -14, outer: -10}, mouth: 'grin', look: {x: 0, y: 0}, headTilt: 3, effects: []},
  satisfacao: {eyes: 'closed_happy', brows: {inner: -16, outer: -12}, mouth: 'grin', look: {x: 0, y: 0}, headTilt: -6, effects: ['sparkles']},
  ganancia: {eyes: 'sparkle', brows: {inner: 8, outer: -20}, mouth: 'grin', look: {x: 0, y: -0.2}, headTilt: 0, effects: ['sparkles']},
  confianca: {eyes: 'half', brows: {inner: 4, outer: -12}, mouth: 'smirk', look: {x: 0, y: 0}, headTilt: -4, effects: []},
  surpresa: {eyes: 'wide', brows: {inner: -22, outer: -18}, mouth: 'o', look: {x: 0, y: 0}, headTilt: 0, effects: ['surprise_lines']},
  frustracao: {eyes: 'half', brows: {inner: -8, outer: 10}, mouth: 'flat_down', look: {x: -0.2, y: 0.5}, headTilt: -4, effects: []},
  raiva: {eyes: 'angry', brows: {inner: 16, outer: -8}, mouth: 'clenched', look: {x: 0, y: 0}, headTilt: 0, effects: ['anger']},
  medo: {eyes: 'wide', brows: {inner: -20, outer: -10, wave: true}, mouth: 'scream', look: {x: 0.2, y: 0}, headTilt: 0, effects: ['sweat_both']},
  desespero: {eyes: 'wide', brows: {inner: -22, outer: -6, wave: true}, mouth: 'scream', look: {x: 0, y: -0.3}, headTilt: 6, effects: ['sweat_both']},
  derrota: {eyes: 'sad', brows: {inner: -14, outer: 10}, mouth: 'frown', look: {x: 0, y: 0.7}, headTilt: -8, effects: []},
  desmaio: {eyes: 'closed_relaxed', brows: {inner: -10, outer: 8}, mouth: 'o', look: {x: 0, y: 0}, headTilt: 0, effects: []},
} satisfies Record<string, FaceDef>;

export type SrJurosExpression = keyof typeof SR_JUROS_EXPRESSIONS;
export const SR_JUROS_EXPRESSION_NAMES = Object.keys(SR_JUROS_EXPRESSIONS) as SrJurosExpression[];
