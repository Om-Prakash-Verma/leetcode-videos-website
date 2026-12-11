import fs from 'node:fs';
import path from 'node:path';
import { KokoroTTS } from 'kokoro-js';

const SEGMENTS = [
  // 1. Hook
  {
    id: '01a-hook',
    scene: 'hook',
    step: 0,
    text: 'If an interviewer asks you Two Sum today, most beginners jump straight into two nested loops, and then freeze when asked why it fails on large inputs or tricky edge cases.',
  },
  {
    id: '01b-roadmap',
    scene: 'hook',
    step: 1,
    text: 'Instead of memorizing code, let us take our time and understand the problem, the sneaky test cases that break naive solutions, all three approaches with their limits, and the exact optimal code line by line.',
  },

  // 2. Deep Problem Breakdown
  {
    id: '02a-problem-plain',
    scene: 'problem',
    step: 0,
    text: 'First, let us read the problem in plain English. You are given a list of numbers, like 2, 7, 11, and 15, and a target number, 9. Your job is to return the two positions whose numbers add up to 9. Notice: return the positions, not the numbers themselves.',
  },
  {
    id: '02b-problem-ex1',
    scene: 'problem',
    step: 1,
    text: 'In this first example, 2 at position 0 plus 7 at position 1 equals 9. So we return 0 and 1.',
  },
  {
    id: '02c-problem-ex2',
    scene: 'problem',
    step: 2,
    text: 'Now look at a second example: 3, 2, 4 with a target of 6. Why is the answer not position 0 and position 0? Because 3 plus 3 is 6, right? No! The rule says you cannot use the same position twice. So the only valid pair is 2 at position 1 and 4 at position 2.',
  },
  {
    id: '02d-constraints',
    scene: 'problem',
    step: 3,
    text: 'Now let us unpack the hidden clues inside the constraints. First, the list can have up to 10,000 numbers, which means a slow nested loop will do 50 million checks and time out. Second, numbers can be negative, zero, or repeated. And third, the list is not sorted, and there is always exactly one valid answer.',
  },

  // 3. Edge Cases That Break Naive Code
  {
    id: '03a-edge-intro',
    scene: 'edge-cases',
    step: 0,
    text: 'Before writing any code, let us look at four sneaky test cases that break beginner solutions.',
  },
  {
    id: '03b-edge-dups',
    scene: 'edge-cases',
    step: 1,
    text: 'Case 1: duplicate numbers, like 3 and 3 with target 6. If your code saves values into a lookup table before checking, or overwrites duplicates carelessly, it might pair position 0 with itself or miss the first 3.',
  },
  {
    id: '03c-edge-neg',
    scene: 'edge-cases',
    step: 2,
    text: 'Case 2: negative numbers and zero, like minus 3, 4, 3, and 90 with target 0. Beginners often write an if-check to skip numbers larger than the target. That fails here because 3 is bigger than 0, yet minus 3 plus 3 equals 0!',
  },
  {
    id: '03d-edge-unsorted',
    scene: 'edge-cases',
    step: 3,
    text: 'Case 3: unsorted lists, like 3, 2, 4. If you sort the list in place to use two pointers, 2 moves to position 0 and 4 moves to position 2, so you return the wrong positions unless you saved the original indices first.',
  },

  // 4. Method 1: Brute Force + Limits
  {
    id: '04a-brute-intro',
    scene: 'brute',
    step: 0,
    text: 'Now let us start with Method 1: Try Every Pair, also called Brute Force. What is the first thing a human does? Pick one number and test it against every number after it. Let us trace 3, 2, 4 with target 6.',
  },
  {
    id: '04b-brute-s1',
    scene: 'brute',
    step: 1,
    text: 'Start with pointer i at position 0, which is 3, and pointer j at position 1, which is 2. 3 plus 2 equals 5. Not 6, so move j forward.',
  },
  {
    id: '04c-brute-s2',
    scene: 'brute',
    step: 2,
    text: 'Now j is at position 2, which is 4. 3 plus 4 equals 7. Still not 6, and j reached the end. So we move i forward to 2, and start j right after it.',
  },
  {
    id: '04d-brute-s3',
    scene: 'brute',
    step: 3,
    text: 'Now i is at 2 and j is at 4. 2 plus 4 equals 6! We found our match and return positions 1 and 2.',
  },
  {
    id: '04e-why-slow',
    scene: 'why-slow',
    step: 0,
    text: 'So what is the limit of Brute Force? It uses zero extra memory, which is great. However, for every new item, you re-scan the rest of the list. At 10,000 items, that is nearly 50 million comparisons—O of n squared time, which triggers Time Limit Exceeded in interviews.',
  },

  // 5. Method 2: Better (Sort + Two Pointers) + Limits
  {
    id: '05a-sort-intro',
    scene: 'sort',
    step: 0,
    text: 'Method 2: Sort plus Two Pointers. How do we stop checking every pair? If the numbers are sorted from smallest to largest, we can put one pointer at the start and one at the end, and squeeze inward.',
  },
  {
    id: '05b-sort-s1',
    scene: 'sort',
    step: 1,
    text: 'Remember our edge case: first save each number paired with its original position, then sort by value. On 2, 7, 11, 15 with target 9, put L at 2 and R at 15. 2 plus 15 is 17, which is too big, so move R left to shrink the sum.',
  },
  {
    id: '05c-sort-s2',
    scene: 'sort',
    step: 2,
    text: 'Now R is at 11. 2 plus 11 is 13, still too big, so move R left again.',
  },
  {
    id: '05d-sort-s3',
    scene: 'sort',
    step: 3,
    text: 'Now R is at 7. 2 plus 7 equals 9! We return their saved original positions, 0 and 1.',
  },
  {
    id: '05e-sort-limits',
    scene: 'sort-limits',
    step: 0,
    text: 'What is the limit of Method 2? It cuts 50 million checks down to about 130,000, which easily passes. But sorting still costs O of n log n time, and saving original positions still costs O of n extra memory. Can we skip sorting completely and solve it in one single pass?',
  },

  // 6. Method 3: Optimal (Hash Map Notebook)
  {
    id: '06a-hash-intro',
    scene: 'hash',
    step: 0,
    text: 'Method 3: The Notebook, or Hash Map. Instead of asking which two numbers add up to 6, flip the question: when I stand at a number, what exact partner do I need to reach 6? Carry an empty notebook as you walk through 3, 2, 4 once.',
  },
  {
    id: '06b-hash-s1',
    scene: 'hash',
    step: 1,
    text: 'At position 0, the number is 3. To reach 6, we need 3. Check our notebook: is 3 in there? No, it is empty. So we write down 3 is at position 0, and move on.',
  },
  {
    id: '06c-hash-s2',
    scene: 'hash',
    step: 2,
    text: 'At position 1, the number is 2. To reach 6, we need 4. Check our notebook: is 4 in there? No, only 3 is there. So we write down 2 is at position 1.',
  },
  {
    id: '06d-hash-s3',
    scene: 'hash',
    step: 3,
    text: 'At position 2, the number is 4. To reach 6, we need 2. Check our notebook: 2 is right there at position 1! We return positions 1 and 2 immediately in just one pass.',
  },

  // 7. Line-by-Line Code Deep-Dive
  {
    id: '07a-code-need',
    scene: 'code-deep-dive',
    step: 0,
    text: 'Let us inspect the three most important lines of the optimal Python code so nothing feels like magic. Line 3 computes need equals target minus num. That single subtraction turns a slow two-number search into an instant one-number lookup.',
  },
  {
    id: '07b-code-order',
    scene: 'code-deep-dive',
    step: 1,
    text: 'Lines 4 and 6 are where beginners make the biggest mistake: always check if need is in seen BEFORE writing seen of num equals i. If you save first and check second, a number like 3 with target 6 will falsely match with itself!',
  },
  {
    id: '07c-code-return',
    scene: 'code-deep-dive',
    step: 2,
    text: 'Finally, Line 5 returns seen of need and i. Because a hash map lookup takes O of 1 average time, the entire loop finishes in O of n time and O of n space.',
  },

  // 8. Stress-Testing Edge Cases on Optimal
  {
    id: '08a-verify-dups',
    scene: 'verify-edges',
    step: 0,
    text: 'Now let us stress-test our optimal code against the tricky edge cases from earlier. First, 3 and 3 with target 6: at position 0, 3 is not in the notebook yet, so we save 3 at 0. At position 1, we need 3, find it at 0, and return 0 and 1. No self-matching bug!',
  },
  {
    id: '08b-verify-neg',
    scene: 'verify-edges',
    step: 1,
    text: 'Second, minus 3, 4, 3, 90 with target 0: we never skip numbers bigger than target. When we reach 3 at position 2, need is 0 minus 3, which is minus 3. Minus 3 is sitting in the notebook at position 0, so we return 0 and 2!',
  },
  {
    id: '08c-verify-scale',
    scene: 'verify-edges',
    step: 2,
    text: 'And for 10,000 items, the notebook approach does at most 10,000 steps instead of 50 million—running in milliseconds.',
  },

  // 9. Interview Tip & Recap
  {
    id: '09a-recap-compare',
    scene: 'recap',
    step: 0,
    text: 'To wrap up: Brute Force is O of n squared time and O of 1 space. Sort plus Two Pointers improves time to O of n log n, but still needs O of n space to preserve indices. The Hash Map Notebook gives us O of n time in a single pass.',
  },
  {
    id: '09b-recap-cta',
    scene: 'recap',
    step: 1,
    text: 'In your next interview, explain Brute Force first, mention why it hits a wall at 10,000 items, and then smoothly upgrade to the Hash Map. Try the interactive dry-run with your own test cases on LeetCodeLearn!',
  },
];

function getWavDurationSeconds(filePath) {
  const buf = fs.readFileSync(filePath);
  const sampleRate = buf.readUInt32LE(24);
  const byteRate = buf.readUInt32LE(28);
  const dataSize = buf.readUInt32LE(40);
  if (byteRate > 0) return dataSize / byteRate;
  return buf.length / (sampleRate * 2);
}

async function main() {
  const outDir = path.resolve('public/audio');
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  console.log('Loading Kokoro-82M TTS model (q4)...');
  const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
    dtype: 'q4',
    device: 'cpu',
  });

  const manifest = [];
  const FPS = 30;
  let currentFrame = 0;

  for (const seg of SEGMENTS) {
    const outFile = path.join(outDir, `${seg.id}.wav`);
    console.log(`Generating ${seg.id}.wav...`);
    const audio = await tts.generate(seg.text, {
      voice: 'af_heart',
      speed: 0.88,
    });
    await audio.save(outFile);
    const durationSec = getWavDurationSeconds(outFile);
    const durationInFrames = Math.ceil((durationSec + 0.35) * FPS);
    manifest.push({
      id: seg.id,
      scene: seg.scene,
      step: seg.step,
      file: `audio/${seg.id}.wav`,
      text: seg.text,
      durationSec: Number(durationSec.toFixed(2)),
      from: currentFrame,
      durationInFrames,
    });
    currentFrame += durationInFrames;
  }

  fs.writeFileSync(
    path.resolve('src/audioManifest.json'),
    JSON.stringify({ fps: FPS, totalFrames: currentFrame, segments: manifest }, null, 2),
  );
  console.log(`Done! Total video duration: ${(currentFrame / FPS).toFixed(1)}s (${currentFrame} frames)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
