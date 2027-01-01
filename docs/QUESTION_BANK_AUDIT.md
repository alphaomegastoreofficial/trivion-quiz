# TRIVION Question Bank Audit

Audit date: 2027-01-01  
Branch: `feature/trivion-playstore-release`  
Latest question-bank commit: `d8e3d49159415199b7e96d10cea38485a622ccf0`  
Latest question-bank blob SHA: `d8e060ac182abe420dbb659517a16fded66571ac`

## Target

The release target is exactly 800 questions in each of 11 categories (8,800 total).

## Verified current baseline

| Category | Current | Target | Remaining |
|---|---:|---:|---:|
| General | 205 | 800 | 595 |
| Science | 85 | 800 | 715 |
| Technology | 64 | 800 | 736 |
| History | 74 | 800 | 726 |
| Geography | 64 | 800 | 736 |
| Mathematics (`math`) | 94 | 800 | 706 |
| Nature | 73 | 800 | 727 |
| Culture | 113 | 800 | 687 |
| Sports | 113 | 800 | 687 |
| Trivia | 73 | 800 | 727 |
| Economics | 113 | 800 | 687 |
| **Total** | **1,071** | **8,800** | **7,729** |

Technology, Geography, and Sports are the three least-populated categories at the current baseline (Sports has just reached 113 after this batch; Technology and Geography remain at 64). The next production choice should be made from the latest counts and after reviewing the existing content in the selected category.

## Latest production batch

### Sports — 2027-01-01

- Added exactly 50 questions, IDs `SPO-064` through `SPO-113`.
- Sports increased from 63 to 113; total bank increased from 1,021 to 1,071.
- Difficulty distribution: 19 easy, 27 medium, 4 hard.
- Answer-key distribution after balancing: A=13, B=13, C=12, D=12.
- Each record has independently written Indonesian and English question text, four bilingual options, one answer key, and bilingual explanation.
- Production commit: `8d787328b2c21951851b910179b4f9c56be43512`.
- Answer-position balancing and randomization commits: `f99f2ec492a3d1d0d3aa748c9f285625b51ae93b` and `48189965e668c99845d7360291ed53a709901ff2`.
- Editorial refinement after semantic-overlap screening: `d8e3d49159415199b7e96d10cea38485a622ccf0`.
- Updated `SPO-072`, `SPO-073`, `SPO-088`, and `SPO-090` to move away from prompts too close to earlier Sports records.
- The remaining token-overlap candidate `SPO-065` / `SPO-005` concerns different basketball scoring actions (three-point field goal versus free throw); it is retained as a distinct learning point.

### Economics — previous batch

- Added exactly 50 questions, IDs `ECO-064` through `ECO-113`.
- Economics increased from 63 to 113.
- Difficulty distribution: 10 easy, 33 medium, 7 hard.
- Answer-key distribution: A=13, B=13, C=12, D=12.
- Production commit: `e1f72a9c535cfde7154c9535f4a523be3bbc3d54`.
- Answer-distribution balancing commit: `bd374e96dd8d99bf63a28236ab1db21565b958e0`.

### Culture — previous batch

- Added exactly 50 questions, IDs `CUL-064` through `CUL-113`.
- Culture increased from 63 to 113.
- Difficulty distribution: 20 easy, 27 medium, 3 hard.
- Answer-key distribution: A=13, B=13, C=12, D=12.
- Production commit: `cb558452b5a0a3c3c4e6e2fe8a870134bfa11f79`.

## Quality remediation

### Sports

- Previously rebuilt `SPO-025` through `SPO-044` with relevant distractors, bilingual options, and explanations.
- Replaced repeated or weak prompts in `SPO-046`, `SPO-047`, `SPO-048`, `SPO-053`, `SPO-055`, `SPO-056`, `SPO-057`, `SPO-059`, `SPO-060`, `SPO-061`, and `SPO-062`.
- Corrected bilingual option fields in `SPO-052` and `SPO-054`.
- Current Sports semantic screening leaves one moderate token-overlap candidate (`SPO-065` / `SPO-005`), which is conceptually distinct: a three-point field goal versus a free throw.

### Economics

Existing records were corrected for English options copied from Indonesian, repeated concepts, and one exact English prompt collision. Updated IDs included `ECO-045`, `ECO-047`, `ECO-048`, `ECO-050`–`ECO-054`, and `ECO-056`–`ECO-058`. The deflation prompt was revised to distinguish disinflation from deflation. A repeated budget-surplus item was replaced with a Pigouvian-tax question.

## Structural audit observations

The latest re-fetched `data/questions.json` contains 1,071 records. Local structural checks confirmed:

- 1,071 unique IDs.
- All records use one of the 11 recognized categories.
- All difficulty values are `easy`, `medium`, or `hard`.
- All records have non-empty Indonesian and English question text and explanations.
- All records have four options (A–D), each with non-empty Indonesian and English text.
- All answer keys are A, B, C, or D.
- No exact duplicate Indonesian or English question prompts were found in the full bank.
- Category counts match the baseline table above.
- The new Sports batch has exactly 50 records and a balanced answer-key distribution.

These checks establish structural consistency only. They do not independently prove factual accuracy, answer correctness, perfect translation equivalence, option clarity, or the absence of every semantic duplicate.

## Semantic review notes

Token-overlap screening produces candidates, not definitive duplicate findings. The current Sports candidate `SPO-065` / `SPO-005` asks about different basketball scoring actions and is retained as conceptually distinct. The earlier candidates involving backstroke start/body position, archery equipment/arrow function, individual-medley order, and rugby try/conversion were revised to distinct topics.

The repository validator detects exact duplicate question text but does not detect paraphrases or establish whether two questions test distinct knowledge. Human semantic review remains required.

## CI status

For the latest question-bank commit and its subsequent editorial refinement, the latest observed GitHub Actions state was:

- Validate TRIVION Question Bank — run #121: queued.
- TRIVION Security Baseline — run #114: in progress.
- Build TRIVION Android App Bundle — run #36: pending.

Recheck these workflows before claiming that the current commit passed. The earlier commit's three workflows had completed successfully, but those results do not replace CI verification for this latest change.

## Validator coverage and limitations

`scripts/validate-question-bank.mjs` checks JSON structure, unique IDs, category prefixes, allowed categories and difficulty values, bilingual question and explanation text, four bilingual options, answer-key format, calculation worked-solution structure, and the 800-question category ceiling. Its release mode additionally requires exactly 800 questions in every category.

The validator does not independently verify facts, translation equivalence, answer correctness, option ambiguity, or semantic/paraphrase duplication. These require editorial review and appropriate source checking.

## Production controls

- Never exceed 800 questions in any category.
- Produce exactly 50 new questions in one category per batch.
- Select the next category using the latest category counts; prioritise the categories most behind.
- Review existing questions for exact and semantic overlap before drafting.
- Preserve bilingual question text, four bilingual options, one correct answer, and bilingual explanations.
- Quantitative questions must include a bilingual worked solution with formula, result, and bilingual steps, following the repository schema.
- Validate the full bank and inspect the diff before every write.
- Balance correct-answer positions and avoid predictable answer patterns.
- Re-fetch and verify the committed file after every successful batch.
- Do not claim CI passed unless a workflow run for the relevant commit confirms it.
- Use release validation only when all 11 category counts are exactly 800.

## Audit conclusion

The bank contains 1,071 of the 8,800 target questions. The Sports batch `SPO-064`–`SPO-113` is committed and structurally verified. Sports and Economics quality remediation has been recorded. The latest workflow runs are still queued/in progress/pending and must be rechecked. The next least-populated categories are Technology and Geography at 64/800; inspect their existing records before selecting the next 50-question batch.
