// Marca d'água do canal (YouTube "Marca da imagem"): iniciais P R, fundo transparente.
// Gera 600×600 (mestre) e 150×150 (tamanho recomendado pelo YouTube). Uso: node scripts/make-watermark.mjs
import {createRequire} from 'node:module';
import fs from 'node:fs';
const {chromium} = createRequire(import.meta.url)('playwright');
const font = fs.readFileSync('assets/fonts/baloo-2-latin-800-normal.woff2').toString('base64');
const svg = (S) => `<svg width="${S}" height="${S}" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
  <circle cx="300" cy="300" r="282" fill="#161616"/>
  <circle cx="300" cy="300" r="262" fill="#FFFFFF"/>
  <circle cx="300" cy="300" r="244" fill="#161616"/>
  <circle cx="300" cy="300" r="232" fill="#168A55"/>
  <path d="M110,230 A205,205 0 0 1 400,105" fill="none" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" opacity=".22"/>
  <g font-family="Baloo" font-weight="800" font-size="330" text-anchor="middle" stroke="#161616" stroke-width="26" stroke-linejoin="round" paint-order="stroke">
    <text x="208" y="418" fill="#FFFFFF" transform="rotate(-6 208 300)">P</text>
    <text x="394" y="418" fill="#FFD447" transform="rotate(6 394 300)">R</text>
  </g>
</svg>`;
const b = await chromium.launch();
for (const S of [600, 150]) {
  const p = await b.newPage({viewport: {width: S, height: S}, deviceScaleFactor: 1});
  await p.setContent(`<html><head><style>@font-face{font-family:Baloo;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:800}html,body{margin:0;background:transparent}</style></head><body>${svg(S)}</body></html>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({path: `assets/channel/marca_dagua_PR_${S}x${S}.png`, omitBackground: true});
}
await b.close();
console.log('ok');
