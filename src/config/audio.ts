// Referências de áudio (12.20 / 12.24). Ajustes finais por audição.
export const AUDIO = {
  sampleRate: 48000,
  canais: 'estereo',
  loudnessAlvoLUFS: -14,
  truePeakMaxDBTP: -1,
  trilhaAbaixoDaVozDB: {min: 15, max: 25},
} as const;

// Converte decibéis em volume linear para <Audio volume={...}>
export const dbToGain = (db: number): number => Math.pow(10, db / 20);
