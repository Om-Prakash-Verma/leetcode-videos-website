import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KokoroTTS } from 'kokoro-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VIDEOS_DIR = path.resolve(__dirname, '..');
const SLUG = 'two-sum';
const OUT_AUDIO_DIR = path.join(VIDEOS_DIR, 'public', 'audio', SLUG);
const MANIFEST_PATH = path.join(VIDEOS_DIR, 'src', 'twoSumManifest.json');

const FPS = 30;
const PAD_SEC = 0.35;
const VOICE = 'af_heart';
const SPEED = 0.88;

const SEGMENTS = [
  // 1. Hook
  { id: '01a-hook-1', scene: 'hook', step: 0, text: 'Imagine you are in a coding interview, and the interviewer drops the most famous LeetCode question of all time: Two Sum.' },
  { id: '01b-hook-2', scene: 'hook', step: 1, text: 'Most people either freeze, or they blurt out a memorized Hash Map answer without understanding why it actually works.' },
  { id: '01c-hook-3', scene: 'hook', step: 2, text: 'When the interviewer tweaks one constraint, memorized code falls apart.' },
  { id: '01d-hook-4', scene: 'hook', step: 3, text: 'Today, we are going to build this from scratch like a patient one-on-one tutoring session: first the brute force, then sorting with two pointers, and finally the optimal Hash Map.' },
  { id: '01e-hook-5', scene: 'hook', step: 4, text: 'By the end, you will see the exact mental trick that solves Two Sum in a single pass.' },

  // 2. Deep Problem Breakdown
  { id: '02a-prob-1', scene: 'problem', step: 0, text: 'Let us translate the problem into plain English. You are given a list of numbers and a target number.' },
  { id: '02b-prob-2', scene: 'problem', step: 1, text: 'Your job is to find the positions, or indices, of two numbers in that list that add up to the target.' },
  { id: '02c-prob-3', scene: 'problem', step: 2, text: 'There are two important rules: you cannot use the same item twice, and there is always exactly one valid answer.' },
  { id: '02d-prob-4', scene: 'problem', step: 3, text: 'Now let us unpack the constraints, because constraints are secret hints from the interviewer.' },
  { id: '02e-prob-5', scene: 'problem', step: 4, text: 'The list can have up to ten thousand numbers, which tells us an O of n squared solution will time out.' },
  { id: '02f-prob-6', scene: 'problem', step: 5, text: 'Also, numbers can be negative, zero, or huge, up to one billion, so we cannot assume everything is positive or sorted.' },
  { id: '02g-prob-7', scene: 'problem', step: 6, text: 'Let us trace Example 1 by hand: nums is 2, 7, 11, 15, and target is 9. Since 2 plus 7 equals 9, we return positions 0 and 1.' },
  { id: '02h-prob-8', scene: 'problem', step: 7, text: 'Now Example 2, a sneakier one: nums is 3, 2, 4, and target is 6. We cannot reuse position 0, so the answer is positions 1 and 2, because 2 plus 4 equals 6.' },

  // 3. Edge Cases
  { id: '03a-edge-1', scene: 'edge-cases', step: 0, text: 'Before writing a single line of code, let us look at four sneaky edge cases that break naive solutions.' },
  { id: '03b-edge-2', scene: 'edge-cases', step: 1, text: 'Edge case one: duplicate values, like 3 and 3 with target 6. Your code must distinguish position 0 from position 1 without colliding.' },
  { id: '03c-edge-3', scene: 'edge-cases', step: 2, text: 'Edge case two: negative numbers, like minus 3, 4, 3, 90 with target 0. Subtracting a negative can trip up folks who assume sums only grow.' },
  { id: '03d-edge-4', scene: 'edge-cases', step: 3, text: 'Edge case three: zeros, like 0, 4, 3, 0 with target 0. Two separate zeros work, one zero alone does not.' },
  { id: '03e-edge-5', scene: 'edge-cases', step: 4, text: 'Edge case four: minimum size list of just two elements, like 5 and 5 with target 10, where the answer is immediately positions 0 and 1.' },

  // 4. Method 1 — Brute Force + Limits
  { id: '04a-brute-1', scene: 'brute', step: 0, text: 'What is the very first thing a human does? Try every possible pair.' },
  { id: '04b-brute-2', scene: 'brute', step: 1, text: 'Let us dry-run this on 3, 2, 4 with target 6. We place pointer i at position 0, which holds 3.' },
  { id: '04c-brute-3', scene: 'brute', step: 2, text: 'Pointer j starts one step ahead at position 1, holding 2. Does 3 plus 2 equal 6? No, that is 5.' },
  { id: '04d-brute-4', scene: 'brute', step: 3, text: 'So j moves to position 2, holding 4. Does 3 plus 4 equal 6? No, that is 7.' },
  { id: '04e-brute-5', scene: 'brute', step: 4, text: 'Now i advances to position 1, holding 2, and j starts at position 2, holding 4.' },
  { id: '04f-brute-6', scene: 'brute', step: 5, text: '2 plus 4 equals 6! Match found, so we return positions 1 and 2.' },
  { id: '04g-brute-7', scene: 'brute', step: 6, text: 'Notice we used zero extra memory, which is O of 1 space. So why does this struggle?' },
  { id: '04h-brute-8', scene: 'brute', step: 7, text: 'For 10,000 items, checking every pair does roughly 50 million comparisons, which is O of n squared time.' },
  { id: '04i-brute-9', scene: 'brute', step: 8, text: 'On LeetCode, 50 million checks per test case hits Time Limit Exceeded. We must cut down that repeated work.' },

  // 5. Method 2 — Better (Sort + Two Pointers) + Limits
  { id: '05a-better-1', scene: 'better', step: 0, text: 'Here is the bridge question: why are we checking every pair blindly? If the numbers were sorted, we could search smartly from both ends.' },
  { id: '05b-better-2', scene: 'better', step: 1, text: 'Careful though! If we sort the array directly, we lose the original positions.' },
  { id: '05c-better-3', scene: 'better', step: 2, text: 'So first, we pair each number with its original position, like value 3 at pos 0, 2 at pos 1, and 4 at pos 2.' },
  { id: '05d-better-4', scene: 'better', step: 3, text: 'Next, we sort those pairs by value: 2 at pos 1, then 3 at pos 0, then 4 at pos 2.' },
  { id: '05e-better-5', scene: 'better', step: 4, text: 'Now put a left pointer at the start and a right pointer at the end. 2 plus 4 equals 6, which hits the target right away!' },
  { id: '05f-better-6', scene: 'better', step: 5, text: 'What if the sum had been too small? We would move left forward to get a bigger number.' },
  { id: '05g-better-7', scene: 'better', step: 6, text: 'What if the sum had been too big? We would move right backward to get a smaller number.' },
  { id: '05h-better-8', scene: 'better', step: 7, text: 'Finally, we return the saved original positions: 1 and 2.' },
  { id: '05i-better-9', scene: 'better', step: 8, text: 'That drops our time from O of n squared down to O of n log n, which passes 10,000 items easily.' },
  { id: '05j-better-10', scene: 'better', step: 9, text: 'Still, sorting itself costs O of n log n time and O of n extra space for the pairs. Can we remove that sorting bottleneck completely?' },

  // 6. Method 3 — Optimal (Hash Map)
  { id: '06a-opt-1', scene: 'optimal', step: 0, text: 'Yes! Instead of searching for a partner by sorting, flip the question around: as we walk through the list, what exact number do we need?' },
  { id: '06b-opt-2', scene: 'optimal', step: 1, text: 'Think of a Hash Map as a quick notebook. Whenever we see a number, we can look up its missing partner in O of 1 instant time.' },
  { id: '06c-opt-3', scene: 'optimal', step: 2, text: 'Let us trace 2, 7, 11, 15 with target 9, alongside our live Python code. First, we create an empty notebook called seen.' },
  { id: '06d-opt-4', scene: 'optimal', step: 3, text: 'At position 0, num is 2. The complement we need is 9 minus 2, which is 7.' },
  { id: '06e-opt-5', scene: 'optimal', step: 4, text: 'Is 7 in our notebook? No, the notebook is empty.' },
  { id: '06f-opt-6', scene: 'optimal', step: 5, text: 'So we write 2 maps to position 0 in our notebook, and move on.' },
  { id: '06g-opt-7', scene: 'optimal', step: 6, text: 'Now we are at position 1, where num is 7. The complement we need is 9 minus 7, which is 2.' },
  { id: '06h-opt-8', scene: 'optimal', step: 7, text: 'Check the notebook: is 2 in seen? Yes, at position 0!' },
  { id: '06i-opt-9', scene: 'optimal', step: 8, text: 'We immediately return position 0 and position 1, in a single pass.' },
  { id: '06j-opt-10', scene: 'optimal', step: 9, text: 'Every lookup and insert takes O of 1 average time, giving us O of n time and O of n space.' },

  // 7. Line-by-Line Code & Tricky Lines
  { id: '07a-code-1', scene: 'code-deep-dive', step: 0, text: 'Let us zoom in on the three lines beginners most often get wrong in the Hash Map solution.' },
  { id: '07b-code-2', scene: 'code-deep-dive', step: 1, text: 'Line 4: comp equals target minus num. Never do num minus target, or you will look for the wrong sign on negative numbers.' },
  { id: '07c-code-3', scene: 'code-deep-dive', step: 2, text: 'Line 5: we check if comp is in seen before we save num into seen.' },
  { id: '07d-code-4', scene: 'code-deep-dive', step: 3, text: 'Why does order matter? If target is 6 and num is 3, saving 3 first would make 3 match with itself!' },
  { id: '07e-code-5', scene: 'code-deep-dive', step: 4, text: 'Line 6: return seen of comp first, then i, so the earlier index comes first cleanly.' },

  // 8. Stress-Testing Edge Cases on Optimal
  { id: '08a-ver-1', scene: 'verify-edges', step: 0, text: 'Now let us stress-test our Hash Map code against the sneaky edge cases from earlier.' },
  { id: '08b-ver-2', scene: 'verify-edges', step: 1, text: 'Duplicate 3, 3 with target 6: at position 0 we save 3 to pos 0. At position 1, comp is 3, which finds pos 0, returning 0 and 1!' },
  { id: '08c-ver-3', scene: 'verify-edges', step: 2, text: 'Negatives minus 3, 4, 3, 90 with target 0: at position 0 we save minus 3. At position 2, comp is 0 minus 3 equals minus 3, which hits pos 0!' },
  { id: '08d-ver-4', scene: 'verify-edges', step: 3, text: 'Zeros 0, 4, 3, 0 with target 0: position 0 saves 0, positions 1 and 2 miss, and position 3 finds 0 at pos 0.' },
  { id: '08e-ver-5', scene: 'verify-edges', step: 4, text: 'Every single edge case passes in one clean pass without special-case if statements.' },

  // 9. Interview Tip & Recap
  { id: '09a-recap-1', scene: 'recap', step: 0, text: 'Here is the number one interview trap: if the interviewer says the input array is already sorted, switch to Two Pointers for O of 1 space!' },
  { id: '09b-recap-2', scene: 'recap', step: 1, text: 'Let us compare all three methods side by side.' },
  { id: '09c-recap-3', scene: 'recap', step: 2, text: 'Brute Force is O of n squared time and O of 1 space, great for explaining first, too slow for 10,000 items.' },
  { id: '09d-recap-4', scene: 'recap', step: 3, text: 'Sort plus Two Pointers is O of n log n time and O of n space when you must keep original indices.' },
  { id: '09e-recap-5', scene: 'recap', step: 4, text: 'And the Hash Map notebook is the gold-standard O of n time and O of n space solution. Try the interactive dry-run yourself on DryRun DSA!' },
];

async function main() {
  fs.mkdirSync(OUT_AUDIO_DIR, { recursive: true });
  console.log('Loading Kokoro-82M TTS...');
  const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
    dtype: 'q4',
    device: 'cpu',
  });

  const manifestSegments = [];
  let currentFrame = 0;

  for (let i = 0; i < SEGMENTS.length; i++) {
    const seg = SEGMENTS[i];
    const wavPath = path.join(OUT_AUDIO_DIR, `${seg.id}.wav`);
    console.log(`[${i + 1}/${SEGMENTS.length}] Generating ${seg.id}...`);
    const audio = await tts.generate(seg.text, { voice: VOICE, speed: SPEED });
    await audio.save(wavPath);

    const durationSec = Number((audio.audio.length / audio.sampling_rate).toFixed(3));
    const durationInFrames = Math.ceil((durationSec + PAD_SEC) * FPS);

    manifestSegments.push({
      id: seg.id,
      scene: seg.scene,
      step: seg.step,
      text: seg.text,
      file: `audio/${SLUG}/${seg.id}.wav`,
      durationSec,
      from: currentFrame,
      durationInFrames,
    });

    currentFrame += durationInFrames;
  }

  const manifest = {
    slug: SLUG,
    fps: FPS,
    totalFrames: currentFrame,
    totalDurationSec: Number((currentFrame / FPS).toFixed(2)),
    segments: manifestSegments,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`Done! Total: ${manifest.totalDurationSec}s (${manifest.totalFrames} frames) -> ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
