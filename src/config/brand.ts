// Identidade visual central (Caps. 02, 13.4, 14.13 e decisão D1 do criador).
// Nenhum componente deve declarar cores ou fontes próprias: sempre importar daqui.

export const PALETTE = {
  verde: '#168A55',
  laranja: '#FF902F',
  amarelo: '#FFD447',
  azulClaro: '#69C5E8',
  creme: '#FFF4DF',
  vermelho: '#EF3434',
  roxo: '#7952B3',
  marrom: '#8B5E3C',
  azulEscuro: '#243B53',
  branco: '#FFFFFF',
  preto: '#161616',
} as const;

export type PaletteName = keyof typeof PALETTE;

// Significado das cores (14.13)
export const SEMANTIC = {
  progresso: PALETTE.verde,
  alerta: PALETTE.vermelho,
  atencao: PALETTE.amarelo,
  srJuros: PALETTE.roxo,
  protagonista: PALETTE.laranja,
  contorno: PALETTE.preto,
  fundoPadrao: PALETTE.creme,
} as const;

// Espessuras de contorno (2.1: grossos e uniformes), em px na resolução de referência 1080 de largura
export const OUTLINE = {
  personagem: 8, // estilo v3: contorno mais forte
  objeto: 6,
  cenario: 4,
  detalhe: 3,
} as const;

// Fontes oficiais (2.10 / 14.14; distribuição aprovada pelo criador — P7)
export const FONTS = {
  titulo: 'Fredoka', // títulos, legendas, chamadas
  numeros: 'Nunito', // valores, porcentagens, gráficos
  reserva: 'Baloo 2',
} as const;

// Valor pronto para o CSS (aspas obrigatórias em nomes com espaço/número, ex.: 'Baloo 2')
export const fontFamily = (name: string): string => `'${name}', sans-serif`;

// Cores dos personagens na paleta oficial (D1). Valores marcados como "variação"
// não têm equivalente na paleta e usam variação de tonalidade permitida pelo 2.2.
export const CHARACTER_COLORS = {
  ze_raiz: {
    bone: PALETTE.verde,
    camiseta: PALETTE.laranja,
    calca: PALETTE.azulEscuro,
    pele: PALETTE.creme,
    sapato: PALETTE.preto,
    sola: PALETTE.branco,
    oculos: PALETTE.preto,
  },
  dona_raiz: {
    camiseta: PALETTE.amarelo,
    elastico: PALETTE.amarelo,
    brincos: PALETTE.amarelo,
    calca: '#2C67A3', // variação
    cabelo: '#593119', // variação
    pele: PALETTE.creme,
    sapato: PALETTE.preto,
  },
  sr_juros: {
    terno: PALETTE.roxo,
    gravata: PALETTE.amarelo,
    botao: PALETTE.amarelo,
    camisa: PALETTE.branco,
    cabelo: PALETTE.preto,
    cabeloBrilho: '#595858', // variação
    pele: PALETTE.creme,
    sapato: PALETTE.preto,
  },
  juninho_ostentacao: {
    bone: PALETTE.vermelho,
    tenis: PALETTE.vermelho,
    tenisDetalhe: PALETTE.branco,
    camiseta: '#0F5DC4', // variação
    corrente: PALETTE.amarelo,
    relogio: PALETTE.amarelo,
    calca: '#373133', // variação
    pele: PALETTE.creme,
  },
  seu_real: {
    sueter: PALETTE.verde,
    gola: PALETTE.creme,
    calca: PALETTE.marrom,
    sapato: '#412D26', // variação
    cabelo: '#B8B8B8', // variação
    pele: '#FDC792', // variação (pêssego claro, 7.2)
    caderno: PALETTE.marrom,
  },
  jureco: {
    corpo: PALETTE.vermelho,
    barriga: PALETTE.amarelo,
    chifres: PALETTE.amarelo,
    manchas: '#B91A15', // variação
    olhos: PALETTE.branco,
    dentes: PALETTE.branco,
  },
} as const;
