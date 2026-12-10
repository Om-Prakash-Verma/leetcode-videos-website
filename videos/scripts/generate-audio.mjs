import fs from 'node:fs';
import path from 'node:path';
import { KokoroTTS } from 'kokoro-js';

const SEGMENTS = [
  {
    id: '01-hook',
    text: 'If an interviewer asks you Two Sum today, most beginners jump straight into two nested loops, and get stuck when asked to make it faster. Today, let us walk through all three ways to solve it, like a teacher sitting right next to you.',
  },
  {
    id: '02-problem',
    text: 'Here is the problem in plain English. You are given a list of numbers, like 2, 7, 11, and 15, and a target number, like 9. Your job is to find the two positions whose numbers add up to 9. Here, 2 plus 7 equals 9, so we return positions 0 and 1. One important rule: you cannot use the same position twice.',
  },
  {
    id: '03-brute-intro',
    text: 'Method 1: Try Every Pair, also called Brute Force. Let us test this on 3, 2, 4 with a target of 6. We place our first pointer i at 3, and a second pointer j right after it at 2. Does 3 plus 2 equal 6? No, that is 5. So we move j to 4. Does 3 plus 4 equal 6? No, that is 7. Now i moves to 2, and j starts at 4. 2 plus 4 equals 6! We found our answer at positions 1 and 2.',
  },
  {
    id: '04-brute-why-slow',
    text: 'Why is this method slow? Because for every single number, we check almost every number after it. If your list has 10,000 numbers, that is about 50 million checks! Great as a starter idea, zero extra memory, but too slow on big lists.',
  },
  {
    id: '05-better-sort',
    text: 'Method 2: Sort plus Two Pointers. How do we stop checking every pair? Line the numbers up from smallest to largest! First, save each number with its original position, because sorting changes where items sit. Now put pointer L at the smallest number, 2, and pointer R at the largest, 15. 2 plus 15 is 17, which is too big, so we move R left to 11. 2 plus 11 is 13, still too big, so move R left to 7. 2 plus 7 is 9, exact match! We return their saved positions, 0 and 1. That cuts 50 million checks down to around 130,000!',
  },
  {
    id: '06-optimal-hash',
    text: 'Method 3: The Notebook, or Hash Map. Can we solve this in one single pass without sorting at all? Yes! Walk through 3, 2, 4 once, carrying an empty notebook. At 3, ask: what do I need to reach 6? 6 minus 3 is 3. Not in our notebook yet, so write down 3 at position 0. Next, at 2, we need 6 minus 2, which is 4. Not in our notebook yet, so write down 2 at position 1. Finally, at 4, we need 6 minus 4, which is 2. Look in our notebook: 2 is right there at position 1! Return 1 and 2 immediately.',
  },
  {
    id: '07-trap-and-recap',
    text: 'Quick interview tip: always check your notebook before saving the current number, so you never accidentally pair a number with itself! To recap: Try Every Pair takes O of n squared time, Sort plus Two Pointers takes O of n log n, and the Notebook Hash Map takes just O of n, one fast pass. Try the interactive dry-run yourself on LeetCodeLearn!',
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
  fs.mkdirSync(outDir, { recursive: true });

  console.log('Loading Kokoro-82M TTS model (q4)...');
  let tts;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
        dtype: 'q4',
        device: 'cpu',
      });
      break;
    } catch (err) {
      console.warn(`Attempt ${attempt} failed: ${err?.message ?? err}`);
      if (attempt === 3) throw err;
    }
  }

  const manifest = [];
  const FPS = 30;
  let currentFrame = 0;

  for (const seg of SEGMENTS) {
    const outFile = path.join(outDir, `${seg.id}.wav`);
    console.log(`Generating ${seg.id}.wav...`);
    const audio = await tts.generate(seg.text, {
      voice: 'af_heart',
      speed: 1.02,
    });
    await audio.save(outFile);
    const durationSec = getWavDurationSeconds(outFile);
    const durationInFrames = Math.ceil((durationSec + 0.45) * FPS);
    manifest.push({
      id: seg.id,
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
