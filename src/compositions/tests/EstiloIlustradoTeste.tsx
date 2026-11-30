// Teste de 5 s do "modo ilustrado" (pedido do criador, referência de estilo enviada em 30/11/2026):
// traço fino de lápis levemente tremido (feTurbulence + feDisplacementMap), paleta quente e apagada, hachuras nas
// sombras, luz entrando pela janela, textura de papel/grão, vinheta, câmera passeando devagar e legenda amarela.
// Personagem: o nosso Zé (traço mais fino via filtro), não o boneco da referência.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {fontFamily, FONTS} from '../../config/brand';

const L = '#3B2A20'; // traço de lápis (castanho escuro)
const SW = 3.2;
const C = {
  parede: '#F2E4C9', paredeSombra: '#E6D3B0', piso: '#E3C9A0', pisoLinha: '#CDB088', madeira: '#B98552', madeiraEsc: '#8E6136',
  geladeira: '#ECE8DE', metal: '#C9C3B8', vidro: '#EAF1EE', papel: '#FBF6EA', oliva: '#93A06A', luz: '#FFF2CC',
};

const Hachura: React.FC<{id: string; cor?: string; ang?: number; esp?: number}> = ({id, cor = L, ang = 35, esp = 9}) => (
  <pattern id={id} width={esp} height={esp} patternUnits="userSpaceOnUse" patternTransform={`rotate(${ang})`}>
    <line x1={0} y1={0} x2={0} y2={esp} stroke={cor} strokeWidth={1.4} opacity={0.35} />
  </pattern>
);

const Cozinha: React.FC = () => (
  <g stroke={L} strokeWidth={SW} strokeLinejoin="round" strokeLinecap="round">
    {/* parede e piso */}
    <rect x={-200} y={-200} width={2400} height={1060} fill={C.parede} stroke="none" />
    <rect x={-200} y={860} width={2400} height={500} fill={C.piso} stroke="none" />
    <path d="M-200,860 L2200,860" />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-200 + i * 480},860 L${-600 + i * 560},1300`} stroke={C.pisoLinha} strokeWidth={2} />)}
    <path d="M-200,960 L2200,960 M-200,1090 L2200,1090" stroke={C.pisoLinha} strokeWidth={2} />
    {/* janela com luz */}
    <g>
      <rect x={1180} y={130} width={420} height={360} fill="#DCEBEF" />
      {/* lá fora: céu claro, prédio baixo, árvore e varal */}
      <path d="M1180,380 L1260,380 L1260,300 L1340,300 L1340,360 L1430,360 L1430,280 L1520,280 L1520,370 L1600,370 L1600,490 L1180,490 Z" fill="#E7DCC6" strokeWidth={2} />
      {[1285, 1310, 1455, 1480].map((x) => <rect key={x} x={x} y={320} width={14} height={18} fill="#CFC3AA" strokeWidth={1.4} />)}
      <circle cx={1560} cy={300} r={70} fill="#A7B784" strokeWidth={2.4} />
      <circle cx={1500} cy={330} r={50} fill="#98AA74" strokeWidth={2.4} />
      <path d="M1190,430 Q1300,450 1400,428" fill="none" strokeWidth={1.6} />
      <rect x={1180} y={130} width={420} height={360} fill="url(#luzJanela)" stroke="none" />
      <path d="M1390,130 L1390,490 M1180,310 L1600,310" />
      <rect x={1160} y={490} width={460} height={22} fill={C.paredeSombra} />
      <path d="M1210,160 L1270,160 M1215,180 L1250,180" stroke="#FFFFFF" strokeWidth={5} opacity={0.9} />
    </g>
    {/* faixa de luz no chão e na parede */}
    <path d="M1180,490 L1600,490 L1880,1300 L1000,1300 Z" fill={C.luz} opacity={0.35} stroke="none" />
    {/* armário alto com potes */}
    <g>
      <rect x={1700} y={80} width={300} height={780} fill={C.madeira} />
      {[260, 470, 680].map((y) => <path key={y} d={`M1700,${y} L2000,${y}`} />)}
      {[[1730, 180], [1810, 190], [1890, 175], [1735, 395], [1820, 385], [1900, 400], [1740, 600], [1830, 610]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={64} height={70} rx={10} fill="#F4EDDC" />
          <rect x={x - 2} y={y - 12} width={68} height={16} rx={4} fill={i % 3 ? '#C9A27A' : '#9DAE7C'} />
          <rect x={x + 12} y={y + 20} width={40} height={22} fill="#FFFFFF" strokeWidth={1.6} />
        </g>
      ))}
      <rect x={1700} y={80} width={300} height={780} fill="url(#hach1)" stroke="none" opacity={0.6} />
    </g>
    {/* fogão e bancada */}
    <g>
      <rect x={720} y={560} width={420} height={300} fill={C.madeira} />
      <rect x={720} y={560} width={420} height={300} fill="url(#hach1)" stroke="none" opacity={0.4} />
      <path d="M930,560 L930,860 M745,640 L905,640 M955,640 L1115,640" />
      <rect x={700} y={530} width={460} height={34} fill="#E9E1D0" />
      <rect x={380} y={480} width={320} height={380} fill="#F3EFE6" />
      <rect x={400} y={600} width={280} height={200} rx={8} fill="#E6E0D3" />
      <path d="M420,620 L660,620" strokeWidth={2} />
      {[430, 500, 570, 640].map((x) => <circle key={x} cx={x} cy={545} r={13} fill="#D8D1C2" />)}
      <rect x={380} y={460} width={320} height={26} fill="#D8D1C2" />
      {/* chaleira */}
      <path d="M470,460 Q470,380 530,380 Q590,380 590,460 Z" fill={C.metal} />
      <path d="M500,385 Q530,350 560,385" fill="none" />
      <path d="M590,430 Q630,410 640,380" fill="none" />
      <path d="M490,410 Q500,395 515,392" stroke="#FFFFFF" strokeWidth={4} fill="none" />
    </g>
    {/* geladeira com a lista */}
    <g>
      <rect x={20} y={180} width={330} height={680} rx={22} fill={C.geladeira} />
      <path d="M20,430 L350,430" />
      <path d="M300,250 L300,390 M300,470 L300,620" strokeWidth={9} stroke={C.metal} />
      <rect x={20} y={180} width={60} height={680} fill="url(#hach1)" stroke="none" opacity={0.5} />
      <g transform="translate(120,460) rotate(-3)">
        <rect x={0} y={0} width={140} height={190} fill={C.papel} />
        <rect x={55} y={-14} width={30} height={22} rx={4} fill="#C8574A" />
        {[34, 78, 122].map((y) => (
          <g key={y}>
            <rect x={16} y={y} width={18} height={18} fill="none" strokeWidth={2.4} />
            <path d={`M44,${y + 9} q12,-6 24,0 t24,0 t24,0`} fill="none" strokeWidth={2.2} />
          </g>
        ))}
      </g>
      <circle cx={90} cy={300} r={12} fill="#7FA36C" />
      <circle cx={130} cy={340} r={12} fill="#C8574A" />
    </g>
    {/* quadro na parede */}
    <g>
      <rect x={560} y={120} width={150} height={190} fill="#F7F1E3" />
      <rect x={575} y={135} width={120} height={160} fill="#DCE6D2" strokeWidth={2} />
      <path d="M585,280 Q615,220 640,260 Q660,200 685,280 Z" fill={C.oliva} strokeWidth={2} />
    </g>
    {/* tapete verde */}
    <path d="M820,1120 L1360,1120 L1420,1290 L760,1290 Z" fill={C.oliva} />
    <path d="M840,1140 L1345,1140 L1395,1270 L785,1270 Z" fill="none" strokeWidth={1.6} strokeDasharray="10 8" />
    {/* sombra no chão */}
    <ellipse cx={1150} cy={1240} rx={520} ry={46} fill={L} opacity={0.12} stroke="none" />
  </g>
);

const Mesa: React.FC = () => (
  <g stroke={L} strokeWidth={SW} strokeLinejoin="round" strokeLinecap="round">
    {/* tampo e pernas */}
    <path d="M640,860 L1680,860 L1760,960 L560,960 Z" fill={C.madeira} />
    <path d="M560,960 L1760,960 L1760,1000 L560,1000 Z" fill={C.madeiraEsc} />
    <path d="M700,890 Q900,884 1100,892 M1250,910 Q1450,906 1640,914" strokeWidth={1.8} fill="none" />
    {[[600, 1000], [1700, 1000]].map(([x]) => <rect key={x} x={x} y={1000} width={38} height={240} fill={C.madeiraEsc} />)}
    <path d="M660,1000 L1660,1000 L1660,1040 L660,1040 Z" fill="url(#hach1)" stroke="none" />
    {/* papel com tabela + lápis */}
    <g transform="translate(760,872) skewX(-18)">
      <rect x={0} y={0} width={250} height={70} fill={C.papel} />
      <path d="M20,12 L230,12 M20,12 L20,60 M80,12 L80,60 M170,12 L170,60 M20,36 L230,36" strokeWidth={1.8} />
    </g>
    <path d="M1050,935 L1090,875" strokeWidth={7} stroke="#E0B25A" />
    {/* cédula genérica (sem desenho de nota real) e tesoura */}
    <g transform="translate(1170,880) skewX(-18)">
      <rect x={0} y={0} width={180} height={62} fill="#DDE3C6" />
      <rect x={10} y={8} width={160} height={46} fill="none" strokeWidth={1.6} />
      <circle cx={90} cy={31} r={14} fill="none" strokeWidth={1.8} />
    </g>
    <g transform="translate(1250,905) rotate(-15)" fill="none">
      <circle cx={70} cy={0} r={14} strokeWidth={3} /><circle cx={70} cy={30} r={14} strokeWidth={3} />
      <path d="M57,6 L-20,24 M57,24 L-20,2" strokeWidth={3} />
    </g>
    {/* pote de vidro */}
    <g>
      <path d="M1460,800 L1460,900 Q1460,925 1490,925 L1570,925 Q1600,925 1600,900 L1600,800 Z" fill={C.vidro} opacity={0.85} />
      <rect x={1455} y={780} width={150} height={24} rx={6} fill="#E6E2D7" />
      <path d="M1478,820 L1478,890" stroke="#FFFFFF" strokeWidth={7} opacity={0.9} />
    </g>
  </g>
);

export const EstiloIlustradoTeste: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], {easing: Easing.inOut(Easing.sin)});
  const zoom = 1.0 + p * 0.07;
  const panX = -40 * p;
  // "boil" de lápis: a semente do tremido muda 6 vezes por segundo (como desenho feito à mão)
  const seed = Math.floor((frame / fps) * 6) % 4;
  const legenda = frame / fps < 2.6 ? 'Primeiro o teto…' : '…depois as compras.';
  return (
    <AbsoluteFill style={{backgroundColor: '#F2E4C9'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <Hachura id="hach1" />
          <radialGradient id="luzJanela" cx="0.3" cy="0.3" r="0.9">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.95} />
            <stop offset="1" stopColor="#FFF2CC" stopOpacity={0.4} />
          </radialGradient>
          <radialGradient id="luzSala" cx="0.68" cy="0.25" r="0.8">
            <stop offset="0" stopColor="#FFE7B0" stopOpacity={0.35} />
            <stop offset="1" stopColor="#FFE7B0" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="vinheta" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stopColor="#3B2A20" stopOpacity={0} />
            <stop offset="1" stopColor="#3B2A20" stopOpacity={0.32} />
          </radialGradient>
          <filter id="lapis" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={seed} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={4.5} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="tom">
            {/* cores mais quentes e menos saturadas, como ilustração impressa */}
            <feColorMatrix type="saturate" values="0.78" />
            <feComponentTransfer>
              <feFuncR type="linear" slope={0.97} intercept={0.04} />
              <feFuncG type="linear" slope={0.94} intercept={0.03} />
              <feFuncB type="linear" slope={0.86} intercept={0.02} />
            </feComponentTransfer>
          </filter>
          <filter id="papel" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={7} />
            <feColorMatrix type="matrix" values="0 0 0 0 0.23  0 0 0 0 0.16  0 0 0 0 0.12  0 0 0 0.9 -0.35" />
          </filter>
        </defs>
        <g filter="url(#tom)">
          <g transform={`translate(${960 + panX},540) scale(${zoom}) translate(-960,-720)`}>
            <g filter="url(#lapis)">
              <Cozinha />
              <g filter="url(#lapis)">
                <ZeRaiz positionX={440} positionY={1250} scale={0.78} expression="thinking" pose="arms_crossed" animation="idle" />
              </g>
              <Mesa />
            </g>
          </g>
          <rect width={1920} height={1080} fill="url(#luzSala)" />
        </g>
        <rect width={1920} height={1080} filter="url(#papel)" opacity={0.22} />
        <rect width={1920} height={1080} fill="url(#vinheta)" />
        <text x={960} y={1010} textAnchor="middle" fontFamily={fontFamily(FONTS.titulo)} fontWeight={700} fontSize={58} fill="#FFE94A" stroke="#1E1E1E" strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">{legenda}</text>
      </svg>
    </AbsoluteFill>
  );
};
