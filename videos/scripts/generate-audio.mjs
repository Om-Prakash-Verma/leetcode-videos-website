import fs from 'node:fs';
import path from 'node:path';
import { KokoroTTS } from 'kokoro-js';

const SEGMENTS = [
  {
    id: '01-hook',
    scene: 'hook',
    step: 0,
    text: 'If an interviewer asks you Two Sum today, most beginners jump straight into two nested loops, and get stuck when asked to make it faster. Today, let us walk through all three ways to solve it, step by step, in simple words.',
  },
  {
    id: '02a-problem-setup',
    scene: 'problem',
    step: 0,
    text: 'Here is the problem. You are given a list of numbers, like 2, 7, 11, and 15, and a target number, 9. Your job is to find two positions whose numbers add up to 9.',
  },
  {
    id: '02b-problem-match',
    scene: 'problem',
    step: 1,
    text: 'Here, 2 at position 0, plus 7 at position 1, equals 9. So we return positions 0 and 1.',
  },
  {
    id: '02c-problem-rule',
    scene: 'problem',
    step: 2,
    text: 'One important rule: you cannot use the same position twice.',
  },
  {
    id: '03a-brute-intro',
    scene: 'brute',
    step: 0,
    text: 'Method 1: Try Every Pair, also called Brute Force. Let us test this on 3, 2, 4 with a target of 6.',
  },
  {
    id: '03b-brute-s1',
    scene: 'brute',
    step: 1,
    text: 'First, we put pointer i at 3, and pointer j at 2. 3 plus 2 is 5. Not 6, so we move j forward.',
  },
  {
    id: '03c-brute-s2',
    scene: 'brute',
    step: 2,
    text: 'Now j is at 4. 3 plus 4 is 7. Still not 6, so i moves to 2.',
  },
  {
    id: '03d-brute-s3',
    scene: 'brute',
    step: 3,
    text: 'Now i is at 2 and j is at 4. 2 plus 4 equals 6! We found our answer at positions 1 and 2.',
  },
  {
    id: '04-brute-slow',
    scene: 'why-slow',
    step: 0,
    text: 'Why is this method slow? If your list has 10,000 numbers, checking every pair takes about 50 million checks! Great as a starter idea, but too slow on big lists.',
  },
  {
    id: '05a-sort-intro',
    scene: 'sort',
    step: 0,
    text: 'Method 2: Sort plus Two Pointers. First, save each number with its original position, then sort the list from smallest to largest.',
  },
  {
    id: '05b-sort-s1',
    scene: 'sort',
    step: 1,
    text: 'Put pointer L at the smallest number, 2, and pointer R at the largest, 15. 2 plus 15 is 17, which is too big, so we move R left.',
  },
  {
    id: '05c-sort-s2',
    scene: 'sort',
    step: 2,
    text: 'Now R is at 11. 2 plus 11 is 13, still too big, so we move R left again.',
  },
  {
    id: '05d-sort-s3',
    scene: 'sort',
    step: 3,
    text: 'Now R is at 7. 2 plus 7 equals 9, exact match! We return their saved positions, 0 and 1. That cuts 50 million checks down to around 130,000.',
  },
  {
    id: '06a-hash-intro',
    scene: 'hash',
    step: 0,
    text: 'Method 3: The Notebook, or Hash Map. Can we solve this in one single pass without sorting? Yes! Walk through 3, 2, 4 once, carrying an empty notebook.',
  },
  {
    id: '06b-hash-s1',
    scene: 'hash',
    step: 1,
    text: 'At 3, we need 3 to reach 6. It is not in our notebook yet, so we write down 3 at position 0.',
  },
  {
    id: '06c-hash-s2',
    scene: 'hash',
    step: 2,
    text: 'Next, at 2, we need 4 to reach 6. Not in our notebook yet, so we write down 2 at position 1.',
  },
  {
    id: '06d-hash-s3',
    scene: 'hash',
    step: 3,
    text: 'Finally, at 4, we need 2 to reach 6. Look in our notebook: 2 is right there at position 1! Return positions 1 and 2 immediately.',
  },
  {
    id: '07-recap',
    scene: 'recap',
    step: 0,
    text: 'Quick interview tip: always check your notebook before saving the current number, so you never pair a number with itself. Practice the interactive dry-run yourself on LeetCodeLearn!',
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
