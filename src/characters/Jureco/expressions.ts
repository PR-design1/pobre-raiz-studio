// Expressões oficiais do Jureco (8.9). Sem falas; boca nunca simula diálogo (8.12).
export type JEye = 'open' | 'wide' | 'half' | 'closed' | 'sad' | 'angry' | 'asym';
export type JMouth = 'grin' | 'smirk' | 'tongue' | 'calm' | 'o' | 'frown' | 'clenched' | 'scream' | 'wavy';
export type JEffect = 'sweat' | 'zzz' | 'anger' | 'question' | 'sparkles' | 'tears';
export type JArmPose = 'hands_on_hips' | 'arms_down' | 'arms_up' | 'hands_on_head' | 'hands_on_belly' | 'rub_hands' | 'tense';

export type JurecoFace = {
  eyes: JEye;
  pupil: number; // 1 = normal; >1 dilatada
  brows: {inner: number; outer: number};
  mouth: JMouth;
  look: {x: number; y: number};
  effects: JEffect[];
  pose: JArmPose;
  tail: number; // graus extras (negativo = caída)
  tilt: number;
  belly: number; // 1 = normal
  shrink: number; // 0..1 corpo encolhido (medo/derrota)
};

export const JURECO_EXPRESSIONS = {
  happy: {eyes: 'open', pupil: 1, brows: {inner: -10, outer: -6}, mouth: 'grin', look: {x: 0, y: 0}, effects: [], pose: 'arms_up', tail: 10, tilt: 0, belly: 1, shrink: 0},
  mischievous: {eyes: 'half', pupil: 1, brows: {inner: 10, outer: -14}, mouth: 'smirk', look: {x: 0.6, y: 0}, effects: [], pose: 'hands_on_hips', tail: 6, tilt: 6, belly: 1, shrink: 0},
  greedy: {eyes: 'wide', pupil: 1.5, brows: {inner: 8, outer: -12}, mouth: 'grin', look: {x: 0, y: 0}, effects: ['sparkles'], pose: 'rub_hands', tail: 8, tilt: 0, belly: 1, shrink: 0},
  hungry: {eyes: 'open', pupil: 1.2, brows: {inner: -8, outer: -4}, mouth: 'tongue', look: {x: 0, y: -0.3}, effects: [], pose: 'hands_on_belly', tail: 0, tilt: 0, belly: 1, shrink: 0},
  satisfied: {eyes: 'closed', pupil: 1, brows: {inner: -6, outer: -2}, mouth: 'calm', look: {x: 0, y: 0}, effects: [], pose: 'hands_on_belly', tail: 4, tilt: -4, belly: 1.15, shrink: 0},
  surprised: {eyes: 'wide', pupil: 0.7, brows: {inner: -22, outer: -16}, mouth: 'o', look: {x: 0, y: 0}, effects: [], pose: 'arms_down', tail: 0, tilt: 0, belly: 1, shrink: 0},
  scared: {eyes: 'wide', pupil: 0.6, brows: {inner: -20, outer: -6}, mouth: 'wavy', look: {x: -0.3, y: 0.2}, effects: ['sweat'], pose: 'hands_on_head', tail: -25, tilt: 0, belly: 1, shrink: 0.12},
  sad: {eyes: 'sad', pupil: 1, brows: {inner: -16, outer: 8}, mouth: 'frown', look: {x: 0, y: 0.5}, effects: ['tears'], pose: 'arms_down', tail: -35, tilt: -5, belly: 1, shrink: 0.05},
  angry: {eyes: 'angry', pupil: 1, brows: {inner: 18, outer: -10}, mouth: 'clenched', look: {x: 0, y: 0}, effects: ['anger'], pose: 'tense', tail: 15, tilt: 0, belly: 1, shrink: 0},
  confused: {eyes: 'asym', pupil: 1, brows: {inner: 0, outer: -14}, mouth: 'wavy', look: {x: 0.5, y: -0.5}, effects: ['question'], pose: 'hands_on_head', tail: 0, tilt: 10, belly: 1, shrink: 0},
  desperate: {eyes: 'wide', pupil: 0.6, brows: {inner: -24, outer: -4}, mouth: 'scream', look: {x: 0, y: 0}, effects: ['sweat'], pose: 'hands_on_head', tail: -10, tilt: 0, belly: 1, shrink: 0},
  defeated: {eyes: 'half', pupil: 1, brows: {inner: -12, outer: 10}, mouth: 'frown', look: {x: 0, y: 0.7}, effects: [], pose: 'arms_down', tail: -50, tilt: -8, belly: 0.9, shrink: 0.18},
} satisfies Record<string, JurecoFace>;

export type JurecoExpression = keyof typeof JURECO_EXPRESSIONS;
export const JURECO_EXPRESSION_NAMES = Object.keys(JURECO_EXPRESSIONS) as JurecoExpression[];
