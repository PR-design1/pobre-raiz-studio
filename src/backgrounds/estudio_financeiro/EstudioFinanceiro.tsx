// estudio_financeiro (10.16): cenário abstrato e claro para demonstrar conceitos,
// sempre integrado à história (nunca "slide"). Mundo de 3400 × 1920.
import {OUTLINE, PALETTE} from '../../config/brand';
import {hash} from '../../utils/geometry';
import {Coin} from '../../props/Money';
import type {SceneLayer} from '../../camera/Camera';

export const ESTUDIO = {width: 3400, height: 1920, floorY: 1500, characterY: 1660} as const;

export type EstudioProps = {t?: number; mood?: 'neutro' | 'alerta' | 'progresso'; floatingCoins?: boolean};

export const estudioFinanceiroLayers = (p: EstudioProps): SceneLayer[] => {
  const t = p.t ?? 0;
  const tint = p.mood === 'alerta' ? PALETTE.vermelho : p.mood === 'progresso' ? PALETTE.verde : PALETTE.azulClaro;
  return [
    {
      id: 'estudio-01-fundo',
      parallax: 0.6,
      node: (
        <g>
          <defs>
            <radialGradient id={`estudio-bg-${p.mood ?? 'neutro'}`} cx="0.5" cy="0.42" r="0.7">
              <stop offset="0" stopColor={PALETTE.creme} />
              <stop offset="1" stopColor={tint} stopOpacity={0.35} />
            </radialGradient>
          </defs>
          <rect x={-400} y={-300} width={4200} height={2600} fill={PALETTE.creme} />
          <rect x={-400} y={-300} width={4200} height={2600} fill={`url(#estudio-bg-${p.mood ?? 'neutro'})`} />
          {Array.from({length: 18}).map((_, i) => <line key={`v${i}`} x1={i * 200} y1={-300} x2={i * 200} y2={1500} stroke={tint} strokeWidth={2} opacity={0.15} />)}
          {Array.from({length: 9}).map((_, i) => <line key={`h${i}`} x1={-400} y1={i * 200} x2={3800} y2={i * 200} stroke={tint} strokeWidth={2} opacity={0.15} />)}
        </g>
      ),
    },
    {
      id: 'estudio-02-piso',
      parallax: 0.9,
      node: (
        <g>
          <ellipse cx={1700} cy={1640} rx={1300} ry={190} fill={PALETTE.branco} stroke={PALETTE.preto} strokeWidth={OUTLINE.cenario} opacity={0.9} />
          <ellipse cx={1700} cy={1640} rx={1120} ry={150} fill="none" stroke={tint} strokeWidth={10} strokeDasharray="30 24" opacity={0.6} />
        </g>
      ),
    },
    {
      id: 'estudio-07-moedas',
      parallax: 0.8,
      node: p.floatingCoins === false ? <g /> : (
        <g opacity={0.55}>
          {Array.from({length: 10}).map((_, i) => {
            const x = 300 + hash(i) * 2800, y = 200 + hash(i + 7) * 900 + Math.sin(t * 1.2 + i) * 18;
            return <g key={i} transform={`translate(${x},${y})`}><Coin r={24 + hash(i + 3) * 18} spin={t * 60 + i * 40} /></g>;
          })}
        </g>
      ),
    },
  ];
};
