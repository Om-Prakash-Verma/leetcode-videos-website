import { useEffect, useMemo, useState } from 'react';

interface StepFrame {
  i?: number;
  j?: number;
  map?: Record<number, number>;
  found?: [number, number];
  note: string;
}

interface Props {
  problemSlug: string;
  defaultNums: number[];
  defaultTarget: number;
}

// shortcut: trace generator is hardcoded for two-sum; extract a registry when adding problem #2
function buildTwoSumTrace(nums: number[], target: number, mode: 'brute-force' | 'hashmap'): StepFrame[] {
  const frames: StepFrame[] = [
    { note: mode === 'brute-force' ? 'Start at i = 0, j = 1' : 'Start with empty map {}' },
  ];

  if (mode === 'brute-force') {
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        const sum = nums[i] + nums[j];
        if (sum === target) {
          frames.push({
            i,
            j,
            found: [i, j],
            note: `${nums[i]} + ${nums[j]} = ${target} → [${i}, ${j}]`,
          });
          return frames;
        }
        frames.push({
          i,
          j,
          note: `(${i}, ${j}): ${nums[i]} + ${nums[j]} = ${sum} != ${target}`,
        });
      }
    }
    frames.push({ note: 'No valid pair found.' });
    return frames;
  }

  const seen: Record<number, number> = {};
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (comp in seen) {
      frames.push({
        i,
        map: { ...seen },
        found: [seen[comp], i],
        note: `Found ${comp} at ${seen[comp]} → [${seen[comp]}, ${i}]`,
      });
      return frames;
    }
    frames.push({
      i,
      map: { ...seen },
      note: `i=${i}: need ${comp}, store ${nums[i]}→${i}`,
    });
    seen[nums[i]] = i;
  }
  frames.push({ map: { ...seen }, note: 'No valid pair found.' });
  return frames;
}

export default function DryRunVisualizer({ problemSlug, defaultNums, defaultTarget }: Props) {
  const [mode, setMode] = useState<'brute-force' | 'hashmap'>('brute-force');
  const [numsInput, setNumsInput] = useState(defaultNums.join(', '));
  const [targetInput, setTargetInput] = useState(String(defaultTarget));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const onApproachChange = (ev: Event) => {
      const id = (ev as CustomEvent<{ id: string }>).detail?.id;
      if (id === 'brute-force' || id === 'hashmap') setMode(id);
    };
    window.addEventListener('lc:approach-change', onApproachChange);
    return () => window.removeEventListener('lc:approach-change', onApproachChange);
  }, []);

  const parsed = useMemo(() => {
    const nums = numsInput
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n))
      .slice(0, 12);
    const target = Number(targetInput);
    return {
      nums: nums.length >= 2 ? nums : defaultNums,
      target: Number.isFinite(target) ? target : defaultTarget,
    };
  }, [numsInput, targetInput, defaultNums, defaultTarget]);

  const frames = useMemo(() => {
    if (problemSlug !== 'two-sum') return [{ note: 'Visualizer not yet configured for this problem.' }];
    return buildTwoSumTrace(parsed.nums, parsed.target, mode);
  }, [problemSlug, parsed, mode]);

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [mode, numsInput, targetInput]);

  useEffect(() => {
    if (!playing) return;
    if (step >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => Math.min(s + 1, frames.length - 1)), 850);
    return () => window.clearTimeout(id);
  }, [playing, step, frames.length]);

  const frame = frames[step] ?? frames[0];

  return (
    <section
      id="interactive-dry-run"
      className="card"
      style={{
        background: 'linear-gradient(135deg, #dcfce7 0%, #c6f6d5 100%)',
        display: 'grid',
        gap: '0.85rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.55rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>⚡</span>
          <h2 style={{ margin: 0, fontSize: '1.05rem', color: '#0f5132' }}>Interactive Dry-Run</h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1b5e3a', marginRight: '0.2rem' }}>
            Step {step + 1} / {frames.length}
          </span>
          <button
            className="btn"
            aria-label="Previous step"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            style={{ width: '34px', height: '34px', minHeight: '34px', padding: 0, borderRadius: '999px' }}
          >
            ‹
          </button>
          <button
            className="btn"
            aria-label="Next step"
            onClick={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
            disabled={step >= frames.length - 1}
            style={{ width: '34px', height: '34px', minHeight: '34px', padding: 0, borderRadius: '999px' }}
          >
            ›
          </button>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#1b5e3a' }}>nums:</span>
          {parsed.nums.map((val, idx) => {
            const isFound = frame.found?.includes(idx);
            const isActive = frame.i === idx || frame.j === idx;
            return (
              <span
                key={idx}
                style={{
                  minWidth: '38px',
                  height: '38px',
                  padding: '0 0.55rem',
                  borderRadius: '12px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  background: isFound ? '#28c76f' : isActive ? '#635bff' : '#e6e8ff',
                  color: isFound || isActive ? '#ffffff' : 'var(--ink)',
                  boxShadow: 'var(--clay-btn-shadow)',
                  transition: 'all 0.16s ease',
                }}
              >
                {val}
              </span>
            );
          })}

          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#1b5e3a', marginLeft: '0.35rem' }}>
            target:
          </span>
          <span
            style={{
              minWidth: '38px',
              height: '38px',
              padding: '0 0.65rem',
              borderRadius: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              fontSize: '0.9rem',
              background: '#e6e8ff',
              color: 'var(--ink)',
              boxShadow: 'var(--clay-btn-shadow)',
            }}
          >
            {parsed.target}
          </span>
        </div>

        <button
          className="btn mint"
          onClick={() => {
            if (step >= frames.length - 1) setStep(0);
            setPlaying((p) => !p);
          }}
          style={{ borderRadius: '999px', padding: '0.45rem 1.05rem', fontSize: '0.84rem' }}
        >
          {playing ? '⏸ ' : '▶ '}
          {frame.note}
        </button>
      </div>

      <details style={{ fontSize: '0.8rem', color: '#1b5e3a' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>
          Customize input / switch mode ({mode === 'hashmap' ? 'Hash Map' : 'Brute Force'})
        </summary>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginTop: '0.6rem', alignItems: 'center' }}>
          <input
            aria-label="nums"
            className="clay-input"
            value={numsInput}
            onChange={(e) => setNumsInput(e.target.value)}
            style={{ flex: '1 1 180px', fontFamily: 'var(--font-mono)', minHeight: '36px' }}
          />
          <input
            aria-label="target"
            className="clay-input"
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            style={{ width: '80px', fontFamily: 'var(--font-mono)', minHeight: '36px' }}
          />
          <button
            className={`btn ${mode === 'brute-force' ? 'active' : ''}`}
            onClick={() => setMode('brute-force')}
            style={{ minHeight: '36px' }}
          >
            Brute Force
          </button>
          <button
            className={`btn ${mode === 'hashmap' ? 'active' : ''}`}
            onClick={() => setMode('hashmap')}
            style={{ minHeight: '36px' }}
          >
            Hash Map
          </button>
          {mode === 'hashmap' && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
              seen:{' '}
              {frame.map && Object.keys(frame.map).length > 0
                ? `{${Object.entries(frame.map)
                    .map(([k, v]) => `${k}:${v}`)
                    .join(', ')}}`
                : '{}'}
            </span>
          )}
        </div>
      </details>
    </section>
  );
}
