export interface TopicMeta {
  slug: string;
  name: string;
  summary: string;
  whenToUse: string;
  keyPatterns: string[];
  relatedGuides: Array<{ title: string; path: string }>;
}

export interface LanguageMeta {
  slug: 'python' | 'c' | 'cpp' | 'java';
  name: string;
  headline: string;
  summary: string;
  dsaStrengths: string[];
  commonTools: Array<{ name: string; purpose: string }>;
}

export interface GuideMeta {
  slug: string;
  title: string;
  description: string;
  path: string;
}

export const TOPICS_META: Record<string, TopicMeta> = {
  array: {
    slug: 'array',
    name: 'Array',
    summary:
      'Arrays store items side by side in order, letting you jump to any position immediately by index.',
    whenToUse:
      'Almost every coding interview starts with an array or list. Learn how to scan once, pair items with a Hash Table, or use Two Pointers.',
    keyPatterns: [
      'Checking pairs with nested loops (Brute Force)',
      'Sorting + Two Pointers from both ends',
      'One-pass Hash Table lookup for missing partners',
    ],
    relatedGuides: [
      { title: 'Time Complexity Guide', path: '/guides/time-complexity/' },
      { title: 'Space Complexity Guide', path: '/guides/space-complexity/' },
    ],
  },
  'two-pointers': {
    slug: 'two-pointers',
    name: 'Two Pointers',
    summary:
      'Two Pointers uses two position markers moving through a list—often from both ends or at different speeds—to avoid nested loops.',
    whenToUse:
      'Reach for Two Pointers whenever a list is sorted (or can be sorted) and you need to find a pair, remove duplicates, or compare values from opposite ends.',
    keyPatterns: [
      'Left and right markers moving inward on a sorted list',
      'Fast and slow markers for linked lists',
      'Shrinking a window when a condition is exceeded',
    ],
    relatedGuides: [
      { title: 'Time Complexity Guide', path: '/guides/time-complexity/' },
      { title: 'Space Complexity Guide', path: '/guides/space-complexity/' },
    ],
  },
  'hash-table': {
    slug: 'hash-table',
    name: 'Hash Table',
    summary:
      'A Hash Table (often called a dict in Python or HashMap in Java) works like a fast notebook where you can look up any saved value in constant time.',
    whenToUse:
      'Use a Hash Table when you want to trade a little extra memory to avoid scanning a list repeatedly to check if you have seen something before.',
    keyPatterns: [
      'Storing value → index for fast partner lookup',
      'Counting how many times each item appears',
      'Grouping items that share a key or pattern',
    ],
    relatedGuides: [
      { title: 'Time Complexity Guide', path: '/guides/time-complexity/' },
      { title: 'Space Complexity Guide', path: '/guides/space-complexity/' },
    ],
  },
  'linked-list': {
    slug: 'linked-list',
    name: 'Linked List',
    summary:
      'A Linked List connects values together as nodes where each node points to the next one, rather than sitting in one fixed block of memory.',
    whenToUse:
      'Linked Lists appear when numbers or items are chained node-by-node and you need to insert, merge, reverse, or walk through them with pointer updates.',
    keyPatterns: [
      'Using a dummy starter node to simplify edge cases',
      'Walking two lists simultaneously with a carry',
      'Handling uneven lengths when one list ends early',
    ],
    relatedGuides: [
      { title: 'Time Complexity Guide', path: '/guides/time-complexity/' },
      { title: 'Space Complexity Guide', path: '/guides/space-complexity/' },
    ],
  },
  math: {
    slug: 'math',
    name: 'Math',
    summary:
      'Math-based DSA problems use place values, remainders, division, and carries to manipulate numbers cleanly without extra string conversions.',
    whenToUse:
      'Look for modulo (%) and integer division when extracting digits one at a time, tracking carries, or avoiding overflow.',
    keyPatterns: [
      'Extracting the last digit with % 10 and shifting with / 10',
      'Tracking carry = sum / 10 during digit-by-digit addition',
    ],
    relatedGuides: [
      { title: 'Time Complexity Guide', path: '/guides/time-complexity/' },
      { title: 'Space Complexity Guide', path: '/guides/space-complexity/' },
    ],
  },
  recursion: {
    slug: 'recursion',
    name: 'Recursion',
    summary:
      'Recursion solves a big problem by solving one small piece first and letting the same function handle the rest until a base condition stops it.',
    whenToUse:
      'Useful for linked lists, trees, and divide-and-conquer problems where each subproblem has the exact same structure as the whole problem.',
    keyPatterns: [
      'Always define a clear stopping condition (base case) first',
      'Compare recursive call-stack memory against an iterative loop',
    ],
    relatedGuides: [
      { title: 'Time Complexity Guide', path: '/guides/time-complexity/' },
      { title: 'Space Complexity Guide', path: '/guides/space-complexity/' },
    ],
  },
  'binary-search': {
    slug: 'binary-search',
    name: 'Binary Search',
    summary:
      'Binary search cuts a sorted search space in half at every step, finding a target or split point in logarithmic time instead of scanning item by item.',
    whenToUse:
      'Reach for binary search whenever data is sorted, or when you can test a guess (like a partition size or answer value) and know whether to move left or right.',
    keyPatterns: [
      'Maintain a clear search range [low, high] and shrink it every iteration',
      'Check boundary conditions carefully (empty sides, out-of-range neighbors)',
    ],
    relatedGuides: [
      { title: 'Time Complexity Guide', path: '/guides/time-complexity/' },
      { title: 'Space Complexity Guide', path: '/guides/space-complexity/' },
    ],
  },
  'divide-and-conquer': {
    slug: 'divide-and-conquer',
    name: 'Divide and Conquer',
    summary:
      'Divide and conquer splits a big problem into smaller pieces, discards or solves the pieces independently, and combines the result.',
    whenToUse:
      'Great for sorted arrays, merge sort, quick sort, and problems where halving the input size repeatedly leads to fast O(log n) or O(n log n) solutions.',
    keyPatterns: [
      'Split the input around a midpoint or pivot',
      'Discard the half that cannot contain the answer, or merge two sorted halves',
    ],
    relatedGuides: [
      { title: 'Time Complexity Guide', path: '/guides/time-complexity/' },
      { title: 'Space Complexity Guide', path: '/guides/space-complexity/' },
    ],
  },
};

export const LANGUAGES_META: Record<LanguageMeta['slug'], LanguageMeta> = {
  python: {
    slug: 'python',
    name: 'Python',
    headline: 'Python DSA Solutions & Patterns',
    summary:
      'Readable, concise LeetCode solutions in Python 3 using built-in lists, dicts, and clean loops—great for focusing on algorithm logic.',
    dsaStrengths: [
      'Built-in arbitrary-size integers prevent integer overflow',
      'Dictionaries (dict) and sets give fast O(1) average lookups',
      'Short, readable syntax lets you focus on the core idea first',
    ],
    commonTools: [
      { name: 'dict / set', purpose: 'Fast hash map & seen-item lookups' },
      { name: 'enumerate()', purpose: 'Walk through values and positions together' },
      { name: 'sorted()', purpose: 'Sort pairs or items cleanly in O(n log n)' },
    ],
  },
  c: {
    slug: 'c',
    name: 'C',
    headline: 'C DSA Solutions & Memory Control',
    summary:
      'Low-level LeetCode solutions in C showing exact pointer manipulation, manual memory allocation, and how data structures work under the hood.',
    dsaStrengths: [
      'Makes pointer movement and memory layout completely explicit',
      'Zero hidden allocations—great for understanding true space cost',
      'Standard qsort() and struct arrays teach fundamentals clearly',
    ],
    commonTools: [
      { name: 'malloc / free', purpose: 'Explicit heap allocation for output arrays/nodes' },
      { name: 'qsort', purpose: 'Standard library sorting with custom comparators' },
      { name: 'struct', purpose: 'Pairing values with original indices or node pointers' },
    ],
  },
  cpp: {
    slug: 'cpp',
    name: 'C++',
    headline: 'C++ DSA Solutions & STL Guide',
    summary:
      'Fast, interview-ready C++ solutions powered by the Standard Template Library (vector, unordered_map, sort, and pointers).',
    dsaStrengths: [
      'High execution speed for tight time limits',
      'STL containers like vector and unordered_map are concise and fast',
      'Stack-allocated dummy nodes avoid manual cleanup bugs',
    ],
    commonTools: [
      { name: 'std::unordered_map', purpose: 'O(1) average hash map lookups' },
      { name: 'std::vector', purpose: 'Dynamic arrays with fast random access' },
      { name: 'std::sort', purpose: 'O(n log n) sorting on pairs or values' },
    ],
  },
  java: {
    slug: 'java',
    name: 'Java',
    headline: 'Java DSA Solutions & Collections',
    summary:
      'Clean object-oriented LeetCode solutions in Java using HashMap, Arrays, and explicit types common in technical interviews.',
    dsaStrengths: [
      'Strong typing catches bugs early while keeping syntax familiar',
      'Rich Collections framework (HashMap, ArrayList, Arrays)',
      'Widely used in backend and enterprise coding interviews',
    ],
    commonTools: [
      { name: 'HashMap<K, V>', purpose: 'O(1) average key-value lookup' },
      { name: 'Arrays.sort()', purpose: 'Sorting arrays and 2D index pairs' },
      { name: 'ListNode', purpose: 'Standard singly-linked node class for list problems' },
    ],
  },
};

export const GUIDES_META: GuideMeta[] = [
  {
    slug: 'time-complexity',
    title: 'Time Complexity Explained in Plain English',
    description:
      'Understand O(1), O(log n), O(n), O(n log n), and O(n²) without heavy math—learn how to spot fast vs. slow solutions.',
    path: '/guides/time-complexity/',
  },
  {
    slug: 'space-complexity',
    title: 'Space Complexity Explained in Plain English',
    description:
      'Learn what O(1) vs O(n) memory means, how recursion uses stack space, and when trading memory for speed is worth it.',
    path: '/guides/space-complexity/',
  },
];
