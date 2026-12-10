import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import manifest from './audioManifest.json';
import { ArrayTile, Badge, CLAY_CARD, COLORS, CodeCard } from './components/ClayPrimitives';

const SceneHeader: React.FC<{
  stepBadge: string;
  title: string;
  subtitle: string;
  badgeBg?: string;
  badgeColor?: string;
}> = ({ stepBadge, title, subtitle, badgeBg = COLORS.indigoSoft, badgeColor = COLORS.indigo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transform: `translateY(${interpolate(enter, [0, 1], [-16, 0])}px)`,
        opacity: enter,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Badge text={stepBadge} bg={badgeBg} color={badgeColor} />
          <h1 style={{ margin: 0, fontSize: 50, fontWeight: 800, color: COLORS.ink, letterSpacing: -1 }}>
            {title}
          </h1>
        </div>
        <p style={{ margin: 0, fontSize: 26, color: COLORS.muted }}>{subtitle}</p>
      </div>
      <Badge text="LeetCodeLearn" bg="#ffffff" color={COLORS.indigo} />
    </div>
  );
};

const ProgressFooter: React.FC<{ activeIndex: number }> = ({ activeIndex }) => {
  const frame = useCurrentFrame();
  const chapters = [
    'Hook',
    'Problem',
    '1. Brute Force',
    'Why Slow?',
    '2. Sort + 2P',
    '3. Hash Map',
    'Tip & Recap',
  ];
  const seg = manifest.segments[activeIndex];
  const pct = seg ? Math.min(100, Math.round((frame / seg.durationInFrames) * 100)) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        {chapters.map((label, idx) => (
          <span
            key={label}
            style={{
              padding: '7px 16px',
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 700,
              background: idx === activeIndex ? COLORS.indigo : 'rgba(255,255,255,0.75)',
              color: idx === activeIndex ? '#ffffff' : COLORS.muted,
              boxShadow: '0 4px 10px rgba(49,41,102,0.08)',
            }}
          >
            {label}
          </span>
        ))}
      </div>
      <div style={{ height: 6, background: 'rgba(99,91,255,0.16)', borderRadius: 999, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: COLORS.indigo, borderRadius: 999 }} />
      </div>
    </div>
  );
};

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: frame - 15, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="LeetCode #1 · Interview Classic"
        title="Stop Memorizing Two Sum"
        subtitle="Let's understand all 3 approaches step by step—like a teacher sitting beside you."
      />

      <div
        style={{
          ...CLAY_CARD,
          padding: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
          transform: `scale(${interpolate(cardPop, [0, 1], [0.92, 1])})`,
          opacity: cardPop,
        }}
      >
        <div style={{ fontSize: 38, fontWeight: 800, color: COLORS.ink, textAlign: 'center', maxWidth: 1100 }}>
          “Can you make it faster than checking every pair?”
        </div>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Badge text="1. Try Every Pair (Starter)" />
          <Badge text="2. Sort + Two Pointers (Better)" bg={COLORS.amberSoft} color={COLORS.amber} />
          <Badge text="3. Notebook Hash Map (Fastest ★)" bg={COLORS.mintSoft} color={COLORS.mint} />
        </div>
      </div>

      <ProgressFooter activeIndex={0} />
    </AbsoluteFill>
  );
};

const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showMatch = frame > 310;
  const showRule = frame > 480;
  const rulePop = spring({ frame: frame - 480, fps, config: { damping: 13 } });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="The Problem"
        title="Two Sum in Plain English"
        subtitle="Find the two positions whose numbers add up to the target."
      />

      <div style={{ ...CLAY_CARD, padding: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <span style={{ fontSize: 28, fontWeight: 700, color: COLORS.muted }}>List:</span>
          {[2, 7, 11, 15].map((n, idx) => (
            <ArrayTile
              key={idx}
              value={n}
              index={idx}
              delay={20 + idx * 10}
              variant={showMatch && idx < 2 ? 'match' : 'default'}
              pointer={showMatch && idx < 2 ? '✓' : undefined}
            />
          ))}
          <span style={{ fontSize: 30, fontWeight: 800, color: COLORS.muted, marginLeft: 20 }}>Target:</span>
          <Badge text="9" bg={COLORS.amberSoft} color={COLORS.amber} style={{ fontSize: 36, padding: '12px 28px' }} />
        </div>

        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          {showMatch && (
            <Badge
              text="2 + 7 = 9  →  Return positions [0, 1]"
              bg={COLORS.mintSoft}
              color={COLORS.mint}
              style={{ fontSize: 30, padding: '14px 30px' }}
            />
          )}
          {showRule && (
            <div style={{ opacity: rulePop, transform: `scale(${interpolate(rulePop, [0, 1], [0.85, 1])})` }}>
              <Badge
                text="⚠ Rule: You cannot use the same position twice"
                bg="#ffe4e4"
                color="#dc2626"
                style={{ fontSize: 28, padding: '14px 28px' }}
              />
            </div>
          )}
        </div>
      </div>

      <ProgressFooter activeIndex={1} />
    </AbsoluteFill>
  );
};

const BruteForceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const nums = [3, 2, 4];
  const target = 6;
  const stepIdx = frame < 240 ? 0 : frame < 480 ? 1 : 2;
  const steps = [
    { i: 0, j: 1, line: 5, ok: false, msg: 'Check 3 + 2 = 5. Not 6 → move j forward.' },
    { i: 0, j: 2, line: 5, ok: false, msg: 'Check 3 + 4 = 7. Not 6 → move i to next number.' },
    { i: 1, j: 2, line: 6, ok: true, msg: '2 + 4 = 6! Found at positions [1, 2] ✓' },
  ];
  const cur = steps[stepIdx];

  const codeLines = [
    'def twoSum(nums, target):',
    '    n = len(nums)',
    '    for i in range(n):',
    '        for j in range(i + 1, n):',
    '            if nums[i] + nums[j] == target:',
    '                return [i, j]',
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 1 · Brute Force"
        title="Try Every Pair"
        subtitle={`Test pairs on [3, 2, 4] for target = ${target}.`}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 28 }}>
            {nums.map((n, idx) => {
              const variant = cur.ok && (idx === cur.i || idx === cur.j)
                ? 'match'
                : idx === cur.i
                  ? 'primary'
                  : idx === cur.j
                    ? 'secondary'
                    : 'default';
              const pointer = idx === cur.i ? 'i' : idx === cur.j ? 'j' : '';
              return <ArrayTile key={idx} value={n} index={idx} variant={variant} pointer={pointer} />;
            })}
          </div>

          <Badge
            text={cur.msg}
            bg={cur.ok ? COLORS.mintSoft : '#f1f2fa'}
            color={cur.ok ? COLORS.mint : COLORS.ink}
            style={{ fontSize: 25, padding: '16px 26px', textAlign: 'center' }}
          />
        </div>

        <CodeCard title="Python · Try Every Pair" lines={codeLines} activeLine={cur.line} />
      </div>

      <ProgressFooter activeIndex={2} />
    </AbsoluteFill>
  );
};

const BruteWhySlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const checks = Math.round(interpolate(frame, [40, 260], [100, 50_000_000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Why It Slows Down"
        title="The Problem With Nested Loops"
        subtitle="Checking almost every pair explodes as the list grows."
        badgeBg={COLORS.amberSoft}
        badgeColor={COLORS.amber}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'center', alignItems: 'center' }}>
          <span style={{ fontSize: 26, fontWeight: 700, color: COLORS.muted }}>List Size</span>
          <span style={{ fontSize: 78, fontWeight: 900, color: COLORS.indigo, fontFamily: 'monospace' }}>10,000</span>
          <span style={{ fontSize: 24, color: COLORS.muted }}>numbers in the input</span>
        </div>

        <div style={{ ...CLAY_CARD, background: COLORS.amberSoft, display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'center', alignItems: 'center' }}>
          <span style={{ fontSize: 26, fontWeight: 700, color: COLORS.amber }}>Pair Checks Needed</span>
          <span style={{ fontSize: 72, fontWeight: 900, color: '#b45309', fontFamily: 'monospace' }}>
            {checks.toLocaleString()}
          </span>
          <Badge text="Time: O(n²) · Extra Memory: O(1)" bg="#ffffff" color={COLORS.amber} />
        </div>
      </div>

      <ProgressFooter activeIndex={3} />
    </AbsoluteFill>
  );
};

const BetterSortScene: React.FC = () => {
  const frame = useCurrentFrame();
  const sorted = [
    { val: 2, orig: 0 },
    { val: 7, orig: 1 },
    { val: 11, orig: 2 },
    { val: 15, orig: 3 },
  ];
  const stepIdx = frame < 260 ? 0 : frame < 470 ? 1 : 2;
  const steps = [
    { l: 0, r: 3, line: 5, ok: false, msg: '2 + 15 = 17 (too big!) → move R left' },
    { l: 0, r: 2, line: 10, ok: false, msg: '2 + 11 = 13 (still too big!) → move R left' },
    { l: 0, r: 1, line: 7, ok: true, msg: '2 + 7 = 9! Return saved positions [0, 1] ✓' },
  ];
  const cur = steps[stepIdx];

  const codeLines = [
    'def twoSum(nums, target):',
    '    pairs = sorted((v, i) for i, v in enumerate(nums))',
    '    l, r = 0, len(pairs) - 1',
    '    while l < r:',
    '        total = pairs[l][0] + pairs[r][0]',
    '        if total == target:',
    '            return [pairs[l][1], pairs[r][1]]',
    '        if total < target: l += 1',
    '        else:',
    '            r -= 1',
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 2 · Better"
        title="Sort + Two Pointers"
        subtitle="50,000,000 checks → ~130,000 checks! Save original positions before sorting."
        badgeBg={COLORS.amberSoft}
        badgeColor={COLORS.amber}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 20 }}>
            {sorted.map((item, idx) => {
              const variant = cur.ok && (idx === cur.l || idx === cur.r)
                ? 'match'
                : idx === cur.l
                  ? 'primary'
                  : idx === cur.r
                    ? 'secondary'
                    : 'default';
              const pointer = idx === cur.l ? 'L' : idx === cur.r ? 'R' : '';
              return (
                <ArrayTile
                  key={idx}
                  value={item.val}
                  index={idx}
                  subLabel={`orig ${item.orig}`}
                  variant={variant}
                  pointer={pointer}
                />
              );
            })}
          </div>

          <Badge
            text={cur.msg}
            bg={cur.ok ? COLORS.mintSoft : COLORS.amberSoft}
            color={cur.ok ? COLORS.mint : COLORS.amber}
            style={{ fontSize: 24, padding: '16px 24px', textAlign: 'center' }}
          />
        </div>

        <CodeCard title="Python · Sort + Two Pointers" lines={codeLines} activeLine={cur.line} />
      </div>

      <ProgressFooter activeIndex={4} />
    </AbsoluteFill>
  );
};

const OptimalHashMapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const nums = [3, 2, 4];
  const stepIdx = frame < 230 ? 0 : frame < 470 ? 1 : 2;
  const steps = [
    {
      i: 0,
      line: 7,
      ok: false,
      seen: [{ k: 3, v: 0 }],
      msg: 'At 3: need 3 to reach 6. Not in notebook → save 3 → pos 0.',
    },
    {
      i: 1,
      line: 7,
      ok: false,
      seen: [{ k: 3, v: 0 }, { k: 2, v: 1 }],
      msg: 'At 2: need 4 to reach 6. Not in notebook → save 2 → pos 1.',
    },
    {
      i: 2,
      line: 6,
      ok: true,
      matchIdx: 1,
      seen: [{ k: 3, v: 0 }, { k: 2, v: 1 }],
      msg: 'At 4: need 2 to reach 6 — 2 is in notebook at pos 1! [1, 2] ✓',
    },
  ];
  const cur = steps[stepIdx];

  const codeLines = [
    'def twoSum(nums, target):',
    '    seen = {}',
    '    for i, num in enumerate(nums):',
    '        need = target - num',
    '        if need in seen:',
    '            return [seen[need], i]',
    '        seen[num] = i',
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 3 · Optimal ★"
        title="Notebook (Hash Map)"
        subtitle="Walk the list once—check if the missing partner is already in your notebook."
        badgeBg={COLORS.mintSoft}
        badgeColor={COLORS.mint}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 28 }}>
            {nums.map((n, idx) => {
              const isMatch = cur.ok && (idx === cur.i || idx === cur.matchIdx);
              const variant = isMatch ? 'match' : idx === cur.i ? 'primary' : 'default';
              const pointer = isMatch ? '✓' : idx === cur.i ? 'i' : '';
              return <ArrayTile key={idx} value={n} index={idx} variant={variant} pointer={pointer} />;
            })}
          </div>

          <div
            style={{
              background: '#f3f4fa',
              borderRadius: 20,
              padding: '16px 24px',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 800, color: COLORS.muted }}>Notebook:</span>
            {cur.seen.map((entry) => (
              <Badge
                key={entry.k}
                text={`${entry.k} → pos ${entry.v}`}
                bg={cur.ok && entry.k === 2 ? COLORS.mintSoft : '#ffffff'}
                color={cur.ok && entry.k === 2 ? COLORS.mint : COLORS.ink}
              />
            ))}
          </div>

          <Badge
            text={cur.msg}
            bg={cur.ok ? COLORS.mintSoft : COLORS.indigoSoft}
            color={cur.ok ? COLORS.mint : COLORS.indigo}
            style={{ fontSize: 23, padding: '16px 22px', textAlign: 'center' }}
          />
        </div>

        <CodeCard title="Python · Hash Map (Optimal)" lines={codeLines} activeLine={cur.line} />
      </div>

      <ProgressFooter activeIndex={5} />
    </AbsoluteFill>
  );
};

const TrapAndRecapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    {
      title: '1. Try Every Pair',
      time: 'O(n²)',
      space: 'O(1)',
      note: 'Starter idea, zero extra memory, slow on big lists.',
      bg: '#ffffff',
      badge: 'Brute Force',
    },
    {
      title: '2. Sort + Two Pointers',
      time: 'O(n log n)',
      space: 'O(n)',
      note: 'Sorts first and squeezes inward from both ends.',
      bg: '#fffaf0',
      badge: 'Better',
    },
    {
      title: '3. Notebook (Hash Map)',
      time: 'O(n)',
      space: 'O(n)',
      note: 'One fast pass—check notebook BEFORE saving!',
      bg: COLORS.mintSoft,
      badge: '★ Best Choice',
    },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Interview Tip & Recap"
        title="Always Check Before Saving!"
        subtitle="That way you never accidentally pair a number with itself."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 30 }}>
        {cards.map((c, idx) => {
          const pop = spring({ frame: frame - idx * 14, fps, config: { damping: 14 } });
          return (
            <div
              key={c.title}
              style={{
                ...CLAY_CARD,
                background: c.bg,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                transform: `translateY(${interpolate(pop, [0, 1], [28, 0])}px)`,
                opacity: pop,
              }}
            >
              <Badge text={c.badge} bg={idx === 2 ? COLORS.mint : COLORS.indigoSoft} color={idx === 2 ? '#fff' : COLORS.indigo} />
              <h2 style={{ margin: 0, fontSize: 34, color: COLORS.ink }}>{c.title}</h2>
              <p style={{ margin: 0, fontSize: 23, color: COLORS.muted, lineHeight: 1.45, flex: 1 }}>
                {c.note}
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <Badge text={`Time: ${c.time}`} />
                <Badge text={`Space: ${c.space}`} bg="#f1f2fa" color={COLORS.ink} />
              </div>
            </div>
          );
        })}
      </div>

      <ProgressFooter activeIndex={6} />
    </AbsoluteFill>
  );
};

const SCENES = [
  HookScene,
  ProblemScene,
  BruteForceScene,
  BruteWhySlowScene,
  BetterSortScene,
  OptimalHashMapScene,
  TrapAndRecapScene,
];

export const TwoSumVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
      {manifest.segments.map((seg, idx) => {
        const SceneComp = SCENES[idx];
        return (
          <Sequence key={seg.id} from={seg.from} durationInFrames={seg.durationInFrames}>
            <Audio src={staticFile(seg.file)} />
            <SceneComp />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
