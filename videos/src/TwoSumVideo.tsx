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
import {
  ArrayTile,
  Badge,
  CLAY_CARD,
  COLORS,
  ClayCard,
  ClaySubtitle,
  CodeCard,
  HashMapCard,
} from './components/ClayPrimitives';

const STAGE_PAD = '52px 72px 148px';

const SceneHeader: React.FC<{
  stepBadge: string;
  title: string;
  subtitle: string;
  badgeBg?: string;
  badgeColor?: string;
}> = ({ stepBadge, title, subtitle, badgeBg = COLORS.indigoSoft, badgeColor = COLORS.indigo }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Badge text={stepBadge} bg={badgeBg} color={badgeColor} />
          <h1 style={{ margin: 0, fontSize: 46, fontWeight: 900, color: COLORS.ink, letterSpacing: -1 }}>
            {title}
          </h1>
        </div>
        <p style={{ margin: 0, fontSize: 24, color: COLORS.muted }}>{subtitle}</p>
      </div>
      <Badge text="LeetCodeLearn" bg="#ffffff" color={COLORS.indigo} />
    </div>
  );
};

const HookScene: React.FC<{ step: number }> = ({ step }) => {
  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="LeetCode #1 · Deep Walkthrough"
        title="Stop Memorizing Two Sum"
        subtitle="Understand the problem, edge cases, limits, and all 3 solutions."
      />

      <ClayCard float style={{ padding: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34, margin: 'auto 0' }}>
        <div style={{ fontSize: 38, fontWeight: 900, color: COLORS.ink, textAlign: 'center', maxWidth: 1180 }}>
          “Why does a nested loop fail—and which edge cases break naive code?”
        </div>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Badge text="1. Problem & Constraints" />
          <Badge text="2. Sneaky Edge Cases" bg={COLORS.roseSoft} color={COLORS.rose} />
          <Badge text="3. All 3 Methods + Limits" bg={COLORS.amberSoft} color={COLORS.amber} />
          <Badge
            text="4. Line-by-Line & Stress Test ★"
            bg={step >= 1 ? COLORS.mint : COLORS.mintSoft}
            color={step >= 1 ? '#ffffff' : COLORS.mint}
          />
        </div>
      </ClayCard>

      <div />
    </AbsoluteFill>
  );
};

const ProblemScene: React.FC<{ step: number }> = ({ step }) => {
  if (step === 3) {
    const constraints = [
      { title: 'Up to 10,000 Numbers', detail: 'O(n²) = 50 million checks → Too slow (TLE)!', bg: COLORS.amberSoft, color: COLORS.amber },
      { title: 'Negatives, Zero & Duplicates', detail: 'Values range from -10⁹ to +10⁹ (not just positive)', bg: COLORS.indigoSoft, color: COLORS.indigo },
      { title: 'Unsorted & 1 Valid Answer', detail: 'Cannot assume sorted order; exactly one pair exists', bg: COLORS.mintSoft, color: COLORS.mint },
    ];
    return (
      <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
        <SceneHeader
          stepBadge="Constraints Unpacked"
          title="What the Constraints Tell Us"
          subtitle="Every constraint is a clue about which algorithms will pass or fail."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 28, margin: 'auto 0' }}>
          {constraints.map((c, idx) => (
            <ClayCard key={c.title} delay={idx * 4} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <Badge text={c.title} bg={c.bg} color={c.color} style={{ alignSelf: 'flex-start' }} />
              <p style={{ margin: 0, fontSize: 25, color: COLORS.ink, fontWeight: 700, lineHeight: 1.45 }}>{c.detail}</p>
            </ClayCard>
          ))}
        </div>
        <div />
      </AbsoluteFill>
    );
  }

  const isEx2 = step === 2;
  const nums = isEx2 ? [3, 2, 4] : [2, 7, 11, 15];
  const target = isEx2 ? 6 : 9;

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge={isEx2 ? 'Example 2 · Tricky Rule' : 'The Problem'}
        title={isEx2 ? 'Why Not [0, 0] for [3, 2, 4]?' : 'Two Sum in Plain English'}
        subtitle={
          isEx2
            ? 'You cannot use the same position twice—pick two distinct positions.'
            : 'Return the two POSITIONS whose numbers add up to the target.'
        }
      />

      <ClayCard style={{ padding: 46, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32, margin: 'auto 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: COLORS.muted }}>List:</span>
          {nums.map((n, idx) => {
            const match = (step === 1 && idx < 2) || (isEx2 && (idx === 1 || idx === 2));
            const warn = isEx2 && idx === 0;
            return (
              <ArrayTile
                key={idx}
                value={n}
                index={idx}
                delay={idx * 3}
                variant={match ? 'match' : warn ? 'secondary' : 'default'}
                pointer={match ? '✓' : warn ? '✗' : undefined}
              />
            );
          })}
          <span style={{ fontSize: 30, fontWeight: 800, color: COLORS.muted, marginLeft: 18 }}>Target:</span>
          <Badge text={String(target)} bg={COLORS.amberSoft} color={COLORS.amber} style={{ fontSize: 34, padding: '12px 26px' }} />
        </div>

        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', minHeight: 64 }}>
          {step === 0 && (
            <Badge
              text="Goal: Return the positions (indices), NOT the numbers"
              bg={COLORS.indigoSoft}
              color={COLORS.indigo}
              style={{ fontSize: 27, padding: '13px 26px' }}
            />
          )}
          {step === 1 && (
            <Badge
              text="2 + 7 = 9  →  Return positions [0, 1]"
              bg={COLORS.mintSoft}
              color={COLORS.mint}
              style={{ fontSize: 29, padding: '13px 28px' }}
            />
          )}
          {isEx2 && (
            <>
              <Badge text="✗ 3 + 3 uses pos 0 twice (Illegal)" bg={COLORS.roseSoft} color={COLORS.rose} style={{ fontSize: 25, padding: '13px 22px' }} />
              <Badge text="✓ 2 + 4 = 6 → Return [1, 2]" bg={COLORS.mintSoft} color={COLORS.mint} style={{ fontSize: 25, padding: '13px 22px' }} />
            </>
          )}
        </div>
      </ClayCard>

      <div />
    </AbsoluteFill>
  );
};

const EdgeCasesScene: React.FC<{ step: number }> = ({ step }) => {
  const cases = [
    {
      num: 'Case 1 · Duplicates',
      nums: [3, 3],
      target: 6,
      trap: 'Saving before checking—or overwriting keys—causes pos 0 to match with itself.',
      active: step === 1,
    },
    {
      num: 'Case 2 · Negatives & Zero',
      nums: [-3, 4, 3, 90],
      target: 0,
      trap: 'Skipping numbers > target fails! 3 > 0, yet -3 + 3 = 0.',
      active: step === 2,
    },
    {
      num: 'Case 3 · Unsorted Input',
      nums: [3, 2, 4],
      target: 6,
      trap: 'Sorting in place destroys original positions unless you save (val, idx) pairs.',
      active: step === 3,
    },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Edge Cases"
        title="Sneaky Inputs That Break Naive Code"
        subtitle="Check these test cases before writing a single line of code."
        badgeBg={COLORS.roseSoft}
        badgeColor={COLORS.rose}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 26, margin: 'auto 0' }}>
        {cases.map((c, idx) => (
          <ClayCard
            key={c.num}
            delay={idx * 4}
            float={c.active}
            style={{
              background: c.active ? '#fff5f6' : undefined,
              border: c.active ? `3px solid ${COLORS.rose}` : '2px solid rgba(255,255,255,0.9)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              padding: 28,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Badge text={c.num} bg={c.active ? COLORS.rose : COLORS.roseSoft} color={c.active ? '#ffffff' : COLORS.rose} style={{ fontSize: 19, padding: '6px 14px' }} />
              <Badge text={`target ${c.target}`} bg={COLORS.amberSoft} color={COLORS.amber} style={{ fontSize: 18, padding: '5px 12px' }} />
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {c.nums.map((v, i) => (
                <div
                  key={i}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 14,
                    background: '#f3f2fb',
                    fontFamily: 'monospace',
                    fontWeight: 900,
                    fontSize: 22,
                    color: COLORS.ink,
                    boxShadow: 'inset 2px 2px 4px rgba(49,41,102,0.08)',
                  }}
                >
                  {v}
                </div>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: 21, color: COLORS.muted, lineHeight: 1.45 }}>{c.trap}</p>
          </ClayCard>
        ))}
      </div>

      <div />
    </AbsoluteFill>
  );
};

const BruteForceScene: React.FC<{ step: number }> = ({ step }) => {
  const nums = [3, 2, 4];
  const steps = [
    { i: -1, j: -1, line: 1, ok: false, msg: 'Test every pair on [3, 2, 4] for target 6.' },
    { i: 0, j: 1, line: 5, ok: false, msg: 'i at 3, j at 2 → 3 + 2 = 5 (Not 6, move j)' },
    { i: 0, j: 2, line: 5, ok: false, msg: 'i at 3, j at 4 → 3 + 4 = 7 (Not 6, move i)' },
    { i: 1, j: 2, line: 6, ok: true, msg: 'i at 2, j at 4 → 2 + 4 = 6! Return [1, 2] ✓' },
  ];
  const cur = steps[step] ?? steps[0];

  const codeLines = [
    'def twoSum(nums, target):',
    '    n = len(nums)',
    '    for i in range(n):',
    '        for j in range(i + 1, n):',
    '            if nums[i] + nums[j] == target:',
    '                return [i, j]',
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 1 · Brute Force"
        title="Try Every Pair"
        subtitle="Test pairs on [3, 2, 4] for target = 6."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center', margin: 'auto 0' }}>
        <ClayCard style={{ display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 24 }}>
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
            style={{ fontSize: 24, padding: '14px 24px', textAlign: 'center' }}
          />
        </ClayCard>

        <CodeCard title="Python · Try Every Pair" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', gap: 18 }}>
        <Badge text="Speed: O(n²)" bg={COLORS.amberSoft} color={COLORS.amber} />
        <Badge text="Extra Memory: O(1)" />
      </div>
    </AbsoluteFill>
  );
};

const BruteWhySlowScene: React.FC<{ step: number }> = () => {
  const frame = useCurrentFrame();
  const checks = Math.round(interpolate(frame, [20, 220], [100, 50_000_000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 1 Limits"
        title="Where Brute Force Breaks"
        subtitle="Zero extra memory, but nested loops explode as the list grows."
        badgeBg={COLORS.amberSoft}
        badgeColor={COLORS.amber}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34, margin: 'auto 0' }}>
        <ClayCard style={{ display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center', alignItems: 'center', padding: 48 }}>
          <span style={{ fontSize: 26, fontWeight: 700, color: COLORS.muted }}>List Size</span>
          <span style={{ fontSize: 76, fontWeight: 900, color: COLORS.indigo, fontFamily: 'monospace' }}>10,000</span>
          <span style={{ fontSize: 24, color: COLORS.muted }}>numbers in the input</span>
        </ClayCard>

        <ClayCard float style={{ background: COLORS.amberSoft, display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center', alignItems: 'center', padding: 48 }}>
          <span style={{ fontSize: 26, fontWeight: 700, color: COLORS.amber }}>Pair Checks Needed</span>
          <span style={{ fontSize: 70, fontWeight: 900, color: '#b45309', fontFamily: 'monospace' }}>
            {checks.toLocaleString()}
          </span>
          <Badge text="Limit: Time Limit Exceeded (O(n²))" bg="#ffffff" color={COLORS.rose} />
        </ClayCard>
      </div>

      <div />
    </AbsoluteFill>
  );
};

const BetterSortScene: React.FC<{ step: number }> = ({ step }) => {
  const sorted = [
    { val: 2, orig: 0 },
    { val: 7, orig: 1 },
    { val: 11, orig: 2 },
    { val: 15, orig: 3 },
  ];
  const steps = [
    { l: -1, r: -1, line: 2, ok: false, msg: 'Save original positions, then sort smallest to largest.' },
    { l: 0, r: 3, line: 5, ok: false, msg: '2 + 15 = 17 (too big!) → move R left' },
    { l: 0, r: 2, line: 10, ok: false, msg: '2 + 11 = 13 (still too big!) → move R left' },
    { l: 0, r: 1, line: 7, ok: true, msg: '2 + 7 = 9! Return saved positions [0, 1] ✓' },
  ];
  const cur = steps[step] ?? steps[0];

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
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 2 · Better"
        title="Sort + Two Pointers"
        subtitle="Save original positions first, sort by value, and squeeze inward."
        badgeBg={COLORS.amberSoft}
        badgeColor={COLORS.amber}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center', margin: 'auto 0' }}>
        <ClayCard style={{ display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 18 }}>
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
            style={{ fontSize: 23, padding: '14px 22px', textAlign: 'center' }}
          />
        </ClayCard>

        <CodeCard title="Python · Sort + Two Pointers" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', gap: 18 }}>
        <Badge text="Speed: O(n log n)" bg={COLORS.amberSoft} color={COLORS.amber} />
        <Badge text="Extra Memory: O(n)" />
      </div>
    </AbsoluteFill>
  );
};

const SortLimitsScene: React.FC<{ step: number }> = () => {
  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 2 Limits"
        title="Much Faster—Yet Still Has Two Limits"
        subtitle="Why stop at O(n log n) when we can do one single pass?"
        badgeBg={COLORS.amberSoft}
        badgeColor={COLORS.amber}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, margin: 'auto 0' }}>
        <ClayCard style={{ background: COLORS.mintSoft, display: 'flex', flexDirection: 'column', gap: 18, padding: 42 }}>
          <Badge text="What Improved ✓" bg="#ffffff" color={COLORS.mint} />
          <div style={{ fontSize: 42, fontWeight: 900, color: COLORS.ink }}>50,000,000 → ~130,000</div>
          <p style={{ margin: 0, fontSize: 24, color: COLORS.muted, lineHeight: 1.45 }}>
            Easily passes 10,000-item constraints without timing out.
          </p>
        </ClayCard>

        <ClayCard float style={{ background: COLORS.amberSoft, display: 'flex', flexDirection: 'column', gap: 18, padding: 42 }}>
          <Badge text="Remaining Limits ⚠" bg="#ffffff" color={COLORS.amber} />
          <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.ink }}>1. Sorting still costs O(n log n)</div>
          <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.ink }}>2. Saving indices costs O(n) memory</div>
          <p style={{ margin: 0, fontSize: 24, color: COLORS.muted, lineHeight: 1.45 }}>
            If you already pay O(n) memory, can we get O(n) time instead?
          </p>
        </ClayCard>
      </div>

      <div />
    </AbsoluteFill>
  );
};

const OptimalHashMapScene: React.FC<{ step: number }> = ({ step }) => {
  const nums = [3, 2, 4];
  const steps = [
    {
      i: -1,
      line: 2,
      ok: false,
      status: 'idle' as const,
      highlightKey: undefined as number | undefined,
      seen: [] as Array<{ key: number; value: number }>,
      msg: 'Walk through [3, 2, 4] once, carrying an empty Hash Map.',
    },
    {
      i: 0,
      line: 7,
      ok: false,
      status: 'insert' as const,
      highlightKey: 3,
      seen: [{ key: 3, value: 0 }],
      msg: 'At 3: need 3 to reach 6. Not saved → write 3 → pos 0.',
    },
    {
      i: 1,
      line: 7,
      ok: false,
      status: 'insert' as const,
      highlightKey: 2,
      seen: [{ key: 3, value: 0 }, { key: 2, value: 1 }],
      msg: 'At 2: need 4 to reach 6. Not saved → write 2 → pos 1.',
    },
    {
      i: 2,
      line: 6,
      ok: true,
      matchIdx: 1,
      status: 'hit' as const,
      highlightKey: 2,
      seen: [{ key: 3, value: 0 }, { key: 2, value: 1 }],
      msg: 'At 4: need 2 to reach 6 — 2 is in Hash Map at pos 1! [1, 2] ✓',
    },
  ];
  const cur = steps[step] ?? steps[0];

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
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 3 · Optimal ★"
        title="Hash Map (Notebook)"
        subtitle="Walk the list once—check if the missing partner is already stored."
        badgeBg={COLORS.mintSoft}
        badgeColor={COLORS.mint}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center', margin: 'auto 0' }}>
        <ClayCard style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 24 }}>
            {nums.map((n, idx) => {
              const isMatch = cur.ok && (idx === cur.i || idx === cur.matchIdx);
              const variant = isMatch ? 'match' : idx === cur.i ? 'primary' : 'default';
              const pointer = isMatch ? '✓' : idx === cur.i ? 'i' : '';
              return <ArrayTile key={idx} value={n} index={idx} variant={variant} pointer={pointer} />;
            })}
          </div>

          <HashMapCard
            title="Hash Map: seen { value → pos }"
            entries={cur.seen}
            highlightKey={cur.highlightKey}
            status={cur.status}
          />

          <Badge
            text={cur.msg}
            bg={cur.ok ? COLORS.mintSoft : COLORS.indigoSoft}
            color={cur.ok ? COLORS.mint : COLORS.indigo}
            style={{ fontSize: 22, padding: '14px 20px', textAlign: 'center' }}
          />
        </ClayCard>

        <CodeCard title="Python · Hash Map (Optimal)" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', gap: 18 }}>
        <Badge text="Speed: O(n) — One fast pass!" bg={COLORS.mintSoft} color={COLORS.mint} />
        <Badge text="Extra Memory: O(n)" />
      </div>
    </AbsoluteFill>
  );
};

const CodeDeepDiveScene: React.FC<{ step: number }> = ({ step }) => {
  const codeLines = [
    'def twoSum(nums, target):',
    '    seen = {}',
    '    for i, num in enumerate(nums):',
    '        need = target - num',
    '        if need in seen:',
    '            return [seen[need], i]',
    '        seen[num] = i',
  ];

  const notes = [
    {
      line: 4,
      badge: 'Line 4 · Flip the Question',
      heading: 'need = target - num',
      body: 'Instead of testing every pair, subtract the current number from target. Now we only ask: "Have I seen this exact number before?"',
      bg: COLORS.indigoSoft,
      color: COLORS.indigo,
    },
    {
      line: 5,
      badge: 'Lines 5 & 7 · Critical Order!',
      heading: 'Check BEFORE You Save',
      body: 'Never write seen[num] = i before checking if need in seen. Swapping them causes [3, 3] or [3, 2, 4] to match a number with itself!',
      bg: COLORS.roseSoft,
      color: COLORS.rose,
    },
    {
      line: 6,
      badge: 'Line 6 · Instant Lookup',
      heading: 'return [seen[need], i]',
      body: 'Hash map lookups take O(1) average time—so one loop over n numbers finishes in O(n) time and O(n) space.',
      bg: COLORS.mintSoft,
      color: COLORS.mint,
    },
  ];
  const cur = notes[step] ?? notes[0];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Code Deep-Dive"
        title="Why Every Line Is Written This Way"
        subtitle="Master the 3 lines that make the optimal solution bug-free."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center', margin: 'auto 0' }}>
        <CodeCard title="Python · Optimal Solution" lines={codeLines} activeLine={cur.line} />

        <ClayCard float style={{ background: cur.bg, display: 'flex', flexDirection: 'column', gap: 22, padding: 42 }}>
          <Badge text={cur.badge} bg="#ffffff" color={cur.color} />
          <div style={{ fontSize: 34, fontWeight: 900, color: COLORS.ink, fontFamily: 'monospace' }}>{cur.heading}</div>
          <p style={{ margin: 0, fontSize: 25, color: COLORS.ink, lineHeight: 1.5 }}>{cur.body}</p>
        </ClayCard>
      </div>

      <div />
    </AbsoluteFill>
  );
};

const VerifyEdgesScene: React.FC<{ step: number }> = ({ step }) => {
  if (step === 2) {
    return (
      <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
        <SceneHeader
          stepBadge="Stress Test · Scale"
          title="10,000 Items on Hash Map"
          subtitle="Instead of 50,000,000 comparisons, one pass finishes in milliseconds."
          badgeBg={COLORS.mintSoft}
          badgeColor={COLORS.mint}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34, margin: 'auto 0' }}>
          <ClayCard style={{ background: COLORS.roseSoft, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', padding: 48 }}>
            <Badge text="Brute Force O(n²)" bg="#ffffff" color={COLORS.rose} />
            <div style={{ fontSize: 64, fontWeight: 900, color: COLORS.rose, fontFamily: 'monospace' }}>50,000,000</div>
            <span style={{ fontSize: 24, color: COLORS.muted }}>pair checks (Time Limit Exceeded)</span>
          </ClayCard>
          <ClayCard float style={{ background: COLORS.mintSoft, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', padding: 48 }}>
            <Badge text="Hash Map O(n) ★" bg="#ffffff" color={COLORS.mint} />
            <div style={{ fontSize: 64, fontWeight: 900, color: COLORS.mint, fontFamily: 'monospace' }}>≤ 10,000</div>
            <span style={{ fontSize: 24, color: COLORS.ink, fontWeight: 700 }}>steps (Runs in milliseconds!)</span>
          </ClayCard>
        </div>
        <div />
      </AbsoluteFill>
    );
  }

  const isNeg = step === 1;
  const nums = isNeg ? [-3, 4, 3, 90] : [3, 3];
  const entries = isNeg
    ? [
        { key: -3, value: 0 },
        { key: 4, value: 1 },
      ]
    : [{ key: 3, value: 0 }];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Stress Test · Live Containers"
        title={isNeg ? 'Edge Case 2: [-3, 4, 3, 90], target = 0' : 'Edge Case 1: [3, 3], target = 6'}
        subtitle="Watch the array and Hash Map prove there are zero bugs."
        badgeBg={COLORS.mintSoft}
        badgeColor={COLORS.mint}
      />

      <ClayCard style={{ display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center', margin: 'auto 0', padding: 42 }}>
        <div style={{ display: 'flex', gap: 22 }}>
          {nums.map((n, idx) => {
            const isMatch = isNeg ? idx === 0 || idx === 2 : idx === 0 || idx === 1;
            return (
              <ArrayTile
                key={idx}
                value={n}
                index={idx}
                variant={isMatch ? 'match' : 'default'}
                pointer={isMatch ? '✓' : undefined}
              />
            );
          })}
        </div>

        <HashMapCard
          title="Hash Map: seen { value → pos }"
          entries={entries}
          highlightKey={isNeg ? -3 : 3}
          status="hit"
        />

        <Badge
          text={isNeg ? 'At pos 2 (3): need = 0 - 3 = -3 → Found at pos 0! Returns [0, 2] ✓' : 'At pos 1 (3): need = 6 - 3 = 3 → Found at pos 0! Returns [0, 1] ✓'}
          bg={COLORS.mintSoft}
          color={COLORS.mint}
          style={{ fontSize: 24, padding: '14px 26px' }}
        />
      </ClayCard>

      <div />
    </AbsoluteFill>
  );
};

const TrapAndRecapScene: React.FC<{ step: number }> = ({ step }) => {
  const cards = [
    {
      title: '1. Try Every Pair',
      time: 'O(n²)',
      space: 'O(1)',
      note: 'Zero extra memory, but hits Time Limit Exceeded around 10,000 items.',
      bg: '#ffffff',
      badge: 'Brute Force',
    },
    {
      title: '2. Sort + Two Pointers',
      time: 'O(n log n)',
      space: 'O(n)',
      note: 'Much faster, but still pays sorting time and extra memory for indices.',
      bg: '#fffaf0',
      badge: 'Better',
    },
    {
      title: '3. Hash Map (Notebook)',
      time: 'O(n)',
      space: 'O(n)',
      note: 'One fast pass—always check Hash Map BEFORE saving!',
      bg: COLORS.mintSoft,
      badge: '★ Best Choice',
    },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: STAGE_PAD, justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Interview Tip & Recap"
        title="Explain the Progression, Not Just Code"
        subtitle="Start with Brute Force, explain its limit, then upgrade to Hash Map."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 28, margin: 'auto 0' }}>
        {cards.map((c, idx) => (
          <ClayCard
            key={c.title}
            delay={idx * 6}
            float={idx === 2 && step >= 1}
            style={{
              background: c.bg,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <Badge text={c.badge} bg={idx === 2 ? COLORS.mint : COLORS.indigoSoft} color={idx === 2 ? '#fff' : COLORS.indigo} />
            <h2 style={{ margin: 0, fontSize: 32, color: COLORS.ink }}>{c.title}</h2>
            <p style={{ margin: 0, fontSize: 22, color: COLORS.muted, lineHeight: 1.45, flex: 1 }}>
              {c.note}
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Badge text={`Time: ${c.time}`} />
              <Badge text={`Space: ${c.space}`} bg="#f1f2fa" color={COLORS.ink} />
            </div>
          </ClayCard>
        ))}
      </div>

      <div />
    </AbsoluteFill>
  );
};

const SCENE_MAP: Record<string, React.FC<{ step: number }>> = {
  hook: HookScene,
  problem: ProblemScene,
  'edge-cases': EdgeCasesScene,
  brute: BruteForceScene,
  'why-slow': BruteWhySlowScene,
  sort: BetterSortScene,
  'sort-limits': SortLimitsScene,
  hash: OptimalHashMapScene,
  'code-deep-dive': CodeDeepDiveScene,
  'verify-edges': VerifyEdgesScene,
  recap: TrapAndRecapScene,
};

export const TwoSumVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
      {manifest.segments.map((seg) => {
        const SceneComp = SCENE_MAP[seg.scene];
        return (
          <Sequence key={seg.id} from={seg.from} durationInFrames={seg.durationInFrames}>
            <Audio src={staticFile(seg.file)} />
            <SceneComp step={seg.step} />
            <ClaySubtitle text={seg.text} durationSec={seg.durationSec} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
