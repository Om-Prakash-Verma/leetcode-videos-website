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
import manifest from './addTwoNumbersManifest.json';
import { Badge, CLAY_CARD, COLORS, CodeCard } from './components/ClayPrimitives';

const SceneHeader: React.FC<{
  stepBadge: string;
  title: string;
  subtitle: string;
  badgeBg?: string;
  badgeColor?: string;
}> = ({ stepBadge, title, subtitle, badgeBg = COLORS.indigoSoft, badgeColor = COLORS.indigo }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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

const ListRow: React.FC<{
  label: string;
  values: number[];
  activeIdx?: number;
  variant?: 'default' | 'indigo' | 'mint' | 'amber';
}> = ({ label, values, activeIdx = -1, variant = 'default' }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
    <span style={{ fontSize: 24, fontWeight: 800, color: COLORS.muted, minWidth: 110 }}>{label}:</span>
    {values.length === 0 ? (
      <Badge text="(empty)" bg="#f1f2fa" color={COLORS.muted} />
    ) : (
      values.map((val, idx) => {
        const isActive = idx === activeIdx;
        const bg =
          variant === 'mint'
            ? 'linear-gradient(135deg, #32d57c, #16a36a)'
            : isActive
              ? 'linear-gradient(135deg, #7c6dff, #5b52f5)'
              : variant === 'amber'
                ? COLORS.amberSoft
                : '#ffffff';
        const color = variant === 'mint' || isActive ? '#ffffff' : COLORS.ink;
        return (
          <React.Fragment key={idx}>
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: 22,
                background: bg,
                color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'monospace',
                fontSize: 34,
                fontWeight: 800,
                transform: isActive ? 'translateY(-6px) scale(1.06)' : 'none',
                boxShadow:
                  '0 10px 20px -6px rgba(49,41,102,0.2), inset 2px 2px 6px rgba(255,255,255,0.65)',
              }}
            >
              {val}
            </div>
            {idx < values.length - 1 && (
              <span style={{ fontSize: 28, fontWeight: 800, color: COLORS.muted }}>→</span>
            )}
          </React.Fragment>
        );
      })
    )}
  </div>
);

const HookScene: React.FC<{ step: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: '64px 72px', justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="LeetCode #2 · Medium"
        title="Add Two Numbers"
        subtitle="Why storing digits backwards actually makes adding on paper super easy."
      />

      <div
        style={{
          ...CLAY_CARD,
          padding: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
          margin: 'auto 0',
          transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          opacity: pop,
        }}
      >
        <div style={{ fontSize: 38, fontWeight: 800, color: COLORS.ink, textAlign: 'center', maxWidth: 1100 }}>
          “2 → 4 → 3 backwards is just 342 — starting at the ones place!”
        </div>
        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Badge text="1. Convert & Add (Brute Force)" />
          <Badge text="2. Digit by Digit Recursive (Better)" bg={COLORS.amberSoft} color={COLORS.amber} />
          <Badge text="3. Simple Loop + Carry (Optimal ★)" bg={COLORS.mintSoft} color={COLORS.mint} />
        </div>
      </div>

      <div />
    </AbsoluteFill>
  );
};

const ProblemScene: React.FC<{ step: number }> = ({ step }) => {
  const showAnswer = step >= 1;
  const showRule = step >= 2;

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: '64px 72px', justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="The Problem"
        title="Add Two Backwards Lists"
        subtitle="Add the numbers represented by both lists and return the sum backwards."
      />

      <div style={{ ...CLAY_CARD, padding: 48, display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center', margin: 'auto 0' }}>
        <div style={{ display: 'flex', gap: 48, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <ListRow label="List 1 (342)" values={[2, 4, 3]} />
            <ListRow label="List 2 (465)" values={[5, 6, 4]} />
            {showAnswer && <ListRow label="Sum (807)" values={[7, 0, 8]} variant="mint" />}
          </div>

          {showAnswer && (
            <div style={{ ...CLAY_CARD, background: COLORS.mintSoft, padding: '28px 36px', textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.mint }}>Paper Math</div>
              <div style={{ fontSize: 42, fontWeight: 800, fontFamily: 'monospace', color: COLORS.ink, marginTop: 8 }}>
                342 + 465 = 807
              </div>
            </div>
          )}
        </div>

        {showRule && (
          <Badge
            text="⚠ Watch out for: uneven list lengths & a leftover carry at the end"
            bg="#ffe4e4"
            color="#dc2626"
            style={{ fontSize: 26, padding: '14px 28px' }}
          />
        )}
      </div>

      <div />
    </AbsoluteFill>
  );
};

const BruteForceScene: React.FC<{ step: number }> = ({ step }) => {
  const steps = [
    { line: 2, msg: 'Step 1: Turn each backwards list into a whole number.' },
    { line: 8, msg: '[2 → 4 → 3] = 342   and   [5 → 6 → 4] = 465' },
    { line: 13, msg: '342 + 465 = 807 → split digits backwards: [7 → 0 → 8] ✓' },
  ];
  const cur = steps[step] ?? steps[0];

  const codeLines = [
    'def addTwoNumbers(l1, l2):',
    '    def to_num(node):',
    '        num, place = 0, 1',
    '        while node:',
    '            num += node.val * place',
    '            place *= 10; node = node.next',
    '        return num',
    '    total = to_num(l1) + to_num(l2)',
    '    dummy = cur = ListNode(0)',
    '    while total > 0:',
    '        cur.next = ListNode(total % 10)',
    '        cur = cur.next; total //= 10',
    '    return dummy.next',
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: '64px 72px', justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 1 · Brute Force"
        title="Convert & Add"
        subtitle="Convert both lists to normal numbers, add them, and build a new list."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 36, alignItems: 'center', margin: 'auto 0' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <ListRow label="List 1" values={[2, 4, 3]} variant={step >= 1 ? 'amber' : 'default'} />
          <ListRow label="List 2" values={[5, 6, 4]} variant={step >= 1 ? 'amber' : 'default'} />
          {step >= 2 && <ListRow label="Answer" values={[7, 0, 8]} variant="mint" />}
          <Badge
            text={cur.msg}
            bg={step >= 2 ? COLORS.mintSoft : COLORS.indigoSoft}
            color={step >= 2 ? COLORS.mint : COLORS.indigo}
            style={{ fontSize: 22, padding: '14px 22px', textAlign: 'center' }}
          />
        </div>

        <CodeCard title="Python · Convert & Add" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', gap: 18 }}>
        <Badge text="Speed: O(max(m, n))" />
        <Badge text="Risk: Integer Overflow in C / C++ / Java" bg="#ffe4e4" color="#dc2626" />
      </div>
    </AbsoluteFill>
  );
};

const WhySlowScene: React.FC<{ step: number }> = () => (
  <AbsoluteFill style={{ background: COLORS.bg, padding: '64px 72px', justifyContent: 'space-between' }}>
    <SceneHeader
      stepBadge="The Overflow Trap"
      title="Why Converting Can Break"
      subtitle="Lists on LeetCode can be up to 100 digits long!"
      badgeBg="#ffe4e4"
      badgeColor="#dc2626"
    />

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, margin: 'auto 0' }}>
      <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center', padding: 52 }}>
        <span style={{ fontSize: 24, fontWeight: 700, color: COLORS.muted }}>Max C++ / Java 64-bit Integer</span>
        <span style={{ fontSize: 64, fontWeight: 900, color: COLORS.indigo, fontFamily: 'monospace' }}>~19 digits</span>
        <span style={{ fontSize: 22, color: COLORS.muted }}>9,223,372,036,854,775,807</span>
      </div>

      <div style={{ ...CLAY_CARD, background: '#ffe4e4', display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center', padding: 52 }}>
        <span style={{ fontSize: 24, fontWeight: 700, color: '#dc2626' }}>LeetCode List Length</span>
        <span style={{ fontSize: 64, fontWeight: 900, color: '#b91c1c', fontFamily: 'monospace' }}>100 digits</span>
        <Badge text="Too huge → Overflows!" bg="#ffffff" color="#dc2626" />
      </div>
    </div>

    <div />
  </AbsoluteFill>
);

const BetterRecursiveScene: React.FC<{ step: number }> = ({ step }) => {
  const steps = [
    { active: -1, line: 1, res: [] as number[], carry: 0, msg: 'Add front digits + carry, let recursion do the rest.' },
    { active: 0, line: 4, res: [7], carry: 0, msg: '2 + 5 + carry(0) = 7 → write 7, carry 0' },
    { active: 1, line: 5, res: [7, 0], carry: 1, msg: '4 + 6 + carry(0) = 10 → write 0, carry 1!' },
    { active: 2, line: 6, res: [7, 0, 8], carry: 0, msg: '3 + 4 + carry(1) = 8 → write 8! Done [7 → 0 → 8] ✓' },
  ];
  const cur = steps[step] ?? steps[0];

  const codeLines = [
    'def addTwoNumbers(l1, l2, carry=0):',
    '    if not l1 and not l2 and carry == 0:',
    '        return None',
    '    total = (l1.val if l1 else 0) + (l2.val if l2 else 0) + carry',
    '    node = ListNode(total % 10)',
    '    node.next = addTwoNumbers(next1, next2, total // 10)',
    '    return node',
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: '64px 72px', justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 2 · Better"
        title="Digit by Digit (Recursive)"
        subtitle="Works for any number length—no integer overflow!"
        badgeBg={COLORS.amberSoft}
        badgeColor={COLORS.amber}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 36, alignItems: 'center', margin: 'auto 0' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <ListRow label="List 1" values={[2, 4, 3]} activeIdx={cur.active} />
          <ListRow label="List 2" values={[5, 6, 4]} activeIdx={cur.active} />
          <ListRow label="Answer" values={cur.res} variant={step === 3 ? 'mint' : 'amber'} />
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <Badge text={`Carry: ${cur.carry}`} bg={cur.carry > 0 ? COLORS.amberSoft : '#f1f2fa'} color={cur.carry > 0 ? COLORS.amber : COLORS.ink} />
            <Badge text={cur.msg} bg={step === 3 ? COLORS.mintSoft : COLORS.indigoSoft} color={step === 3 ? COLORS.mint : COLORS.indigo} style={{ fontSize: 21 }} />
          </div>
        </div>

        <CodeCard title="Python · Recursive" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', gap: 18 }}>
        <Badge text="Speed: O(max(m, n))" bg={COLORS.amberSoft} color={COLORS.amber} />
        <Badge text="Extra Memory: O(max(m, n)) call stack" />
      </div>
    </AbsoluteFill>
  );
};

const OptimalLoopScene: React.FC<{ step: number }> = ({ step }) => {
  const steps = [
    { active: -1, line: 2, res: [] as number[], carry: 0, msg: 'Use a dummy node + carry variable in a simple loop.' },
    { active: 0, line: 7, res: [0], carry: 1, msg: '9 + 1 + carry(0) = 10 → write 0, carry 1' },
    { active: 1, line: 7, res: [0, 0], carry: 1, msg: '9 + 0 (missing) + carry(1) = 10 → write 0, carry 1' },
    { active: 2, line: 4, res: [0, 0, 1], carry: 0, msg: 'Leftover carry = 1 → add final node 1! [0 → 0 → 1] = 100 ✓' },
  ];
  const cur = steps[step] ?? steps[0];

  const codeLines = [
    'def addTwoNumbers(l1, l2):',
    '    dummy = cur = ListNode(0)',
    '    carry = 0',
    '    while l1 or l2 or carry:',
    '        v1 = l1.val if l1 else 0',
    '        v2 = l2.val if l2 else 0',
    '        total = v1 + v2 + carry',
    '        carry = total // 10',
    '        cur.next = ListNode(total % 10)',
    '        cur = cur.next',
    '    return dummy.next',
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: '64px 72px', justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Method 3 · Optimal ★"
        title="Digit by Digit (Simple Loop)"
        subtitle="Testing the tricky carry chain: 99 + 1 = 100."
        badgeBg={COLORS.mintSoft}
        badgeColor={COLORS.mint}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 36, alignItems: 'center', margin: 'auto 0' }}>
        <div style={{ ...CLAY_CARD, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <ListRow label="List 1 (99)" values={[9, 9]} activeIdx={cur.active} />
          <ListRow label="List 2 (1)" values={[1]} activeIdx={cur.active} />
          <ListRow label="Answer" values={cur.res} variant={step === 3 ? 'mint' : 'amber'} />
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <Badge text={`Carry: ${cur.carry}`} bg={cur.carry > 0 ? COLORS.amberSoft : '#f1f2fa'} color={cur.carry > 0 ? COLORS.amber : COLORS.ink} />
            <Badge text={cur.msg} bg={step === 3 ? COLORS.mintSoft : COLORS.indigoSoft} color={step === 3 ? COLORS.mint : COLORS.indigo} style={{ fontSize: 21 }} />
          </div>
        </div>

        <CodeCard title="Python · Simple Loop (Optimal)" lines={codeLines} activeLine={cur.line} />
      </div>

      <div style={{ display: 'flex', gap: 18 }}>
        <Badge text="Speed: O(max(m, n))" bg={COLORS.mintSoft} color={COLORS.mint} />
        <Badge text="Extra Memory: O(1) — Zero recursion stack!" bg={COLORS.mintSoft} color={COLORS.mint} />
      </div>
    </AbsoluteFill>
  );
};

const RecapScene: React.FC<{ step: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    {
      title: '1. Convert & Add',
      time: 'O(max(m, n))',
      space: 'O(max(m, n))',
      note: 'Simple idea, but overflows on 100-digit lists in C/C++/Java.',
      bg: '#ffffff',
      badge: 'Brute Force',
    },
    {
      title: '2. Recursive',
      time: 'O(max(m, n))',
      space: 'O(max(m, n))',
      note: 'Works for any length, uses extra call-stack memory.',
      bg: '#fffaf0',
      badge: 'Better',
    },
    {
      title: '3. Simple Loop',
      time: 'O(max(m, n))',
      space: 'O(1)',
      note: 'Always check while l1 or l2 or carry!',
      bg: COLORS.mintSoft,
      badge: '★ Best Choice',
    },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: '64px 72px', justifyContent: 'space-between' }}>
      <SceneHeader
        stepBadge="Golden Rule & Recap"
        title="Never Forget the Leftover Carry!"
        subtitle="Keep looping while list 1, list 2, or carry is still left."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 30, margin: 'auto 0' }}>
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
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Badge text={`Time: ${c.time}`} />
                <Badge text={`Space: ${c.space}`} bg="#f1f2fa" color={COLORS.ink} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Badge text="Try the interactive dry-run yourself on LeetCodeLearn!" style={{ fontSize: 26, padding: '14px 32px' }} />
      </div>
    </AbsoluteFill>
  );
};

const SCENE_MAP: Record<string, React.FC<{ step: number }>> = {
  hook: HookScene,
  problem: ProblemScene,
  brute: BruteForceScene,
  'why-slow': WhySlowScene,
  better: BetterRecursiveScene,
  optimal: OptimalLoopScene,
  recap: RecapScene,
};

export const AddTwoNumbersVideo: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
    {manifest.segments.map((seg) => {
      const SceneComp = SCENE_MAP[seg.scene];
      return (
        <Sequence key={seg.id} from={seg.from} durationInFrames={seg.durationInFrames}>
          <Audio src={staticFile(seg.file)} />
          <SceneComp step={seg.step} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
