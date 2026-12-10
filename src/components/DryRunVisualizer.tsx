import { useEffect, useMemo, useState } from 'react';
import { PROBLEM_TRACES, type DryRunPreset } from '../lib/dryRunTraces';

interface Props {
  problemSlug: string;
  defaultNums: number[];
  defaultTarget: number;
}

export default function DryRunVisualizer({ problemSlug, defaultNums, defaultTarget }: Props) {
  const config = PROBLEM_TRACES[problemSlug];
  const initialPreset = config?.presets[0];

  const [mode, setMode] = useState(config?.modes[0]?.id ?? 'default');
  const [primary, setPrimary] = useState(initialPreset?.primary ?? defaultNums.join(', '));
  const [secondary, setSecondary] = useState(initialPreset?.secondary ?? String(defaultTarget));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const onApproachChange = (ev: Event) => {
      const id = (ev as CustomEvent<{ id: string }>).detail?.id;
      if (id && config?.modes.some((m) => m.id === id)) {
        setMode(id);
      }
    };
    window.addEventListener('lc:approach-change', onApproachChange);
    return () => window.removeEventListener('lc:approach-change', onApproachChange);
  }, [config]);

  const frames = useMemo(() => {
    if (!config) {
      return [
        {
          kind: 'array' as const,
          items: defaultNums,
          vars: { target: defaultTarget },
          note: 'Interactive trace not configured for this problem yet.',
        },
      ];
    }
    return config.build(primary, secondary, mode);
  }, [config, primary, secondary, mode, defaultNums, defaultTarget]);

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [mode, primary, secondary]);

  const frame = frames[step] ?? frames[0];

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('lc:dryrun-line', { detail: { line: frame?.activeLine ?? null } }),
    );
  }, [frame?.activeLine, step]);

  useEffect(() => {
    if (!playing) return;
    if (step >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const delay = Math.round(900 / speed);
    const id = window.setTimeout(() => setStep((s) => Math.min(s + 1, frames.length - 1)), delay);
    return () => window.clearTimeout(id);
  }, [playing, step, frames.length, speed]);

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (ev.key === 'ArrowRight') {
        setPlaying(false);
        setStep((s) => Math.min(frames.length - 1, s + 1));
      } else if (ev.key === 'ArrowLeft') {
        setPlaying(false);
        setStep((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [frames.length]);

  const jumpToIndex = (idx: number) => {
    const targetStep = frames.findIndex((f) => f.pointers && idx in f.pointers);
    if (targetStep >= 0) {
      setPlaying(false);
      setStep(targetStep);
    }
  };

  const activePresetLabel =
    config?.presets.find(
      (p) => p.primary === primary && (p.secondary === undefined || p.secondary === secondary),
    )?.label ?? 'custom';

  const applyPreset = (p: DryRunPreset) => {
    setPrimary(p.primary);
    if (p.secondary !== undefined) setSecondary(p.secondary);
  };

  const bannerBg =
    frame.status === 'match'
      ? 'linear-gradient(135deg, #32d57c, #1db964)'
      : frame.status === 'warn'
        ? 'linear-gradient(135deg, #ffb23f, #f59e0b)'
        : '#ffffff';
  const bannerColor = frame.status === 'match' || frame.status === 'warn' ? '#ffffff' : 'var(--ink)';

  return (
    <section
      id="interactive-dry-run"
      className="card"
      style={{
        background: 'linear-gradient(145deg, #dcfce7 0%, #c8f7da 100%)',
        display: 'grid',
        gap: '0.9rem',
      }}
    >
      {/* Redesigned Header + Unified Toolbar */}
      <div style={{ display: 'grid', gap: '0.65rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span style={{ fontSize: '1.05rem' }}>⚡</span>
            <h2 style={{ margin: 0, fontSize: '1.05rem', color: '#0f5132' }}>Interactive Dry-Run</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
            <select
              aria-label="Dry-run speed"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="clay-input"
              style={{ minHeight: '32px', padding: '0.15rem 0.5rem', fontSize: '0.76rem', fontWeight: 700 }}
            >
              {[0.5, 1, 1.5, 2].map((s) => (
                <option key={s} value={s}>
                  {s}x
                </option>
              ))}
            </select>
            <span
              className="badge"
              style={{ background: '#ffffff', color: '#0f5132', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
            >
              Step {step + 1} / {frames.length}
            </span>
          </div>
        </div>

        {config && (
          <div
            className="clay-well"
            style={{
              background: 'rgba(255, 255, 255, 0.55)',
              padding: '0.45rem 0.6rem',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            {config.modes.length > 1 ? (
              <div style={{ display: 'inline-flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                {config.modes.map((m) => (
                  <button
                    key={m.id}
                    className={`btn ${mode === m.id ? 'active' : ''}`}
                    onClick={() => setMode(m.id)}
                    style={{ minHeight: '32px', padding: '0.25rem 0.7rem', fontSize: '0.78rem', borderRadius: '11px' }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            ) : (
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1b5e3a', paddingLeft: '0.25rem' }}>
                {config.modes[0]?.label}
              </span>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginLeft: 'auto' }}>
              <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#1b5e3a' }}>Test case:</span>
              <select
                aria-label="Test case preset"
                value={activePresetLabel}
                onChange={(e) => {
                  const found = config.presets.find((p) => p.label === e.target.value);
                  if (found) applyPreset(found);
                }}
                className="clay-input"
                style={{ minHeight: '32px', padding: '0.15rem 0.6rem', fontSize: '0.78rem', fontWeight: 600 }}
              >
                {config.presets.map((p) => (
                  <option key={p.label} value={p.label}>
                    {p.label}
                  </option>
                ))}
                {activePresetLabel === 'custom' && <option value="custom">Custom</option>}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Custom Inputs */}
      {config && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <label style={{ display: 'grid', gap: '0.2rem', flex: '1 1 190px', minWidth: 0, fontSize: '0.75rem', fontWeight: 700, color: '#1b5e3a' }}>
            {config.primaryLabel}
            <input
              className="clay-input"
              value={primary}
              onChange={(e) => setPrimary(e.target.value)}
              style={{ fontFamily: 'var(--font-mono)', minHeight: '38px', fontSize: '0.84rem', width: '100%', minWidth: 0 }}
            />
          </label>
          {config.secondaryLabel && (
            <label style={{ display: 'grid', gap: '0.2rem', flex: '0 0 96px', minWidth: 0, fontSize: '0.75rem', fontWeight: 700, color: '#1b5e3a' }}>
              {config.secondaryLabel}
              <input
                className="clay-input"
                value={secondary}
                onChange={(e) => setSecondary(e.target.value)}
                style={{ fontFamily: 'var(--font-mono)', minHeight: '38px', fontSize: '0.84rem', width: '100%', minWidth: 0 }}
              />
            </label>
          )}
        </div>
      )}

      {/* Visual Stage */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.85)',
          borderRadius: '22px',
          padding: '1rem 1.1rem',
          boxShadow: 'var(--clay-inset)',
          display: 'grid',
          gap: '0.85rem',
        }}
      >
        {/* Color Legend + Hint */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.74rem', color: 'var(--muted)' }}>
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700 }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#635bff' }} />
              i / L
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700 }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#f97316' }} />
              j / R / seen
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700 }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#22c55e' }} />
              Match
            </span>
          </div>
          <span className="desktop-only-hint">Click any cell or use ← → keys</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          {(frame.kind === 'array' || frame.kind === 'string-window') && frame.items && (
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              {frame.items.map((val, idx) => {
                const isFound = frame.foundIndices?.includes(idx);
                const ptrs = frame.pointers?.[idx] ?? [];
                const isSecondary =
                  ptrs.includes('j') || ptrs.includes('R') || ptrs.includes('seen');
                const isPrimary = ptrs.length > 0 && !isSecondary;
                const inWindow =
                  frame.windowRange && idx >= frame.windowRange[0] && idx <= frame.windowRange[1];

                const cellBg = isFound
                  ? 'linear-gradient(135deg, #32d57c, #16a36a)'
                  : isPrimary
                    ? 'linear-gradient(135deg, #7c6dff, #5b52f5)'
                    : isSecondary
                      ? 'linear-gradient(135deg, #fb923c, #ea580c)'
                      : inWindow
                        ? '#e0e7ff'
                        : '#ffffff';

                const ptrColor = isFound
                  ? 'var(--mint)'
                  : isSecondary
                    ? '#ea580c'
                    : 'var(--indigo)';

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => jumpToIndex(idx)}
                    title={`Click to jump to index ${idx}`}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      padding: 0,
                      cursor: 'pointer',
                      display: 'grid',
                      gap: '0.25rem',
                      justifyItems: 'center',
                    }}
                  >
                    <span style={{ fontSize: '0.68rem', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                      {idx}
                    </span>
                    <div
                      className={`dryrun-tile ${isFound ? 'is-match' : ''}`}
                      style={{
                        minWidth: '48px',
                        height: '48px',
                        padding: '0 0.6rem',
                        borderRadius: '16px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        fontSize: '1rem',
                        background: cellBg,
                        color: isFound || ptrs.length > 0 ? '#ffffff' : 'var(--ink)',
                        boxShadow: 'var(--clay-btn-shadow)',
                        transform: isFound || ptrs.length > 0 ? 'translateY(-4px) scale(1.05)' : 'none',
                      }}
                    >
                      {val}
                    </div>
                    <span
                      className={ptrs.length > 0 ? 'dryrun-ptr' : ''}
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-mono)',
                        color: ptrColor,
                        minHeight: '1.1em',
                      }}
                    >
                      {ptrs.join(',')}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {frame.expression && (
            <div
              key={`expr-${step}`}
              className="card dryrun-pop"
              style={{
                padding: '0.7rem 0.95rem',
                borderRadius: '18px',
                background: frame.expression.ok ? 'var(--mint-soft)' : '#f5f6fc',
                display: 'grid',
                gap: '0.2rem',
                minWidth: '175px',
              }}
            >
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {frame.expression.label}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink)' }}>
                {frame.expression.formula}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  color: frame.expression.ok ? 'var(--mint)' : '#ea580c',
                }}
              >
                {frame.expression.outcome}
              </span>
            </div>
          )}
        </div>

        {frame.kind === 'number-split' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div className="card" style={{ padding: '0.75rem 1.15rem', textAlign: 'center', minWidth: '120px' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--muted)' }}>Remaining x</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.45rem', fontWeight: 800, color: 'var(--indigo)' }}>
                {frame.xVal}
              </div>
            </div>

            {frame.poppedDigit !== undefined && (
              <span className="badge Medium" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                pop {frame.poppedDigit} →
              </span>
            )}

            <div className="card" style={{ padding: '0.75rem 1.15rem', textAlign: 'center', minWidth: '120px' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--muted)' }}>Reversed rev</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.45rem', fontWeight: 800, color: 'var(--mint)' }}>
                {frame.revVal}
              </div>
            </div>
          </div>
        )}

        {frame.kind === 'lists' && frame.lists && (
          <div style={{ display: 'grid', gap: '0.55rem' }}>
            {frame.lists.map((list, idx) => {
              const isPair =
                frame.pairIndices && (idx === frame.pairIndices[0] || idx === frame.pairIndices[1]);
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    flexWrap: 'wrap',
                    padding: '0.45rem 0.65rem',
                    borderRadius: '14px',
                    background: isPair ? 'var(--indigo-soft)' : '#ffffff',
                    boxShadow: 'var(--clay-btn-shadow)',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--muted)', minWidth: '48px' }}>
                    List {idx + 1}:
                  </span>
                  {list.map((node, ni) => (
                    <span key={ni} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <span className="badge accent" style={{ fontFamily: 'var(--font-mono)' }}>{node}</span>
                      {ni < list.length - 1 && <span style={{ color: 'var(--muted)' }}>→</span>}
                    </span>
                  ))}
                </div>
              );
            })}
            {frame.merged && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--mint)' }}>Merged:</span>
                {frame.merged.map((node, ni) => (
                  <span key={ni} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span className="badge Easy" style={{ fontFamily: 'var(--font-mono)' }}>{node}</span>
                    {ni < frame.merged!.length - 1 && <span style={{ color: 'var(--mint)' }}>→</span>}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Hash Map / Seen State */}
        {frame.mapEntries && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
              seen:
            </span>
            {frame.mapEntries.length === 0 ? (
              <span className="badge" style={{ fontFamily: 'var(--font-mono)' }}>{'{}'}</span>
            ) : (
              frame.mapEntries.map((entry) => (
                <span
                  key={entry.key}
                  className={`badge ${entry.highlight ? 'Easy' : ''}`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {entry.key} → {entry.val}
                </span>
              ))
            )}
          </div>
        )}

        {/* Variable Watch Strip */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '0.55rem' }}>
          {Object.entries(frame.vars).map(([k, v]) => (
            <span
              key={k}
              style={{
                fontSize: '0.76rem',
                fontFamily: 'var(--font-mono)',
                background: '#f3f4fa',
                padding: '0.2rem 0.55rem',
                borderRadius: '999px',
                color: 'var(--ink)',
              }}
            >
              <strong style={{ color: 'var(--indigo)' }}>{k}</strong>={v}
            </span>
          ))}
        </div>
      </div>

      {/* Step Explanation Banner */}
      <div
        key={`note-${step}`}
        className="dryrun-pop"
        style={{
          background: bannerBg,
          color: bannerColor,
          padding: '0.75rem 1.05rem',
          borderRadius: '16px',
          fontWeight: 600,
          fontSize: '0.92rem',
          boxShadow: 'var(--clay-btn-shadow)',
          transition: 'background 0.25s ease, color 0.25s ease',
        }}
      >
        {frame.note}
      </div>

      {/* Step Scrubber & Playback Controls */}
      <div style={{ display: 'grid', gap: '0.55rem' }}>
        <input
          type="range"
          min={0}
          max={Math.max(0, frames.length - 1)}
          value={step}
          onChange={(e) => {
            setPlaying(false);
            setStep(Number(e.target.value));
          }}
          aria-label="Dry-run step scrubber"
          style={{ width: '100%', accentColor: '#169c5e' }}
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.45rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              className="btn"
              onClick={() => {
                setPlaying(false);
                setStep(0);
              }}
              disabled={step === 0}
              aria-label="Reset"
            >
              ⏮ Reset
            </button>
            <button
              className="btn"
              onClick={() => {
                setPlaying(false);
                setStep((s) => Math.max(0, s - 1));
              }}
              disabled={step === 0}
              aria-label="Previous step"
            >
              ‹ Prev
            </button>
            <button
              className="btn mint"
              onClick={() => {
                if (step >= frames.length - 1) setStep(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? '⏸ Pause' : '▶ Play'}
            </button>
            <button
              className="btn"
              onClick={() => {
                setPlaying(false);
                setStep((s) => Math.min(frames.length - 1, s + 1));
              }}
              disabled={step >= frames.length - 1}
              aria-label="Next step"
            >
              Next ›
            </button>
            <button
              className="btn"
              onClick={() => {
                setPlaying(false);
                setStep(frames.length - 1);
              }}
              disabled={step >= frames.length - 1}
              aria-label="Jump to end"
            >
              End ⏭
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
