export type VisualKind = 'array' | 'number-split' | 'string-window' | 'lists';

export interface DryRunPreset {
  label: string;
  primary: string;
  secondary?: string;
}

export interface DryRunExpression {
  label: string;
  formula: string;
  outcome: string;
  ok?: boolean;
}

export interface DryRunStep {
  kind: VisualKind;
  note: string;
  activeLine?: number;
  status?: 'info' | 'match' | 'warn';
  expression?: DryRunExpression;
  vars: Record<string, string | number>;
  // array / string-window
  items?: (string | number)[];
  pointers?: Record<number, string[]>;
  windowRange?: [number, number];
  foundIndices?: number[];
  mapEntries?: Array<{ key: string; val: string | number; highlight?: boolean }>;
  // number-split
  xVal?: number;
  revVal?: number;
  poppedDigit?: number;
  // lists
  lists?: number[][];
  merged?: number[];
  pairIndices?: [number, number];
}

export interface ProblemTraceConfig {
  modes: Array<{ id: string; label: string }>;
  primaryLabel: string;
  secondaryLabel?: string;
  presets: DryRunPreset[];
  build: (primary: string, secondary: string, mode: string) => DryRunStep[];
}

function parseNums(raw: string, fallback: number[]): number[] {
  const nums = raw
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n))
    .slice(0, 12);
  return nums.length >= 2 ? nums : fallback;
}

function buildTwoSum(rawNums: string, rawTarget: string, mode: string): DryRunStep[] {
  const nums = parseNums(rawNums, [2, 7, 11, 15]);
  const target = Number.isFinite(Number(rawTarget)) ? Number(rawTarget) : 9;
  const frames: DryRunStep[] = [];

  if (mode === 'brute-force') {
    frames.push({
      kind: 'array',
      items: nums,
      vars: { target, n: nums.length },
      activeLine: 2,
      note: `Initialize brute-force scan over ${nums.length} elements for target ${target}.`,
    });

    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        const sum = nums[i] + nums[j];
        const isMatch = sum === target;
        frames.push({
          kind: 'array',
          items: nums,
          pointers: { [i]: ['i'], [j]: ['j'] },
          foundIndices: isMatch ? [i, j] : undefined,
          activeLine: isMatch ? 6 : 5,
          status: isMatch ? 'match' : 'info',
          expression: {
            label: 'Pair Sum Check',
            formula: `${nums[i]} + ${nums[j]} = ${sum}`,
            outcome: isMatch ? `== ${target} ✓` : `!= ${target}`,
            ok: isMatch,
          },
          vars: { i, j, 'nums[i]': nums[i], 'nums[j]': nums[j], sum, target },
          note: isMatch
            ? `Found it! nums[${i}] (${nums[i]}) + nums[${j}] (${nums[j]}) equals ${target}. Return [${i}, ${j}].`
            : `Try pairing ${nums[i]} (at i=${i}) + ${nums[j]} (at j=${j}) = ${sum}. Not ${target}, so move j forward.`,
        });
        if (isMatch) return frames;
      }
    }
    frames.push({
      kind: 'array',
      items: nums,
      activeLine: 7,
      status: 'warn',
      vars: { target },
      note: 'No pair sums to target. Return [].',
    });
    return frames;
  }

  const seen: Record<number, number> = {};
  const toEntries = (highlightKey?: number) =>
    Object.entries(seen).map(([k, v]) => ({
      key: k,
      val: v,
      highlight: Number(k) === highlightKey,
    }));

  frames.push({
    kind: 'array',
    items: nums,
    mapEntries: [],
    activeLine: 2,
    vars: { target, seen: '{}' },
    note: `Initialize empty hash map seen = {} to store value → index.`,
  });

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const comp = target - num;
    if (comp in seen) {
      frames.push({
        kind: 'array',
        items: nums,
        pointers: { [seen[comp]]: ['seen'], [i]: ['i'] },
        foundIndices: [seen[comp], i],
        mapEntries: toEntries(comp),
        activeLine: 6,
        status: 'match',
        expression: {
          label: 'Complement Lookup',
          formula: `${target} - ${num} = ${comp}`,
          outcome: `In seen[${comp}] = ${seen[comp]} ✓`,
          ok: true,
        },
        vars: { i, num, comp, 'seen[comp]': seen[comp], target },
        note: `At i=${i} (${num}), we need ${comp}. It's already in seen at index ${seen[comp]}! Return [${seen[comp]}, ${i}].`,
      });
      return frames;
    }

    frames.push({
      kind: 'array',
      items: nums,
      pointers: { [i]: ['i'] },
      mapEntries: toEntries(),
      activeLine: 4,
      expression: {
        label: 'Complement Lookup',
        formula: `${target} - ${num} = ${comp}`,
        outcome: `Not in seen → store ${num}:${i}`,
        ok: false,
      },
      vars: { i, num, comp, target },
      note: `At i=${i} (${num}), we need ${comp}, which isn't in seen yet. Save ${num} → ${i} and continue.`,
    });
    seen[num] = i;
  }

  frames.push({
    kind: 'array',
    items: nums,
    mapEntries: toEntries(),
    activeLine: 8,
    status: 'warn',
    vars: { target },
    note: 'Scan complete — no valid pair found.',
  });
  return frames;
}

function buildPalindrome(rawX: string): DryRunStep[] {
  const xStart = Number.isFinite(Number(rawX)) ? Math.trunc(Number(rawX)) : 121;
  const frames: DryRunStep[] = [];

  if (xStart < 0 || (xStart % 10 === 0 && xStart !== 0)) {
    frames.push({
      kind: 'number-split',
      xVal: xStart,
      revVal: 0,
      activeLine: 3,
      status: 'warn',
      vars: { x: xStart, rev: 0 },
      note:
        xStart < 0
          ? `${xStart} < 0, so it cannot be a palindrome. Return False.`
          : `${xStart} ends in 0 (and != 0), so it cannot be a palindrome. Return False.`,
    });
    return frames;
  }

  let x = xStart;
  let rev = 0;
  frames.push({
    kind: 'number-split',
    xVal: x,
    revVal: rev,
    activeLine: 4,
    vars: { x, rev },
    note: `Start with x = ${x}, rev = 0. Reverse digits until rev >= x.`,
  });

  while (x > rev) {
    const digit = x % 10;
    rev = rev * 10 + digit;
    x = Math.trunc(x / 10);
    frames.push({
      kind: 'number-split',
      xVal: x,
      revVal: rev,
      poppedDigit: digit,
      activeLine: 6,
      vars: { digit, x, rev },
      note: `Pop last digit ${digit}: rev = ${rev}, remaining x = ${x}.`,
    });
  }

  const ok = x === rev || x === Math.trunc(rev / 10);
  frames.push({
    kind: 'number-split',
    xVal: x,
    revVal: rev,
    activeLine: 8,
    status: ok ? 'match' : 'warn',
    vars: { x, rev, 'rev//10': Math.trunc(rev / 10), result: String(ok) },
    note: ok
      ? `Compare halves: x (${x}) matches ${x === rev ? `rev (${rev})` : `rev // 10 (${Math.trunc(rev / 10)})`}. Return True!`
      : `Compare halves: x (${x}) != rev (${rev}) and != rev // 10 (${Math.trunc(rev / 10)}). Return False.`,
  });
  return frames;
}

function buildSlidingWindow(rawStr: string): DryRunStep[] {
  const s = (rawStr.trim() || 'abcabcbb').slice(0, 14);
  const chars = s.split('');
  const seen: Record<string, number> = {};
  let left = 0;
  let best = 0;
  let bestRange: [number, number] = [0, 0];
  const frames: DryRunStep[] = [
    {
      kind: 'string-window',
      items: chars,
      windowRange: [0, -1],
      mapEntries: [],
      activeLine: 3,
      vars: { left: 0, right: 0, best: 0 },
      note: `Start sliding window on "${s}" with left = 0, best = 0.`,
    },
  ];

  for (let right = 0; right < chars.length; right++) {
    const ch = chars[right];
    const jumped = ch in seen && seen[ch] >= left;
    if (jumped) {
      left = seen[ch] + 1;
    }
    seen[ch] = right;
    const len = right - left + 1;
    const isNewBest = len > best;
    if (isNewBest) {
      best = len;
      bestRange = [left, right];
    }

    frames.push({
      kind: 'string-window',
      items: chars,
      windowRange: [left, right],
      pointers: {
        [left]: left === right ? ['L,R'] : ['L'],
        ...(left !== right ? { [right]: ['R'] } : {}),
      },
      mapEntries: Object.entries(seen).map(([k, v]) => ({
        key: k,
        val: v,
        highlight: k === ch,
      })),
      activeLine: jumped ? 6 : 8,
      status: isNewBest ? 'match' : jumped ? 'warn' : 'info',
      expression: {
        label: 'Active Window',
        formula: `"${s.slice(left, right + 1)}" (len ${len})`,
        outcome: `best = ${best}`,
        ok: isNewBest,
      },
      vars: { left, right, ch, window: s.slice(left, right + 1), len, best },
      note: jumped
        ? `Duplicate '${ch}' inside window! Jump left → ${left}. Window "${s.slice(left, right + 1)}" (len=${len}).`
        : `Add '${ch}' at right=${right}. Window "${s.slice(left, right + 1)}" (len=${len}${isNewBest ? ', new best!' : ''}).`,
    });
  }

  const foundIndices: number[] = [];
  for (let k = bestRange[0]; k <= bestRange[1]; k++) foundIndices.push(k);
  frames.push({
    kind: 'string-window',
    items: chars,
    windowRange: bestRange,
    foundIndices,
    activeLine: 9,
    status: 'match',
    vars: { best, substring: s.slice(bestRange[0], bestRange[1] + 1) },
    note: `Done! Longest unique substring "${s.slice(bestRange[0], bestRange[1] + 1)}" has length ${best}.`,
  });
  return frames;
}

function buildMergeKLists(rawLists: string): DryRunStep[] {
  let lists: number[][] = rawLists
    .split('|')
    .map((part) =>
      part
        .split(',')
        .map((n) => Number(n.trim()))
        .filter((n) => Number.isFinite(n)),
    )
    .filter((arr) => arr.length > 0)
    .slice(0, 6);

  if (lists.length < 2) {
    lists = [
      [1, 4, 5],
      [1, 3, 4],
      [2, 6],
    ];
  }

  const frames: DryRunStep[] = [
    {
      kind: 'lists',
      lists: lists.map((l) => [...l]),
      activeLine: 4,
      vars: { k: lists.length, round: 0 },
      note: `Start with ${lists.length} sorted linked lists. Merge them in pairs.`,
    },
  ];

  let round = 1;
  while (lists.length > 1) {
    const next: number[][] = [];
    for (let i = 0; i < lists.length; i += 2) {
      if (i + 1 >= lists.length) {
        next.push([...lists[i]]);
        frames.push({
          kind: 'lists',
          lists: lists.map((l) => [...l]),
          pairIndices: [i, i],
          merged: [...lists[i]],
          activeLine: 8,
          vars: { round, carry: `[${lists[i].join('→')}]` },
          note: `Round ${round}: list #${i + 1} has no pair, carry [${lists[i].join('→')}] forward.`,
        });
      } else {
        const merged = [...lists[i], ...lists[i + 1]].sort((a, b) => a - b);
        next.push(merged);
        frames.push({
          kind: 'lists',
          lists: lists.map((l) => [...l]),
          pairIndices: [i, i + 1],
          merged,
          activeLine: 9,
          status: 'match',
          vars: { round, pair: `#${i + 1} + #${i + 2}`, mergedLen: merged.length },
          note: `Round ${round}: merge [${lists[i].join('→')}] & [${lists[i + 1].join('→')}] → [${merged.join('→')}].`,
        });
      }
    }
    lists = next;
    round++;
  }

  frames.push({
    kind: 'lists',
    lists: lists.map((l) => [...l]),
    merged: lists[0] ?? [],
    activeLine: 11,
    status: 'match',
    vars: { totalNodes: (lists[0] ?? []).length },
    note: `All lists merged into [${(lists[0] ?? []).join('→')}].`,
  });
  return frames;
}

export const PROBLEM_TRACES: Record<string, ProblemTraceConfig> = {
  'two-sum': {
    modes: [
      { id: 'brute-force', label: 'Brute Force' },
      { id: 'hashmap', label: 'Hash Map' },
    ],
    primaryLabel: 'nums (comma-separated)',
    secondaryLabel: 'target',
    presets: [
      { label: 'Example 1', primary: '2, 7, 11, 15', secondary: '9' },
      { label: 'Middle Pair', primary: '3, 2, 4', secondary: '6' },
      { label: 'Duplicates', primary: '3, 3', secondary: '6' },
    ],
    build: buildTwoSum,
  },
  'palindrome-number': {
    modes: [{ id: 'reverse-half', label: 'Reverse Half' }],
    primaryLabel: 'x (integer)',
    presets: [
      { label: '121 (True)', primary: '121' },
      { label: '1221 (Even)', primary: '1221' },
      { label: '-121 (Neg)', primary: '-121' },
      { label: '10 (Zero-end)', primary: '10' },
    ],
    build: (p) => buildPalindrome(p),
  },
  'longest-substring-without-repeating-characters': {
    modes: [{ id: 'sliding-window', label: 'Sliding Window' }],
    primaryLabel: 's (string)',
    presets: [
      { label: 'abcabcbb', primary: 'abcabcbb' },
      { label: 'pwwkew', primary: 'pwwkew' },
      { label: 'bbbbb', primary: 'bbbbb' },
    ],
    build: (p) => buildSlidingWindow(p),
  },
  'merge-k-sorted-lists': {
    modes: [{ id: 'divide-and-conquer', label: 'Divide & Conquer' }],
    primaryLabel: 'lists (separate lists with |)',
    presets: [
      { label: '3 Lists', primary: '1, 4, 5 | 1, 3, 4 | 2, 6' },
      { label: '4 Lists', primary: '2, 8 | 1, 5 | 3, 7 | 4, 6' },
    ],
    build: (p) => buildMergeKLists(p),
  },
};
