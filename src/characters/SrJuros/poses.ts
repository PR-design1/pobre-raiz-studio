// Poses próprias do Sr. Juros (5.9). Usa o mesmo esqueleto do Zé (rig compartilhado);
// as poses gerais (standing, pointing, presenting, hands_on_head, defeated...) vêm de ZE_POSES.
import type {PoseDef} from '../ZeRaiz/poses';

export const SR_JUROS_POSES = {
  // mãos juntas na frente do peito (esfregando as mãos: satisfação/ganância)
  rubbing_hands: {left: {raise: 16, bend: -122, hand: 'fist'}, right: {raise: 16, bend: -122, hand: 'fist'}, chest: 1},
  // ajeitando a gravata / o paletó (confiança)
  adjusting_tie: {left: {raise: 8, bend: 5, hand: 'fist'}, right: {raise: 14, bend: -150, hand: 'fist'}, chest: 1, headTilt: -4},
  // reverência teatral ao entrar em cena
  bow: {left: {raise: 10, bend: -110, hand: 'open'}, right: {raise: 70, bend: 30, hand: 'open'}, headTilt: 10, crouch: 8},
  // oferta: mostra algo com as duas mãos abertas
  offering: {left: {raise: 55, bend: 35, hand: 'open'}, right: {raise: 55, bend: 35, hand: 'open'}, chest: 1},
} satisfies Record<string, PoseDef>;

export type SrJurosOwnPose = keyof typeof SR_JUROS_POSES;
