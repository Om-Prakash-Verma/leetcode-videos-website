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

export default function ApproachExplorer({ approaches }: { approaches: Approach[] }) {
  const [activeApproachId, setActiveApproachId] = useState(approaches[0]?.id ?? '');
  const [lang, setLang] = useState<Language>('python');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && saved in LANG_LABELS) setLang(saved);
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
    window.dispatchEvent(new CustomEvent('lc:seek-video', { detail: { seconds: active.videoStart } }));
  };

  return (
    <section className="card" style={{ display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.65rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {approaches.map((a, idx) => (
            <button
              key={a.id}
              className={`btn ${a.id === active.id ? 'active' : ''}`}
              onClick={() => selectApproach(a.id)}
            >
              {idx + 1}. {a.name}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {(Object.keys(LANG_LABELS) as Language[]).map((l) => (
            <button
              key={l}
              className={`btn ${l === lang ? 'active' : ''}`}
              onClick={() => selectLang(l)}
              style={{ padding: '0.35rem 0.65rem', fontSize: '0.82rem' }}
            >
              {LANG_LABELS[l]}
            </button>
          ))}
        </div>
      </div>

      <div
        className="clay-well"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.9rem' }}>
          <span>
            <strong style={{ color: 'var(--muted)' }}>Time:</strong> {active.timeComplexity}
          </span>
          <span>
            <strong style={{ color: 'var(--muted)' }}>Space:</strong> {active.spaceComplexity}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {active.videoStart !== undefined && (
            <button className="btn" onClick={jumpVideo} style={{ fontSize: '0.8rem' }}>
              Watch in Video
            </button>
          )}
          <button className="btn" onClick={copyCode} style={{ fontSize: '0.8rem' }}>
            {copied ? 'Copied' : 'Copy Code'}
          </button>
        </div>
      </div>

      <p style={{ margin: 0, color: 'var(--ink)' }}>{active.intuition}</p>

      <pre className="code-shell">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="code-line">
              <span className="code-ln">{i + 1}</span>
              <span>{line || ' '}</span>
            </span>
          ))}
        </code>
      </pre>
    </section>
  );
}
