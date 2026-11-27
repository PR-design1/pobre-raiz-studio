// Configuração global do Remotion — Pobre Raiz Studio (Cap. 13.27)
import {Config} from '@remotion/cli/config';

Config.setEntryPoint('./src/index.ts');
// assets/ é a pasta pública: fontes, áudios e referências (13.3)
Config.setPublicDir('./assets');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setColorSpace('bt709'); // faixa de cor padrão de vídeo (Rec.709, yuv420p)
Config.setOverwriteOutput(true);

// Opcional: navegador já instalado na máquina (ex.: ambiente de nuvem).
// No Windows, deixe sem definir: o Remotion baixa o navegador automaticamente.
if (process.env.REMOTION_BROWSER_EXECUTABLE) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
}
// Opcional: limitar a concorrência de renderização em notebooks (13.28).
if (process.env.REMOTION_CONCURRENCY) {
  Config.setConcurrency(Number(process.env.REMOTION_CONCURRENCY));
}
