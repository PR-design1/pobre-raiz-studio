// Copia a narração de cada episódio (fonte: episodes/<ID>/) para assets/episodes/<ID>/,
// a pasta pública lida pelo Remotion. A fonte oficial continua em episodes/ (decisão C3).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const src = path.join(root, 'episodes');
let n = 0;
for (const id of fs.readdirSync(src)) {
  const dir = path.join(src, id);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir)) {
    if (/_(narracao|fala\d)_.*\.(wav|mp3)$/i.test(f)) {
      const outDir = path.join(root, 'assets', 'episodes', id);
      fs.mkdirSync(outDir, {recursive: true});
      fs.copyFileSync(path.join(dir, f), path.join(outDir, f));
      console.log(`copiado: episodes/${id}/${f} -> assets/episodes/${id}/${f}`);
      n++;
    }
  }
}
console.log(`${n} arquivo(s) de narração sincronizado(s).`);
