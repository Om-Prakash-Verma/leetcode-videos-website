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
  const frames: StepFrame[] = [];

  if (mode === 'brute-force') {
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        const sum = nums[i] + nums[j];
        if (sum === target) {
          frames.push({
            i,
            j,
            found: [i, j],
            note: `nums[${i}] (${nums[i]}) + nums[${j}] (${nums[j]}) = ${sum} == target (${target}). Return [${i}, ${j}].`,
          });
          return frames;
        }
        frames.push({
          i,
          j,
          note: `Check (${i}, ${j}): ${nums[i]} + ${nums[j]} = ${sum} != ${target}.`,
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
        note: `i=${i} (val=${nums[i]}): complement ${comp} is in map at index ${seen[comp]}. Return [${seen[comp]}, ${i}].`,
      });
      return frames;
    }
    frames.push({
      i,
      map: { ...seen },
      note: `i=${i} (val=${nums[i]}): complement ${comp} not in map. Store ${nums[i]} -> ${i}.`,
    });
    seen[nums[i]] = i;
  }
  frames.push({ map: { ...seen }, note: 'No valid pair found.' });
  return frames;
}

export default function DryRunVisualizer({ problemSlug, defaultNums, defaultTarget }: Props) {
  const [mode, setMode] = useState<'brute-force' | 'hashmap'>('hashmap');
  const [numsInput, setNumsInput] = useState(defaultNums.join(', '));
  const [targetInput, setTargetInput] = useState(String(defaultTarget));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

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
    const onApproachChange = (ev: Event) => {
      const id = (ev as CustomEvent<{ id: string }>).detail?.id;
      if (id === 'brute-force' || id === 'hashmap') setMode(id);
    };
    window.addEventListener('lc:approach-change', onApproachChange);
    return () => window.removeEventListener('lc:approach-change', onApproachChange);
  }, []);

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
    <section className="card" style={{ padding: 0, overflow: 'hidden', display: 'grid' }}>
      <div
        style={{
          background: 'linear-gradient(135deg, #e7fbf0 0%, #d4f5e4 100%)',
          padding: '0.8rem 1.15rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.65rem',
        }}
      >
        <h2 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--mint)' }}>
          ⚡ Interactive Dry-Run
        </h2>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <button
            className={`btn ${mode === 'brute-force' ? 'active' : ''}`}
            onClick={() => setMode('brute-force')}
          >
            Brute Force
          </button>
          <button
            className={`btn ${mode === 'hashmap' ? 'active' : ''}`}
            onClick={() => setMode('hashmap')}
          >
            Hash Map
          </button>
        </div>
      </div>

      <div style={{ padding: '1.1rem', display: 'grid', gap: '0.95rem' }}>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <label style={{ display: 'grid', gap: '0.3rem', flex: '1 1 200px', minWidth: 0, fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)' }}>
          nums (max 12, comma-separated)
          <input
            className="clay-input"
            value={numsInput}
            onChange={(e) => setNumsInput(e.target.value)}
            style={{ fontFamily: 'var(--font-mono)', width: '100%' }}
          />
        </label>
        <label style={{ display: 'grid', gap: '0.3rem', flex: '0 1 120px', minWidth: '90px', fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)' }}>
          target
          <input
            className="clay-input"
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            style={{ fontFamily: 'var(--font-mono)', width: '100%' }}
          />
        </label>
      </div>

      <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', padding: '0.4rem 0' }}>
        {parsed.nums.map((val, idx) => {
          const isFound = frame.found?.includes(idx);
          const isI = frame.i === idx;
          const isJ = frame.j === idx;
          const bg = isFound
            ? 'var(--mint-soft)'
            : isI || isJ
              ? 'var(--blue-soft)'
              : 'var(--surface)';
          const pointerColor = isFound ? 'var(--mint)' : 'var(--blue)';

          return (
            <div
              key={idx}
              style={{
                minWidth: '64px',
                padding: '0.6rem 0.75rem',
                borderRadius: '18px',
                background: bg,
                boxShadow: 'var(--clay-btn-shadow)',
                textAlign: 'center',
                fontFamily: 'var(--font-mono)',
                transition: 'background 0.18s ease, transform 0.18s ease',
                transform: isFound || isI || isJ ? 'translateY(-3px)' : 'none',
              }}
            >
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>[{idx}]</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink)' }}>{val}</div>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: pointerColor, minHeight: '1.1em' }}>
                {[isI ? 'i' : '', isJ ? 'j' : ''].filter(Boolean).join(',')}
              </div>
            </div>
          );
        })}
      </div>

      {mode === 'hashmap' && (
        <div style={{ fontSize: '0.88rem', fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
          seen map:{' '}
          <span style={{ color: 'var(--ink)', fontWeight: 600 }}>
            {frame.map && Object.keys(frame.map).length > 0
              ? `{ ${Object.entries(frame.map)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(', ')} }`
              : '{}'}
          </span>
        </div>
      )}

      <div className="clay-well" style={{ fontSize: '0.94rem', color: 'var(--ink)', fontWeight: 500 }}>
        {frame.note}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button className="btn" onClick={() => setStep(0)} disabled={step === 0}>
          Reset
        </button>
        <button className="btn" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          Prev
        </button>
        <button className="btn active" onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <button
          className="btn"
          onClick={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
          disabled={step >= frames.length - 1}
        >
          Next
        </button>
        <span style={{ marginLeft: 'auto', fontSize: '0.84rem', color: 'var(--muted)' }}>
          Step {step + 1} / {frames.length}
        </span>
      </div>
      </div>
    </section>
  );
}
