// carro_ze_interior (D17 · EP010, padrão v3 · D28 + guia de preferências): o Zé dirigindo por aplicativo, visto de
// frente pelo para-brisa. O painel esconde a parte de baixo do corpo (não precisa de pose sentada); atrás dele, pelo
// vidro traseiro e pelas janelas, a cidade PASSA (sensação de movimento). Variantes: 'dia' e 'noite_chuva'
// (azulado, postes passando, gotas e limpador).
// Camadas: 0.35 rua passando (atrás do carro) · 0.9 interior (bancos, teto, vidro traseiro) · [personagem]
//          1.0 painel, volante, suporte com celular · 1.08 moldura do para-brisa, retrovisor com cheirinho, chuva.
import React from 'react';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import type {SceneLayer} from '../../camera/Camera';

export const CARRO_INT = {
  width: 3400,
  height: 1920,
  characterY: 1480,
  ze: {x: 1700, scale: 1.3},
  volante: {x: 1700, y: 1330},
  celular: {x: 2420, y: 1060},
} as const;

const K = PALETTE.preto;
const O = OUTLINE.cenario;
const T = fontFamily(FONTS.titulo);
const SOMBRA = '#2A1E1A';
export type CarroVariante = 'dia' | 'noite_chuva';

/* 0.35 · rua passando atrás do carro */
const RuaPassando: React.FC<{t: number; v: CarroVariante}> = ({t, v}) => {
  const noite = v === 'noite_chuva';
  const vel = 420; // px/s
  const off = (t * vel) % 900;
  return (
    <g>
      <rect x={-1200} y={-600} width={5800} height={2600} fill={noite ? '#1E2A4A' : '#8CCBEF'} />
      {!noite ? <circle cx={2600} cy={200} r={90} fill="#FFE47A" stroke={K} strokeWidth={O - 2} /> : null}
      {Array.from({length: 9}).map((_, i) => {
        const x = -900 + i * 900 - off, h = 500 + ((i * 137) % 300);
        const cores = noite ? ['#2E3B63', '#36456F', '#283457'] : ['#F4D6A8', '#CFE3C2', '#E8C6D6'];
        return (
          <g key={i}>
            <rect x={x} y={1000 - h} width={700} height={h + 600} fill={cores[i % 3]} stroke={K} strokeWidth={O - 2} />
            {Array.from({length: 8}).map((__, k) => <rect key={k} x={x + 70 + (k % 4) * 150} y={1060 - h + Math.floor(k / 4) * 150} width={80} height={90} fill={noite ? (k % 3 ? '#FFD86B' : '#3B4A78') : '#CFEAF6'} stroke={K} strokeWidth={3} />)}
          </g>
        );
      })}
      {/* postes passando (mais rápido, mais perto) */}
      {Array.from({length: 5}).map((_, i) => {
        const x = -600 + i * 1400 - ((t * vel * 1.6) % 1400);
        return (
          <g key={i}>
            <path d={`M${x},1500 L${x},420 L${x + 120},420`} fill="none" stroke="#6B6B6B" strokeWidth={20} />
            {noite ? <circle cx={x + 120} cy={440} r={60} fill="#FFE9A8" opacity={0.5} /> : null}
            <ellipse cx={x + 120} cy={430} rx={34} ry={14} fill={noite ? '#FFF3B0' : '#D9D9D9'} stroke={K} strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

/* 0.9 · interior: teto, vidro traseiro, bancos de trás */
const Interior: React.FC<{v: CarroVariante}> = ({v}) => {
  const noite = v === 'noite_chuva';
  return (
    <g>
      <mask id="ci-vidros"><rect x={-2000} y={-2000} width={8000} height={6000} fill="white" />
        <path d="M900,420 Q1700,340 2500,420 L2420,860 Q1700,830 980,860 Z" fill="black" />
        <path d="M-400,500 L700,460 L760,900 L-400,940 Z" fill="black" />
        <path d="M2700,460 L3800,500 L3800,940 L2640,900 Z" fill="black" />
      </mask>
      <g mask="url(#ci-vidros)">
        <rect x={-1200} y={-600} width={5800} height={2600} fill={noite ? '#3B3446' : '#B9A58C'} stroke={K} strokeWidth={O} />
        <rect x={-1200} y={-600} width={5800} height={900} fill={noite ? '#2E2938' : '#A8937A'} />
      </g>
      <path d="M900,420 Q1700,340 2500,420 L2420,860 Q1700,830 980,860 Z" fill="none" stroke={K} strokeWidth={O + 4} />
      <path d="M-400,500 L700,460 L760,900 L-400,940 Z" fill="none" stroke={K} strokeWidth={O + 2} />
      <path d="M2700,460 L3800,500 L3800,940 L2640,900 Z" fill="none" stroke={K} strokeWidth={O + 2} />
      {/* banco de trás */}
      <path d="M600,900 Q1700,820 2800,900 L2860,1400 L540,1400 Z" fill={noite ? '#4A3F57' : '#6B5444'} stroke={K} strokeWidth={O} />
      {[1100, 2300].map((x) => <path key={x} d={`M${x - 200},900 Q${x},860 ${x + 200},900 L${x + 220},1200 L${x - 220},1200 Z`} fill={noite ? '#55496A' : '#7A604E'} stroke={K} strokeWidth={O - 2} />)}
      {/* encosto de cabeça do banco do motorista (atrás do Zé) */}
      <path d="M1520,880 Q1700,840 1880,880 L1860,1080 Q1700,1100 1540,1080 Z" fill={noite ? '#2E2938' : '#4E3C30'} stroke={K} strokeWidth={O} />
    </g>
  );
};

/* 1.0 · painel, volante, celular no suporte */
export const Painel: React.FC<{t: number; v: CarroVariante; tela?: React.ReactNode}> = ({t, v, tela}) => {
  const noite = v === 'noite_chuva';
  const {x: vx, y: vy} = CARRO_INT.volante;
  return (
    <g>
      {/* painel */}
      <path d="M-800,1320 Q1700,1220 4200,1320 L4200,2600 L-800,2600 Z" fill={noite ? '#26222E' : '#3A3330'} stroke={K} strokeWidth={O} />
      <path d="M-800,1320 Q1700,1220 4200,1320 L4200,1380 Q1700,1280 -800,1380 Z" fill={noite ? '#3A3446' : '#4E4540'} />
      {/* volante */}
      <ellipse cx={vx + 14} cy={vy + 18} rx={250} ry={180} fill={SOMBRA} opacity={0.2} />
      <ellipse cx={vx} cy={vy} rx={250} ry={180} fill="none" stroke={K} strokeWidth={66} />
      <ellipse cx={vx} cy={vy} rx={250} ry={180} fill="none" stroke="#2B2B2E" strokeWidth={50} />
      <path d={`M${vx - 260},${vy - 10} Q${vx},${vy + 60} ${vx + 260},${vy - 10}`} fill="none" stroke="#2B2B2E" strokeWidth={50} />
      <ellipse cx={vx} cy={vy + 30} rx={90} ry={70} fill="#3A3A3E" stroke={K} strokeWidth={8} />
      <path d={`M${vx - 210},${vy - 110} Q${vx - 110},${vy - 185} ${vx},${vy - 192}`} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.25} />
      {/* suporte + celular com o app (tela clara, grande) */}
      <g transform={`translate(${CARRO_INT.celular.x},${CARRO_INT.celular.y})`}>
        <path d="M0,170 L0,240" stroke="#2B2B2E" strokeWidth={24} />
        <circle r={200} fill="#FFFFFF" opacity={0.12} />
        <rect x={-120} y={-200} width={240} height={380} rx={28} fill="#1E1E22" stroke={K} strokeWidth={9} />
        <rect x={-104} y={-180} width={208} height={340} rx={16} fill="#FFFFFF" />
        <g clipPath="url(#ci-tela)">
          <clipPath id="ci-tela"><rect x={-104} y={-180} width={208} height={340} rx={16} /></clipPath>
          {tela ?? <MapaApp t={t} />}
        </g>
      </g>
      {/* detalhes do painel: brilho, porta-luvas, saídas de ar, terço/fitinha pendurada no rádio */}
      <path d="M-600,1500 Q1700,1410 4000,1500" fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.12} />
      <path d="M2500,1640 L3300,1660 L3290,1820 L2510,1800 Z" fill="none" stroke="#1E1A18" strokeWidth={6} opacity={0.7} />
      <circle cx={2900} cy={1735} r={14} fill="#55504B" stroke={K} strokeWidth={4} />
      {[1000, 2400].map((x) => <g key={x}>{[0, 1, 2, 3].map((i) => <rect key={i} x={x - 80} y={1600 + i * 22} width={160} height={12} rx={6} fill="#1E1A18" />)}</g>)}
      {/* rádio e saídas de ar */}
      <rect x={1240} y={1820} width={920} height={170} rx={20} fill="#2B2B2E" stroke={K} strokeWidth={O - 2} />
      <rect x={1520} y={1850} width={360} height={80} rx={10} fill={noite ? '#3FB5FF' : '#9BE3B0'} stroke={K} strokeWidth={5} />
      <text x={1700} y={1908} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={48} fill="#1E1E22">{noite ? '22:40' : '14:10'}</text>
    </g>
  );
};

/** Tela padrão do app de corrida (genérico, sem marca): mapa com rota e "Nova corrida". */
export const MapaApp: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-110} y={-190} width={220} height={360} fill="#E6EFE2" />
    {[-60, 20, 90].map((y) => <path key={y} d={`M-110,${y} L110,${y + 30}`} stroke="#FFFFFF" strokeWidth={16} />)}
    <path d="M-40,-190 L-20,170 M50,-190 L60,170" stroke="#FFFFFF" strokeWidth={16} />
    <path d="M-60,120 Q-30,20 30,0 Q70,-30 60,-120" fill="none" stroke="#3A86FF" strokeWidth={10} strokeLinecap="round" strokeDasharray="20 12" strokeDashoffset={-t * 40} />
    <circle cx={60} cy={-120} r={14} fill={PALETTE.vermelho} stroke={K} strokeWidth={4} />
    <rect x={-104} y={100} width={208} height={60} fill={PALETTE.verde} />
    <text y={140} textAnchor="middle" fontFamily={T} fontWeight={800} fontSize={30} fill="#FFFFFF">Nova corrida</text>
  </g>
);

/* 1.08 · moldura do para-brisa, retrovisor com cheirinho, chuva e limpador */
const ParaBrisa: React.FC<{t: number; v: CarroVariante}> = ({t, v}) => {
  const noite = v === 'noite_chuva';
  const lim = noite ? Math.sin(t * 2.4) : 0; // limpador indo e vindo
  return (
    <g>
      <mask id="ci-pb"><rect x={-2000} y={-2000} width={8000} height={6000} fill="white" /><path d="M120,200 Q1700,60 3280,200 L3460,1330 Q1700,1240 -60,1330 Z" fill="black" /></mask>
      <g mask="url(#ci-pb)">
        <rect x={-1200} y={-600} width={5800} height={3200} fill={noite ? '#4A5060' : '#C9CED6'} stroke={K} strokeWidth={O} />
        {/* capô com vinco e reflexo */}
        <path d="M-800,1420 Q1700,1330 4200,1420" fill="none" stroke={noite ? '#3A3F4D' : '#AEB4BE'} strokeWidth={10} />
        <path d="M1700,1360 L1700,2400" stroke={noite ? '#3A3F4D' : '#AEB4BE'} strokeWidth={8} />
        <path d="M200,1500 Q900,1440 1500,1470" fill="none" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" opacity={noite ? 0.12 : 0.5} />
        <path d="M-1200,-600 L4600,-600 L4600,80 L-1200,80 Z" fill={noite ? '#3A3F4D' : '#B7BDC7'} />
      </g>
      <path d="M120,200 Q1700,60 3280,200 L3460,1330 Q1700,1240 -60,1330 Z" fill="none" stroke={K} strokeWidth={O + 6} />
      {/* reflexo do vidro */}
      <path d="M300,260 L700,230 L420,620 Z" fill="#FFFFFF" opacity={noite ? 0.05 : 0.1} />
      {/* retrovisor com cheirinho de pinheiro balançando */}
      <rect x={1560} y={150} width={280} height={90} rx={30} fill="#2B2B2E" stroke={K} strokeWidth={8} />
      <rect x={1580} y={166} width={240} height={58} rx={22} fill={noite ? '#3B4A78' : '#9FD3F0'} />
      <g transform={`translate(1700,240) rotate(${Math.sin(t * 2.2) * 9})`}>
        <path d="M0,0 L0,60" stroke={K} strokeWidth={3} />
        <path d="M0,60 L36,130 L14,130 L40,190 L-40,190 L-14,130 L-36,130 Z" fill="#2E8B57" stroke={K} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {noite ? (
        <g>
          {Array.from({length: 40}).map((_, i) => {
            const x = 200 + ((i * 263) % 3000), y = 260 + ((i * 151 + Math.floor(t * 3) * 37) % 950);
            return <ellipse key={i} cx={x} cy={y} rx={7} ry={11} fill="#BFE3F2" opacity={0.55} />;
          })}
          {[900, 2500].map((px, i) => (
            <g key={px} transform={`rotate(${-60 + (lim + 1) * 55 * (i ? 1 : 1)},${px},1260)`}>
              <path d={`M${px},1260 L${px},560`} stroke="#1E1E22" strokeWidth={22} strokeLinecap="round" />
              <path d={`M${px},1240 L${px},580`} stroke="#3A3A3E" strokeWidth={10} strokeLinecap="round" />
            </g>
          ))}
        </g>
      ) : null}
    </g>
  );
};

export const carroInteriorLayers = (p: {t?: number; variante?: CarroVariante}): {background: SceneLayer[]; foreground: SceneLayer[]} => {
  const t = p.t ?? 0, v = p.variante ?? 'dia';
  return {
    background: [
      {id: 'ci-00-rua', parallax: 0.35, node: <RuaPassando t={t} v={v} />},
      {id: 'ci-01-interior', parallax: 0.9, node: <Interior v={v} />},
    ],
    foreground: [
      {id: 'ci-07-parabrisa', parallax: 1.08, node: <ParaBrisa t={t} v={v} />},
      {id: 'ci-09-tom', parallax: 1, node: <rect x={-1200} y={-800} width={5800} height={3800} fill={v === 'noite_chuva' ? '#22305E' : '#FFD58A'} opacity={v === 'noite_chuva' ? 0.18 : 0.06} />},
    ],
  };
};
