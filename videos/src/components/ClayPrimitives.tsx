import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const COLORS = {
  bg: 'linear-gradient(135deg, #f5f2fd 0%, #ede8fb 48%, #fef5e9 100%)',
  surface: '#ffffff',
  ink: '#1d2033',
  muted: '#5d6478',
  indigo: '#5b52f5',
  indigoSoft: '#eae7ff',
  mint: '#159963',
  mintBright: '#28c76f',
  mintSoft: '#dafbe8',
  amber: '#d97706',
  amberSoft: '#fff0cc',
  orange: '#ea580c',
  rose: '#dc2626',
  roseSoft: '#ffe4e6',
  codeBg: '#191c2b',
};

export const CLAY_CARD: React.CSSProperties = {
  background: 'linear-gradient(165deg, #ffffff 0%, #f8f7fe 100%)',
  borderRadius: 34,
  padding: 36,
  border: '2px solid rgba(255, 255, 255, 0.9)',
  boxShadow:
    '0 24px 48px -12px rgba(49, 41, 102, 0.18), 0 8px 18px -6px rgba(91, 82, 245, 0.08), inset 5px 5px 12px rgba(255,255,255,0.98), inset -5px -5px 12px rgba(49,41,102,0.07)',
};

export const ClayCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  delay?: number;
  float?: boolean;
}> = ({ children, style, delay = 0, float = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - delay, fps, config: { damping: 13, stiffness: 130 } });
  const bob = float ? Math.sin(frame / 16) * 4 : 0;

  return (
    <div
      style={{
        ...CLAY_CARD,
        transform: `translateY(${interpolate(pop, [0, 1], [26, 0]) + bob}px) scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
        opacity: interpolate(pop, [0, 1], [0, 1]),
        ...style,
      }}
    >
      {children}
    </div>
  );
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
      fontWeight: 800,
      fontSize: 23,
      border: '1.5px solid rgba(255,255,255,0.75)',
      boxShadow:
        '0 8px 18px -5px rgba(49,41,102,0.16), inset 3px 3px 6px rgba(255,255,255,0.85), inset -2px -2px 5px rgba(49,41,102,0.06)',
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
  const pop = spring({ frame: frame - delay, fps, config: { damping: 11, stiffness: 150 } });

  const bg =
    variant === 'match'
      ? 'linear-gradient(145deg, #34df82, #159963)'
      : variant === 'primary'
        ? 'linear-gradient(145deg, #8376ff, #5b52f5)'
        : variant === 'secondary'
          ? 'linear-gradient(145deg, #fb923c, #ea580c)'
          : 'linear-gradient(145deg, #ffffff, #f3f2fb)';

  const textColor = variant === 'default' ? COLORS.ink : '#ffffff';
  const isActive = variant !== 'default';
  const floatY = isActive ? Math.sin(frame / 10 + index) * 4 - 12 : 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        transform: `scale(${interpolate(pop, [0, 1], [0.68, isActive ? 1.06 : 1])}) translateY(${floatY}px)`,
        opacity: interpolate(pop, [0, 1], [0, 1]),
      }}
    >
      <span style={{ fontSize: 19, fontWeight: 800, color: COLORS.muted, fontFamily: 'monospace' }}>
        pos {index}
      </span>
      <div
        style={{
          minWidth: 110,
          height: 110,
          padding: '0 20px',
          borderRadius: 30,
          background: bg,
          color: textColor,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'monospace',
          fontSize: 42,
          fontWeight: 900,
          border: '2px solid rgba(255,255,255,0.65)',
          boxShadow: isActive
            ? '0 20px 34px -8px rgba(49,41,102,0.3), inset 4px 4px 10px rgba(255,255,255,0.55), inset -4px -4px 10px rgba(0,0,0,0.12)'
            : '0 14px 26px -8px rgba(49,41,102,0.18), inset 4px 4px 9px rgba(255,255,255,0.95), inset -3px -3px 8px rgba(49,41,102,0.06)',
        }}
      >
        <span>{value}</span>
        {subLabel && (
          <span style={{ fontSize: 15, fontWeight: 700, opacity: 0.9, marginTop: 2 }}>
            {subLabel}
          </span>
        )}
      </div>
      <div style={{ minHeight: 34, display: 'flex', alignItems: 'center' }}>
        {pointer ? (
          <Badge
            text={pointer}
            bg={variant === 'match' ? COLORS.mintSoft : variant === 'secondary' ? '#ffedd5' : COLORS.indigoSoft}
            color={variant === 'match' ? COLORS.mint : variant === 'secondary' ? COLORS.orange : COLORS.indigo}
            style={{ fontSize: 21, padding: '4px 14px' }}
          />
        ) : null}
      </div>
    </div>
  );
};

export const HashMapCard: React.FC<{
  title?: string;
  entries: Array<{ key: string | number; value: string | number }>;
  highlightKey?: string | number;
  status?: 'idle' | 'insert' | 'hit' | 'miss';
}> = ({ title = 'Hash Map (Notebook)', entries, highlightKey, status = 'idle' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        background: 'linear-gradient(165deg, #f7f6fd 0%, #efedf9 100%)',
        borderRadius: 26,
        padding: '18px 24px',
        width: '100%',
        border: '2px solid rgba(255,255,255,0.9)',
        boxShadow:
          'inset 4px 4px 10px rgba(49,41,102,0.07), inset -4px -4px 10px rgba(255,255,255,0.95), 0 10px 22px -8px rgba(49,41,102,0.12)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 21, fontWeight: 800, color: COLORS.muted }}>{title}</span>
        {status !== 'idle' && (
          <Badge
            text={status === 'hit' ? '✓ Found!' : status === 'insert' ? '+ Saved' : '✗ Not Found'}
            bg={status === 'hit' ? COLORS.mintSoft : status === 'insert' ? COLORS.indigoSoft : COLORS.amberSoft}
            color={status === 'hit' ? COLORS.mint : status === 'insert' ? COLORS.indigo : COLORS.amber}
            style={{ fontSize: 18, padding: '4px 14px' }}
          />
        )}
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', minHeight: 52 }}>
        {entries.length === 0 ? (
          <Badge text="empty { }" bg="#ffffff" color={COLORS.muted} style={{ fontSize: 20 }} />
        ) : (
          entries.map((entry, idx) => {
            const pop = spring({ frame: frame - idx * 3, fps, config: { damping: 12 } });
            const isHighlighted = highlightKey !== undefined && String(entry.key) === String(highlightKey);
            const bg =
              isHighlighted && status === 'hit'
                ? 'linear-gradient(135deg, #34df82, #159963)'
                : isHighlighted && status === 'insert'
                  ? 'linear-gradient(135deg, #8376ff, #5b52f5)'
                  : '#ffffff';
            const fg = isHighlighted && (status === 'hit' || status === 'insert') ? '#ffffff' : COLORS.ink;
            return (
              <div
                key={`${entry.key}-${entry.value}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  borderRadius: 18,
                  background: bg,
                  color: fg,
                  fontFamily: 'monospace',
                  fontSize: 22,
                  fontWeight: 800,
                  transform: `scale(${interpolate(pop, [0, 1], [0.8, isHighlighted ? 1.08 : 1])})`,
                  boxShadow:
                    '0 8px 16px -4px rgba(49,41,102,0.14), inset 2px 2px 5px rgba(255,255,255,0.8)',
                }}
              >
                <span>{entry.key}</span>
                <span style={{ opacity: 0.7 }}>→</span>
                <span>pos {entry.value}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export const StackCard: React.FC<{
  title?: string;
  items: Array<string | number>;
}> = ({ title = 'Stack (Top ↑)', items }) => (
  <div
    style={{
      ...CLAY_CARD,
      padding: '20px 24px',
      borderRadius: 26,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      minWidth: 220,
      alignItems: 'center',
    }}
  >
    <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.muted }}>{title}</span>
    <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 10, width: '100%', minHeight: 140, justifyContent: 'flex-start' }}>
      {items.length === 0 ? (
        <Badge text="empty [ ]" bg="#f3f4fa" color={COLORS.muted} />
      ) : (
        items.map((item, idx) => {
          const isTop = idx === items.length - 1;
          return (
            <div
              key={`${idx}-${item}`}
              style={{
                padding: '10px 18px',
                borderRadius: 16,
                background: isTop ? 'linear-gradient(135deg, #8376ff, #5b52f5)' : '#f3f2fb',
                color: isTop ? '#ffffff' : COLORS.ink,
                fontFamily: 'monospace',
                fontSize: 24,
                fontWeight: 800,
                display: 'flex',
                justifyContent: 'space-between',
                boxShadow: '0 6px 14px -4px rgba(49,41,102,0.14), inset 2px 2px 5px rgba(255,255,255,0.65)',
              }}
            >
              <span>{item}</span>
              {isTop && <span style={{ fontSize: 16, opacity: 0.9 }}>TOP</span>}
            </div>
          );
        })
      )}
    </div>
  </div>
);

export const QueueCard: React.FC<{
  title?: string;
  items: Array<string | number>;
}> = ({ title = 'Queue (Front → Back)', items }) => (
  <div
    style={{
      ...CLAY_CARD,
      padding: '18px 24px',
      borderRadius: 26,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      width: '100%',
    }}
  >
    <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.muted }}>{title}</span>
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge text="FRONT →" bg={COLORS.mintSoft} color={COLORS.mint} style={{ fontSize: 17, padding: '6px 12px' }} />
      {items.length === 0 ? (
        <Badge text="empty" bg="#f3f4fa" color={COLORS.muted} />
      ) : (
        items.map((item, idx) => (
          <Badge key={`${idx}-${item}`} text={String(item)} bg="#ffffff" color={COLORS.ink} />
        ))
      )}
      <Badge text="← BACK" bg={COLORS.amberSoft} color={COLORS.amber} style={{ fontSize: 17, padding: '6px 12px' }} />
    </div>
  </div>
);

export const LinkedListRow: React.FC<{
  nodes: Array<{ val: string | number; pointer?: string; active?: boolean }>;
}> = ({ nodes }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
    {nodes.map((node, idx) => (
      <React.Fragment key={idx}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <div
            style={{
              minWidth: 80,
              height: 80,
              borderRadius: 22,
              background: node.active ? 'linear-gradient(145deg, #8376ff, #5b52f5)' : '#ffffff',
              color: node.active ? '#ffffff' : COLORS.ink,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'monospace',
              fontSize: 32,
              fontWeight: 900,
              boxShadow: '0 12px 22px -6px rgba(49,41,102,0.18), inset 3px 3px 8px rgba(255,255,255,0.7)',
            }}
          >
            {node.val}
          </div>
          {node.pointer && <Badge text={node.pointer} style={{ fontSize: 16, padding: '3px 10px' }} />}
        </div>
        {idx < nodes.length - 1 && (
          <span style={{ fontSize: 28, fontWeight: 900, color: COLORS.indigo }}>→</span>
        )}
      </React.Fragment>
    ))}
  </div>
);

export const RangeBracket: React.FC<{
  label: string;
  low: number;
  high: number;
  mid?: number;
}> = ({ label, low, high, mid }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      padding: '10px 22px',
      borderRadius: 20,
      background: COLORS.indigoSoft,
      boxShadow: '0 8px 18px -5px rgba(49,41,102,0.14), inset 2px 2px 5px rgba(255,255,255,0.8)',
    }}
  >
    <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.indigo }}>{label}</span>
    <Badge text={`low = ${low}`} bg="#ffffff" color={COLORS.ink} style={{ fontSize: 19, padding: '4px 12px' }} />
    {mid !== undefined && (
      <Badge text={`mid = ${mid}`} bg={COLORS.amberSoft} color={COLORS.amber} style={{ fontSize: 19, padding: '4px 12px' }} />
    )}
    <Badge text={`high = ${high}`} bg="#ffffff" color={COLORS.ink} style={{ fontSize: 19, padding: '4px 12px' }} />
  </div>
);

export const ClaySubtitle: React.FC<{
  text: string;
  durationSec: number;
}> = ({ text, durationSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 16, stiffness: 180 } });

  const words = text.split(/\s+/).filter(Boolean);
  const weights = words.map((w) => {
    const clean = w.replace(/[^a-zA-Z0-9]/g, '');
    const pause = /[,;:]$/.test(w) ? 3.5 : /[.!?]$/.test(w) ? 5 : 0;
    return Math.max(2, clean.length) + pause;
  });
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  const speechFrames = Math.max(1, durationSec * fps);
  const progress = Math.min(1, Math.max(0, frame / speechFrames));
  const targetWeight = progress * totalWeight;

  let activeIdx = 0;
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (targetWeight <= acc) {
      activeIdx = i;
      break;
    }
    activeIdx = i;
  }

  // Keep a clean sliding window of up to 14 words so subtitles stay 1-2 lines max
  const WINDOW = 14;
  const chunkStart = Math.floor(activeIdx / WINDOW) * WINDOW;
  const visibleWords = words.slice(chunkStart, chunkStart + WINDOW);

  return (
    <div
      style={{
        position: 'absolute',
        left: 72,
        right: 72,
        bottom: 52,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        transform: `translateY(${interpolate(pop, [0, 1], [14, 0])}px)`,
        opacity: interpolate(pop, [0, 1], [0, 1]),
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.94)',
          borderRadius: 26,
          padding: '16px 30px',
          maxWidth: 1520,
          border: '2px solid rgba(255,255,255,0.98)',
          boxShadow:
            '0 18px 36px -10px rgba(34, 28, 84, 0.22), inset 4px 4px 8px rgba(255,255,255,0.98), inset -3px -3px 8px rgba(49,41,102,0.06)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px 12px',
        }}
      >
        {visibleWords.map((word, idx) => {
          const globalIdx = chunkStart + idx;
          const isCurrent = globalIdx === activeIdx;
          const isSpoken = globalIdx < activeIdx;
          return (
            <span
              key={globalIdx}
              style={{
                fontSize: 30,
                fontWeight: isCurrent ? 900 : 700,
                lineHeight: 1.25,
                padding: isCurrent ? '3px 12px' : '3px 2px',
                borderRadius: 14,
                background: isCurrent ? 'linear-gradient(135deg, #7c6dff, #5b52f5)' : 'transparent',
                color: isCurrent ? '#ffffff' : isSpoken ? COLORS.ink : '#8f96ad',
                boxShadow: isCurrent ? '0 6px 14px -3px rgba(91, 82, 245, 0.45)' : 'none',
                transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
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
      borderRadius: 30,
      padding: '24px 28px',
      border: '2px solid rgba(255,255,255,0.08)',
      boxShadow:
        '0 24px 48px -12px rgba(20, 24, 40, 0.45), inset 3px 3px 8px rgba(255,255,255,0.07)',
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
              borderRadius: 12,
              background: isActive ? 'rgba(99, 91, 255, 0.38)' : 'transparent',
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
