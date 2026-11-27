// Componentes gráficos financeiros (13.20). Valores em centavos, formatação pt-BR,
// sem escalas enganosas e nunca dependendo só da cor: sempre com símbolo, texto ou seta (10.19).
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {FONTS, OUTLINE, PALETTE, fontFamily} from '../config/brand';
import {formatBRL, formatPercent, type Cents} from '../utils/money';

const N = fontFamily(FONTS.numeros);
const T = fontFamily(FONTS.titulo);
const K = PALETTE.preto;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type Tone = 'neutro' | 'alerta' | 'progresso' | 'atencao';
const toneColor = (t: Tone) => (t === 'alerta' ? PALETTE.vermelho : t === 'progresso' ? PALETTE.verde : t === 'atencao' ? PALETTE.amarelo : PALETTE.azulEscuro);
const toneIcon = (t: Tone) => (t === 'alerta' ? '⚠' : t === 'progresso' ? '✓' : '');

// Contador monetário: anima de previousValue até value entre startFrame e startFrame+duration
export const AnimatedCounter: React.FC<{frame: number; value: Cents; previousValue?: Cents; startFrame?: number; duration?: number; size?: number; tone?: Tone; label?: string; arrow?: boolean; showBefore?: boolean}> = ({frame, value, previousValue, startFrame = 0, duration = 20, size = 96, tone = 'neutro', label, arrow, showBefore = false}) => {
  // não revela o valor antes do momento narrativo planejado (15.17)
  if (!showBefore && frame < startFrame) return null;
  const from = previousValue ?? value;
  const v = Math.round(interpolate(frame, [startFrame, startFrame + duration], [from, value], {...clamp, easing: Easing.out(Easing.cubic)}));
  const up = value > from, down = value < from;
  const c = toneColor(tone);
  return (
    <g>
      {label ? <text y={-size * 0.95} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={size * 0.38} fill={PALETTE.azulEscuro} stroke={PALETTE.branco} strokeWidth={size * 0.08} paintOrder="stroke">{label}</text> : null}
      <text textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={size} fill={c} stroke={PALETTE.branco} strokeWidth={size * 0.12} paintOrder="stroke">
        {arrow && (up || down) ? (up ? '↑ ' : '↓ ') : ''}{formatBRL(v)}
      </text>
    </g>
  );
};

// Medidor de saldo devedor: barra vermelha que enche/esvazia (valor sempre escrito)
export const DebtMeter: React.FC<{frame: number; value: Cents; previousValue?: Cents; max: Cents; startFrame?: number; duration?: number; width?: number; label?: string}> = ({frame, value, previousValue, max, startFrame = 0, duration = 20, width = 620, label = 'Saldo devedor'}) => {
  const from = previousValue ?? value;
  const v = interpolate(frame, [startFrame, startFrame + duration], [from, value], {...clamp, easing: Easing.out(Easing.cubic)});
  const k = Math.max(0, Math.min(1, v / max));
  const h = 64;
  return (
    <g>
      <text x={-width / 2} y={-20} fontFamily={T} fontWeight={700} fontSize={36} fill={PALETTE.azulEscuro} stroke={PALETTE.branco} strokeWidth={6} paintOrder="stroke">{label}</text>
      <rect x={-width / 2} y={0} width={width} height={h} rx={h / 2} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
      {k > 0 ? <rect x={-width / 2 + 6} y={6} width={Math.max(h - 12, (width - 12) * k)} height={h - 12} rx={(h - 12) / 2} fill={v > 0 ? PALETTE.vermelho : PALETTE.verde} /> : null}
      <text x={width / 2} y={-20} textAnchor="end" fontFamily={N} fontWeight={900} fontSize={40} fill={v > 0 ? PALETTE.vermelho : PALETTE.verde} stroke={PALETTE.branco} strokeWidth={6} paintOrder="stroke">{v > 0 ? formatBRL(Math.round(v)) : '✓ R$ 0,00'}</text>
    </g>
  );
};

export const ProgressBar: React.FC<{progress: number; width?: number; label?: string}> = ({progress, width = 560, label}) => {
  const k = Math.max(0, Math.min(1, progress));
  return (
    <g>
      {label ? <text x={-width / 2} y={-16} fontFamily={T} fontWeight={700} fontSize={34} fill={PALETTE.azulEscuro}>{label}</text> : null}
      <rect x={-width / 2} y={0} width={width} height={46} rx={23} fill={PALETTE.branco} stroke={K} strokeWidth={OUTLINE.objeto} />
      <rect x={-width / 2 + 5} y={5} width={(width - 10) * k} height={36} rx={18} fill={PALETTE.verde} />
      <text x={width / 2 + 16} y={34} fontFamily={N} fontWeight={900} fontSize={34} fill={PALETTE.verde}>{formatPercent(k * 100)}</text>
    </g>
  );
};

// Gráfico de barras simples com rótulos e valores sempre visíveis
export const BarChart: React.FC<{frame: number; data: {label: string; value: number; tone?: Tone}[]; startFrame?: number; stagger?: number; width?: number; height?: number; format?: (v: number) => string}> = ({frame, data, startFrame = 0, stagger = 6, width = 700, height = 420, format = (v) => String(v)}) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  const bw = (width / data.length) * 0.6;
  return (
    <g>
      <line x1={-width / 2} y1={0} x2={width / 2} y2={0} stroke={K} strokeWidth={OUTLINE.objeto} />
      {data.map((d, i) => {
        const k = interpolate(frame, [startFrame + i * stagger, startFrame + i * stagger + 18], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
        const h = (d.value / max) * height * k;
        const x = -width / 2 + (i + 0.5) * (width / data.length);
        return (
          <g key={d.label}>
            <rect x={x - bw / 2} y={-h} width={bw} height={h} rx={10} fill={toneColor(d.tone ?? 'neutro')} stroke={K} strokeWidth={OUTLINE.objeto - 1} />
            <text x={x} y={-h - 14} textAnchor="middle" fontFamily={N} fontWeight={900} fontSize={34} fill={K} opacity={k}>{format(d.value)}</text>
            <text x={x} y={44} textAnchor="middle" fontFamily={T} fontWeight={600} fontSize={30} fill={PALETTE.azulEscuro}>{d.label}</text>
          </g>
        );
      })}
    </g>
  );
};

// Selo com símbolo + texto (nunca só cor)
export const Badge: React.FC<{text: string; tone?: Tone; appear?: number; size?: number}> = ({text, tone = 'progresso', appear = 1, size = 44}) => {
  const k = Math.max(0, appear);
  const c = toneColor(tone);
  const icon = toneIcon(tone);
  const w = (text.length + (icon ? 2 : 0)) * size * 0.58 + size;
  return (
    <g transform={`scale(${k})`} opacity={Math.min(1, k * 2)}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.7} rx={size * 0.85} fill={c} stroke={K} strokeWidth={OUTLINE.objeto} />
      <text y={size * 0.33} textAnchor="middle" fontFamily={T} fontWeight={700} fontSize={size} fill={tone === 'atencao' ? K : PALETTE.branco}>{icon ? `${icon} ` : ''}{text}</text>
    </g>
  );
};

// Rodapé de fonte/premissa (11.16): sempre que houver dado real ou simulação
export const SourceNote: React.FC<{text: string; width: number; y: number; appear?: number}> = ({text, width, y, appear = 1}) => (
  <g opacity={appear} transform={`translate(${width / 2},${y})`}>
    <rect x={-width * 0.44} y={-30} width={width * 0.88} height={50} rx={14} fill={PALETTE.branco} opacity={0.88} />
    <text y={4} textAnchor="middle" fontFamily={N} fontWeight={800} fontSize={24} fill={PALETTE.azulEscuro}>{text}</text>
  </g>
);
