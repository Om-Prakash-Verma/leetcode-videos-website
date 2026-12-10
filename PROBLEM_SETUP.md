# Problem Page Setup Guide (Agent Instructions)

Follow these exact steps whenever adding or updating a LeetCode problem page in this repo. Also check `SEO_INSTRUCTIONS.md` for full SEO rules.

## 1. Create the Problem JSON

Add `src/content/problems/<slug>.json` (e.g., `two-sum.json`). The filename `<slug>` becomes the route `/problems/<slug>/` (trailing slash enforced).

Required & SEO schema fields (enforced by `src/content.config.ts`):

```json
{
  "number": 1,
  "title": "Two Sum",
  "difficulty": "Easy",
  "topics": ["Array", "Two Pointers", "Hash Table"],
  "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
  "summary": "Plain-English 1-2 sentence explanation of the goal.",
  "seoTitle": "Two Sum LeetCode Solution — Brute Force, Better & Optimal Explained",
  "seoDescription": "140-160 char plain-English meta description covering approaches and languages.",
  "publishedAt": "2026-12-10",
  "updatedAt": "2026-12-10",
  "youtubeId": "KLlXCFG5TnA",
  "videoTitle": "Two Sum — Step-by-Step Video Walkthrough",
  "optimalComplexity": "O(n)",
  "defaultInput": { "nums": [2, 7, 11, 15], "target": 9 },
  "exampleOutput": [0, 1],
  "takeaways": [
    "Beginner-friendly takeaway 1.",
    "Beginner-friendly takeaway 2."
  ],
  "relatedSlugs": ["add-two-numbers"],
  "faqs": [
    {
      "question": "Beginner-friendly question?",
      "answer": "Plain-English answer."
    }
  ],
  "approaches": [
    {
      "id": "brute-force",
      "name": "Try Every Pair",
      "intuition": "Sentence 1 explaining the idea. Sentence 2 explaining the trade-off.",
      "timeComplexity": "O(n²)",
      "spaceComplexity": "O(1)",
      "videoStart": 0,
      "code": {
        "python": "...",
        "c": "...",
        "cpp": "...",
        "java": "..."
      }
    }
  ]
}
```

### Copy & Formatting Rules
- **Always include 3 approaches — Brute Force → Better → Optimal**: Every problem must show the progression from **Brute Force** (simplest working idea), to **Better** (improved time or space), to **Optimal** (best time/space trade-off), in that exact order. The last item is automatically labeled `★ Best Choice` / `Optimal`.
- **Beginner-friendly English**: Avoid raw code/CS jargon (`j > i`, `===`, `quadratic time`, `complement lookup is O(1)`) in `summary`, `intuition`, and `takeaways`. Keep Big-O notation in `timeComplexity`, `spaceComplexity`, and `optimalComplexity` badges.
- **Keep `intuition` to 2–3 crisp sentences**: The Complexity tab splits `intuition` by sentence into bullet points.
- **Provide all 4 languages**: `python`, `c`, `cpp`, and `java` are all required.
- **`videoStart`**: Seconds into the YouTube video where that approach starts (powers the chapter buttons and `▶ Watch in Video`).

## 2. Add the Interactive Dry-Run Trace

Register `<slug>` in `PROBLEM_TRACES` inside `src/lib/dryRunTraces.ts`:

1. Match each `modes[].id` to the corresponding `approaches[].id` in `<slug>.json` (covering **Brute Force**, **Better**, and **Optimal**) so switching approaches in `ApproachExplorer` automatically switches the dry-run mode.
2. Provide 2–4 `presets` (with `label`, `primary`, and optional `secondary`).
3. Return `DryRunStep[]` using one of the supported `kind` renderers:
   - `array` (array tiles + pointer badges + optional `mapEntries`)
   - `string-window` (character tiles + `windowRange: [L, R]` + `L`/`R` pointers + `mapEntries`)
   - `number-split` (`xVal`, `revVal`, optional `poppedDigit`)
   - `lists` (`lists`, `pairIndices`, `merged`)
4. On each step, include:
   - `note`: Plain-English explanation of what just happened and why (no variable/syntax dump).
   - `activeLine`: 1-based line number in the **Python** solution to highlight in `ApproachExplorer`.
   - `expression` (optional): `{ label, formula, outcome, ok }` for the visual comparison card.
   - `vars`: Short, readable key/value pairs for the watch strip.

## 3. Register Any New Topics (SEO)

If `topics` introduces a new topic slug not yet in `TOPICS_META` (`src/lib/dsaTaxonomy.ts`), add its `summary`, `whenToUse`, `keyPatterns`, and `relatedGuides` so `/topics/<slug>/` renders a complete hub page and is included in `sitemap-topics.xml`.

## 4. Verify & Commit

Run typecheck and static build before committing:

```powershell
npm run check; if ($?) { npm run build }
```

Confirm `/problems/<slug>/index.html` appears in the build output with 0 errors, then commit the changes.
