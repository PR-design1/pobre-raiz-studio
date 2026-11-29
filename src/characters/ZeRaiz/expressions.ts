// Expressões oficiais de Zé Raiz (3.8 e 13.8), baseadas na folha de referência.
// Boca expressa emoção e nunca simula fala (2.5 / 3.11).

export type EyeType = 'open' | 'wide' | 'closed_happy' | 'closed_relaxed' | 'half' | 'angry' | 'sad' | 'sparkle';
export type MouthType = 'grin' | 'smile' | 'frown' | 'o' | 'clenched' | 'scream' | 'wobble' | 'smirk' | 'flat' | 'flat_down';
export type Effect = 'tears' | 'sweat' | 'sweat_both' | 'anger' | 'surprise_lines' | 'question' | 'sparkles' | 'gloom' | 'forehead';

export type FaceDef = {
  eyes: EyeType;
  // sobrancelhas: deslocamento vertical da ponta interna e da externa (negativo = sobe)
  brows: {inner: number; outer: number; wave?: boolean; asym?: number};
  mouth: MouthType;
  look: {x: number; y: number}; // direção do olhar (-1..1)
  headTilt: number; // graus
  effects: Effect[];
};

export const ZE_EXPRESSIONS = {
  neutral: {eyes: 'open', brows: {inner: 0, outer: 0}, mouth: 'smile', look: {x: 0, y: 0}, headTilt: 0, effects: []},
  happy: {eyes: 'closed_happy', brows: {inner: -10, outer: -8}, mouth: 'grin', look: {x: 0, y: 0}, headTilt: 3, effects: []},
  laughing: {eyes: 'closed_happy', brows: {inner: -14, outer: -10}, mouth: 'grin', look: {x: 0, y: 0}, headTilt: -6, effects: ['sparkles']},
  excited: {eyes: 'sparkle', brows: {inner: -16, outer: -12}, mouth: 'grin', look: {x: 0, y: -0.2}, headTilt: 0, effects: ['sparkles']},
  sad: {eyes: 'sad', brows: {inner: -16, outer: 8}, mouth: 'frown', look: {x: 0, y: 0.5}, headTilt: -5, effects: ['tears']},
  angry: {eyes: 'angry', brows: {inner: 16, outer: -8}, mouth: 'clenched', look: {x: 0, y: 0}, headTilt: 0, effects: ['anger']},
  scared: {eyes: 'wide', brows: {inner: -20, outer: -10, wave: true}, mouth: 'scream', look: {x: 0.2, y: 0}, headTilt: 0, effects: ['sweat_both', 'gloom', 'forehead']},
  surprised: {eyes: 'wide', brows: {inner: -22, outer: -18}, mouth: 'o', look: {x: 0, y: 0}, headTilt: 0, effects: ['surprise_lines', 'forehead']},
  worried: {eyes: 'sad', brows: {inner: -16, outer: 6}, mouth: 'wobble', look: {x: 0.3, y: 0.3}, headTilt: 0, effects: ['sweat', 'forehead']},
  confused: {eyes: 'open', brows: {inner: 0, outer: 0, asym: -16}, mouth: 'flat', look: {x: 0.5, y: -0.6}, headTilt: 8, effects: ['question']},
  thinking: {eyes: 'open', brows: {inner: -4, outer: -2, asym: -10}, mouth: 'smirk', look: {x: 0.7, y: -0.8}, headTilt: 5, effects: []},
  confident: {eyes: 'half', brows: {inner: 4, outer: -6}, mouth: 'smirk', look: {x: 0, y: 0}, headTilt: -4, effects: []},
  relieved: {eyes: 'closed_relaxed', brows: {inner: -8, outer: 4}, mouth: 'smile', look: {x: 0, y: 0}, headTilt: -4, effects: ['sweat']},
  determined: {eyes: 'angry', brows: {inner: 10, outer: -4}, mouth: 'flat', look: {x: 0, y: 0}, headTilt: 0, effects: []},
  disappointed: {eyes: 'half', brows: {inner: -8, outer: 6}, mouth: 'flat_down', look: {x: -0.2, y: 0.7}, headTilt: -6, effects: []},
} satisfies Record<string, FaceDef>;

export type ZeExpression = keyof typeof ZE_EXPRESSIONS;
export const ZE_EXPRESSION_NAMES = Object.keys(ZE_EXPRESSIONS) as ZeExpression[];
