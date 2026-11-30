// Thumbnails da semana 2 (07–13/12/2026): vetoriais, no estilo dos vídeos (D23 revogada), com o cenário de cada episódio
// levemente desfocado e escurecido, personagens grandes com expressão forte, o objeto-chave em destaque e o texto da
// thumbnail (do roteiro, D24) em letras grossas. Canto inferior direito livre (duração do YouTube). Horizontal 1280×720
// e vertical (capa do Shorts/TikTok) no mesmo componente.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {SceneView, type SceneLayer} from '../../camera/Camera';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';
import {ArvoreNatalLinda} from '../../props/ArvoreNatalLinda';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Figurante} from '../../characters/Elenco/Figurante';
import {DonaRaiz, Juninho} from '../../characters/Elenco/FamiliaRaiz';
import {churrascoLayers, CHURRASCO} from '../../backgrounds/churrasco_familia/ChurrascoFamilia';
import {lojaNatalLayers, LOJA_NATAL} from '../../backgrounds/loja_natal/LojaNatal';
import {pontoLayers, PONTO} from '../../backgrounds/ponto_onibus/PontoOnibus';
import {holandaLayers} from '../../backgrounds/holanda_1637/Holanda1637';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {firmaLayers, FIRMA} from '../../backgrounds/firma_confraternizacao/FirmaConfraternizacao';
import {museuLayers, MUSEU} from '../../backgrounds/museu_dos_tipos/MuseuDosTipos';
import {casaMaeLayers, CASA_MAE} from '../../backgrounds/casa_mae_ze/CasaMaeZe';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {PRIMO_NANDO, PastaNegocios} from '../tests/ChurrascoTeste';
import {CartazNegocio} from '../../props/PrimoNegocios';
import {DONA_CIDA} from '../episodes/CAUSOS002';
import {TAVINHO_CASUAL} from '../episodes/CAUSOS001';
import {BETO, CalendarioFolheia} from '../../props/DepoisEuTePago';
import {ListaPapel} from '../../props/ListaTeto';
import {BolhaSabao} from '../../props/Bolhas';
import {PIETER} from '../tests/Historia02Teste';
import {CarroApp} from '../../props/CarroApp';
import {PresenteGigante, FilaParcelas} from '../../props/AmigoSecreto';
import {QrGigante, MOCA_DO_PIX} from '../../props/AmigoSecretoTipos';
import {Lupa} from '../../props/GolpeBoleto';
import {TelaPix, PIX_ERRADO} from '../../props/PixConfere';

const K = PALETTE.preto;
const TulipaGrande: React.FC = () => (
  <g transform="scale(1.6)">
    <path d="M0,40 L0,-60" stroke="#2E8B57" strokeWidth={10} />
    <path d="M0,0 Q30,-10 36,-40" fill="none" stroke="#2E8B57" strokeWidth={10} />
    <path d="M-34,-60 Q-40,-110 -14,-100 L0,-130 L14,-100 Q40,-110 34,-60 Q0,-40 -34,-60 Z" fill="#E63946" stroke="#1E1E1E" strokeWidth={6} />
    <path d="M-10,-104 L-6,-60 M10,-104 L6,-60" stroke="#FFFFFF" strokeWidth={6} />
  </g>
);
const T = fontFamily(FONTS.titulo);

/** Texto da thumbnail: linhas grossas com contorno e sombra; a linha de destaque em amarelo sobre faixa vermelha. */
export const Titulo: React.FC<{linhas: {txt: string; cor?: string; faixa?: boolean}[]; x: number; y: number; s: number; rot?: number}> = ({linhas, x, y, s, rot = -3}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    {linhas.map((l, i) => {
      const yy = i * 128, size = 112;
      const w = l.txt.length * size * 0.62 + 60;
      return (
        <g key={i} transform={`translate(0,${yy})`}>
          {l.faixa ? <path d={`M-30,${-size * 0.95} L${w},${-size * 1.02} L${w + 14},${size * 0.28} L-20,${size * 0.32} Z`} fill={PALETTE.vermelho} stroke={K} strokeWidth={8} strokeLinejoin="round" /> : null}
          <text x={6} y={8} fontFamily={T} fontWeight={800} fontSize={size} fill={K} stroke={K} strokeWidth={26} strokeLinejoin="round">{l.txt}</text>
          <text fontFamily={T} fontWeight={800} fontSize={size} fill={l.cor ?? PALETTE.branco} stroke={K} strokeWidth={18} strokeLinejoin="round" paintOrder="stroke">{l.txt}</text>
        </g>
      );
    })}
  </g>
);

/** Moldura comum: cenário (desfocado e um pouco escurecido à esquerda, onde fica o texto) + mundo + texto. */
export const Thumb: React.FC<{
  layers: {background: SceneLayer[]; foreground: SceneLayer[]};
  mundo: React.ReactNode;
  camH: {x: number; y: number; zoom: number};
  camV: {x: number; y: number; zoom: number};
  titulo: {txt: string; cor?: string; faixa?: boolean}[];
  frente?: (v: boolean) => React.ReactNode;
}> = ({layers, mundo, camH, camV, titulo, frente}) => {
  const {width, height} = useVideoConfig();
  const v = height > width;
  const bg: SceneLayer = {id: 'th-blur', screenSpace: true, node: <g />};
  return (
    <AbsoluteFill style={{backgroundColor: '#222'}}>
      <div style={{position: 'absolute', inset: 0, filter: 'blur(3px) saturate(1.15)'}}>
        <SceneView camera={v ? camV : camH} base={v ? camV : camH} layers={[...layers.background, bg]} />
      </div>
      <SceneView camera={v ? camV : camH} base={v ? camV : camH} layers={[{id: 'th-mundo', parallax: 1, node: mundo}, ...layers.foreground.filter((l) => !/frente|guirlanda|papeis|fita/.test(l.id))]} />
      <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="th-esq" x1={v ? '0' : '0'} y1="0" x2={v ? '0' : '1'} y2={v ? '1' : '0'}>
            <stop offset="0" stopColor="#000" stopOpacity={0.45} />
            <stop offset="0.45" stopColor="#000" stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect width={width} height={height} fill="url(#th-esq)" />
        {frente ? frente(v) : null}
        {v ? <Titulo linhas={titulo} x={70} y={260} s={0.95} /> : <Titulo linhas={titulo} x={48} y={150} s={0.78} />}
      </svg>
    </AbsoluteFill>
  );
};

/* ───── CAUSOS003 · Todo mundo tem um primo assim — "LUCRO GARANTIDO?" ───── */
export const CAUSOS003Thumbnail: React.FC = () => {
  const Y = CHURRASCO.characterY;
  return (
    <Thumb layers={churrascoLayers({t: 1})}
      camH={{x: 1500, y: 1180, zoom: 0.62}} camV={{x: 2100, y: Y - 540, zoom: 1.2}}
      titulo={[{txt: 'LUCRO'}, {txt: 'GARANTIDO?', cor: PALETTE.amarelo, faixa: true}]}
      mundo={(
        <g>
          {/* moedas de ouro com $ voando (o tema é "lucro") */}
          {([[1900, Y - 875, 78, -12, 1], [2045, Y - 790, 48, 18, 0.75], [1765, Y - 735, 44, -25, 0.8]] as const).map(([x, y, r, rot, sx], i) => (
            <g key={i} transform={`translate(${x},${y}) rotate(${rot}) scale(${sx},1)`}>
              <circle r={r} fill="#F2B63A" stroke={K} strokeWidth={7} />
              <circle r={r * 0.74} fill="#FFD54F" stroke="#C98A1B" strokeWidth={4} />
              <text y={r * 0.36} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={800} fontSize={r * 1.05} fill="#C98A1B">$</text>
              <path d={`M${-r * 0.5},${-r * 0.35} Q${-r * 0.3},${-r * 0.6} 0,${-r * 0.62}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
            </g>
          ))}
          {/* pilha de moedas no chão */}
          <g transform={`translate(2140,${Y + 30})`}>
            {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k === 3 ? 8 : 0},${-k * 18})`}><ellipse rx={52} ry={18} fill="#F2B63A" stroke={K} strokeWidth={5} /><path d="M-52,0 L-52,-6 M52,0 L52,-6" stroke={K} strokeWidth={5} /></g>)}
            <ellipse cy={-60} rx={52} ry={18} fill="#FFD54F" stroke={K} strokeWidth={5} />
            <text y={-50} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={800} fontSize={26} fill="#C98A1B">$</text>
          </g>
          {/* cartaz pendurado na parede (cordão + prego; sem o poste, que parecia sair da cabeça do Tavinho) */}
          <g transform={`translate(2330,${Y - 830}) rotate(5) scale(0.95)`}>
            <clipPath id="c3-cartaz"><rect x={-200} y={-160} width={400} height={215} /></clipPath>
            <path d="M-150,-148 L0,-250 L150,-148" fill="none" stroke="#5A3A1E" strokeWidth={7} strokeLinejoin="round" />
            <circle cx={0} cy={-252} r={13} fill="#9E9E9E" stroke={K} strokeWidth={5} />
            <g clipPath="url(#c3-cartaz)"><CartazNegocio n="moeda" s={1} /></g>
          </g>
          <Figurante look={TAVINHO_CASUAL} positionX={2360} positionY={Y - 20} scale={0.9} facing={-1} expression="surprised" pose="hands_on_head" animation="none" seed={13} />
          <Figurante look={PRIMO_NANDO} positionX={1925} positionY={Y + 60} scale={1.15} expression="excited" pose="presenting" animation="none" held={{left: <g transform="translate(0,70)"><PastaNegocios s={0.75} /></g>}} armOverride={{left: {raise: 8, bend: 4, hand: 'hold'}}} heldSize={{left: 80}} seed={41} />
        </g>
      )} />
  );
};

/* ───── EP007 · A lista que salvou o Natal do Zé — "ANTES DE COMPRAR…" ───── */
export const EP007Thumbnail: React.FC = () => {
  const Y = LOJA_NATAL.characterY;
  return (
    <Thumb layers={lojaNatalLayers({t: 1})}
      camH={{x: 1700, y: 1150, zoom: 0.6}} camV={{x: 2175, y: Y - 600, zoom: 0.95}}
      titulo={[{txt: 'ANTES DE'}, {txt: 'COMPRAR…', cor: PALETTE.amarelo, faixa: true}]}
      mundo={(
        <g>
          {/* lista acima das cabeças (antes cobria o rosto da Dona Raiz) */}
          <g transform="translate(2165,555) rotate(4)"><ListaPapel abre={1} itens={1} s={0.8} /></g>
          <g transform={`translate(2410,${Y + 185}) scale(0.85)`}><ArvoreNatalLinda t={1} /></g>
          <DonaRaiz positionX={1860} positionY={Y + 200} scale={1.15} expression="happy" pose="presenting" animation="none" seed={51} />
        </g>
      )} />
  );
};

/* ───── CAUSOS004 · "Depois eu te pago" — "SEMANA QUE VEM…" ───── */
export const CAUSOS004Thumbnail: React.FC = () => {
  const Y = PONTO.characterY;
  return (
    <Thumb layers={pontoLayers({t: 1})}
      camH={{x: 1750, y: 1150, zoom: 0.62}} camV={{x: 2210, y: Y - 560, zoom: 1.05}}
      titulo={[{txt: 'SEMANA'}, {txt: 'QUE VEM…', cor: PALETTE.amarelo, faixa: true}]}
      mundo={(
        <g>
          {/* brilho atrás do calendário (fica no mundo, atrás dos personagens) */}
          <ellipse cx={2290} cy={Y - 760} rx={330} ry={290} fill="#FFF3C4" opacity={0.3} />
          <Figurante look={TAVINHO_CASUAL} positionX={2550} positionY={Y - 10} scale={0.95} facing={-1} expression="angry" pose="arms_crossed" animation="none" seed={13} />
          <Figurante look={BETO} positionX={1975} positionY={Y + 60} scale={1.15} expression="happy" pose="presenting" animation="none" seed={61} />
        </g>
      )}
      frente={(v) => (v ? (
        // por cima do filtro de entardecer do cenário (senão o branco fica cinza); mesma posição do mundo
        <g transform={`translate(540,960) scale(1.05) translate(-2210,${-(Y - 560)})`}>
          {/* folhas de semanas passadas voando (o "semana que vem" que nunca chega) */}
          {([[1880, Y - 950, -18, 'SEMANA 1'], [2590, Y - 900, 16, 'SEMANA 2']] as const).map(([x, y, r, txt]) => (
            <g key={txt} transform={`translate(${x},${y}) rotate(${r})`}>
              <rect x={-120} y={-80} width={240} height={170} rx={10} fill="#FBF6EC" stroke={K} strokeWidth={7} />
              <rect x={-120} y={-80} width={240} height={42} rx={10} fill="#D63B3B" stroke={K} strokeWidth={7} />
              <text y={10} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={36} fill={K}>{txt}</text>
              <path d="M-70,30 L70,70 M70,30 L-70,70" stroke="#D63B3B" strokeWidth={10} strokeLinecap="round" />
            </g>
          ))}
          <g transform={`translate(2280,${Y - 780}) rotate(5)`}><CalendarioFolheia p={0.4} s={0.95} /></g>
          {/* nota de R$ 100 com asinhas fugindo */}
          <g transform={`translate(2522,${Y - 1130}) rotate(-8) scale(0.58)`}>
            {[-1, 1].map((k) => (
              <g key={k} transform={`scale(${k},1)`}>
                <path d="M130,-10 Q170,-130 320,-140 Q300,-108 318,-90 Q272,-80 290,-56 Q246,-48 258,-26 Q200,-16 130,24 Z" fill="#FFFFFF" stroke={K} strokeWidth={7} strokeLinejoin="round" />
                <path d="M170,-40 Q230,-90 300,-112 M175,-20 Q230,-60 272,-66 M180,0 Q220,-24 246,-34" fill="none" stroke="#9FB8D6" strokeWidth={5} strokeLinecap="round" />
              </g>
            ))}
            <rect x={-150} y={-75} width={300} height={150} rx={14} fill="#7CC48A" stroke={K} strokeWidth={8} />
            <rect x={-130} y={-56} width={260} height={112} rx={10} fill="none" stroke="#2E7D4F" strokeWidth={5} />
            <circle cx={-80} cy={0} r={34} fill="#A8DDB3" stroke="#2E7D4F" strokeWidth={5} />
            <text x={30} y={20} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={60} fill="#1E5E38">R$100</text>
          </g>
        </g>
      ) : null)} />
  );
};

/* ───── HISTORIA02 · As bolhas — "SÓ SOBE?" ───── */
export const HISTORIA02Thumbnail: React.FC = () => {
  const Y = 1700;
  return (
    <Thumb layers={holandaLayers({t: 1})}
      camH={{x: 1750, y: 1100, zoom: 0.6}} camV={{x: 2200, y: Y - 560, zoom: 1.1}}
      titulo={[{txt: 'ACHOU QUE'}, {txt: 'NUNCA IA CAIR…', cor: PALETTE.amarelo, faixa: true}]}
      mundo={(
        <g>
          <g transform="translate(2230,1080)"><BolhaSabao cresce={1} t={0.5} r={380} rotulo="" /></g>
          <Figurante look={PIETER} positionX={2150} positionY={Y + 40} scale={1.2} expression="excited" pose="presenting" animation="none" armOverride={{right: {raise: 130, bend: 20, hand: 'hold'}}} held={{right: <TulipaGrande />}} heldSize={{right: 60}} seed={110} />
          {/* rachadura na bolha */}
          <path d="M2470,800 l-40,60 l30,20 l-50,70" fill="none" stroke={K} strokeWidth={10} strokeLinecap="round" />
        </g>
      )}
      />
  );
};

/* ───── EP010 · Quando a renda muda todo mês — "MÊS BOM ≠ TODO MÊS" ───── */
export const EP010Thumbnail: React.FC = () => {
  const Y = RUA.characterY;
  return (
    <Thumb layers={ruaBairroLayers({t: 1, lights: 0.4})}
      camH={{x: 2900, y: Y - 330, zoom: 0.62}} camV={{x: 3180, y: Y - 570, zoom: 0.82}}
      titulo={[{txt: 'MÊS BOM'}, {txt: '≠ TODO MÊS', cor: PALETTE.amarelo, faixa: true}]}
      mundo={<g transform={`translate(3150,${Y + 230})`}><CarroApp roll={0} t={0} s={1.25} expressao="worried" passageiro={false} /></g>}
      frente={(v) => (
        <g>
        {v ? <CelularCorrida /> : null}
        <g transform={v ? 'translate(90,1090) scale(1.3)' : 'translate(840,300)'}>
          {[{h: 230, c: PALETTE.verde, l: '900'}, {h: 80, c: '#F4A261', l: '300'}].map((b, i) => (
            <g key={i} transform={`translate(${i * 150},0)`}>
              <rect x={0} y={-b.h} width={110} height={b.h} rx={10} fill={b.c} stroke={K} strokeWidth={7} />
              <text x={55} y={-b.h - 16} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#FFFFFF" stroke={K} strokeWidth={7} paintOrder="stroke">{b.l}</text>
            </g>
          ))}
        </g>
        </g>
      )} />
  );
};

/** Celular do app de corridas (genérico, sem marca): mapa com rota, valor da corrida e botão ACEITAR. */
const CelularCorrida: React.FC = () => (
  <g transform="translate(800,770) rotate(6)">
    <rect x={-215} y={-370} width={430} height={740} rx={50} fill="#1E1E22" stroke={K} strokeWidth={9} />
    <rect x={-190} y={-335} width={380} height={670} rx={30} fill="#FFFFFF" />
    <rect x={-50} y={-355} width={100} height={14} rx={7} fill="#3A3A3E" />
    {/* topo do app */}
    <path d="M-190,-305 Q-190,-335 -160,-335 L160,-335 Q190,-335 190,-305 L190,-250 L-190,-250 Z" fill="#1F8A5B" />
    <g transform="translate(-140,-292)">
      <path d="M-32,8 L-32,-4 Q-30,-10 -20,-11 L-10,-24 L14,-24 L26,-11 Q34,-9 34,-1 L34,8 Z" fill="#FFFFFF" />
      <path d="M-6,-19 L-6,-11 L-15,-11 Z M0,-19 L12,-19 L19,-11 L0,-11 Z" fill="#1F8A5B" />
      <circle cx={-16} cy={9} r={8} fill="#1F8A5B" stroke="#FFFFFF" strokeWidth={4} /><circle cx={18} cy={9} r={8} fill="#1F8A5B" stroke="#FFFFFF" strokeWidth={4} />
    </g>
    <text x={-95} y={-280} fontFamily={T} fontWeight={800} fontSize={34} fill="#FFFFFF">APP DE CORRIDA</text>
    {/* mapa */}
    <rect x={-190} y={-250} width={380} height={300} fill="#E8EFE4" />
    <path d="M-190,-160 L190,-190 M-190,-40 L190,-10 M-90,-250 L-60,50 M70,-250 L110,50" stroke="#FFFFFF" strokeWidth={22} />
    <rect x={-170} y={-130} width={70} height={60} rx={8} fill="#CFE3C4" /><rect x={120} y={-120} width={60} height={70} rx={8} fill="#CFE3C4" />
    <path d="M-120,10 L-70,-35 L-62,-120 L95,-130 L100,-200" fill="none" stroke="#3A86FF" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={-120} cy={10} r={16} fill="#1F8A5B" stroke={K} strokeWidth={5} />
    <path d="M100,-200 q-30,-30 0,-56 q30,26 0,56 Z" fill="#E63946" stroke={K} strokeWidth={5} transform="translate(0,6)" />
    <circle cx={100} cy={-226} r={9} fill="#FFFFFF" />
    {/* cartão da corrida */}
    <text x={-160} y={105} fontFamily={T} fontWeight={800} fontSize={34} fill="#5A5A60">Nova corrida</text>
    <text x={-160} y={170} fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={66} fill={K}>R$ 18,50</text>
    <text x={-160} y={210} fontFamily={T} fontWeight={800} fontSize={26} fill="#8A8A90">4,2 km · 12 min</text>
    <rect x={-160} y={235} width={320} height={80} rx={40} fill="#1F8A5B" stroke={K} strokeWidth={6} />
    <text y={290} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={42} fill="#FFFFFF">ACEITAR</text>
  </g>
);

/* ───── EP008 · Amigo secreto de R$ 50… — "12x PRA IMPRESSIONAR" ───── */
export const EP008Thumbnail: React.FC = () => {
  const Y = FIRMA.characterY;
  return (
    <Thumb layers={firmaLayers({t: 1})}
      camH={{x: 2000, y: 1150, zoom: 0.6}} camV={{x: 2450, y: Y - 560, zoom: 1.0}}
      titulo={[{txt: '12x PRA'}, {txt: 'IMPRESSIONAR', cor: PALETTE.amarelo, faixa: true}]}
      mundo={(
        <g>
          <g transform={`translate(2780,${Y + 200})`}><FilaParcelas pagas={3} t={0.4} s={0.95} /></g>
          <g transform={`translate(2680,${Y - 20})`}><PresenteGigante peso={1} t={0.5} s={0.8} /></g>
          <Juninho positionX={2180} positionY={Y + 60} scale={1.2} expression="excited" pose="hands_on_hips" animation="none" seed={71} />
        </g>
      )} />
  );
};

/* ───── CAUSOS005 · Amigo secreto: qual desses é você? — "O 4º É O PIOR" ───── */
export const CAUSOS005Thumbnail: React.FC = () => {
  const Y = MUSEU.characterY;
  return (
    <Thumb layers={museuLayers({t: 1})}
      camH={{x: MUSEU.vitrines[3] - 200, y: Y - 330, zoom: 0.95}} camV={{x: MUSEU.vitrines[3] + 20, y: Y - 330, zoom: 1.3}}
      titulo={[{txt: 'O 4º É'}, {txt: 'O PIOR', cor: PALETTE.amarelo, faixa: true}]}
      mundo={(
        <g>
          <Figurante look={MOCA_DO_PIX} positionX={MUSEU.vitrines[3] - 60} positionY={Y + 60} scale={0.95} expression="excited" pose="presenting" animation="none" seed={100} />
          <g transform={`translate(${MUSEU.vitrines[3] + 280},${Y - 300}) scale(0.72)`}><QrGigante t={0} /></g>
          <Figurante look={DONA_CIDA} positionX={MUSEU.vitrines[3] + 620} positionY={Y + 40} scale={0.75} facing={-1} expression="surprised" pose="hands_on_head" animation="none" seed={31} />
        </g>
      )} />
  );
};

/* ───── LONGO02 · O Natal da família Raiz — "NATAL SEM DÍVIDA" ───── */
export const LONGO02Thumbnail: React.FC = () => {
  const Y = CASA_MAE.characterY;
  return (
    <Thumb layers={casaMaeLayers({t: 1})}
      camH={{x: 1900, y: 1150, zoom: 0.6}} camV={{x: 2125, y: Y - 520, zoom: 1.1}}
      titulo={[{txt: 'O TRUQUE'}, {txt: 'DO ENVELOPE', cor: PALETTE.amarelo, faixa: true}]}
      frente={(v) => (
        <g transform={v ? 'translate(800,700) rotate(5) scale(1.1)' : 'translate(1095,265) rotate(5) scale(0.66)'}>
          <EnvelopeNatal />
        </g>
      )}
      mundo={(
        <g>
          <g transform={`translate(2740,${Y - 10}) scale(0.44)`}><ArvoreNatalLinda t={1} /></g>
          <ZeRaiz positionX={1700} positionY={Y + 60} scale={1.1} expression="excited" pose="celebrating" animation="none" />
          <DonaRaiz positionX={2210} positionY={Y + 60} scale={1.1} expression="happy" pose="presenting" animation="none" seed={51} />
        </g>
      )} />
  );
};

/** Envelope do NATAL caprichado: brilho atrás, aba aberta com cédulas aparecendo, etiqueta vermelha, valor grande
 *  e carimbo "À VISTA ✔"; estrelinhas em volta. */
const EnvelopeNatal: React.FC = () => {
  const estrela = (x: number, y: number, r: number) => <path key={`${x},${y}`} transform={`translate(${x},${y})`} d={`M0,${-r} Q${r * 0.18},${-r * 0.18} ${r},0 Q${r * 0.18},${r * 0.18} 0,${r} Q${-r * 0.18},${r * 0.18} ${-r},0 Q${-r * 0.18},${-r * 0.18} 0,${-r} Z`} fill="#FFE27A" stroke={K} strokeWidth={4} />;
  return (
    <g>
      <circle r={300} fill="#FFE9A8" opacity={0.22} />
      <circle r={220} fill="#FFF3C4" opacity={0.3} />
      {/* cédulas saindo por cima */}
      {[-10, 70, 140].map((x, i) => (
        <g key={x} transform={`translate(${x},${-150 - (i === 1 ? 20 : 0)}) rotate(${-14 + i * 12})`}>
          <rect x={-80} y={-60} width={160} height={90} rx={8} fill="#8FD19E" stroke={K} strokeWidth={6} />
          <rect x={-66} y={-48} width={132} height={66} rx={6} fill="none" stroke="#2E7D4F" strokeWidth={4} />
          <text y={2} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={34} fill="#1E5E38">100</text>
        </g>
      ))}
      {/* corpo do envelope */}
      <rect x={-190} y={-120} width={380} height={250} rx={18} fill="#FFF7E0" stroke={K} strokeWidth={9} />
      <path d="M-190,130 L-20,0 M190,130 L20,0" stroke="#E6D9B8" strokeWidth={6} />
      <path d="M-190,-120 L0,10 L190,-120" fill="#FFF0CC" stroke={K} strokeWidth={8} strokeLinejoin="round" />
      {/* etiqueta NATAL com laço */}
      <g transform="translate(-130,-150) rotate(-12)">
        <rect x={-110} y={-40} width={220} height={74} rx={14} fill={PALETTE.vermelho} stroke={K} strokeWidth={8} />
        <text y={14} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill="#FFFFFF">NATAL</text>
        <path d="M110,-18 q36,-30 44,0 q-8,22 -44,0 q30,36 6,46" fill="#2E8B57" stroke={K} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {/* valor */}
      <text y={92} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={76} fill={K}>R$ 1.000</text>
      {/* carimbo */}
      <g transform="translate(120,175) rotate(-10)">
        <rect x={-125} y={-40} width={250} height={80} rx={14} fill={PALETTE.verde} stroke={K} strokeWidth={7} />
        <text y={17} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={44} fill="#FFFFFF">À VISTA ✔</text>
      </g>
      {[estrela(-240, -170, 26), estrela(250, -100, 20), estrela(-230, 120, 18), estrela(230, -250, 16)]}
    </g>
  );
};

/** Dados do Pix na capa: últimos 2 dígitos da chave escondidos (pedido do criador). */
const PIX_THUMB = {...PIX_ERRADO, chave: '(11) 9 8765-43xx'};

/* ───── EP011 · Confere isso antes de mandar o Pix — "CONFERE O NOME!" ───── */
export const EP011Thumbnail: React.FC = () => {
  const Y = SALA.characterY;
  return (
    <Thumb layers={casaRaizSalaLayers({t: 1, variant: 'dia', calendar: {month: 'DEZ'}})}
      camH={{x: 1900, y: 1150, zoom: 0.62}} camV={{x: 2380, y: Y - 520, zoom: 1.2}}
      titulo={[{txt: 'CONFERE'}, {txt: 'O NOME!', cor: PALETTE.amarelo, faixa: true}]}
      mundo={<ZeRaiz positionX={2160} positionY={Y + 40} scale={1.15} expression="confident" look={{x: 0.8, y: -0.35}} pose="thinking" animation="none" />}
      frente={(v) => (
        <g>
          <g transform={v ? 'translate(790,920) rotate(5)' : 'translate(1060,290) rotate(5)'}><TelaPix dados={PIX_THUMB} t={0} alerta={1} errados={['nome']} s={v ? 0.52 : 0.42} /></g>
          {v ? (
            <g>
              {/* lupa em cima do nome (o detalhe que tem que conferir) */}
              <g transform="translate(470,590)">
                <Lupa r={130} rot={-52}>
                  <g transform="rotate(-4)">
                    <rect x={-150} y={-50} width={300} height={96} rx={16} fill="#FFECEC" stroke={PALETTE.vermelho} strokeWidth={8} />
                    <text x={0} y={20} textAnchor="middle" fontFamily={T} fontWeight={900} fontSize={54} fill={PALETTE.vermelho}>Fulana?</text>
                  </g>
                </Lupa>
              </g>
              {/* símbolo de alerta */}
              <g transform="translate(930,560) rotate(8)">
                <circle r={120} fill="#FFE9A8" opacity={0.35} />
                <path d="M0,-100 L98,72 Q104,86 88,86 L-88,86 Q-104,86 -98,72 Z" fill="#FFD23F" stroke={K} strokeWidth={10} strokeLinejoin="round" />
                <path d="M0,-68 L72,58 L-72,58 Z" fill="none" stroke={PALETTE.vermelho} strokeWidth={8} strokeLinejoin="round" />
                <rect x={-11} y={-36} width={22} height={60} rx={10} fill={K} />
                <circle cx={0} cy={44} r={12} fill={K} />
              </g>
              {/* interrogações do Zé desconfiado */}
              {[[175, 760, 150, -14], [80, 640, 105, 12]].map(([x, y, f, r], i) => (
                <text key={i} x={x} y={y} transform={`rotate(${r},${x},${y})`} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={f} fill={PALETTE.amarelo} stroke={K} strokeWidth={8} paintOrder="stroke">?</text>
              ))}
            </g>
          ) : null}
        </g>
      )} />
  );
};
