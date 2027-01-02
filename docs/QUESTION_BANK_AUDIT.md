# TRIVION Question Bank Audit

Audit date: 2027-01-01  
Branch: `feature/trivion-playstore-release`  
Latest question-bank commit: `b485e56add998d3c36016f72b47d2997faeafc6f`  
Latest question-bank blob SHA: `7579c518097ce09893f837768af8b5f0804524ed`

## Target

The release target is exactly 800 questions in each of 11 categories (8,800 total).

## Verified current baseline

| Category | Current | Target | Remaining |
|---|---:|---:|---:|
| General | 205 | 800 | 595 |
| Science | 85 | 800 | 715 |
| Technology | 114 | 800 | 686 |
| History | 74 | 800 | 726 |
| Geography | 114 | 800 | 686 |
| Mathematics (`math`) | 94 | 800 | 706 |
| Nature | 73 | 800 | 727 |
| Culture | 113 | 800 | 687 |
| Sports | 113 | 800 | 687 |
| Trivia | 73 | 800 | 727 |
| Economics | 113 | 800 | 687 |
| **Total** | **1,171** | **8,800** | **7,629** |

Nature and Trivia are currently the least-populated categories at 73/800 each. History follows at 74/800. The next category should be selected after reviewing the existing records in those tied-low categories.

## Latest production batch

### Geography — 2027-01-01

- Added exactly 50 questions, IDs `GEO-065` through `GEO-114`.
- Geography increased from 64 to 114; total bank increased from 1,121 to 1,171.
- Difficulty distribution: 20 easy, 25 medium, 5 hard.
- Answer-key distribution: A=13, B=13, C=12, D=12.
- Every new record has independently written Indonesian and English question text, four bilingual options, one answer key, and bilingual explanation.
- Production commit: `b485e56add998d3c36016f72b47d2997faeafc6f`.
- Full-bank structural checks and exact-prompt checks passed after the commit.
- One token-overlap candidate remains: `GEO-066` / `GEO-052`; both mention lakes, but one tests Lake Baikal's country and the other tests the countries bordering Lake Titicaca. They are distinct learning objectives.

### Geography quality remediation

- Revised 15 existing records while preserving IDs: `GEO-013`, `GEO-014`, `GEO-019`, `GEO-020`, `GEO-033`, `GEO-046`, `GEO-048`, `GEO-051`, `GEO-052`, `GEO-054`, `GEO-057`, `GEO-058`, `GEO-059`, `GEO-061`, and `GEO-063`.
- Removed repeated topics involving the Andes, Prime Meridian, Japan/Tokyo, Sahara, Nile, Istanbul, Indonesian highest mountain, Lake Toba, and Sunda Strait.
- Replaced them with distinct topics including the Pyrenees, topographic contour lines, Sea of Japan, Great Barrier Reef, Strait of Gibraltar, Rio Grande, Makassar, Atacama Desert, Lake Titicaca, Red Sea, Petra, Arctic Circle, Kilimanjaro, Arabian Desert, and Adriatic Sea.
- Corrected English translations of options in `GEO-047`, `GEO-049`, and `GEO-055`.
- A subsequent exact-prompt scan found no exact duplicate Indonesian or English questions in Geography.

### Technology — 2027-01-01

- Added exactly 50 questions, IDs `TEC-065` through `TEC-114`.
- Technology increased from 64 to 114.
- Difficulty distribution: 19 easy, 26 medium, 5 hard.
- Answer-key distribution: A=13, B=13, C=12, D=12.
- Production commit: `ecfc5bb98dddd6caceed4f2b3f5516def5f7c2ee`.
- Editorial refinement after overlap screening: `5fbfa2a910f951abe3f53ebe12734013c2ff2f61`.
- Existing prompts revised to remove repeated concepts or improve bilingual quality: `TEC-010`, `TEC-012`, `TEC-034`, `TEC-038`, `TEC-044`, `TEC-046`, `TEC-053`, `TEC-054`, `TEC-056`, `TEC-057`, `TEC-058`, `TEC-063`, and `TEC-064`.
- `TEC-075` and `TEC-079` were refined after semantic-overlap screening.
- Full-bank structural checks and exact-prompt checks passed after the refinement.

### Sports — 2027-01-01

- Added exactly 50 questions, IDs `SPO-064` through `SPO-113`.
- Sports increased from 63 to 113.
- Difficulty distribution: 19 easy, 27 medium, 4 hard.
- Answer-key distribution: A=13, B=13, C=12, D=12.
- Production commit: `8d787328b2c21951851b910179b4f9c56be43512`.
- Editorial refinement: `d8e3d49159415199b7e96d10cea38485a622ccf0`.
- Updated `SPO-072`, `SPO-073`, `SPO-088`, and `SPO-090` to move away from prompts too close to earlier Sports records.
- Remaining token-overlap candidate `SPO-065` / `SPO-005` tests different basketball scoring actions (three-point field goal versus free throw).

### Economics — previous batch

- Added exactly 50 questions, IDs `ECO-064` through `ECO-113`.
- Economics increased from 63 to 113.
- Difficulty distribution: 10 easy, 33 medium, 7 hard.
- Answer-key distribution: A=13, B=13, C=12, D=12.
- Production commit: `e1f72a9c535cfde7154c9535f4a523be3bbc3d54`.

### Culture — previous batch

- Added exactly 50 questions, IDs `CUL-064` through `CUL-113`.
- Culture increased from 63 to 113.
- Difficulty distribution: 20 easy, 27 medium, 3 hard.
- Answer-key distribution: A=13, B=13, C=12, D=12.
- Production commit: `cb558452b5a0a3c3c4e6e2fe8a870134bfa11f79`.

## Earlier quality remediation

### Sports

Earlier remediation rebuilt `SPO-025` through `SPO-044`, replaced repeated or weak prompts in `SPO-046`, `SPO-047`, `SPO-048`, `SPO-053`, `SPO-055`, `SPO-056`, `SPO-057`, `SPO-059`, `SPO-060`, `SPO-061`, and `SPO-062`, and corrected bilingual option fields in `SPO-052` and `SPO-054`.

### Economics

Existing records were corrected for English options copied from Indonesian, repeated concepts, and one exact English prompt collision. Updated IDs included `ECO-045`, `ECO-047`, `ECO-048`, `ECO-050`–`ECO-054`, and `ECO-056`–`ECO-058`. The deflation prompt was revised to distinguish disinflation from deflation. A repeated budget-surplus item was replaced with a Pigouvian-tax question.

## Structural audit observations

The latest re-fetched `data/questions.json` contains 1,171 records. Local structural checks confirmed:

- 1,171 unique IDs.
- All records use one of the 11 recognized categories.
- All difficulty values are `easy`, `medium`, or `hard`.
- All records have non-empty Indonesian and English question text and explanations.
- All records have four options (A–D), each with non-empty Indonesian and English text.
- All answer keys are A, B, C, or D.
- No exact duplicate Indonesian or English question prompts were found in the full bank.
- Category counts match the baseline table above.
- The latest Geography batch has exactly 50 records and balanced answer positions.

These checks establish structural consistency only. They do not independently prove factual accuracy, answer correctness, perfect translation equivalence, option clarity, or the absence of every semantic duplicate.

## Semantic review notes

Token-overlap screening produces candidates, not definitive duplicate findings. Human review must distinguish similar wording from repeated knowledge. The repository validator detects exact duplicate question text but does not detect paraphrases or establish whether two questions test distinct knowledge.

## CI status

For the latest question-bank commit `b485e56add998d3c36016f72b47d2997faeafc6f`, the latest observed GitHub Actions state was:

- Validate TRIVION Question Bank — run #129: in progress.
- TRIVION Security Baseline — run #122: in progress.
- Build TRIVION Android App Bundle — run #42: pending.

Recheck these workflows before claiming that the current commit passed.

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

The bank contains 1,171 of the 8,800 target questions. New batches have been added to Sports, Technology, and Geography, with 50 questions per category. Sports, Technology, and Geography remediation is recorded. Nature and Trivia are the next least-populated categories at 73/800; inspect their existing content before selecting the next batch. The latest CI runs are not yet complete.

## Repository recheck — 2027-01-02

The previous audit conclusion above is historical and has been superseded by this repository recheck. The current `data/questions.json` contains **1,221 questions**. Current category counts are:

| Category | Current | Target | Remaining |
|---|---:|---:|---:|
| General | 205 | 800 | 595 |
| Science | 85 | 800 | 715 |
| Technology | 114 | 800 | 686 |
| History | 74 | 800 | 726 |
| Geography | 114 | 800 | 686 |
| Mathematics | 94 | 800 | 706 |
| Nature | 123 | 800 | 677 |
| Culture | 113 | 800 | 687 |
| Sports | 113 | 800 | 687 |
| Trivia | 73 | 800 | 727 |
| Economics | 113 | 800 | 687 |
| **Total** | **1,221** | **8,800** | **7,579** |

The next production category should be selected by actual underfill: Trivia (73), then History (74), then Science (85). Each production cycle must add exactly 50 new questions to one category, never exceed 800 per category, and revalidate the complete bank before commit. The latest code commit observed during this recheck is `d05817c9ceb1e7c3524203c98917ffbf44f7cb2c`; it updates gameplay timing and is not a question-bank batch. Do not infer question-bank CI status from that code commit. The validator checks structural integrity but does not prove factual accuracy, translation equivalence, or semantic uniqueness; editorial review remains required.

## Trivia quality remediation — 2027-01-02

A focused editorial pass was committed in `data/questions.json` as `5426ee1b938f22204cdf40a08044876ce8fc4512`.

- Replaced the exact cross-category duplicate in `TRI-050` (official currency of Japan, already present as `GEN-004`) with a bibliography question.
- Replaced the exact cross-category duplicate in `TRI-057` (shortest planetary orbital period, already present as `SCI-070`) with a panorama-stitching question.
- Rebuilt answer options and explanations for `TRI-035`, `TRI-036`, `TRI-037`, `TRI-038`, `TRI-039`, `TRI-040`, `TRI-041`, `TRI-042`, `TRI-045`, and `TRI-048` to remove unrelated distractors and improve factual explanations.
- Verified the full bank still has 1,221 records, all IDs remain unique, and no exact duplicate question text remains within the bank by language-normalised comparison.

This editorial pass does not constitute proof that every fact or translation is correct, nor does exact-text checking establish full semantic uniqueness. The next production batch remains exactly 50 new Trivia questions (`TRI-074`–`TRI-123`), and must be separately validated before commit. CI status for this remediation commit must be checked before marking it passed.
