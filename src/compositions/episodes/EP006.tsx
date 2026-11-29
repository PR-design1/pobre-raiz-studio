// EP006 — "O primeiro tijolo" (reserva de emergência). Vertical, > 1 minuto. Linha do tempo = narração real
// (EP006_narracao_v01, 73,72 s). Valores fictícios: R$ 50/mês → 12 × 50 = R$ 600 em um ano.
// D17: cenários novos (cozinha, canteiro_metaforico), tijolos caindo/empilhando, geladeira pifando,
// parede que perde tijolos e é reconstruída. D19: chamada final + tela final com Curta → Compartilhe → Siga.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../../config/brand';
import {SceneView, type CameraState, type SceneLayer} from '../../camera/Camera';
import {casaRaizSalaLayers, SALA} from '../../backgrounds/casa_raiz_sala/CasaRaizSala';
import {casaRaizFinancasLayers, FINANCAS} from '../../backgrounds/casa_raiz_financas/CasaRaizFinancas';
import {estudioFinanceiroLayers} from '../../backgrounds/estudio_financeiro/EstudioFinanceiro';
import {canteiroLayers, CANTEIRO, MuroGigante, Tijolo, brickPos, BRICK} from '../../backgrounds/canteiro_metaforico/Canteiro';
import {cozinhaLayers, COZINHA, Geladeira} from '../../backgrounds/cozinha/Cozinha';
import {ZeRaiz, type ZeExpression, type ZePose} from '../../characters/ZeRaiz';
import {Jureco} from '../../characters/Jureco';
import {SrJuros} from '../../characters/SrJuros';
import {Phone} from '../../props/Phone';
import {Envelope} from '../../props/Envelope';
import {PhoneCloseUp} from '../../backgrounds/ambiente_digital/BankApp';
import {Badge} from '../../graphics/Financial';
import {SparkleBurst} from '../../effects/Effects';
import {Flash} from '../../transitions/Transitions';
import {SoundCue} from '../../audio/SoundCue';
import {EndCard} from '../../scenes/EndCard';
import {buildCaptionTokens, type WordStamp} from '../../subtitles/captions';
import {WordCaption} from '../../subtitles/WordCaption';
import episode from '../../../episodes/EP006/episode.json';
import rawWords from '../../../episodes/EP006/EP006_words.json';

const FPS = 30;
export const EP006_FRAMES = episode.durationInFrames;
const F = (s: number) => Math.round(s * FPS);
const scene = (id: string) => episode.scenes.find((x) => x.sceneId === id)!;
const END_CARD_AT = scene('S10_encerramento').endCardAt as number;
export const EP006_TOKENS = buildCaptionTokens(rawWords as WordStamp[], {corrections: episode.subtitles.corrections, keywords: episode.subtitles.keywords});

const useGlobalFrame = (offset: number) => useCurrentFrame() + offset;
const kk = (t: number, a: number, b: number, easing = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const pop = (t: number, a: number) => kk(t, a, a + 0.3, Easing.out(Easing.back(1.7)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const T = fontFamily(FONTS.titulo);
const N = fontFamily(FONTS.numeros);
const K = PALETTE.preto;

const Card: React.FC<{x: number; y: number; w: number; h: number; appear: number; color?: string; children: React.ReactNode}> = ({x, y, w, h, appear, color = PALETTE.branco, children}) =>
  appear <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${appear})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={color} stroke={K} strokeWidth={OUTLINE.objeto} />
      {children}
    </g>
  );
const Txt: React.FC<{y?: number; x?: number; size: number; color?: string; anchor?: 'start' | 'middle' | 'end'; num?: boolean; children: React.ReactNode}> = ({y = 0, x = 0, size, color = PALETTE.azulEscuro, anchor = 'middle', num, children}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={num ? N : T} fontWeight={num ? 900 : 800} fontSize={size} fill={color}>{children}</text>
);

// ============ S01 · sala ============
const Sala: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const sala = casaRaizSalaLayers({variant: 'tarde', t, tvOn: 0, drawerOpen: 0, calendar: {month: 'DEZ'}, clock: {h: 19, m: (t * 10) % 60}});
  const expr: ZeExpression = t < 4.3 ? 'neutral' : t < 7.8 ? 'worried' : 'disappointed';
  const world: SceneLayer = {id: 'ze', node: <ZeRaiz positionX={1550} positionY={SALA.characterY} scale={SALA.characterScale} expression={expr} pose={t < 7.8 ? 'holding_phone' : 'defeated'} held={{right: t < 7.8 ? <Phone /> : undefined}} />};
  const ov = (
    <g>
      <Card x={cx} y={330} w={860} h={250} appear={pop(t, 4.4)}>
        <Txt y={-50} size={44}>Reserva de emergência:</Txt>
        <Txt y={30} size={66} color={PALETTE.vermelho}>6 meses de gastos</Txt>
        <Txt y={90} size={30} color="#6B7A8C">“guarde antes de tudo”</Txt>
      </Card>
      {t >= 7.6 ? <g transform={`translate(${cx},560)`}><Badge text="Isso não é pra mim…" tone="alerta" appear={kk(t, 7.8, 8.1)} size={50} /></g> : null}
    </g>
  );
  const cam: CameraState = {x: 1600, y: lerp(1150, 1170, kk(t, 0, 8, Easing.linear)), zoom: lerp(1.15, 1.3, kk(t, 0, 8, Easing.linear))};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...sala.background, world, ...sala.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ============ canteiro (S02, S06, S08, S09, S10) ============
const CY = CANTEIRO.characterY;
// tijolos da parede ao longo do tempo: 0 = dourado (13º) + 12 do ano (JAN…DEZ) que caem entre 35,6 e 40,4
const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const fallAt = (i: number) => 35.6 + i * 0.4; // i = 0..11
// na emergência (56,1) saem os 5 de cima; na reposição (60,2) voltam 2
const removedAt = (i: number) => (i >= 8 ? 56.1 + (12 - i) * 0.12 : Infinity);
const backAt = (i: number) => (i === 8 ? 60.3 : i === 9 ? 60.8 : Infinity);

const FallingBrick: React.FC<{i: number; t: number; gold?: boolean; label?: string; at: number; from?: number}> = ({i, t, gold, label, at, from = 0.45}) => {
  const p = brickPos(i);
  const k = kk(t, at - from, at, Easing.in(Easing.quad));
  if (k <= 0) return null;
  const y = lerp(p.y - 1400, p.y, k);
  const squash = k >= 1 ? 1 - 0.12 * Math.max(0, 1 - (t - at) / 0.15) : 1;
  return <g transform={`translate(${p.x},${y}) scale(${1 / squash},${squash})`}><Tijolo gold={gold} label={label} /></g>;
};

const Canteiro: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width, height} = useVideoConfig();
  const cx = width / 2;
  const can = canteiroLayers({t});
  const wall = CANTEIRO.wall;
  const s02 = t < 13.5;
  // tijolos da parede
  const bricks: React.ReactNode[] = [];
  if (s02) {
    if (t >= 12.4) bricks.push(<FallingBrick key="b0" i={0} t={t} at={12.95} from={0.55} />);
  } else {
    bricks.push(<g key="gold" transform={`translate(${brickPos(0).x},${brickPos(0).y})`}><Tijolo gold label="13º" /></g>);
    MESES.forEach((m, j) => {
      const i = j + 1;
      const gone = removedAt(j) < Infinity ? kk(t, removedAt(j), removedAt(j) + 0.5, Easing.in(Easing.quad)) : 0;
      const back = backAt(j) < Infinity && t >= backAt(j) - 0.45;
      if (back) { bricks.push(<FallingBrick key={`r${i}`} i={i} t={t} at={backAt(j)} label={m} />); return; }
      if (gone >= 1) return;
      if (gone > 0) {
        const p = brickPos(i);
        bricks.push(<g key={`g${i}`} transform={`translate(${p.x + gone * 700},${p.y - Math.sin(gone * Math.PI) * 300 + gone * 200}) rotate(${gone * 200})`} opacity={1 - gone * 0.3}><Tijolo label={m} /></g>);
        return;
      }
      if (t >= 41.0) { const p = brickPos(i); bricks.push(<g key={`s${i}`} transform={`translate(${p.x},${p.y})`}><Tijolo label={m} /></g>); return; }
      bricks.push(<FallingBrick key={`f${i}`} i={i} t={t} at={fallAt(j)} label={m} />);
    });
  }
  const zeE: ZeExpression = s02 ? (t < 11.1 ? 'disappointed' : t < 12.9 ? 'thinking' : 'surprised') : t < 55.6 ? 'excited' : t < 58.2 ? 'worried' : t < 61.8 ? 'determined' : t < 66.1 ? 'happy' : 'happy';
  const zeP: ZePose = s02 ? (t < 11.1 ? 'defeated' : 'standing') : t >= 66.1 ? 'thumbs_up' : t >= 39.9 && t < 41.4 ? 'celebrating' : 'standing';
  const zeX = s02 ? 1180 : 2250;
  const world: SceneLayer = {
    id: 'parede',
    node: (
      <g>
        {s02 ? <MuroGigante appear={kk(t, 8.6, 9.8) * (1 - 0.7 * kk(t, 11.1, 11.8))} /> : null}
        {bricks}
        {s02 && t >= 12.95 ? <g transform={`translate(${brickPos(0).x},${wall.baseY})`}>{[0, 1, 2, 3, 4].map((i) => { const k = kk(t, 12.95, 13.5); return <circle key={i} cx={(i - 2) * 40 * (0.5 + k)} cy={-10 - k * 30} r={14 * (1 - k)} fill="#D9C2A0" />; })}</g> : null}
        <ZeRaiz positionX={zeX} positionY={CY} scale={s02 ? 0.95 : 1.05} expression={zeE} pose={zeP} animation={zeP === 'celebrating' ? 'jump' : 'idle'} facing={s02 ? 1 : -1} />
      </g>
    ),
  };
  // câmera: S02 abre no muro gigante e desce até o tijolo; demais cenas enquadram parede + Zé
  let cam: CameraState;
  if (s02) cam = {x: lerp(1500, 1450, kk(t, 8.4, 12.9)), y: lerp(980, 1250, kk(t, 11.1, 12.9)), zoom: lerp(0.62, 1.15, kk(t, 11.1, 13.0))};
  else if (t < 61.8) cam = {x: 1820, y: 1160, zoom: 0.88};
  else if (t < 66.1) cam = {x: lerp(1820, brickPos(0).x + 150, kk(t, 61.8, 63.0)), y: lerp(1160, 1250, kk(t, 61.8, 63.0)), zoom: lerp(0.88, 1.25, kk(t, 61.8, 63.0))};
  else cam = {x: 1820, y: 1180, zoom: 0.9};
  const total = Math.min(12, MESES.filter((_, j) => t >= fallAt(j)).length);
  const ov = (
    <g>
      {s02 && t >= 11.1 ? <g transform={`translate(${cx},300)`}><Badge text="Todo muro começa com um tijolo" tone="progresso" appear={kk(t, 11.2, 11.5)} size={52} /></g> : null}
      {/* S06: contador do ano */}
      {t >= 35.2 && t < 41.4 ? (
        <g>
          <Card x={cx} y={300} w={760} h={230} appear={pop(t, 35.3)}>
            <Txt y={-40} size={42}>R$ 50 por mês</Txt>
            <Txt y={60} size={100} num color={PALETTE.verde}>{`R$ ${total * 50}`}</Txt>
          </Card>
          {t >= 38.2 ? <g transform={`translate(${cx},500)`}><Badge text="12 × R$ 50 = R$ 600 em 1 ano" tone="progresso" appear={kk(t, 38.3, 38.6)} size={46} /></g> : null}
          {t >= 39.8 ? <g transform={`translate(${cx},600)`}><Badge text="Tijolo por tijolo" tone="atencao" appear={kk(t, 39.9, 40.2)} size={46} /></g> : null}
        </g>
      ) : null}
      {/* S08: a parede perde tijolos e fica de pé */}
      {t >= 55.6 && t < 61.8 ? (
        <g>
          {t >= 56.1 ? <g transform={`translate(${cx},300)`}><Badge text="O conserto saiu da reserva" tone="alerta" appear={kk(t, 56.2, 56.5)} size={48} /></g> : null}
          {t >= 58.0 ? <g transform={`translate(${cx},410)`}><Badge text="Mas a parede ficou de pé!" tone="progresso" appear={kk(t, 58.1, 58.4)} size={48} /></g> : null}
          {t >= 60.1 ? <g transform={`translate(${cx},520)`}><Badge text="Mês seguinte: repor" tone="atencao" appear={kk(t, 60.2, 60.5)} size={48} /></g> : null}
        </g>
      ) : null}
      {/* S09: a lição */}
      {t >= 61.8 && t < 66.1 ? (
        <Card x={cx} y={360} w={900} h={300} appear={pop(t, 61.85)}>
          <Txt y={-70} size={46}>Reserva de emergência</Txt>
          <Txt y={-10} size={46}>não começa grande.</Txt>
          <Txt y={80} size={58} color={PALETTE.verde}>{t >= 64.2 ? 'Começa com o 1º tijolo.' : ''}</Txt>
        </Card>
      ) : null}
      {t >= 64.6 && t < 66.1 ? <g transform={`translate(${cx},${height * 0.62})`}><SparkleBurst progress={kk(t, 64.8, 65.8, Easing.linear)} radius={220} /></g> : null}
      {/* S10: pergunta */}
      {t >= 66.1 ? <Card x={cx} y={330} w={820} h={170} appear={pop(t, 66.15)}><Txt y={-6} size={50}>E você, já colocou</Txt><Txt y={52} size={50} color={PALETTE.verde}>o seu primeiro tijolo?</Txt></Card> : null}
    </g>
  );
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...can.background, world, ...can.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ============ S03 / S04 · finanças (envelope vira tijolo; R$ 50 no dia do salário) ============
const Financas: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const fin = casaRaizFinancasLayers({calendar: {month: 'DEZ'}});
  const zeE: ZeExpression = t < 15.6 ? 'thinking' : t < 18.2 ? 'happy' : t < 23.9 ? 'determined' : 'confident';
  const world: SceneLayer = {id: 'ze', node: <ZeRaiz positionX={1350} positionY={FINANCAS.characterY} scale={1.05} expression={zeE} pose={t >= 18.2 && t < 26.6 ? 'holding_phone' : 'standing'} held={{right: t >= 18.2 && t < 26.6 ? <Phone /> : undefined}} />};
  const morph = kk(t, 17.0, 17.7, Easing.inOut(Easing.cubic));
  const phoneIn = kk(t, 21.2, 21.6);
  const ov = (
    <g>
      {/* S03: o envelope "Reserva" (EP003) vira o tijolo dourado */}
      {t < 18.3 ? (
        <g transform={`translate(${cx},520)`}>
          {morph < 1 ? <g transform={`scale(${1.6 * pop(t, 15.7) * (1 - morph)})`}><Envelope label="Reserva" pct="do 13º" color={PALETTE.verde} width={300} /></g> : null}
          {morph > 0 ? <g transform={`scale(${2.2 * morph}) rotate(${(1 - morph) * 30})`}><Tijolo gold label="13º" /></g> : null}
          {morph > 0 ? <SparkleBurst progress={kk(t, 17.2, 18.2, Easing.linear)} radius={260} /> : null}
        </g>
      ) : null}
      {t >= 16.5 && t < 18.3 ? <g transform={`translate(${cx},820)`}><Badge text="O 1º tijolo já estava ali" tone="progresso" appear={kk(t, 16.6, 16.9)} size={50} /></g> : null}
      {/* S04: o combinado — no dia do salário, R$ 50 direto para a reserva */}
      {t >= 18.3 ? (
        <g>
          <g transform={`translate(${cx},250)`}><Badge text="O combinado do Zé" tone="atencao" appear={kk(t, 19.6, 19.9)} size={54} /></g>
          {phoneIn > 0 ? (
            <g transform={`translate(${cx},640) scale(${0.62 * phoneIn})`}>
              <PhoneCloseUp>
                <rect x={-300} y={-570} width={600} height={1140} fill="#EAF6EF" />
                <Txt y={-430} size={44}>Todo mês, dia do salário</Txt>
                <Card x={0} y={-250} w={520} h={130} appear={pop(t, 22.8)}>
                  <Txt y={-8} size={40} color={PALETTE.verde}>Salário caiu ✓</Txt>
                  <Txt y={36} size={26} color="#6B7A8C">agora</Txt>
                </Card>
                <Card x={0} y={-60} w={520} h={170} appear={pop(t, 23.9)} color="#FFF8E1">
                  <Txt y={-18} size={56} num color={PALETTE.verde}>R$ 50</Txt>
                  <Txt y={42} size={34}>→ Reserva 🧱</Txt>
                </Card>
                <Card x={0} y={160} w={520} h={110} appear={pop(t, 26.7)} color="#E8F7EE">
                  <Txt y={14} size={34}>1º guardar · depois gastar</Txt>
                </Card>
              </PhoneCloseUp>
            </g>
          ) : null}
          {t >= 24.0 && t < 25.6 ? <g transform={`translate(${lerp(cx, cx + 380, kk(t, 24.0, 25.4))},${lerp(560, 120, kk(t, 24.0, 25.4))}) rotate(${kk(t, 24, 25.4) * 200}) scale(${1 - kk(t, 24.8, 25.6) * 0.6})`}><Tijolo /></g> : null}
        </g>
      ) : null}
    </g>
  );
  return <SceneView camera={{x: 1700, y: 1150, zoom: 1.12}} base={{x: 1700, y: 1150}} layers={[...fin.background, world, ...fin.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ============ S05 · estúdio (onde guardar) ============
const Selo: React.FC<{y: number; label: string; icon: React.ReactNode; appear: number}> = ({y, label, icon, appear}) => (
  <Card x={540} y={y} w={820} h={170} appear={appear}>
    <g transform="translate(-300,0)">{icon}</g>
    <Txt x={-200} y={18} size={52} anchor="start">{label}</Txt>
  </Card>
);
const IconCofre = () => <g><rect x={-55} y={-50} width={110} height={100} rx={14} fill="#5B6B7D" stroke={K} strokeWidth={6} /><circle r={22} fill="#C9D3DD" stroke={K} strokeWidth={5} /><path d="M0,0 L14,-10" stroke={K} strokeWidth={5} /></g>;
const IconRende = () => <g><path d="M-50,40 L-50,-40 M-50,40 L55,40" stroke={K} strokeWidth={6} fill="none" /><path d="M-40,25 L-10,0 L10,10 L45,-30" stroke={PALETTE.verde} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M30,-34 L48,-34 L48,-16" stroke={PALETTE.verde} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
const IconSaque = () => <g><path d="M-50,10 Q-50,-30 -10,-30 L30,-30" stroke={K} strokeWidth={6} fill="none" /><circle cx={30} cy={-30} r={26} fill={PALETTE.amarelo} stroke={K} strokeWidth={5} /><path d="M-55,10 L-55,50 L40,50 L40,10 Z" fill="#F2C9A0" stroke={K} strokeWidth={6} strokeLinejoin="round" /></g>;
const Estudio: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const layers = estudioFinanceiroLayers({t, mood: 'progresso'});
  const ov = (
    <g>
      <Card x={540} y={260} w={900} h={180} appear={pop(t, 28.6)} color="#FFE3E3">
        <Txt y={-14} size={46} color={PALETTE.vermelho}>Não é a conta do dia a dia</Txt>
        <Txt y={44} size={34}>É um lugar que:</Txt>
      </Card>
      <Selo y={520} label="guarda separado" icon={<IconCofre />} appear={pop(t, 31.0)} />
      <Selo y={720} label="rende um pouco" icon={<IconRende />} appear={pop(t, 32.3)} />
      <Selo y={920} label="saca quando precisar" icon={<IconSaque />} appear={pop(t, 33.4)} />
    </g>
  );
  return <SceneView camera={{x: 1700, y: 960, zoom: 0.62}} base={{x: 1700, y: 960}} layers={[...layers, {id: 'info', screenSpace: true, node: ov}]} />;
};

// ============ S07 · cozinha (a geladeira pifa; Sr. Juros no celular; reserva paga à vista) ============
const Cozinha: React.FC<{offset: number}> = ({offset}) => {
  const frame = useGlobalFrame(offset);
  const t = frame / FPS;
  const {width} = useVideoConfig();
  const cx = width / 2;
  const coz = cozinhaLayers({t});
  const fixed = t >= 55.1;
  const broken = fixed ? 0 : kk(t, 44.3, 45.0, Easing.linear) >= 1 ? 1 : t >= 44.3 ? 0.5 : 0;
  const drip = fixed ? 0 : kk(t, 44.6, 46.0);
  const smoke = fixed ? 0 : kk(t, 44.6, 45.6);
  const zeE: ZeExpression = t < 43.9 ? 'happy' : t < 45.1 ? 'surprised' : t < 50.6 ? 'worried' : t < 54.1 ? 'determined' : 'relieved';
  const showPhone = t >= 45.1;
  const jSpawn = kk(t, 50.8, 51.6) * 0.8;
  const jGone = kk(t, 54.6, 55.2);
  const world: SceneLayer = {
    id: 'cena',
    node: (
      <g>
        <g transform={`translate(${COZINHA.fridge.x},${COZINHA.floorY + 40})`}><Geladeira t={t} broken={broken} drip={drip} smoke={smoke} /></g>
        {t >= 50.7 && jGone < 1 ? <Jureco positionX={1830} positionY={COZINHA.characterY} scale={1.1} debtState={1} spawn={jSpawn} disappear={jGone} expression="mischievous" animation="idle" /> : null}
        <ZeRaiz positionX={1500} positionY={COZINHA.characterY} scale={1.05} expression={zeE} pose={showPhone ? 'holding_phone' : t >= 44.3 ? 'hands_on_head' : 'standing'} animation={t >= 44.3 && t < 45.1 ? 'shake' : 'idle'} held={{right: showPhone ? <Phone /> : undefined}} />
      </g>
    ),
  };
  const offer = t >= 45.1 && t < 52.7;
  const pay = t >= 52.7;
  const press = kk(t, 54.3, 54.6);
  const ov = (
    <g>
      {t >= 43.8 && t < 45.2 ? <g transform={`translate(${cx},300)`}><Badge text="A geladeira pifou!" tone="alerta" appear={kk(t, 44.0, 44.3)} size={58} /></g> : null}
      {showPhone ? (
        <g transform={`translate(${cx},600) scale(${0.6 * kk(t, 45.1, 45.4)})`}>
          <PhoneCloseUp>
            {offer ? (
              <g>
                <rect x={-300} y={-570} width={600} height={1140} fill="#EDE7F6" />
                <g transform="translate(0,-170) scale(0.62)"><SrJuros positionX={0} positionY={300} scale={1} expression="ganancia" pose="offering" animation="none" /></g>
                <Txt y={130} size={46}>Conserto em 10×</Txt>
                <g transform={`translate(0,270) scale(${1 + 0.06 * Math.sin(t * 10)})`}>
                  <rect x={-250} y={-60} width={500} height={120} rx={60} fill={PALETTE.verde} stroke={K} strokeWidth={6} opacity={kk(t, 49.4, 49.7)} />
                  <Txt y={16} size={46} color={PALETTE.branco}>{t >= 49.5 ? 'APROVADO AGORA!' : ''}</Txt>
                </g>
              </g>
            ) : null}
            {pay ? (
              <g>
                <rect x={-300} y={-570} width={600} height={1140} fill="#EAF6EF" />
                <Txt y={-380} size={50}>Reserva</Txt>
                <g transform="translate(0,-230)">{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <g key={`${r}${c}`} transform={`translate(${(c - 1) * 140 + (r % 2) * 30},${-r * 70}) scale(0.85)`}><Tijolo gold={r === 0 && c === 0} /></g>))}</g>
                <Txt y={-30} size={40}>Conserto da geladeira</Txt>
                <g transform={`translate(0,160) scale(${1 - press * 0.08 + Math.max(0, press - 0.6) * 0.2})`}>
                  <rect x={-250} y={-62} width={500} height={124} rx={62} fill={press > 0.5 ? PALETTE.verde : PALETTE.branco} stroke={K} strokeWidth={6} />
                  <Txt y={16} size={44} color={press > 0.5 ? PALETTE.branco : PALETTE.verde}>{press > 0.5 ? 'PAGO À VISTA ✓' : 'PAGAR À VISTA'}</Txt>
                </g>
              </g>
            ) : null}
          </PhoneCloseUp>
        </g>
      ) : null}
      {t >= 54.8 ? <g transform={`translate(${cx},1120)`}><Badge text="Sem dívida. Sem Jureco." tone="progresso" appear={kk(t, 55.0, 55.3)} size={50} /></g> : null}
    </g>
  );
  const cam: CameraState = {x: lerp(1900, 1950, kk(t, 41.4, 55.6, Easing.linear)), y: 1150, zoom: 1.0};
  return <SceneView camera={cam} base={{x: cam.x, y: cam.y}} layers={[...coz.background, world, ...coz.foreground, {id: 'info', screenSpace: true, node: ov}]} />;
};

export const EP006: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const frame = useCurrentFrame();
  const sc = (id: string) => ({from: F(scene(id).start), to: F(scene(id).end)});
  const seq = (r: {from: number; to: number}, node: React.ReactNode, flash = true) => (
    <Sequence from={r.from} durationInFrames={r.to - r.from} layout="none">{node}{flash ? <Flash frame={frame} at={r.from} /> : null}</Sequence>
  );
  const s1 = sc('S01_sala'), s2 = sc('S02_muro'), s34 = {from: F(scene('S03_envelope').start), to: F(scene('S04_combinado').end)};
  const s5 = sc('S05_onde_guardar'), s6 = sc('S06_um_ano'), s7 = sc('S07_geladeira'), s8 = {from: F(scene('S08_repor').start), to: F(END_CARD_AT)};
  const endAt = F(END_CARD_AT);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <Audio src={staticFile('episodes/EP006/EP006_narracao_v01.mp3')} />
      {seq(s1, <Sala offset={s1.from} />, false)}
      {seq(s2, <Canteiro offset={s2.from} />)}
      {seq(s34, <Financas offset={s34.from} />)}
      {seq(s5, <Estudio offset={s5.from} />)}
      {seq(s6, <Canteiro offset={s6.from} />)}
      {seq(s7, <Cozinha offset={s7.from} />)}
      {seq(s8, <Canteiro offset={s8.from} />)}
      {/* tela final (D19): "curte" 71,0 · "compartilha" 71,4 · "segue" 72,9 */}
      <Sequence from={endAt} durationInFrames={EP006_FRAMES - endAt}><EndCard pressAt={[F(71.0) - endAt, F(71.4) - endAt, F(72.9) - endAt]} /></Sequence>
      {captions ? <Sequence from={0} durationInFrames={endAt} layout="none"><WordCaption tokens={EP006_TOKENS} /></Sequence> : null}
      <SoundCue sfx="notification" at={F(4.4)} db={-16} />
      <SoundCue sfx="whoosh" at={F(8.5)} db={-14} />
      <SoundCue sfx="stamp" at={F(12.95)} db={-8} />
      <SoundCue sfx="pop" at={F(15.7)} db={-14} />
      <SoundCue sfx="coin" at={F(17.2)} db={-12} />
      <SoundCue sfx="notification" at={F(22.8)} db={-14} />
      <SoundCue sfx="paymentApproved" at={F(23.9)} db={-14} />
      <SoundCue sfx="tick" at={F(31.0)} db={-12} />
      <SoundCue sfx="tick" at={F(32.3)} db={-12} />
      <SoundCue sfx="tick" at={F(33.4)} db={-12} />
      {MESES.map((_, j) => <SoundCue key={j} sfx="stamp" at={F(fallAt(j))} db={-20} />)}
      <SoundCue sfx="cashRegister" at={F(38.3)} db={-14} />
      <SoundCue sfx="boing" at={F(44.3)} db={-10} />
      <SoundCue sfx="srJurosTada" at={F(45.3)} db={-14} />
      <SoundCue sfx="pop" at={F(49.5)} db={-12} />
      <SoundCue sfx="jurecoSpawn" at={F(50.8)} db={-12} />
      <SoundCue sfx="paymentApproved" at={F(54.4)} db={-12} />
      <SoundCue sfx="jurecoDisappear" at={F(54.6)} db={-10} />
      <SoundCue sfx="whoosh" at={F(56.1)} db={-14} />
      <SoundCue sfx="stamp" at={F(60.3)} db={-14} />
      <SoundCue sfx="stamp" at={F(60.8)} db={-14} />
      <SoundCue sfx="pop" at={F(64.2)} db={-14} />
    </AbsoluteFill>
  );
};
void lerp; void BRICK;
