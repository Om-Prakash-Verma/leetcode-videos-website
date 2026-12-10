import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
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
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        opacity: enter,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Badge text={stepBadge} bg={badgeBg} color={badgeColor} />
          <h1 style={{ margin: 0, fontSize: 54, fontWeight: 800, color: COLORS.ink, letterSpacing: -1 }}>
            {title}
          </h1>
        </div>
        <p style={{ margin: 0, fontSize: 28, color: COLORS.muted }}>{subtitle}</p>
      </div>
      <Badge text="LeetCodeLearn" bg="#ffffff" color={COLORS.indigo} />
    </div>
  );
};

const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const highlightMatch = frame > 95;
  const answerPop = spring({ frame: frame - 100, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="LeetCode #1 · Easy"
        title="Two Sum — All 3 Approaches"
        subtitle="Find two numbers in a list that add up to a target, and return their positions."
      />

      <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 44, padding: 56 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <span style={{ fontSize: 30, fontWeight: 700, color: COLORS.muted }}>List:</span>
          {[2, 7, 11, 15].map((n, idx) => (
            <ArrayTile
              key={idx}
              value={n}
              index={idx}
              delay={12 + idx * 8}
              variant={highlightMatch && idx < 2 ? 'match' : 'default'}
              pointer={highlightMatch && idx < 2 ? '✓' : undefined}
            />
          ))}
          <span style={{ fontSize: 32, fontWeight: 800, color: COLORS.muted, marginLeft: 24 }}>Target:</span>
          <Badge text="9" bg={COLORS.amberSoft} color={COLORS.amber} style={{ fontSize: 38, padding: '14px 32px' }} />
        </div>

        <div
          style={{
            opacity: interpolate(answerPop, [0, 1], [0, 1]),
            transform: `scale(${interpolate(answerPop, [0, 1], [0.85, 1])})`,
          }}
        >
          <Badge
            text="2 + 7 = 9  →  Return positions [0, 1]"
            bg={COLORS.mintSoft}
            color={COLORS.mint}
            style={{ fontSize: 32, padding: '16px 36px' }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 24 }}>
        <Badge text="1. Try Every Pair" />
        <Badge text="2. Sort + Two Pointers" bg={COLORS.amberSoft} color={COLORS.amber} />
        <Badge text="3. Notebook (Hash Map)" bg={COLORS.mintSoft} color={COLORS.mint} />
      </div>
    </AbsoluteFill>
  );
};

const BruteForceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const nums = [3, 2, 4];
  const target = 6;

  // 3 steps across 300 frames
  const stepIdx = frame < 95 ? 0 : frame < 190 ? 1 : 2;
  const steps = [
    { i: 0, j: 1, line: 5, ok: false, msg: 'Check 3 + 2 = 5. Not 6, so move j forward.' },
    { i: 0, j: 2, line: 5, ok: false, msg: 'Check 3 + 4 = 7. Not 6, move i to next number.' },
    { i: 1, j: 2, line: 6, ok: true, msg: '2 + 4 = 6! Found at positions [1, 2].' },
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
        stepBadge="Approach 1 · Brute Force"
        title="Try Every Pair"
        subtitle="Test the first number with every number after it until two add up to target."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center' }}>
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
            style={{ fontSize: 26, padding: '16px 28px', textAlign: 'center' }}
          />
        </div>

        <CodeCard title="Python · Try Every Pair" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 18 }}>
          <Badge text="Speed: O(n²) — Gets slow on big lists" bg={COLORS.amberSoft} color={COLORS.amber} />
          <Badge text="Extra Memory: O(1)" />
        </div>
        <span style={{ fontSize: 24, fontWeight: 700, color: COLORS.muted }}>Target = {target}</span>
      </div>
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
  const target = 9;
  const stepIdx = frame < 105 ? 0 : frame < 210 ? 1 : 2;
  const steps = [
    { l: 0, r: 3, line: 5, ok: false, msg: '2 + 15 = 17 (too big!) → move R left' },
    { l: 0, r: 2, line: 10, ok: false, msg: '2 + 11 = 13 (too big!) → move R left' },
    { l: 0, r: 1, line: 7, ok: true, msg: '2 + 7 = 9! Original positions: [0, 1] ✓' },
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
        stepBadge="Approach 2 · Better"
        title="Sort + Two Pointers"
        subtitle="Remember original positions, sort smallest to largest, and squeeze L & R inward."
        badgeBg={COLORS.amberSoft}
        badgeColor={COLORS.amber}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 22 }}>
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
            style={{ fontSize: 26, padding: '16px 28px' }}
          />
        </div>

        <CodeCard title="Python · Sort + Two Pointers" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 18 }}>
          <Badge text="Speed: O(n log n) — Much faster!" bg={COLORS.amberSoft} color={COLORS.amber} />
          <Badge text="Extra Memory: O(n)" />
        </div>
        <span style={{ fontSize: 24, fontWeight: 700, color: COLORS.muted }}>Target = {target}</span>
      </div>
    </AbsoluteFill>
  );
};

const OptimalHashMapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const nums = [3, 2, 4];
  const target = 6;
  const stepIdx = frame < 120 ? 0 : frame < 240 ? 1 : 2;
  const steps = [
    {
      i: 0,
      line: 7,
      ok: false,
      seen: [{ k: 3, v: 0 }],
      msg: 'At 3: need 3 to make 6. Not in notebook → save 3:0.',
    },
    {
      i: 1,
      line: 7,
      ok: false,
      seen: [{ k: 3, v: 0 }, { k: 2, v: 1 }],
      msg: 'At 2: need 4 to make 6. Not in notebook → save 2:1.',
    },
    {
      i: 2,
      line: 6,
      ok: true,
      matchIdx: 1,
      seen: [{ k: 3, v: 0 }, { k: 2, v: 1 }],
      msg: 'At 4: need 2 to make 6 — 2 is in notebook at pos 1! Return [1, 2] ✓',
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
        stepBadge="Approach 3 · Optimal ★"
        title="Notebook (Hash Map)"
        subtitle="Walk the list once—check if the missing partner is already written in your notebook."
        badgeBg={COLORS.mintSoft}
        badgeColor={COLORS.mint}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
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
              padding: '18px 26px',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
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
            style={{ fontSize: 24, padding: '16px 24px', textAlign: 'center' }}
          />
        </div>

        <CodeCard title="Python · Hash Map (Optimal)" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 18 }}>
          <Badge text="Speed: O(n) — Single fast pass!" bg={COLORS.mintSoft} color={COLORS.mint} />
          <Badge text="Extra Memory: O(n)" />
        </div>
        <span style={{ fontSize: 24, fontWeight: 700, color: COLORS.muted }}>Target = {target}</span>
      </div>
    </AbsoluteFill>
  );
};

const SummaryOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    {
      title: '1. Try Every Pair',
      time: 'O(n²)',
      space: 'O(1)',
      note: 'Great starter idea, zero extra memory, gets slow on big lists.',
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
      note: 'One quick pass—checks your notebook for the missing partner.',
      bg: COLORS.mintSoft,
      badge: '★ Best Choice',
    },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: 64, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Recap"
        title="All 3 Approaches Compared"
        subtitle="Practice the interactive dry-run & 4-language code on LeetCodeLearn."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32 }}>
        {cards.map((c, idx) => {
          const pop = spring({ frame: frame - idx * 12, fps, config: { damping: 14 } });
          return (
            <div
              key={c.title}
              style={{
                ...CLAY_CARD,
                background: c.bg,
                display: 'flex',
                flexDirection: 'column',
                gap: 22,
                transform: `translateY(${interpolate(pop, [0, 1], [30, 0])}px)`,
                opacity: pop,
              }}
            >
              <Badge text={c.badge} bg={idx === 2 ? COLORS.mint : COLORS.indigoSoft} color={idx === 2 ? '#fff' : COLORS.indigo} />
              <h2 style={{ margin: 0, fontSize: 36, color: COLORS.ink }}>{c.title}</h2>
              <p style={{ margin: 0, fontSize: 24, color: COLORS.muted, lineHeight: 1.45, flex: 1 }}>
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

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Badge text="Understand LeetCode, Don't Just Memorize It — LeetCodeLearn" style={{ fontSize: 26, padding: '14px 32px' }} />
      </div>
    </AbsoluteFill>
  );
};

export const TwoSumVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
      <Sequence from={0} durationInFrames={180}>
        <IntroScene />
      </Sequence>
      <Sequence from={180} durationInFrames={300}>
        <BruteForceScene />
      </Sequence>
      <Sequence from={480} durationInFrames={330}>
        <BetterSortScene />
      </Sequence>
      <Sequence from={810} durationInFrames={390}>
        <OptimalHashMapScene />
      </Sequence>
      <Sequence from={1200} durationInFrames={240}>
        <SummaryOutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
