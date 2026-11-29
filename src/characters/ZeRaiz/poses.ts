// Poses corporais de Zé Raiz (13.9). Ângulos em graus (0° = para baixo).
// raise = abertura do braço para fora; bend = dobra do antebraço em relação ao braço.
// Valores do lado direito da tela; o lado esquerdo é espelhado automaticamente.

export type HandShape = 'fist' | 'open' | 'point' | 'thumbs_up' | 'hold' | 'grip'; // grip = segurando o celular pela lateral (dedos detalhados)
export type ArmPose = {raise: number; bend: number; hand: HandShape};
export type PoseDef = {left: ArmPose; right: ArmPose; chest?: number; headTilt?: number; crouch?: number};

const rest: ArmPose = {raise: 8, bend: 5, hand: 'fist'};

export const ZE_POSES = {
  standing: {left: rest, right: rest},
  hands_on_hips: {left: {raise: 40, bend: -74, hand: 'fist'}, right: {raise: 40, bend: -74, hand: 'fist'}, chest: 1},
  arms_crossed: {left: {raise: 18, bend: -150, hand: 'fist'}, right: {raise: 22, bend: -145, hand: 'fist'}},
  hands_on_head: {left: {raise: 155, bend: 22, hand: 'open'}, right: {raise: 155, bend: 22, hand: 'open'}, crouch: 6},
  pointing: {left: rest, right: {raise: 84, bend: 4, hand: 'point'}},
  thumbs_up: {left: {raise: 40, bend: -74, hand: 'fist'}, right: {raise: 25, bend: 145, hand: 'thumbs_up'}},
  holding_phone: {left: rest, right: {raise: 15, bend: -148, hand: 'grip'}},
  holding_wallet: {left: {raise: 15, bend: -148, hand: 'hold'}, right: rest},
  holding_phone_and_wallet: {left: {raise: 15, bend: -148, hand: 'hold'}, right: {raise: 15, bend: -148, hand: 'grip'}},
  celebrating: {left: {raise: 152, bend: 14, hand: 'open'}, right: {raise: 152, bend: 14, hand: 'open'}},
  thinking: {left: {raise: 18, bend: -135, hand: 'fist'}, right: {raise: 22, bend: -158, hand: 'fist'}, headTilt: 6},
  worried: {left: {raise: 150, bend: 30, hand: 'open'}, right: {raise: 150, bend: 30, hand: 'open'}},
  defeated: {left: {raise: 6, bend: 0, hand: 'open'}, right: {raise: 6, bend: 0, hand: 'open'}, chest: -1, headTilt: -8, crouch: 10},
  presenting: {left: rest, right: {raise: 60, bend: 40, hand: 'open'}},
  checking_pockets: {left: {raise: 26, bend: -70, hand: 'open'}, right: {raise: 26, bend: -70, hand: 'open'}},
} satisfies Record<string, PoseDef>;

export type ZePose = keyof typeof ZE_POSES;
export const ZE_POSE_NAMES = Object.keys(ZE_POSES) as ZePose[];
