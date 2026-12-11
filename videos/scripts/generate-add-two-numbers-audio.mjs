import fs from 'node:fs';
import path from 'node:path';
import { KokoroTTS } from 'kokoro-js';

const SEGMENTS = [
  {
    id: '01-hook',
    scene: 'hook',
    step: 0,
    text: 'In LeetCode number 2, Add Two Numbers, the digits are stored backwards in two linked lists. That sounds weird at first, until you realize it actually matches how you add numbers on paper!',
  },
  {
    id: '02a-problem-setup',
    scene: 'problem',
    step: 0,
    text: 'Here is how it works. List 1 has 2, 4, 3, which represents 342 backwards. List 2 has 5, 6, 4, which represents 465 backwards.',
  },
  {
    id: '02b-problem-match',
    scene: 'problem',
    step: 1,
    text: '342 plus 465 equals 807. So we return 7, 0, 8, also stored backwards.',
  },
  {
    id: '02c-problem-rule',
    scene: 'problem',
    step: 2,
    text: 'Watch out for two tricky cases: lists can have different lengths, and a carry at the very end can add an extra digit.',
  },
  {
    id: '03a-brute-intro',
    scene: 'brute',
    step: 0,
    text: 'Method 1: Convert and Add. The simplest idea is to turn each backwards list back into a normal whole number.',
  },
  {
    id: '03b-brute-s1',
    scene: 'brute',
    step: 1,
    text: '2, 4, 3 becomes 342, and 5, 6, 4 becomes 465.',
  },
  {
    id: '03c-brute-s2',
    scene: 'brute',
    step: 2,
    text: 'Now we add 342 plus 465 to get 807, and split 807 backwards into 7, 0, 8.',
  },
  {
    id: '04-why-slow',
    scene: 'why-slow',
    step: 0,
    text: 'Why can this break? On LeetCode, a list can have 100 digits! A 100 digit number is way too huge for standard integers in C, C++, or Java, and causes overflow.',
  },
  {
    id: '05a-better-intro',
    scene: 'better',
    step: 0,
    text: 'Method 2: Add Digit by Digit using Recursion. Instead of converting the whole number, add just the front two digits plus any carry, and let recursion handle the rest.',
  },
  {
    id: '05b-better-s1',
    scene: 'better',
    step: 1,
    text: 'First, 2 plus 5 plus carry 0 equals 7. Write 7, carry 0.',
  },
  {
    id: '05c-better-s2',
    scene: 'better',
    step: 2,
    text: 'Next, 4 plus 6 equals 10. Write 0, and carry 1 to the next step.',
  },
  {
    id: '05d-better-s3',
    scene: 'better',
    step: 3,
    text: 'Finally, 3 plus 4 plus carry 1 equals 8. Write 8! This works for any length, though recursion uses extra call stack memory.',
  },
  {
    id: '06a-opt-intro',
    scene: 'optimal',
    step: 0,
    text: 'Method 3: Add Digit by Digit with a Simple Loop. We can do the exact same paper addition without recursion, using a dummy starter node and a carry variable.',
  },
  {
    id: '06b-opt-s1',
    scene: 'optimal',
    step: 1,
    text: 'Let us test a tricky carry chain: 9, 9 plus 1. First, 9 plus 1 is 10. Write 0, carry 1.',
  },
  {
    id: '06c-opt-s2',
    scene: 'optimal',
    step: 2,
    text: 'Next, the second list ran out, so we use 0. 9 plus 0 plus carry 1 is 10. Write 0, carry 1.',
  },
  {
    id: '06d-opt-s3',
    scene: 'optimal',
    step: 3,
    text: 'Both lists are finished, but carry is still 1! Because our loop checks for leftover carry, it adds one final 1 node. Answer: 0, 0, 1, which is 100!',
  },
  {
    id: '07-recap',
    scene: 'recap',
    step: 0,
    text: 'Remember the golden rule: always keep looping while list 1, list 2, or carry is still left. Practice the interactive dry-run yourself on LeetCodeLearn!',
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
  const outDir = path.resolve('public/audio/add-two-numbers');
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
      file: `audio/add-two-numbers/${seg.id}.wav`,
      text: seg.text,
      durationSec: Number(durationSec.toFixed(2)),
      from: currentFrame,
      durationInFrames,
    });
    currentFrame += durationInFrames;
  }

  fs.writeFileSync(
    path.resolve('src/addTwoNumbersManifest.json'),
    JSON.stringify({ fps: FPS, totalFrames: currentFrame, segments: manifest }, null, 2),
  );
  console.log(`Done! Total video duration: ${(currentFrame / FPS).toFixed(1)}s (${currentFrame} frames)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
