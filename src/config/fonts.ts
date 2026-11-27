// Carrega as fontes oficiais a partir de assets/fonts (arquivos locais, licença SIL OFL 1.1).
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';
import {FONTS} from './brand';

const files: {family: string; file: string; weight: string}[] = [
  {family: FONTS.titulo, file: 'fredoka-latin-500-normal.woff2', weight: '500'},
  {family: FONTS.titulo, file: 'fredoka-latin-600-normal.woff2', weight: '600'},
  {family: FONTS.titulo, file: 'fredoka-latin-700-normal.woff2', weight: '700'},
  {family: FONTS.numeros, file: 'nunito-latin-800-normal.woff2', weight: '800'},
  {family: FONTS.numeros, file: 'nunito-latin-900-normal.woff2', weight: '900'},
  {family: FONTS.reserva, file: 'baloo-2-latin-800-normal.woff2', weight: '800'},
];

export const fontsReady = Promise.all(
  files.map((f) => loadFont({family: f.family, url: staticFile(`fonts/${f.file}`), weight: f.weight, format: 'woff2'})),
);
