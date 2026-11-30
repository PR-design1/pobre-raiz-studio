// Formatos e taxa de quadros oficiais (13.25 / 15.21)
export const FPS = 30; // episódios até a semana 1 (já finalizados)
// D25 (30/11/2026): vídeos NOVOS usam 60 qps + desfoque de movimento (<Episodio60> em scenes/Episodio60.tsx)
export const FPS_V4 = 60;

export const FORMATS = {
  vertical: {width: 1080, height: 1920, label: '9:16 · Shorts, Reels e TikTok'},
  horizontal: {width: 1920, height: 1080, label: '16:9 · YouTube tradicional'},
} as const;

export type FormatName = keyof typeof FORMATS;

export const secondsToFrames = (seconds: number): number => Math.round(seconds * FPS);
