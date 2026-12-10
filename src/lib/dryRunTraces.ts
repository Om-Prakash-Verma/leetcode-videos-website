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
      vars: { target, count: nums.length },
      activeLine: 2,
      note: `Let's test pairs of numbers until two of them add up to ${target}.`,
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
            label: 'Adding Pair',
            formula: `${nums[i]} + ${nums[j]} = ${sum}`,
            outcome: isMatch ? `Matches ${target} ✓` : `Not ${target}`,
            ok: isMatch,
          },
          vars: { first: nums[i], second: nums[j], sum, target },
          note: isMatch
            ? `Awesome! ${nums[i]} and ${nums[j]} add up to ${target}, so the answer is positions ${i} and ${j}.`
            : `We added ${nums[i]} and ${nums[j]} to get ${sum}. That's not ${target}, so let's try the next number.`,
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
      note: `We checked every pair, and none of them added up to ${target}.`,
    });
    return frames;
  }

  if (mode === 'better-sort') {
    const pairs = nums
      .map((val, idx) => ({ val, idx }))
      .sort((a, b) => a.val - b.val);
    const sortedVals = pairs.map((p) => p.val);
    let left = 0;
    let right = pairs.length - 1;

    frames.push({
      kind: 'array',
      items: sortedVals,
      pointers: { [left]: ['L'], [right]: ['R'] },
      activeLine: 3,
      vars: { target, left: sortedVals[left], right: sortedVals[right] },
      note: `First we sort the numbers (${sortedVals.join(', ')}) while remembering each one's original position. Place L at the smallest and R at the largest.`,
    });

    while (left < right) {
      const total = pairs[left].val + pairs[right].val;
      if (total === target) {
        frames.push({
          kind: 'array',
          items: sortedVals,
          pointers: { [left]: ['L'], [right]: ['R'] },
          foundIndices: [left, right],
          activeLine: 7,
          status: 'match',
          expression: {
            label: 'Two-Pointer Sum',
            formula: `${pairs[left].val} + ${pairs[right].val} = ${total}`,
            outcome: `Matches ${target} ✓ (orig [${pairs[left].idx}, ${pairs[right].idx}])`,
            ok: true,
          },
          vars: { L: pairs[left].val, R: pairs[right].val, answer: `[${pairs[left].idx}, ${pairs[right].idx}]` },
          note: `Awesome! ${pairs[left].val} + ${pairs[right].val} equals ${target}. Their original positions are ${pairs[left].idx} and ${pairs[right].idx}!`,
        });
        return frames;
      }

      const tooSmall = total < target;
      frames.push({
        kind: 'array',
        items: sortedVals,
        pointers: { [left]: ['L'], [right]: ['R'] },
        activeLine: tooSmall ? 9 : 11,
        status: 'info',
        expression: {
          label: 'Two-Pointer Sum',
          formula: `${pairs[left].val} + ${pairs[right].val} = ${total}`,
          outcome: tooSmall ? `Too small (< ${target}) → move L right` : `Too big (> ${target}) → move R left`,
          ok: false,
        },
        vars: { L: pairs[left].val, R: pairs[right].val, sum: total, target },
        note: tooSmall
          ? `${pairs[left].val} + ${pairs[right].val} = ${total}, which is smaller than ${target}. Move L right to get a bigger number.`
          : `${pairs[left].val} + ${pairs[right].val} = ${total}, which is bigger than ${target}. Move R left to get a smaller number.`,
      });

      if (tooSmall) left++;
      else right--;
    }

    frames.push({
      kind: 'array',
      items: sortedVals,
      activeLine: 12,
      status: 'warn',
      vars: { target },
      note: `The pointers met in the middle—no two numbers add up to ${target}.`,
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
    vars: { target, saved: 0 },
    note: `We'll keep a quick notebook of numbers we've seen so we can spot a match in one pass.`,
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
          label: 'Notebook Check',
          formula: `Need ${comp} to make ${target}`,
          outcome: `Found ${comp} at position ${seen[comp]} ✓`,
          ok: true,
        },
        vars: { current: num, needed: comp, foundAt: seen[comp], position: i },
        note: `We're at ${num} (position ${i}) and need ${comp} to reach ${target} — and ${comp} is already in our notebook at position ${seen[comp]}! Answer: [${seen[comp]}, ${i}].`,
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
        label: 'Notebook Check',
        formula: `Need ${comp} to make ${target}`,
        outcome: `Not saved yet → save ${num}`,
        ok: false,
      },
      vars: { current: num, needed: comp, position: i, target },
      note: `We're at ${num} (position ${i}) and need ${comp} to reach ${target}. We haven't seen ${comp} yet, so we save ${num} in our notebook.`,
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
    note: `We reached the end and couldn't find two numbers that add up to ${target}.`,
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
          ? `${xStart} is negative, so it can't read the same backwards.`
          : `${xStart} ends in 0, so flipping it would start with 0 — not a palindrome.`,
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
    vars: { remaining: x, flipped: rev },
    note: `Let's flip the second half of ${x} one digit at a time and see if both halves match.`,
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
      vars: { movedDigit: digit, remaining: x, flipped: rev },
      note: `Moved the last digit (${digit}) into the flipped half. Remaining: ${x}, Flipped: ${rev}.`,
    });
  }

  const ok = x === rev || x === Math.trunc(rev / 10);
  frames.push({
    kind: 'number-split',
    xVal: x,
    revVal: rev,
    activeLine: 8,
    status: ok ? 'match' : 'warn',
    vars: { remaining: x, flipped: rev, isPalindrome: String(ok) },
    note: ok
      ? `Both halves match! ${xStart} reads the same forwards and backwards.`
      : `The two halves don't match, so ${xStart} is not a palindrome.`,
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
      vars: { bestLength: 0 },
      note: `Let's slide a window across "${s}" and grow it as long as every letter inside is unique.`,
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
      vars: { window: s.slice(left, right + 1), length: len, bestLength: best },
      note: jumped
        ? `'${ch}' is already inside our window! Shrink from the left so every letter in "${s.slice(left, right + 1)}" stays unique.`
        : `Added '${ch}' — all ${len} letters in "${s.slice(left, right + 1)}" are unique${isNewBest ? ' (new record!)' : '.'}`,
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
    vars: { bestLength: best, longest: s.slice(bestRange[0], bestRange[1] + 1) },
    note: `Finished! The longest stretch of unique letters is "${s.slice(bestRange[0], bestRange[1] + 1)}" (${best} letters).`,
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
      note: `We have ${lists.length} sorted lists. Let's combine them two at a time until only one sorted list remains.`,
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
          vars: { round, carried: `[${lists[i].join(' → ')}]` },
          note: `Round ${round}: List ${i + 1} has no partner yet, so we carry it straight to the next round.`,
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
          vars: { round, combined: `List ${i + 1} + List ${i + 2}`, length: merged.length },
          note: `Round ${round}: Combined List ${i + 1} and List ${i + 2} in sorted order → [${merged.join(' → ')}].`,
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
    vars: { totalItems: (lists[0] ?? []).length },
    note: `All done! Everything is merged into one sorted list: [${(lists[0] ?? []).join(' → ')}].`,
  });
  return frames;
}

function buildAddTwoNumbers(rawLists: string, mode: string): DryRunStep[] {
  const parts = rawLists.split('|').map((part) =>
    part
      .split(',')
      .map((n) => Number(n.trim()))
      .filter((n) => Number.isFinite(n) && n >= 0 && n <= 9)
      .slice(0, 8),
  );
  const l1 = parts[0]?.length ? parts[0] : [2, 4, 3];
  const l2 = parts[1]?.length ? parts[1] : [5, 6, 4];

  const toNumber = (arr: number[]) =>
    arr.reduce((acc, d, idx) => acc + d * Math.pow(10, idx), 0);

  if (mode === 'brute-force') {
    const n1 = toNumber(l1);
    const n2 = toNumber(l2);
    const total = n1 + n2;
    const resultDigits = String(total)
      .split('')
      .reverse()
      .map((c) => Number(c));

    return [
      {
        kind: 'lists',
        lists: [l1, l2],
        activeLine: 2,
        vars: { firstNumber: n1, secondNumber: n2 },
        note: `Read both backwards lists as normal numbers: [${l1.join(' → ')}] is ${n1}, and [${l2.join(' → ')}] is ${n2}.`,
      },
      {
        kind: 'lists',
        lists: [l1, l2],
        merged: resultDigits,
        activeLine: 9,
        status: 'match',
        expression: {
          label: 'Convert & Add',
          formula: `${n1} + ${n2} = ${total}`,
          outcome: `Backwards list: [${resultDigits.join(' → ')}] ✓`,
          ok: true,
        },
        vars: { sum: total, answer: `[${resultDigits.join(' → ')}]` },
        note: `Add ${n1} + ${n2} = ${total}, then store the digits backwards: [${resultDigits.join(' → ')}].`,
      },
    ];
  }

  const frames: DryRunStep[] = [
    {
      kind: 'lists',
      lists: [l1, l2],
      merged: [],
      activeLine: mode === 'better-recursive' ? 2 : 3,
      vars: { carry: 0 },
      note: `Start at the front of both lists (the ones place) with carry = 0.`,
    },
  ];

  const result: number[] = [];
  let carry = 0;
  const maxLen = Math.max(l1.length, l2.length);

  for (let idx = 0; idx < maxLen || carry > 0; idx++) {
    const v1 = idx < l1.length ? l1[idx] : 0;
    const v2 = idx < l2.length ? l2[idx] : 0;
    const sum = v1 + v2 + carry;
    const digit = sum % 10;
    const nextCarry = Math.floor(sum / 10);
    result.push(digit);

    frames.push({
      kind: 'lists',
      lists: [l1, l2],
      merged: [...result],
      pairIndices: [0, 1],
      activeLine: mode === 'better-recursive' ? 4 : 7,
      status: nextCarry > 0 ? 'warn' : 'info',
      expression: {
        label: `Position ${idx + 1}`,
        formula: `${v1} + ${v2} + carry(${carry}) = ${sum}`,
        outcome: `Write ${digit}, carry ${nextCarry}`,
        ok: nextCarry === 0,
      },
      vars: { d1: v1, d2: v2, sum, writeDigit: digit, nextCarry },
      note:
        nextCarry > 0
          ? `Add ${v1} + ${v2} + carry ${carry} = ${sum}. Write down ${digit} and carry ${nextCarry} to the next step.`
          : `Add ${v1} + ${v2} + carry ${carry} = ${sum}. Write down ${digit} with no carry left over.`,
    });
    carry = nextCarry;
  }

  frames.push({
    kind: 'lists',
    lists: [l1, l2],
    merged: [...result],
    activeLine: mode === 'better-recursive' ? 10 : 13,
    status: 'match',
    vars: { answer: `[${result.join(' → ')}]` },
    note: `All digits and carries are done! Final answer list: [${result.join(' → ')}].`,
  });

  return frames;
}

export const PROBLEM_TRACES: Record<string, ProblemTraceConfig> = {
  'add-two-numbers': {
    modes: [
      { id: 'brute-force', label: 'Convert & Add' },
      { id: 'better-recursive', label: 'Recursive' },
      { id: 'optimal-iterative', label: 'Loop (Optimal)' },
    ],
    primaryLabel: 'two lists (separate with |)',
    presets: [
      { label: '342 + 465', primary: '2, 4, 3 | 5, 6, 4' },
      { label: 'Carry Chain', primary: '9, 9, 9 | 9, 9' },
      { label: '0 + 0', primary: '0 | 0' },
    ],
    build: (p, _s, mode) => buildAddTwoNumbers(p, mode),
  },
  'two-sum': {
    modes: [
      { id: 'brute-force', label: 'Brute Force' },
      { id: 'better-sort', label: 'Sort + 2 Pointers' },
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
