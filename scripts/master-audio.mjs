// Masterização final do áudio (12.20 / decisão D2): normaliza o MIX do vídeo final para
// ~ -14 LUFS e true peak <= -1 dBTP, 48 kHz estéreo, sem reencodar a imagem.
// A narração original nunca é alterada; só o mix exportado recebe ganho.
// Uso: node scripts/master-audio.mjs renders/EP001_raw.mp4 renders/EP001_final_vertical.mp4
import {spawnSync} from 'node:child_process';

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error('Uso: node scripts/master-audio.mjs <entrada.mp4> <saida.mp4>');
  process.exit(1);
}
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const ff = (args) => spawnSync(npx, ['remotion', 'ffmpeg', ...args], {encoding: 'utf8', shell: process.platform === 'win32'});

// 1ª passagem: medir
const probe = ff(['-hide_banner', '-i', input, '-vn', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']);
const m = (probe.stderr || '').match(/\{[\s\S]*?\}/g);
if (!m) {
  console.error('Não foi possível medir o loudness.\n', probe.stderr);
  process.exit(1);
}
const j = JSON.parse(m[m.length - 1]);
// 2ª passagem: aplicar com as medições
const filter = `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`;
const run = ff(['-y', '-hide_banner', '-i', input, '-c:v', 'copy', '-af', filter, '-ar', '48000', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', output]);
if (run.status !== 0) {
  console.error(run.stderr);
  process.exit(run.status ?? 1);
}
console.log(`Masterizado: ${output} (entrada ${j.input_i} LUFS -> alvo -14 LUFS, TP <= -1.5 dBTP, margem para o AAC)`);
