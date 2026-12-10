# Video Generation Instructions (Agent & Creator Guide)

Follow these exact rules and steps whenever creating a new LeetCode explanation video in `videos/`.

---

## 1. Project Architecture (`videos/`)

- **Engine**: Remotion (`1920×1080`, `30fps`, H.264 MP4) + React + Kokoro-82M TTS (`kokoro-js`).
- **Key Files**:
  - `videos/src/components/ClayPrimitives.tsx` — Shared bright claymorphism UI (`COLORS`, `CLAY_CARD`, `Badge`, `ArrayTile`, `CodeCard`). Reuse and extend these instead of inventing new styles.
  - `videos/scripts/generate-audio.mjs` — Synthesizes `.wav` voiceovers using `kokoro-js` (`onnx-community/Kokoro-82M-v1.0-ONNX`, `dtype: 'q4'`) and writes exact frame timings to `videos/src/<slug>Manifest.json` (or `audioManifest.json`).
  - `videos/src/<Problem>Video.tsx` — Scene components bound 1:1 to the audio manifest.
  - `videos/src/Root.tsx` — Registers each `<Composition>` with `durationInFrames={manifest.totalFrames}` and `fps={manifest.fps}`.
  - `videos/out/<slug>.mp4` — Rendered output (gitignored via `videos/.gitignore`).

---

## 2. Non-Negotiable Quality & Sync Rules

1. **Micro-Segments for 1:1 Audio-Visual Sync (CRITICAL)**
   - **Never** generate one long 20–30s audio clip and guess internal frame thresholds like `frame < 240 ? 0 : 1`.
   - **Always** split narration into **short micro-segments**—one spoken sentence per visual state change (e.g., `03b-brute-s1`, `03c-brute-s2`, `03d-brute-s3`).
   - Each segment object must carry `{ id, scene, step, text }`. In Remotion, each `<Sequence from={seg.from} durationInFrames={seg.durationInFrames}>` plays `<Audio src={staticFile(seg.file)} />` and passes `step={seg.step}` directly to `<SceneComp step={seg.step} />`.
   - Pad each segment by `+ 0.35` seconds (`Math.ceil((durationSec + 0.35) * 30)`) for natural breathing room between steps.

2. **Calm, Clear Teacher Voice**
   - Use Kokoro-82M with `voice: 'af_heart'` and **`speed: 0.88`** (never `>= 1.0`, which sounds rushed for beginners).
   - Write spoken text for the ear:
     - Spell out Big-O naturally: `"O of n squared"`, `"O of n log n"`, `"O of n"`.
     - Avoid symbol names when plain words work: say `"at position 0"` instead of `"nums of 0"`.

3. **Teacher-to-Student Plain English**
   - Explain as if sitting next to a beginner student.
   - Use everyday analogies (e.g., Hash Map = *"a quick notebook"*, Carry = *"carrying 1 to the next column on paper"*).
   - Always explain **why** a slower approach struggles (with a concrete scale example like `10,000 items → 50 million checks`) before introducing the faster approach.

4. **Clean Frame Layout (Zero Bottom Clutter)**
   - **Do NOT** render chapter pills, progress bars, or captions along the bottom edge—YouTube's and desktop media players' scrub bars sit there and overlap them.
   - Use `padding: '64px 72px'` on `<AbsoluteFill>` and `margin: 'auto 0'` on the main visual stage so nothing clips at the top or bottom.

---

## 3. High-Retention Video Storyboard (All 3 Approaches)

Structure every problem video in this 7-part arc so viewers stay engaged through the entire video:

1. **Hook (`hook`)**: Relatable interview scenario + why memorizing fails + quick preview of the 3 methods.
2. **Problem Setup (`problem`)**:
   - Step 0: Show the input & target visually in plain English.
   - Step 1: Highlight the answer on the example.
   - Step 2: Pop the key rule or edge case (e.g., *"You cannot use the same position twice"*).
3. **Method 1 — Brute Force (`brute`)**:
   - Intro micro-segment + 1 micro-segment per dry-run step with moving pointers & active Python code line.
4. **Why It Slows Down (`why-slow`)**:
   - Visual scale-shock card (e.g., animated counter ramping from `100` to `50,000,000` checks for `10,000` items).
5. **Method 2 — Better (`better`)**:
   - Bridge question (*"How do we stop checking every pair?"*) + step-by-step dry-run micro-segments + speed improvement callout.
6. **Method 3 — Optimal (`optimal`)**:
   - Bridge question (*"Can we do this in one single pass?"*) + step-by-step dry-run micro-segments + live code-line highlight.
7. **Interview Tip & Recap (`recap`)**:
   - Highlight the #1 interview trap to avoid + 3-card side-by-side comparison (`Brute Force` vs `Better` vs `Optimal ★ Best Choice`) + `"Try the interactive dry-run yourself on LeetCodeLearn!"`.

---

## 4. Step-by-Step Workflow for a New Video

### Step A: Check/Pre-cache Kokoro-82M Model (If Not Cached)
On Windows, Node's `undici` HTTP/2 fetch can drop large Hugging Face downloads (`UND_ERR_RES_CONTENT_LENGTH_MISMATCH`). If `videos/node_modules/@huggingface/transformers/.cache/onnx-community/Kokoro-82M-v1.0-ONNX/onnx/model_q4.onnx` is missing, download via `curl.exe --http1.1`:

```powershell
$base = "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main"
$cache = "d:\Github\leetcode-videos-website\videos\node_modules\@huggingface\transformers\.cache\onnx-community\Kokoro-82M-v1.0-ONNX"
New-Item -ItemType Directory -Force -Path "$cache\onnx", "$cache\voices" | Out-Null
curl.exe --http1.1 -fsSL "$base/config.json" -o "$cache\config.json"
curl.exe --http1.1 -fsSL "$base/tokenizer.json" -o "$cache\tokenizer.json"
curl.exe --http1.1 -fsSL "$base/tokenizer_config.json" -o "$cache\tokenizer_config.json"
curl.exe --http1.1 -fsSL "$base/voices/af_heart.bin" -o "$cache\voices\af_heart.bin"
curl.exe --http1.1 -fL "$base/onnx/model_q4.onnx" -o "$cache\onnx\model_q4.onnx"
```

### Step B: Write Script & Generate Audio
1. Update or parameterize `videos/scripts/generate-audio.mjs` for `<slug>` (saving WAVs to `videos/public/audio/<slug>/` and manifest to `videos/src/<slug>Manifest.json`).
2. Run:
   ```powershell
   cd d:\Github\leetcode-videos-website\videos
   node scripts/generate-audio.mjs
   ```

### Step C: Build `<Problem>Video.tsx` & Register in `Root.tsx`
1. Create `videos/src/<Problem>Video.tsx` using `ClayPrimitives.tsx` and the generated manifest.
2. Register `<Composition id="<ProblemId>" ... durationInFrames={manifest.totalFrames} fps={manifest.fps} width={1920} height={1080} />` in `videos/src/Root.tsx`.

### Step D: Render MP4
Close any media player holding `videos/out/<slug>.mp4` open (otherwise Remotion's final rename fails with `EPERM`), then run:

```powershell
cd d:\Github\leetcode-videos-website\videos
npx remotion render <ProblemId> out/<slug>.mp4
```

### Step E: Commit Source Files
Commit `videos/src/*`, `videos/scripts/*`, and `videos/package.json` (`videos/out/`, `videos/node_modules/`, and `videos/public/audio/` remain gitignored).
