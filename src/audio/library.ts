// Biblioteca sonora oficial (12.14 / 12.16 / 12.17 / 12.23). Todos os arquivos são originais,
// sintetizados por scripts/synth_sfx.py (licença: propriedade do canal).
export const SFX = {
  pop: 'audio/sound_effects/sfx_pop_01.wav',
  boing: 'audio/sound_effects/sfx_boing_01.wav',
  whoosh: 'audio/sound_effects/sfx_whoosh_01.wav',
  notification: 'audio/sound_effects/sfx_notification_01.wav',
  paymentApproved: 'audio/sound_effects/sfx_payment_approved_01.wav',
  drawerClick: 'audio/sound_effects/sfx_drawer_click_01.wav',
  stamp: 'audio/sound_effects/sfx_stamp_01.wav',
  coin: 'audio/sound_effects/sfx_coin_01.wav',
  tick: 'audio/sound_effects/sfx_tick_01.wav',
  surprise: 'audio/sound_effects/sfx_surprise_01.wav',
  cashRegister: 'audio/sound_effects/sfx_cash_register_01.wav',
  jurecoSpawn: 'audio/character_sounds/jureco/sfx_jureco_spawn_01.wav',
  jurecoEat: 'audio/character_sounds/jureco/sfx_jureco_eat_01.wav',
  jurecoGrow: 'audio/character_sounds/jureco/sfx_jureco_grow_01.wav',
  jurecoShrink: 'audio/character_sounds/jureco/sfx_jureco_shrink_01.wav',
  jurecoDisappear: 'audio/character_sounds/jureco/sfx_jureco_disappear_01.wav',
  jurecoStep: 'audio/character_sounds/jureco/sfx_jureco_step_01.wav',
  jurecoBounce: 'audio/character_sounds/jureco/sfx_jureco_bounce_01.wav',
  jurecoSurprise: 'audio/character_sounds/jureco/sfx_jureco_surprise_01.wav',
  jurecoDefeat: 'audio/character_sounds/jureco/sfx_jureco_defeat_01.wav',
  brandSignature: 'audio/brand/brand_signature_01.wav',
} as const;

export type SfxName = keyof typeof SFX;
