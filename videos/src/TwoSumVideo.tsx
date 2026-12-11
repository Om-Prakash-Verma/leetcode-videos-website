import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';
import manifest from './twoSumManifest.json';
import {
  ArrayTile,
  Badge,
  ClayCard,
  ClaySubtitle,
  CodeCard,
  COLORS,
  HashMapCard,
  RangeBracket,
} from './components/ClayPrimitives';

type Segment = (typeof manifest.segments)[number];

const BRUTE_CODE = [
  'def twoSum(nums, target):',
  '    n = len(nums)',
  '    for i in range(n):',
  '        for j in range(i + 1, n):',
  '            if nums[i] + nums[j] == target:',
  '                return [i, j]',
  '    return []',
];

const OPTIMAL_CODE = [
  'def twoSum(nums, target):',
  '    seen = {}',
  '    for i, num in enumerate(nums):',
  '        comp = target - num',
  '        if comp in seen:',
  '            return [seen[comp], i]',
  '        seen[num] = i',
  '    return []',
];

const SECTION_META: Record<string, { label: string; tag: string }> = {
  hook: { label: '1. The Interview Trap', tag: 'Intro' },
  problem: { label: '2. Problem Breakdown', tag: 'Understand First' },
  'edge-cases': { label: '3. Sneaky Edge Cases', tag: 'Watch Out' },
  brute: { label: '4. Brute Force & Limits', tag: 'O(n²) Time' },
  better: { label: '5. Sort + Two Pointers', tag: 'O(n log n) Time' },
  optimal: { label: '6. Optimal Hash Map', tag: 'O(n) Time' },
  'code-deep-dive': { label: '7. Tricky Lines Deep Dive', tag: 'Code Mastery' },
  'verify-edges': { label: '8. Stress-Testing Edge Cases', tag: 'Verification' },
  recap: { label: '9. Interview Tip & Recap', tag: 'Summary' },
};

const TopHeader: React.FC<{ scene: string }> = ({ scene }) => {
  const meta = SECTION_META[scene] ?? { label: 'Two Sum', tag: 'DryRun DSA' };
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        marginBottom: 24,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Badge text="LeetCode #1 • Two Sum" bg={COLORS.indigo} color="#ffffff" />
        <Badge text={meta.label} bg="#ffffff" color={COLORS.ink} />
      </div>
      <Badge text={meta.tag} bg={COLORS.indigoSoft} color={COLORS.indigo} />
    </div>
  );
};

const HookScene: React.FC<{ step: number }> = ({ step }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, flex: 1, justifyContent: 'center' }}>
      <ClayCard float style={{ textAlign: 'center', padding: '44px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 18 }}>
          <Badge text="Easy • Most Asked Interview Question" bg={COLORS.mintSoft} color={COLORS.mint} />
          <Badge text="DryRun DSA" bg={COLORS.indigoSoft} color={COLORS.indigo} />
        </div>
        <h1 style={{ fontSize: 72, fontWeight: 900, color: COLORS.ink, margin: '8px 0 14px', letterSpacing: -1.5 }}>
          Two Sum — Master the Thinking
        </h1>
        <p style={{ fontSize: 30, color: COLORS.muted, margin: 0, fontWeight: 600 }}>
          Stop memorizing Hash Maps. Learn why every step exists.
        </p>
      </ClayCard>

      {step >= 1 && step <= 2 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <ClayCard style={{ background: 'linear-gradient(165deg, #fff5f5 0%, #ffe4e6 100%)' }}>
            <Badge text="✗ Memorized Answer" bg="#ffffff" color={COLORS.rose} />
            <h3 style={{ fontSize: 32, color: COLORS.ink, margin: '18px 0 10px' }}>
              Breaks on One Constraint Tweak
            </h3>
            <p style={{ fontSize: 24, color: COLORS.muted, margin: 0, lineHeight: 1.45 }}>
              {step === 2
                ? '“What if the array is already sorted and you get O(1) space?”'
                : 'Blurting out a Hash Map without knowing why leaves you stuck on follow-ups.'}
            </p>
          </ClayCard>
          <ClayCard style={{ background: 'linear-gradient(165deg, #f0fdf6 0%, #dafbe8 100%)' }}>
            <Badge text="✓ First-Principles Thinking" bg="#ffffff" color={COLORS.mint} />
            <h3 style={{ fontSize: 32, color: COLORS.ink, margin: '18px 0 10px' }}>
              Adapts to Any Follow-Up
            </h3>
            <p style={{ fontSize: 24, color: COLORS.muted, margin: 0, lineHeight: 1.45 }}>
              We build from Brute Force → Two Pointers → Hash Map step by step.
            </p>
          </ClayCard>
        </div>
      )}

      {step >= 3 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          <ClayCard>
            <Badge text="1. Brute Force" bg={COLORS.roseSoft} color={COLORS.rose} />
            <h3 style={{ fontSize: 30, color: COLORS.ink, margin: '16px 0 8px' }}>Try Every Pair</h3>
            <p style={{ fontSize: 22, color: COLORS.muted, margin: 0 }}>O(n²) time • O(1) space</p>
          </ClayCard>
          <ClayCard delay={4}>
            <Badge text="2. Better" bg={COLORS.amberSoft} color={COLORS.amber} />
            <h3 style={{ fontSize: 30, color: COLORS.ink, margin: '16px 0 8px' }}>Sort + Two Pointers</h3>
            <p style={{ fontSize: 22, color: COLORS.muted, margin: 0 }}>O(n log n) time • O(n) space</p>
          </ClayCard>
          <ClayCard delay={8} style={{ border: `3px solid ${COLORS.mintBright}` }}>
            <Badge text="3. Optimal ★" bg={COLORS.mintSoft} color={COLORS.mint} />
            <h3 style={{ fontSize: 30, color: COLORS.ink, margin: '16px 0 8px' }}>Hash Map Notebook</h3>
            <p style={{ fontSize: 22, color: COLORS.mint, fontWeight: 800, margin: 0 }}>
              O(n) time • Single Pass!
            </p>
          </ClayCard>
        </div>
      )}
    </div>
  );
};

const ProblemScene: React.FC<{ step: number }> = ({ step }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1, justifyContent: 'center' }}>
      {step <= 2 && (
        <ClayCard>
          <Badge text="Plain-English Translation" />
          <h2 style={{ fontSize: 42, color: COLORS.ink, margin: '18px 0 14px', fontWeight: 900 }}>
            Find two positions whose numbers add up to target.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 18 }}>
            <div style={{ background: '#f5f4fc', padding: 22, borderRadius: 22 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.indigo }}>GIVEN</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.ink, marginTop: 6 }}>
                List nums[] + integer target
              </div>
            </div>
            <div style={{ background: '#f0fdf6', padding: 22, borderRadius: 22 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.mint }}>RETURN</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.ink, marginTop: 6 }}>
                [pos1, pos2] (positions, not values!)
              </div>
            </div>
          </div>
          {step >= 2 && (
            <div style={{ display: 'flex', gap: 16, marginTop: 22, flexWrap: 'wrap' }}>
              <Badge text="Rule 1: Cannot reuse the same index twice" bg={COLORS.amberSoft} color={COLORS.amber} />
              <Badge text="Rule 2: Exactly one valid answer exists" bg={COLORS.mintSoft} color={COLORS.mint} />
            </div>
          )}
        </ClayCard>
      )}

      {step >= 3 && step <= 5 && (
        <ClayCard>
          <Badge text="Constraints Unpacked (Secret Hints)" bg={COLORS.amberSoft} color={COLORS.amber} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 22 }}>
            <div style={{ background: step >= 4 ? COLORS.roseSoft : '#f5f4fc', padding: 26, borderRadius: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.rose }}>2 ≤ nums.length ≤ 10,000</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.ink, marginTop: 10 }}>
                O(n²) = ~50M checks → Time Limit Exceeded!
              </div>
              <div style={{ fontSize: 22, color: COLORS.muted, marginTop: 8 }}>
                We need O(n log n) or O(n).
              </div>
            </div>
            <div style={{ background: step >= 5 ? COLORS.indigoSoft : '#f5f4fc', padding: 26, borderRadius: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.indigo }}>-10⁹ ≤ nums[i], target ≤ 10⁹</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.ink, marginTop: 10 }}>
                Negatives, Zeros & Unsorted!
              </div>
              <div style={{ fontSize: 22, color: COLORS.muted, marginTop: 8 }}>
                Never assume positive numbers or sorted order.
              </div>
            </div>
          </div>
        </ClayCard>
      )}

      {step === 6 && (
        <ClayCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <Badge text="Example 1 (Hand Trace)" bg={COLORS.mintSoft} color={COLORS.mint} />
            <Badge text="target = 9" bg={COLORS.indigo} color="#ffffff" />
          </div>
          <div style={{ display: 'flex', gap: 26, justifyContent: 'center', margin: '18px 0' }}>
            {[2, 7, 11, 15].map((v, idx) => (
              <ArrayTile
                key={idx}
                value={v}
                index={idx}
                variant={idx === 0 || idx === 1 ? 'match' : 'default'}
                pointer={idx === 0 ? 'pos 0' : idx === 1 ? 'pos 1' : undefined}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Badge text="2 + 7 = 9  →  Return [0, 1]" bg={COLORS.mintSoft} color={COLORS.mint} style={{ fontSize: 28 }} />
          </div>
        </ClayCard>
      )}

      {step === 7 && (
        <ClayCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <Badge text="Example 2 (Watch the Trap!)" bg={COLORS.amberSoft} color={COLORS.amber} />
            <Badge text="target = 6" bg={COLORS.indigo} color="#ffffff" />
          </div>
          <div style={{ display: 'flex', gap: 28, justifyContent: 'center', margin: '18px 0' }}>
            {[3, 2, 4].map((v, idx) => (
              <ArrayTile
                key={idx}
                value={v}
                index={idx}
                variant={idx === 1 || idx === 2 ? 'match' : 'default'}
                subLabel={idx === 0 ? '✗ reuse' : undefined}
                pointer={idx === 1 ? 'pos 1' : idx === 2 ? 'pos 2' : undefined}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 16, display: 'flex', justifyContent: 'center', gap: 16 }}>
            <Badge text="Cannot reuse 3 at pos 0!" bg={COLORS.roseSoft} color={COLORS.rose} />
            <Badge text="2 + 4 = 6  →  Return [1, 2]" bg={COLORS.mintSoft} color={COLORS.mint} />
          </div>
        </ClayCard>
      )}
    </div>
  );
};

const EDGE_CASES = [
  { title: '1. Duplicates', nums: [3, 3], target: 6, ans: '[0, 1]', note: 'Must not collide on same key' },
  { title: '2. Negatives', nums: [-3, 4, 3, 90], target: 0, ans: '[0, 2]', note: '-3 + 3 = 0' },
  { title: '3. Zeros', nums: [0, 4, 3, 0], target: 0, ans: '[0, 3]', note: 'Two separate zeros' },
  { title: '4. Min Size (n=2)', nums: [5, 5], target: 10, ans: '[0, 1]', note: 'Smallest valid input' },
];

const EdgeCasesScene: React.FC<{ step: number }> = ({ step }) => {
  const activeIdx = step >= 1 ? step - 1 : -1;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1, justifyContent: 'center' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
        {EDGE_CASES.map((ec, idx) => {
          const isActive = idx === activeIdx;
          return (
            <ClayCard
              key={ec.title}
              style={{
                padding: '24px 28px',
                border: isActive ? `3px solid ${COLORS.indigo}` : '2px solid rgba(255,255,255,0.9)',
                background: isActive
                  ? 'linear-gradient(165deg, #ffffff 0%, #eae7ff 100%)'
                  : 'linear-gradient(165deg, #ffffff 0%, #f8f7fe 100%)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Badge text={ec.title} bg={isActive ? COLORS.indigo : COLORS.indigoSoft} color={isActive ? '#ffffff' : COLORS.indigo} />
                <Badge text={`target = ${ec.target}`} bg={COLORS.amberSoft} color={COLORS.amber} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, fontFamily: 'monospace', color: COLORS.ink, marginTop: 14 }}>
                nums = [{ec.nums.join(', ')}] → {ec.ans}
              </div>
              <div style={{ fontSize: 21, color: COLORS.muted, marginTop: 6 }}>{ec.note}</div>
            </ClayCard>
          );
        })}
      </div>

      {activeIdx >= 0 && (
        <ClayCard style={{ padding: '20px 28px', display: 'flex', justifyContent: 'center', gap: 24, alignItems: 'center' }}>
          {EDGE_CASES[activeIdx].nums.map((v, idx) => (
            <ArrayTile
              key={idx}
              value={v}
              index={idx}
              variant={
                EDGE_CASES[activeIdx].ans.includes(String(idx)) ? 'match' : 'default'
              }
            />
          ))}
        </ClayCard>
      )}
    </div>
  );
};

const BruteScene: React.FC<{ step: number }> = ({ step }) => {
  // steps: 0=intro, 1=(i=0), 2=(i=0,j=1 -> 5), 3=(i=0,j=2 -> 7), 4=(i=1,j=2), 5=match!, 6-8=limits
  const iPos = step >= 4 && step <= 5 ? 1 : step >= 1 && step <= 3 ? 0 : -1;
  const jPos = step === 2 ? 1 : step === 3 || step === 4 || step === 5 ? 2 : -1;
  const isMatch = step === 5;

  const activeLine =
    step === 1 ? 3 : step === 2 || step === 3 ? 5 : step === 4 ? 4 : step === 5 ? 6 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1, justifyContent: 'center' }}>
      {step <= 5 ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 28, alignItems: 'center' }}>
          <ClayCard>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18 }}>
              <Badge text="Dry Run: Try Every Pair" />
              <Badge text="target = 6" bg={COLORS.indigo} color="#ffffff" />
            </div>
            <div style={{ display: 'flex', gap: 24, justifyContent: 'center', margin: '18px 0' }}>
              {[3, 2, 4].map((v, idx) => {
                const isI = idx === iPos;
                const isJ = idx === jPos;
                const variant = isMatch && (isI || isJ) ? 'match' : isI ? 'primary' : isJ ? 'secondary' : 'default';
                const pointer = isI ? 'i' : isJ ? 'j' : undefined;
                return <ArrayTile key={idx} value={v} index={idx} variant={variant} pointer={pointer} />;
              })}
            </div>
            <div style={{ textAlign: 'center', marginTop: 14 }}>
              {step === 2 && <Badge text="3 + 2 = 5 ≠ 6 ✗" bg={COLORS.roseSoft} color={COLORS.rose} style={{ fontSize: 26 }} />}
              {step === 3 && <Badge text="3 + 4 = 7 ≠ 6 ✗" bg={COLORS.roseSoft} color={COLORS.rose} style={{ fontSize: 26 }} />}
              {step === 5 && <Badge text="2 + 4 = 6 ✓  Return [1, 2]" bg={COLORS.mintSoft} color={COLORS.mint} style={{ fontSize: 26 }} />}
            </div>
          </ClayCard>

          <CodeCard title="brute_force.py" lines={BRUTE_CODE} activeLine={activeLine} />
        </div>
      ) : (
        <ClayCard>
          <Badge text="Approach Limits: Brute Force" bg={COLORS.roseSoft} color={COLORS.rose} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 22 }}>
            <div style={{ background: COLORS.mintSoft, padding: 28, borderRadius: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.mint }}>MEMORY</div>
              <div style={{ fontSize: 40, fontWeight: 900, color: COLORS.ink, marginTop: 8 }}>O(1) Space ✓</div>
              <p style={{ fontSize: 23, color: COLORS.muted, margin: '8px 0 0' }}>Only two pointer variables.</p>
            </div>
            <div style={{ background: COLORS.roseSoft, padding: 28, borderRadius: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.rose }}>SPEED</div>
              <div style={{ fontSize: 40, fontWeight: 900, color: COLORS.ink, marginTop: 8 }}>O(n²) Time ✗</div>
              <p style={{ fontSize: 23, color: COLORS.muted, margin: '8px 0 0' }}>
                {step >= 8 ? '10,000 items → ~50M checks → TLE!' : 'Nested loops re-scan the same numbers.'}
              </p>
            </div>
          </div>
        </ClayCard>
      )}
    </div>
  );
};

const BetterScene: React.FC<{ step: number }> = ({ step }) => {
  const sortedPairs = [
    { val: 2, orig: 1 },
    { val: 3, orig: 0 },
    { val: 4, orig: 2 },
  ];
  const rawPairs = [
    { val: 3, orig: 0 },
    { val: 2, orig: 1 },
    { val: 4, orig: 2 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1, justifyContent: 'center' }}>
      {step <= 1 && (
        <ClayCard style={{ textAlign: 'center', padding: '44px' }}>
          <Badge text="Bridge Question" bg={COLORS.amberSoft} color={COLORS.amber} />
          <h2 style={{ fontSize: 44, color: COLORS.ink, margin: '18px 0 12px', fontWeight: 900 }}>
            What if the numbers were sorted?
          </h2>
          {step === 1 && (
            <Badge
              text="⚠ Sorting directly destroys original indices! Save (value, pos) pairs first."
              bg={COLORS.roseSoft}
              color={COLORS.rose}
              style={{ fontSize: 24, marginTop: 12 }}
            />
          )}
        </ClayCard>
      )}

      {step >= 2 && step <= 7 && (
        <ClayCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <Badge
              text={step === 2 ? 'Step 1: Pair Each Value with Original Pos' : 'Step 2: Sorted Pairs + Two Pointers'}
              bg={COLORS.indigoSoft}
              color={COLORS.indigo}
            />
            <Badge text="target = 6" bg={COLORS.indigo} color="#ffffff" />
          </div>

          <div style={{ display: 'flex', gap: 28, justifyContent: 'center', margin: '18px 0' }}>
            {(step === 2 ? rawPairs : sortedPairs).map((p, idx) => {
              const isLeft = step >= 4 && idx === 0;
              const isRight = step >= 4 && idx === 2;
              const variant =
                step >= 4 && (isLeft || isRight) ? 'match' : step >= 3 ? 'primary' : 'default';
              return (
                <ArrayTile
                  key={idx}
                  value={p.val}
                  index={idx}
                  subLabel={`orig pos ${p.orig}`}
                  variant={variant}
                  pointer={isLeft ? 'left' : isRight ? 'right' : undefined}
                />
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
            {step >= 4 && <RangeBracket label="Window" low={0} high={2} />}
            {step === 4 && <Badge text="2 + 4 = 6 ✓" bg={COLORS.mintSoft} color={COLORS.mint} />}
            {step === 5 && <Badge text="sum < target → left += 1 (bigger)" bg={COLORS.indigoSoft} color={COLORS.indigo} />}
            {step === 6 && <Badge text="sum > target → right -= 1 (smaller)" bg={COLORS.amberSoft} color={COLORS.amber} />}
            {step === 7 && <Badge text="Return original positions: [1, 2]" bg={COLORS.mintSoft} color={COLORS.mint} />}
          </div>
        </ClayCard>
      )}

      {step >= 8 && (
        <ClayCard>
          <Badge text="Approach Limits: Sort + Two Pointers" bg={COLORS.amberSoft} color={COLORS.amber} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 22 }}>
            <div style={{ background: COLORS.mintSoft, padding: 28, borderRadius: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.mint }}>IMPROVED SPEED</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: COLORS.ink, marginTop: 8 }}>O(n log n) Time ✓</div>
              <p style={{ fontSize: 23, color: COLORS.muted, margin: '8px 0 0' }}>Passes 10,000 items easily.</p>
            </div>
            <div style={{ background: COLORS.amberSoft, padding: 28, borderRadius: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.amber }}>REMAINING BOTTLENECK</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: COLORS.ink, marginTop: 8 }}>Sort Cost + O(n) Space</div>
              <p style={{ fontSize: 23, color: COLORS.muted, margin: '8px 0 0' }}>Can we reach O(n) with zero sorting?</p>
            </div>
          </div>
        </ClayCard>
      )}
    </div>
  );
};

const OptimalScene: React.FC<{ step: number }> = ({ step }) => {
  // steps: 0=flip question, 1=notebook analogy, 2=init seen={}, 3=i=0 comp=7, 4=miss 7, 5=save 2->0
  // 6=i=1 comp=2, 7=hit 2!, 8=return [0,1], 9=O(n) summary
  const entries = step >= 5 ? [{ key: 2, value: 0 }] : [];
  const hashStatus: 'idle' | 'insert' | 'hit' | 'miss' =
    step === 4 ? 'miss' : step === 5 ? 'insert' : step === 7 || step === 8 ? 'hit' : 'idle';
  const activePos = step >= 3 && step <= 5 ? 0 : step >= 6 && step <= 8 ? 1 : -1;

  const activeLine =
    step === 2 ? 2 : step === 3 || step === 6 ? 4 : step === 4 || step === 7 ? 5 : step === 5 ? 7 : step === 8 ? 6 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22, flex: 1, justifyContent: 'center' }}>
      {step <= 1 ? (
        <ClayCard style={{ textAlign: 'center', padding: '44px' }}>
          <Badge text="The Optimal Insight" bg={COLORS.mintSoft} color={COLORS.mint} />
          <h2 style={{ fontSize: 44, color: COLORS.ink, margin: '18px 0 14px', fontWeight: 900 }}>
            {step === 0 ? '“What exact partner do I need right now?”' : 'Hash Map = Quick Notebook (O(1) Lookup)'}
          </h2>
          <p style={{ fontSize: 26, color: COLORS.muted, margin: 0 }}>
            complement = target - num
          </p>
        </ClayCard>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 26, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <ClayCard style={{ padding: '24px 28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <Badge text="nums (Single Pass)" />
                <Badge text="target = 9" bg={COLORS.indigo} color="#ffffff" />
              </div>
              <div style={{ display: 'flex', gap: 18, justifyContent: 'center', margin: '10px 0' }}>
                {[2, 7, 11, 15].map((v, idx) => {
                  const isMatch = (step === 7 || step === 8) && (idx === 0 || idx === 1);
                  const variant = isMatch ? 'match' : idx === activePos ? 'primary' : 'default';
                  return (
                    <ArrayTile
                      key={idx}
                      value={v}
                      index={idx}
                      variant={variant}
                      pointer={idx === activePos ? 'i' : undefined}
                    />
                  );
                })}
              </div>
              <div style={{ textAlign: 'center', marginTop: 10 }}>
                {step >= 3 && step <= 5 && (
                  <Badge text="comp = 9 - 2 = 7" bg={COLORS.indigoSoft} color={COLORS.indigo} />
                )}
                {step >= 6 && step <= 8 && (
                  <Badge text="comp = 9 - 7 = 2  →  Return [0, 1]!" bg={COLORS.mintSoft} color={COLORS.mint} />
                )}
                {step === 9 && (
                  <Badge text="O(n) Time • O(n) Space ★" bg={COLORS.mintSoft} color={COLORS.mint} />
                )}
              </div>
            </ClayCard>

            <HashMapCard
              title="seen (Hash Map Notebook)"
              entries={entries}
              highlightKey={step === 5 || step === 7 || step === 8 ? 2 : undefined}
              status={hashStatus}
            />
          </div>

          <CodeCard title="two_sum_optimal.py" lines={OPTIMAL_CODE} activeLine={activeLine} />
        </div>
      )}
    </div>
  );
};

const CodeDeepDiveScene: React.FC<{ step: number }> = ({ step }) => {
  const activeLine = step === 1 ? 4 : step === 2 || step === 3 ? 5 : step === 4 ? 6 : 0;
  const cards = [
    {
      step: 1,
      title: 'Line 4: comp = target - num',
      body: 'Always subtract num from target. Doing num - target flips the sign and breaks negative numbers!',
    },
    {
      step: 2,
      title: 'Line 5: Check seen BEFORE saving',
      body: 'Look up the complement first, then write the current number into seen.',
    },
    {
      step: 3,
      title: 'Why Order Matters (target = 6, num = 3)',
      body: 'If you saved 3 before checking, 3 would find itself at the same index and violate Rule 1!',
    },
    {
      step: 4,
      title: 'Line 6: Return [seen[comp], i]',
      body: 'seen[comp] was visited earlier, so returning [seen[comp], i] keeps the smaller index first.',
    },
  ];

  const current = cards.find((c) => c.step === step) ?? cards[0];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, flex: 1, alignItems: 'center' }}>
      <CodeCard title="two_sum_optimal.py" lines={OPTIMAL_CODE} activeLine={activeLine} />
      <ClayCard style={{ padding: '36px' }}>
        <Badge text="Beginner Trap Alert" bg={COLORS.amberSoft} color={COLORS.amber} />
        <h2 style={{ fontSize: 38, color: COLORS.ink, margin: '18px 0 14px', fontWeight: 900 }}>
          {step === 0 ? '3 Lines Beginners Get Wrong' : current.title}
        </h2>
        <p style={{ fontSize: 26, color: COLORS.muted, lineHeight: 1.5, margin: 0 }}>
          {step === 0
            ? 'Let us inspect the exact lines that prevent subtle bugs and self-matching.'
            : current.body}
        </p>
      </ClayCard>
    </div>
  );
};

const VerifyEdgesScene: React.FC<{ step: number }> = ({ step }) => {
  const cases = [
    { label: 'Duplicates: [3, 3], target = 6', nums: [3, 3], entries: [{ key: 3, value: 0 }], hit: 3, ans: '[0, 1]' },
    { label: 'Negatives: [-3, 4, 3, 90], target = 0', nums: [-3, 4, 3, 90], entries: [{ key: -3, value: 0 }, { key: 4, value: 1 }], hit: -3, ans: '[0, 2]' },
    { label: 'Zeros: [0, 4, 3, 0], target = 0', nums: [0, 4, 3, 0], entries: [{ key: 0, value: 0 }, { key: 4, value: 1 }, { key: 3, value: 2 }], hit: 0, ans: '[0, 3]' },
  ];
  const active = cases[Math.min(Math.max(0, step - 1), cases.length - 1)];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1, justifyContent: 'center' }}>
      {step === 0 ? (
        <ClayCard style={{ textAlign: 'center', padding: '44px' }}>
          <Badge text="Stress-Test Time" bg={COLORS.mintSoft} color={COLORS.mint} />
          <h2 style={{ fontSize: 44, color: COLORS.ink, margin: '18px 0 0', fontWeight: 900 }}>
            Does Our Hash Map Survive Every Sneaky Edge Case?
          </h2>
        </ClayCard>
      ) : (
        <>
          <ClayCard>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <Badge text={active.label} />
              <Badge text={`✓ Returns ${active.ans}`} bg={COLORS.mintSoft} color={COLORS.mint} />
            </div>
            <div style={{ display: 'flex', gap: 22, justifyContent: 'center' }}>
              {active.nums.map((v, idx) => (
                <ArrayTile
                  key={idx}
                  value={v}
                  index={idx}
                  variant={active.ans.includes(String(idx)) ? 'match' : 'default'}
                />
              ))}
            </div>
          </ClayCard>
          <HashMapCard title="seen (Hash Map)" entries={active.entries} highlightKey={active.hit} status="hit" />
          {step === 4 && (
            <div style={{ textAlign: 'center' }}>
              <Badge text="All Edge Cases Pass in One Clean Pass ★" bg={COLORS.mint} color="#ffffff" style={{ fontSize: 26 }} />
            </div>
          )}
        </>
      )}
    </div>
  );
};

const RecapScene: React.FC<{ step: number }> = ({ step }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1, justifyContent: 'center' }}>
      <ClayCard style={{ background: 'linear-gradient(165deg, #fffbeb 0%, #fff0cc 100%)', padding: '26px 32px' }}>
        <Badge text="#1 Interview Trap" bg="#ffffff" color={COLORS.amber} />
        <h3 style={{ fontSize: 32, color: COLORS.ink, margin: '12px 0 0', fontWeight: 900 }}>
          If the input array is ALREADY sorted → use Two Pointers for O(1) space!
        </h3>
      </ClayCard>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22 }}>
        <ClayCard style={{ opacity: step >= 2 || step === 0 ? 1 : 0.65 }}>
          <Badge text="Brute Force" bg={COLORS.roseSoft} color={COLORS.rose} />
          <div style={{ fontSize: 28, fontWeight: 900, color: COLORS.ink, marginTop: 14 }}>O(n²) Time</div>
          <div style={{ fontSize: 22, color: COLORS.muted, marginTop: 4 }}>O(1) Space</div>
          <p style={{ fontSize: 20, color: COLORS.muted, marginTop: 10 }}>Good starting point, TLE on 10,000 items.</p>
        </ClayCard>

        <ClayCard style={{ opacity: step >= 3 || step === 0 ? 1 : 0.65 }}>
          <Badge text="Sort + Two Pointers" bg={COLORS.amberSoft} color={COLORS.amber} />
          <div style={{ fontSize: 28, fontWeight: 900, color: COLORS.ink, marginTop: 14 }}>O(n log n) Time</div>
          <div style={{ fontSize: 22, color: COLORS.muted, marginTop: 4 }}>O(n) Space</div>
          <p style={{ fontSize: 20, color: COLORS.muted, marginTop: 10 }}>Great when input is already sorted.</p>
        </ClayCard>

        <ClayCard style={{ border: `3px solid ${COLORS.mintBright}`, opacity: step >= 4 || step === 0 ? 1 : 0.75 }}>
          <Badge text="Hash Map ★ Best Choice" bg={COLORS.mintSoft} color={COLORS.mint} />
          <div style={{ fontSize: 28, fontWeight: 900, color: COLORS.mint, marginTop: 14 }}>O(n) Time</div>
          <div style={{ fontSize: 22, color: COLORS.ink, marginTop: 4 }}>O(n) Space</div>
          <p style={{ fontSize: 20, color: COLORS.muted, marginTop: 10 }}>Single pass! Gold-standard solution.</p>
        </ClayCard>
      </div>

      {step === 4 && (
        <div style={{ textAlign: 'center' }}>
          <Badge
            text="Try the interactive dry-run yourself on DryRun DSA!"
            bg={COLORS.indigo}
            color="#ffffff"
            style={{ fontSize: 26, padding: '12px 28px' }}
          />
        </div>
      )}
    </div>
  );
};

const SceneRouter: React.FC<{ scene: string; step: number }> = ({ scene, step }) => {
  switch (scene) {
    case 'hook':
      return <HookScene step={step} />;
    case 'problem':
      return <ProblemScene step={step} />;
    case 'edge-cases':
      return <EdgeCasesScene step={step} />;
    case 'brute':
      return <BruteScene step={step} />;
    case 'better':
      return <BetterScene step={step} />;
    case 'optimal':
      return <OptimalScene step={step} />;
    case 'code-deep-dive':
      return <CodeDeepDiveScene step={step} />;
    case 'verify-edges':
      return <VerifyEdgesScene step={step} />;
    case 'recap':
      return <RecapScene step={step} />;
    default:
      return <HookScene step={step} />;
  }
};

export const TwoSumVideo: React.FC = () => {
  const segments: Segment[] = manifest.segments;

  return (
    <AbsoluteFill style={{ background: COLORS.bg, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {segments.map((seg) => (
        <Sequence key={seg.id} from={seg.from} durationInFrames={seg.durationInFrames}>
          <Audio src={staticFile(seg.file)} />
          <AbsoluteFill style={{ padding: '56px 72px 150px', display: 'flex', flexDirection: 'column' }}>
            <TopHeader scene={seg.scene} />
            <SceneRouter scene={seg.scene} step={seg.step} />
          </AbsoluteFill>
          <ClaySubtitle text={seg.text} durationSec={seg.durationSec} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
