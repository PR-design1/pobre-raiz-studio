// Áreas seguras (13.26). Margens em fração da altura/largura do quadro.
// Valores aproximados das interfaces atuais; ajustar conforme a plataforma.
import type {FormatName} from './video';

export type SafeArea = {top: number; bottom: number; left: number; right: number; descricao: string};

export const SAFE_AREAS: Record<FormatName, Record<string, SafeArea>> = {
  vertical: {
    shorts: {top: 0.08, bottom: 0.2, left: 0.05, right: 0.13, descricao: 'YouTube Shorts: título/descrição embaixo, botões à direita'},
    reels: {top: 0.08, bottom: 0.22, left: 0.05, right: 0.13, descricao: 'Instagram Reels'},
    tiktok: {top: 0.09, bottom: 0.2, left: 0.05, right: 0.14, descricao: 'TikTok'},
  },
  horizontal: {
    youtube: {top: 0.05, bottom: 0.1, left: 0.05, right: 0.05, descricao: 'YouTube tradicional (barra de controles embaixo)'},
  },
};
