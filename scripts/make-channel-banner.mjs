// Banner do canal (YouTube 2560×1440, área segura 1546×423). Uso: node scripts/make-channel-banner.mjs
import {createRequire} from 'node:module'; const {chromium} = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
const ref = 'data:image/webp;base64,' + fs.readFileSync('assets/channel/banner_arte_criador.webp').toString('base64');
const W = 2560, H = 1440, SW = 1546, SH = 423, SX = (W - SW) / 2, SY = (H - SH) / 2;
const s = 0.74, iw = 2000 * s, ih = 667 * s, ix = (W - iw) / 2, iy = SY - 30 * s;
// decorações da marca fora da área segura (moedas, %, setas, brilhos) — desenho próprio
const coin = (x, y, r, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot})"><circle r="${r}" fill="#FFD447" stroke="#161616" stroke-width="${r * .12}"/><circle r="${r * .7}" fill="none" stroke="#E0A800" stroke-width="${r * .08}"/><text y="${r * .32}" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="${r * .8}" fill="#B07A00">R$</text></g>`;
const spark = (x, y, k, c = '#FF902F') => `<g transform="translate(${x},${y}) scale(${k})" stroke="${c}" stroke-width="7" stroke-linecap="round"><path d="M0,-34 L0,-14 M24,-24 L12,-10 M-24,-24 L-12,-10"/></g>`;
const arrow = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})" fill="none" stroke="#168A55" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M0,90 L60,40 L100,65 L170,0"/><path d="M130,0 L170,0 L170,40"/></g>`;
const bars = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})" stroke="#161616" stroke-width="6">${[50, 85, 120, 165].map((h, i) => `<rect x="${i * 46}" y="${-h}" width="34" height="${h}" rx="5" fill="${i === 3 ? '#168A55' : '#3FB27A'}"/>`).join('')}</g>`;
const pct = (x, y, k, rot) => `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" font-family="Arial Black,Arial" font-weight="900" font-size="${70 * k}" fill="#EF3434" opacity=".18">%</text>`;
const dots = [];
for (let y = 40; y < H; y += 90) for (let x = 40 + ((y / 90) % 2) * 45; x < W; x += 90) dots.push(`<circle cx="${x}" cy="${y}" r="5" fill="#E8D3AE" opacity=".55"/>`);
const html = `<!doctype html><html><body style="margin:0"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="fx" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".025" stop-color="#fff"/><stop offset=".975" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="fy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".03" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <mask id="mx"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="url(#fx)"/></mask>
 <mask id="my"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="url(#fy)"/></mask>
</defs>
<rect width="${W}" height="${H}" fill="#FFF2DB"/>
${dots.join('')}
<path d="M0,${H - 150} Q${W / 2},${H - 260} ${W},${H - 150} L${W},${H} L0,${H} Z" fill="#168A55"/>
<path d="M0,${H - 120} Q${W / 2},${H - 225} ${W},${H - 120}" fill="none" stroke="#FFD447" stroke-width="14"/>
<path d="M0,150 Q${W / 2},260 ${W},150 L${W},0 L0,0 Z" fill="#168A55"/>
<path d="M0,120 Q${W / 2},225 ${W},120" fill="none" stroke="#FF902F" stroke-width="14"/>
<!-- esquerda (visível no computador e na TV) -->
${arrow(120, 640, 1.25)}${bars(150, 900, 1.2)}${coin(440, 690, 46, -12)}${coin(425, 835, 34, 10)}${spark(300, 600, 1.3)}${pct(60, 600, 1.2, -14)}
<!-- direita -->
${coin(2140, 660, 50, 12)}${coin(2150, 820, 34, 4)}${coin(2300, 750, 42, -8)}${arrow(2250, 790, 1.1)}${spark(2440, 640, 1.4)}${pct(2420, 900, 1.2, 12)}${spark(2280, 620, 1.0, '#168A55')}
<g mask="url(#mx)"><g mask="url(#my)"><image href="${ref}" x="${ix}" y="${iy}" width="${iw}" height="${ih}"/></g></g>
</svg></body></html>`;
const b = await chromium.launch();
const p = await b.newPage({viewport: {width: W, height: H}, deviceScaleFactor: 1});
await p.setContent(html);
await p.screenshot({path: 'assets/channel/banner_youtube_2560x1440.png'});
// versão de conferência com as áreas de corte
await p.evaluate(({SX, SY, SW, SH, W}) => {
  const svg = document.querySelector('svg');
  let k = 0; const add = (x, y, w, h, c, label) => { k++; { svg.insertAdjacentHTML('beforeend', `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="24 14"/><text x="${x + 14}" y="${y - 14 - (3 - k) * 40}" font-family="Arial" font-weight="700" font-size="32" fill="${c}">${label}</text>`); } };
  add(0, SY, W, SH, '#7952B3', 'Computador (2560×423)');
  add((W - 1855) / 2, SY, 1855, SH, '#EF3434', 'Tablet (1855×423)');
  add(SX, SY, SW, SH, '#161616', 'Área segura / celular (1546×423)');
}, {SX, SY, SW, SH, W});
await p.screenshot({path: 'assets/channel/banner_youtube_guia_areas.png'});
await b.close();
console.log({ix, iy, iw, ih, safe: [SX, SY, SX + SW, SY + SH]});
