import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const COLORS = {
  bg: 'linear-gradient(135deg, #f7f4fc 0%, #f1ecfb 48%, #fdf7ee 100%)',
  surface: '#ffffff',
  ink: '#1e2230',
  muted: '#5d6478',
  indigo: '#635bff',
  indigoSoft: '#ebe8ff',
  mint: '#16a36a',
  mintBright: '#28c76f',
  mintSoft: '#dcfce7',
  amber: '#d97706',
  amberSoft: '#fff0cc',
  orange: '#ea580c',
  codeBg: '#1b1e2e',
};

export const CLAY_CARD: React.CSSProperties = {
  background: '#ffffff',
  borderRadius: 32,
  padding: 36,
  boxShadow:
    '0 22px 44px -14px rgba(49, 41, 102, 0.16), inset 4px 4px 10px rgba(255,255,255,0.95), inset -4px -4px 10px rgba(49,41,102,0.06)',
};

export const Badge: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  style?: React.CSSProperties;
}> = ({ text, bg = COLORS.indigoSoft, color = COLORS.indigo, style }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '10px 22px',
      borderRadius: 999,
      background: bg,
      color,
      fontWeight: 700,
      fontSize: 24,
      boxShadow: '0 6px 14px -4px rgba(49,41,102,0.12), inset 2px 2px 5px rgba(255,255,255,0.85)',
      ...style,
    }}
  >
    {text}
  </span>
);

export const ArrayTile: React.FC<{
  value: number | string;
  index: number;
  subLabel?: string;
  pointer?: string;
  variant?: 'default' | 'primary' | 'secondary' | 'match';
  delay?: number;
}> = ({ value, index, subLabel, pointer, variant = 'default', delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 140 } });

  const bg =
    variant === 'match'
      ? 'linear-gradient(135deg, #32d57c, #16a36a)'
      : variant === 'primary'
        ? 'linear-gradient(135deg, #7c6dff, #5b52f5)'
        : variant === 'secondary'
          ? 'linear-gradient(135deg, #fb923c, #ea580c)'
          : '#ffffff';

  const textColor = variant === 'default' ? COLORS.ink : '#ffffff';
  const lift = variant === 'default' ? 0 : -10;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        transform: `scale(${interpolate(pop, [0, 1], [0.7, 1])}) translateY(${lift}px)`,
        opacity: interpolate(pop, [0, 1], [0, 1]),
      }}
    >
      <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.muted, fontFamily: 'monospace' }}>
        pos {index}
      </span>
      <div
        style={{
          minWidth: 112,
          height: 112,
          padding: '0 22px',
          borderRadius: 28,
          background: bg,
          color: textColor,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'monospace',
          fontSize: 44,
          fontWeight: 800,
          boxShadow:
            '0 14px 26px -8px rgba(49,41,102,0.22), inset 3px 3px 8px rgba(255,255,255,0.65)',
        }}
      >
        <span>{value}</span>
        {subLabel && (
          <span style={{ fontSize: 16, fontWeight: 600, opacity: 0.85, marginTop: 2 }}>
            {subLabel}
          </span>
        )}
      </div>
      <span
        style={{
          minHeight: 32,
          fontSize: 26,
          fontWeight: 800,
          fontFamily: 'monospace',
          color:
            variant === 'match'
              ? COLORS.mint
              : variant === 'secondary'
                ? COLORS.orange
                : COLORS.indigo,
        }}
      >
        {pointer ?? ''}
      </span>
    </div>
  );
};

export const CodeCard: React.FC<{
  title: string;
  lines: string[];
  activeLine: number;
}> = ({ title, lines, activeLine }) => (
  <div
    style={{
      background: COLORS.codeBg,
      borderRadius: 28,
      padding: '24px 28px',
      boxShadow: '0 20px 40px -12px rgba(20, 24, 40, 0.45)',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      width: '100%',
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <span style={{ width: 14, height: 14, borderRadius: 999, background: '#ff5f56' }} />
        <span style={{ width: 14, height: 14, borderRadius: 999, background: '#ffbd2e' }} />
        <span style={{ width: 14, height: 14, borderRadius: 999, background: '#27c93f' }} />
      </div>
      <span style={{ color: '#9aa4c2', fontSize: 20, fontWeight: 700 }}>{title}</span>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'monospace', fontSize: 24 }}>
      {lines.map((line, idx) => {
        const isActive = idx + 1 === activeLine;
        return (
          <div
            key={idx}
            style={{
              display: 'flex',
              gap: 18,
              padding: '6px 12px',
              borderRadius: 10,
              background: isActive ? 'rgba(99, 91, 255, 0.35)' : 'transparent',
              borderLeft: isActive ? '5px solid #8174ff' : '5px solid transparent',
              color: isActive ? '#ffffff' : '#cbd5e1',
            }}
          >
            <span style={{ width: 28, textAlign: 'right', color: isActive ? '#a5b4fc' : '#64748b' }}>
              {isActive ? '▶' : idx + 1}
            </span>
            <span style={{ whiteSpace: 'pre' }}>{line}</span>
          </div>
        );
      })}
    </div>
  </div>
);
