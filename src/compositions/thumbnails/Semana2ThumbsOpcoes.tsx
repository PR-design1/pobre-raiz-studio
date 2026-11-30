// Opções B e C das thumbnails da semana 2 (pedido do criador em 30/11/2026): curtos só capa VERTICAL, longos só
// HORIZONTAL. Cada opção muda o TEXTO e a COMPOSIÇÃO (outro momento da história / outro objeto-chave / close).
import React from 'react';
import {Thumb} from './Semana2Thumbnails';
import {PALETTE, FONTS, fontFamily} from '../../config/brand';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Figurante} from '../../characters/Elenco/Figurante';
import {DonaRaiz, Juninho} from '../../characters/Elenco/FamiliaRaiz';
import {churrascoLayers, CHURRASCO} from '../../backgrounds/churrasco_familia/ChurrascoFamilia';
import {lojaNatalLayers, LOJA_NATAL} from '../../backgrounds/loja_natal/LojaNatal';
import {pontoLayers, PONTO} from '../../backgrounds/ponto_onibus/PontoOnibus';
import {holandaLayers} from '../../backgrounds/holanda_1637/Holanda1637';
import {londresLayers, LousaAcoes} from '../../backgrounds/londres_1720/Londres1720';
import {ruaBairroLayers, RUA} from '../../backgrounds/rua_bairro/RuaBairro';
import {firmaLayers, FIRMA} from '../../backgrounds/firma_confraternizacao/FirmaConfraternizacao';
import {museuLayers, MUSEU} from '../../backgrounds/museu_dos_tipos/MuseuDosTipos';
import {casaMaeLayers, CASA_MAE} from '../../backgrounds/casa_mae_ze/CasaMaeZe';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {PRIMO_NANDO} from '../tests/ChurrascoTeste';
import {CartazNegocio, PiramideBonecos} from '../../props/PrimoNegocios';
import {TAVINHO_CASUAL} from '../episodes/CAUSOS001';
import {BETO, MensagemCombinado} from '../../props/DepoisEuTePago';
import {BarraTeto, ListaPapel} from '../../props/ListaTeto';
import {BulboCasa} from '../../props/Bolhas';
import {LORDE_ASHBY, NewtonCostas} from '../tests/Historia02Teste';
import {CarroApp} from '../../props/CarroApp';
import {Colchao} from '../../props/RendaVaria';
import {ParDeMeias, PresenteGigante} from '../../props/AmigoSecreto';
import {TelaPix, PIX_ERRADO, SemDesfazer} from '../../props/PixConfere';
import {CalculadoraViagem} from '../../props/NatalSemDivida';
import {FilaParcelas} from '../../props/AmigoSecreto';

const A = PALETTE.amarelo;
const K = PALETTE.preto;
const T = fontFamily(FONTS.titulo);

/* ───────────── CAUSOS003 ───────────── */
export const CAUSOS003ThumbB: React.FC = () => {
  const Y = CHURRASCO.characterY;
  return (
    <Thumb layers={churrascoLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 1900, y: Y - 480, zoom: 1.7}}
      titulo={[{txt: 'MEU PRIMO'}, {txt: 'DE NOVO?!', cor: A, faixa: true}]}
      mundo={(
        <g>
          <g transform={`translate(2000,${Y - 640}) rotate(8)`}><CartazNegocio n="bichos" s={0.7} /></g>
          <Figurante look={PRIMO_NANDO} positionX={1820} positionY={Y + 60} scale={1.15} expression="excited" pose="pointing" animation="none" seed={41} />
        </g>
      )} />
  );
};
export const CAUSOS003ThumbC: React.FC = () => {
  const Y = CHURRASCO.characterY;
  return (
    <Thumb layers={churrascoLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 2050, y: Y - 600, zoom: 1.05}}
      titulo={[{txt: 'QUANDO PARA'}, {txt: 'DE ENTRAR…', cor: A, faixa: true}]}
      mundo={(
        <g>
          <g transform={`translate(2050,${Y - 1180}) scale(1.5)`}><PiramideBonecos cresce={1} queda={0.25} t={0} /></g>
          <Figurante look={TAVINHO_CASUAL} positionX={2050} positionY={Y + 60} scale={1.05} expression="scared" pose="hands_on_head" animation="none" seed={13} />
        </g>
      )} />
  );
};

/* ───────────── EP007 ───────────── */
export const EP007ThumbB: React.FC = () => {
  const Y = LOJA_NATAL.characterY;
  return (
    <Thumb layers={lojaNatalLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 2080, y: Y - 520, zoom: 1.1}}
      titulo={[{txt: 'O TETO'}, {txt: 'ACABOU!', cor: A, faixa: true}]}
      mundo={(
        <g>
          <ZeRaiz positionX={1900} positionY={Y + 40} scale={1.1} expression="scared" pose="hands_on_head" animation="none" />
          <g transform={`translate(2250,${Y - 60})`}><BarraTeto valor={400} s={0.85} /></g>
        </g>
      )} />
  );
};
export const EP007ThumbC: React.FC = () => {
  const Y = LOJA_NATAL.characterY;
  return (
    <Thumb layers={lojaNatalLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 1950, y: Y - 560, zoom: 1.1}}
      titulo={[{txt: 'QUANTO'}, {txt: 'DÁ PRA GASTAR?', cor: A, faixa: true}]}
      mundo={(
        <g>
          <g transform={`translate(2150,${Y - 860}) rotate(-5)`}><ListaPapel abre={1} itens={1} s={0.72} /></g>
          <DonaRaiz positionX={1750} positionY={Y + 60} scale={1.15} expression="happy" pose="pointing" animation="none" seed={51} />
        </g>
      )} />
  );
};

/* ───────────── CAUSOS004 ───────────── */
export const CAUSOS004ThumbB: React.FC = () => {
  const Y = PONTO.characterY;
  return (
    <Thumb layers={pontoLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 1950, y: Y - 470, zoom: 1.7}}
      titulo={[{txt: 'ME EMPRESTA'}, {txt: 'CEM?', cor: A, faixa: true}]}
      mundo={<Figurante look={BETO} positionX={1950} positionY={Y + 60} scale={1.15} expression="happy" pose="presenting" animation="none" seed={61} />}
      frente={() => (
        <g transform="translate(800,760) rotate(8)">
          <ellipse rx={150} ry={100} fill="#FFFFFF" stroke={K} strokeWidth={8} />
          <path d="M-40,90 L-80,150 L0,94 Z" fill="#FFFFFF" stroke={K} strokeWidth={8} strokeLinejoin="round" />
          <text y={30} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={86} fill={PALETTE.verde}>R$ 100</text>
        </g>
      )} />
  );
};
export const CAUSOS004ThumbC: React.FC = () => {
  const Y = PONTO.characterY;
  return (
    <Thumb layers={pontoLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 2100, y: Y - 540, zoom: 1.2}}
      titulo={[{txt: 'COMBINADO'}, {txt: 'POR ESCRITO', cor: A, faixa: true}]}
      mundo={<Figurante look={TAVINHO_CASUAL} positionX={2100} positionY={Y + 60} scale={1.1} expression="confident" pose="holding_phone" animation="none" seed={13} />}
      frente={() => <g transform="translate(560,760) rotate(-4) scale(1.3)"><MensagemCombinado ok={1} /></g>} />
  );
};

/* ───────────── EP010 ───────────── */
export const EP010ThumbB: React.FC = () => {
  const Y = RUA.characterY;
  return (
    <Thumb layers={ruaBairroLayers({t: 1, lights: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 3160, y: Y - 60, zoom: 0.98}}
      titulo={[{txt: 'CHOVEU…'}, {txt: 'E AGORA?', cor: A, faixa: true}]}
      mundo={<g transform={`translate(3150,${Y + 230})`}><CarroApp roll={0} t={0} s={1.25} expressao="scared" passageiro={false} faroisOn={1} /></g>}
      frente={() => (
        <g>
          <rect width={1080} height={1920} fill="#14203F" opacity={0.35} />
          {Array.from({length: 70}).map((_, i) => <path key={i} d={`M${(i * 97) % 1080},${(i * 173) % 1920} l-12,50`} stroke="#BFD9F2" strokeWidth={4} opacity={0.7} strokeLinecap="round" />)}
        </g>
      )} />
  );
};
export const EP010ThumbC: React.FC = () => {
  const Y = SALA.characterY;
  return (
    <Thumb layers={casaRaizSalaLayers({t: 1, variant: 'tarde'})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 1900, y: Y - 520, zoom: 1.15}}
      titulo={[{txt: 'O SEGREDO'}, {txt: 'DO COLCHÃO', cor: A, faixa: true}]}
      mundo={(
        <g>
          <ZeRaiz positionX={1900} positionY={Y - 140} scale={1.0} expression="excited" pose="celebrating" animation="none" />
          <g transform={`translate(1900,${Y + 80})`}><Colchao moedas={1} t={0} s={0.9} /></g>
        </g>
      )} />
  );
};

/* ───────────── EP008 ───────────── */
export const EP008ThumbB: React.FC = () => {
  const Y = FIRMA.characterY;
  return (
    <Thumb layers={firmaLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 2250, y: Y - 520, zoom: 1.2}}
      titulo={[{txt: 'GANHOU'}, {txt: 'MEIAS!', cor: A, faixa: true}]}
      mundo={(
        <g>
          <Juninho positionX={2150} positionY={Y + 60} scale={1.2} expression="surprised" pose="presenting" animation="none" seed={71} />
          <g transform={`translate(2520,${Y - 520}) rotate(12)`}><ParDeMeias s={1.1} /></g>
        </g>
      )} />
  );
};
export const EP008ThumbC: React.FC = () => {
  const Y = FIRMA.characterY;
  return (
    <Thumb layers={firmaLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 2350, y: Y - 560, zoom: 1.0}}
      titulo={[{txt: 'R$ 600 NO'}, {txt: 'AMIGO SECRETO', cor: A, faixa: true}]}
      mundo={(
        <g>
          <g transform={`translate(2450,${Y + 40})`}><PresenteGigante peso={1} t={0.3} s={1.2} /></g>
          <Juninho positionX={2050} positionY={Y + 60} scale={1.1} expression="excited" pose="hands_on_hips" animation="none" seed={71} />
        </g>
      )} />
  );
};

/* ───────────── CAUSOS005 ───────────── */
export const CAUSOS005ThumbB: React.FC = () => {
  const Y = MUSEU.characterY;
  return (
    <Thumb layers={museuLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: MUSEU.vitrines[1] - 30, y: Y - 330, zoom: 1.45}}
      titulo={[{txt: 'ESTOUROU'}, {txt: 'O VALOR!', cor: A, faixa: true}]}
      mundo={(
        <g>
          <Figurante look={TAVINHO_CASUAL} positionX={MUSEU.vitrines[1] + 160} positionY={Y + 60} scale={0.7} facing={-1} expression="scared" pose="hands_on_head" animation="none" seed={13} />
        </g>
      )}
      frente={(v) => (v ? <PresenteEstourou /> : null)} />
  );
};
/** Presente "estourando" (tampa voando, explosão) com a etiqueta esticada: R$ 50 riscado → R$ 150 em 3x. Coordenadas de tela 1080×1920. */
const PresenteEstourou: React.FC = () => {
  const raios = Array.from({length: 16}).map((_, i) => {
    const a0 = (i / 16) * Math.PI * 2, r = i % 2 ? 210 : 330;
    return `${Math.cos(a0) * r},${Math.sin(a0) * r}`;
  });
  return (
    <g>
      {/* explosão atrás da etiqueta */}
      <g transform="translate(560,700) rotate(8) scale(0.88)">
        <polygon points={raios.join(' ')} fill="#FFD23F" stroke={K} strokeWidth={9} strokeLinejoin="round" />
        <polygon points={raios.map((p) => p.split(',').map((n) => Number(n) * 0.72).join(',')).join(' ')} fill="#FF8C42" />
      </g>
      {/* cordão do presente até a etiqueta */}
      <path d="M330,1150 Q360,980 300,800" fill="none" stroke="#F4A6B7" strokeWidth={12} strokeLinecap="round" />
      {/* etiqueta grande */}
      <g transform="translate(540,700) rotate(-6) scale(0.95)">
        <path d="M-250,-135 L230,-135 Q260,-135 260,-105 L260,95 Q260,125 230,125 L-250,125 L-330,-5 Z" fill="#FFFFFF" stroke={K} strokeWidth={10} strokeLinejoin="round" />
        <circle cx={-262} cy={0} r={20} fill="#F4A6B7" stroke={K} strokeWidth={6} />
        <text x={-10} y={-48} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={66} fill="#8A8A90">R$ 50</text>
        <path d="M-110,-70 L90,-62" stroke={PALETTE.vermelho} strokeWidth={12} strokeLinecap="round" />
        <text x={-10} y={82} textAnchor="middle" fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={120} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} paintOrder="stroke">R$ 150</text>
      </g>
      <g transform="translate(880,470) rotate(12) scale(0.9)">
        <rect x={-95} y={-60} width={190} height={120} rx={20} fill={PALETTE.vermelho} stroke={K} strokeWidth={9} />
        <text y={34} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={88} fill="#FFFFFF">3x</text>
      </g>
      {/* presente com a tampa pulando */}
      <g transform="translate(300,1540)">
        <ellipse cx={20} cy={8} rx={250} ry={26} fill="#000" opacity={0.18} />
        <rect x={-200} y={-330} width={400} height={330} rx={14} fill="#F2C14E" stroke={K} strokeWidth={10} />
        <rect x={-30} y={-330} width={60} height={330} fill="#E63946" stroke={K} strokeWidth={7} />
        <path d="M-200,-200 L200,-200" stroke="#D9A93C" strokeWidth={10} opacity={0.6} />
        <g transform="translate(20,-420) rotate(-16)">
          <rect x={-225} y={-50} width={450} height={90} rx={14} fill="#F2C14E" stroke={K} strokeWidth={10} />
          <rect x={-30} y={-50} width={60} height={90} fill="#E63946" stroke={K} strokeWidth={7} />
          <path d="M0,-50 q-90,-100 -130,-20 q20,40 130,20 q90,-100 130,-20 q-20,40 -130,20" fill="#E63946" stroke={K} strokeWidth={7} strokeLinejoin="round" />
        </g>
        {/* tracinhos de estouro */}
        <path d="M-230,-360 l-60,-40 M-240,-300 l-80,-6 M240,-380 l60,-50 M250,-320 l80,-14" stroke={K} strokeWidth={10} strokeLinecap="round" />
      </g>
    </g>
  );
};
export const CAUSOS005ThumbC: React.FC = () => {
  const Y = MUSEU.characterY;
  const looks = [TAVINHO_CASUAL];
  void looks;
  return (
    <Thumb layers={museuLayers({t: 1})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 1950, y: Y - 700, zoom: 0.62}}
      titulo={[{txt: 'QUAL DESSES'}, {txt: 'É VOCÊ?', cor: A, faixa: true}]}
      mundo={(
        <g>
          {MUSEU.vitrines.map((x, i) => (
            <g key={x} transform={`translate(${x},${Y - 420})`}>
              <circle r={190} fill="#FFF3C4" stroke={K} strokeWidth={10} />
              <text y={70} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={210} fill={i === 3 ? PALETTE.vermelho : '#3B2507'}>{i + 1}</text>
            </g>
          ))}
        </g>
      )} />
  );
};

/* ───────────── EP011 ───────────── */
export const EP011ThumbB: React.FC = () => {
  const Y = SALA.characterY;
  return (
    <Thumb layers={casaRaizSalaLayers({t: 1, variant: 'dia', calendar: {month: 'DEZ'}})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 1900, y: Y - 400, zoom: 1.2}}
      titulo={[{txt: 'UM ZERO'}, {txt: 'A MAIS!', cor: A, faixa: true}]}
      mundo={<ZeRaiz positionX={1560} positionY={Y + 100} scale={1.15} expression="scared" pose="hands_on_head" animation="none" />}
      frente={() => <g transform="translate(780,820) rotate(-5)"><TelaPix dados={PIX_ERRADO} t={0} alerta={1} errados={['valor']} s={0.5} /></g>} />
  );
};
export const EP011ThumbC: React.FC = () => {
  const Y = SALA.characterY;
  return (
    <Thumb layers={casaRaizSalaLayers({t: 1, variant: 'dia', calendar: {month: 'DEZ'}})} camH={{x: 0, y: 0, zoom: 1}} camV={{x: 1950, y: Y - 520, zoom: 1.2}}
      titulo={[{txt: 'PIX NÃO TEM'}, {txt: 'DESFAZER', cor: A, faixa: true}]}
      mundo={<ZeRaiz positionX={1800} positionY={Y + 60} scale={1.15} expression="worried" pose="holding_phone" animation="none" />}
      frente={() => <g transform="translate(790,760)"><SemDesfazer s={0.9} /></g>} />
  );
};

/* ───────────── HISTORIA02 (horizontal) ───────────── */
export const HISTORIA02ThumbB: React.FC = () => {
  const Y = 1700;
  return (
    <Thumb layers={londresLayers({t: 1})} camH={{x: 1950, y: 1150, zoom: 0.62}} camV={{x: 0, y: 0, zoom: 1}}
      titulo={[{txt: 'ATÉ O GÊNIO'}, {txt: 'CAIU NESSA', cor: A, faixa: true}]}
      mundo={(
        <g>
          <g transform={`translate(2680,${Y - 240})`}><LousaAcoes valor={150} subindo={false} s={0.85} /></g>
          {/* o "gênio" (Newton) de costas, sem rosto, olhando a lousa — com "?" para gerar curiosidade */}
          <NewtonCostas x={2290} y={Y + 40} s={1.0} />
          <text x={2290} y={Y - 640} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={800} fontSize={200} fill={A} stroke={K} strokeWidth={14} paintOrder="stroke">?</text>
          <Figurante look={LORDE_ASHBY} positionX={1830} positionY={Y + 60} scale={1.15} expression="scared" pose="hands_on_head" animation="none" seed={120} />
        </g>
      )} />
  );
};
export const HISTORIA02ThumbC: React.FC = () => (
  <Thumb layers={holandaLayers({t: 1})} camH={{x: 1750, y: 1150, zoom: 0.62}} camV={{x: 0, y: 0, zoom: 1}}
    titulo={[{txt: 'TROCARIA SUA'}, {txt: 'CASA NISSO?', cor: A, faixa: true}]}
    mundo={<g transform="translate(2000,1680) scale(0.9)"><BulboCasa cresce={1} /></g>} />
);

/* ───────────── LONGO02 (horizontal) ───────────── */
export const LONGO02ThumbB: React.FC = () => {
  const Y = CASA_MAE.characterY;
  return (
    <Thumb layers={casaMaeLayers({t: 1})} camH={{x: 1900, y: 1150, zoom: 0.6}} camV={{x: 0, y: 0, zoom: 1}}
      titulo={[{txt: 'COMO COUBE'}, {txt: 'EM R$ 300?', cor: A, faixa: true}]}
      mundo={<DonaRaiz positionX={2080} positionY={Y + 60} scale={1.15} expression="happy" pose="presenting" animation="none" seed={51} />}
      frente={() => <g transform="translate(1080,360) rotate(4) scale(0.42)"><CalculadoraViagem p={1} /></g>} />
  );
};
export const LONGO02ThumbC: React.FC = () => {
  const Y = CASA_MAE.characterY;
  return (
    <Thumb layers={casaMaeLayers({t: 1})} camH={{x: 2050, y: 1150, zoom: 0.6}} camV={{x: 0, y: 0, zoom: 1}}
      titulo={[{txt: 'AINDA PAGANDO O'}, {txt: 'NATAL PASSADO?', cor: A, faixa: true}]}
      mundo={(
        <g>
          <ZeRaiz positionX={1900} positionY={Y + 60} scale={1.05} expression="excited" pose="celebrating" animation="none" />
          <g transform={`translate(2950,${Y + 200})`}><FilaParcelas pagas={2} t={0.4} s={0.75} /></g>
          <Juninho positionX={2600} positionY={Y + 60} scale={1.05} facing={-1} expression="worried" pose="hands_on_head" animation="none" seed={71} />
        </g>
      )} />
  );
};
