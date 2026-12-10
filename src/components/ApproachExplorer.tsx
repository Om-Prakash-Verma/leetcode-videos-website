import { useEffect, useState } from 'react';

export type Language = 'python' | 'c' | 'cpp' | 'java';

export interface Approach {
  id: string;
  name: string;
  intuition: string;
  timeComplexity: string;
  spaceComplexity: string;
  videoStart?: number;
  code: Record<Language, string>;
}

const LANG_LABELS: Record<Language, string> = {
  python: 'Python',
  c: 'C',
  cpp: 'C++',
  java: 'Java',
};

const STORAGE_KEY = 'lc-preferred-lang';

export default function ApproachExplorer({
  approaches,
  takeaways = [],
}: {
  approaches: Approach[];
  takeaways?: string[];
}) {
  const [tab, setTab] = useState<'solution' | 'complexity' | 'notes'>('solution');
  const [activeApproachId, setActiveApproachId] = useState(approaches[0]?.id ?? '');
  const [lang, setLang] = useState<Language>('python');
  const [copied, setCopied] = useState(false);
  const [activeLine, setActiveLine] = useState<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && saved in LANG_LABELS) setLang(saved);

    const onDryRunLine = (ev: Event) => {
      const line = (ev as CustomEvent<{ line: number | null }>).detail?.line ?? null;
      setActiveLine(line);
    };
    window.addEventListener('lc:dryrun-line', onDryRunLine);
    return () => window.removeEventListener('lc:dryrun-line', onDryRunLine);
  }, []);

  const selectLang = (next: Language) => {
    setLang(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const selectApproach = (id: string) => {
    setActiveApproachId(id);
    window.dispatchEvent(new CustomEvent('lc:approach-change', { detail: { id } }));
  };

  const active = approaches.find((a) => a.id === activeApproachId) ?? approaches[0];
  if (!active) return null;

  const lines = active.code[lang].split('\n');

  const copyCode = async () => {
    await navigator.clipboard.writeText(active.code[lang]);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const jumpVideo = () => {
    if (active.videoStart === undefined) return;
    document.getElementById('video-explanation')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    window.dispatchEvent(new CustomEvent('lc:seek-video', { detail: { seconds: active.videoStart } }));
  };

  return (
    <section className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          padding: '0.65rem 0.85rem',
          background: 'linear-gradient(180deg, #faf9fe 0%, #f1effb 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.4rem',
          overflowX: 'auto',
        }}
      >
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'nowrap', flexShrink: 0 }}>
          <button
            className={`btn ${tab === 'solution' ? 'active' : ''}`}
            onClick={() => setTab('solution')}
            style={{ minHeight: '34px', padding: '0.3rem 0.65rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
          >
            &lt;/&gt; Solution
          </button>
          <button
            className={`btn ${tab === 'complexity' ? 'active' : ''}`}
            onClick={() => setTab('complexity')}
            style={{ minHeight: '34px', padding: '0.3rem 0.65rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
          >
            📊 Complexity
          </button>
          <button
            className={`btn ${tab === 'notes' ? 'active' : ''}`}
            onClick={() => setTab('notes')}
            style={{ minHeight: '34px', padding: '0.3rem 0.65rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
          >
            📝 Notes
          </button>
        </div>

        <button
          className="btn"
          onClick={copyCode}
          style={{ minHeight: '34px', padding: '0.3rem 0.65rem', fontSize: '0.78rem', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>

      <div style={{ padding: '0.95rem 1rem 1.05rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1 }}>
        {tab === 'solution' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {approaches.map((a, idx) => (
                  <button
                    key={a.id}
                    className={`btn ${a.id === active.id ? 'active' : ''}`}
                    onClick={() => selectApproach(a.id)}
                    style={{ minHeight: '34px', padding: '0.3rem 0.75rem', fontSize: '0.8rem' }}
                  >
                    {idx + 1}. {a.name} ({a.timeComplexity})
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {(Object.keys(LANG_LABELS) as Language[]).map((l) => (
                  <button
                    key={l}
                    className={`btn ${l === lang ? 'active' : ''}`}
                    onClick={() => selectLang(l)}
                    style={{ minHeight: '34px', padding: '0.3rem 0.65rem', fontSize: '0.78rem' }}
                  >
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
            </div>

            <div className="code-shell" style={{ padding: 0, overflow: 'hidden' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0.9rem',
                  background: 'rgba(255,255,255,0.04)',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div style={{ display: 'flex', gap: '6px' }} aria-hidden="true">
                  <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#ff5f56' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#ffbd2e' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#27c93f' }} />
                </div>
                <span style={{ fontSize: '0.72rem', color: '#8f9bb3', fontWeight: 600 }}>
                  {LANG_LABELS[lang]}
                </span>
              </div>

              <pre style={{ margin: 0, padding: '0.85rem 1rem', overflowX: 'auto' }}>
                <code>
                  {lines.map((line, i) => {
                    const isActive = lang === 'python' && activeLine === i + 1;
                    return (
                      <span key={i} className={`code-line ${isActive ? 'active' : ''}`}>
                        <span className="code-ln">{isActive ? '▶' : i + 1}</span>
                        <span>{line || ' '}</span>
                      </span>
                    );
                  })}
                </code>
              </pre>
            </div>

            <div
              className="clay-well"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexWrap: 'wrap',
                fontSize: '0.86rem',
              }}
            >
              <span style={{ color: 'var(--ink)' }}>{active.intuition}</span>
              <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="badge accent">Time: {active.timeComplexity}</span>
                <span className="badge">Space: {active.spaceComplexity}</span>
                {active.videoStart !== undefined && (
                  <button
                    className="btn"
                    onClick={jumpVideo}
                    style={{ minHeight: '32px', padding: '0.25rem 0.65rem', fontSize: '0.78rem' }}
                  >
                    ▶ Watch in Video
                  </button>
                )}
              </div>
            </div>
          </>
        )}

        {tab === 'complexity' && (
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {approaches.map((a, idx) => (
              <div key={a.id} className="clay-well" style={{ display: 'grid', gap: '0.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong>
                    {idx + 1}. {a.name}
                  </strong>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <span className="badge accent">Time: {a.timeComplexity}</span>
                    <span className="badge">Space: {a.spaceComplexity}</span>
                    <span className={`badge ${idx === approaches.length - 1 ? 'Easy' : ''}`}>
                      {idx === approaches.length - 1 ? 'Optimal' : 'Baseline'}
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>{a.intuition}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'notes' && (
          <div style={{ display: 'grid', gap: '0.6rem' }}>
            {takeaways.length > 0 ? (
              takeaways.map((t, i) => (
                <div key={i} className="clay-well" style={{ fontSize: '0.9rem', color: 'var(--ink)' }}>
                  • {t}
                </div>
              ))
            ) : (
              <div className="clay-well" style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>
                No extra notes for this problem yet.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
