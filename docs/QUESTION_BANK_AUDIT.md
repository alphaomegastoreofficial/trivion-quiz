# TRIVION Question Bank Audit

Audit date: 2027-01-01  
Branch: `feature/trivion-playstore-release`  
Question bank commit: `bd374e96dd8d99bf63a28236ab1db21565b958e0`  
Question bank blob SHA: `65146c1dc2f9a62b5dd470d97dc7d9698c421a95`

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
| Sports | 63 | 800 | 737 |
| Trivia | 73 | 800 | 727 |
| Economics | 113 | 800 | 687 |
| **Total** | **1,021** | **8,800** | **7,779** |

Culture was selected for the previous production batch because it was tied for the lowest category count (63). That batch added 50 questions, taking Culture to 113. Sports remains at 63 and is the next underfilled category to audit and prioritise. Economics has now reached 113 after quality remediation and a new batch.

## Latest production batch

### Economics batch — 2027-01-01

- Added exactly 50 new Economics questions, IDs `ECO-064` through `ECO-113`.
- Total bank after commit: 1,021 questions; Economics: 113/800.
- New batch difficulty: 10 easy, 33 medium, 7 hard.
- Answer-key distribution: A=13, B=13, C=12, D=12.
- All new records contain bilingual question text, four independently written bilingual options, one answer key, and bilingual explanations.
- Existing Economics records `ECO-045`, `ECO-047`, `ECO-048`, `ECO-050`–`ECO-054`, `ECO-056`–`ECO-058` were corrected for content overlap and/or English option fields copied from Indonesian. `ECO-045` was revised again to distinguish disinflation from deflation after an exact English prompt collision was detected.
- Production commit: `e1f72a9c535cfde7154c9535f4a523be3bbc3d54`; final balancing commit: `bd374e96dd8d99bf63a28236ab1db21565b958e0`.
- Re-fetched verification: 1,021 records, 1,021 unique IDs, 50 records in the new batch, and no structural or exact question-text duplicate errors.


- Category: Culture (`culture`)
- Added: exactly 50 new questions
- IDs: `CUL-064` through `CUL-113`
- Difficulty distribution within the new batch: 20 easy, 27 medium, 3 hard.
- Question-bank commit: `cb558452b5a0a3c3c4e6e2fe8a870134bfa11f79`
- The batch uses bilingual question text, four bilingual options, one answer key, and bilingual explanations.
- Answer-key distribution is balanced: A=13, B=13, C=12, D=12.
- No exact question-text duplicate was found between the new batch and existing Culture questions.
- A token-overlap screening at a 0.55 Jaccard threshold, after removing common Indonesian/English function words, returned no candidate pairs between the new batch and existing Culture questions or within the new batch.
- All 50 new IDs are unique and follow the `CUL-` prefix.

These automated checks do not independently prove factual accuracy, perfect translation equivalence, or the absence of every possible semantic duplicate. Editorial and source review remain necessary.

## Structural audit observations

- The JSON root is an array containing 971 question records.
- All 971 IDs are unique.
- All records use one of the 11 recognized categories.
- All records have an allowed difficulty value (`easy`, `medium`, or `hard`).
- All records have non-empty Indonesian and English question text and explanations.
- All records have four options (A–D), each with non-empty Indonesian and English text.
- All answer keys are one of A, B, C, or D.
- The new Culture batch was re-fetched from GitHub after commit and independently checked for count, ID range, category, bilingual fields, option fields, and answer-key format.

These checks establish structural consistency only. They do not establish factual accuracy or semantic uniqueness across the entire bank.

## Existing semantic duplicate review

The previous audit's token-overlap screening identified 50 same-category question pairs for manual review. This candidate list is not a finding that all pairs are duplicates; some pairs differ in meaningful facts, numbers, or requested properties.

Examples that deserve review include:

- Culture: CUL-038 / CUL-052 (regional language in West Java).
- Culture: CUL-054 / CUL-063 and CUL-057 / CUL-063 (origin of the sasando).
- Culture: CUL-009 / CUL-045 (UNESCO recognition year for Indonesian batik).
- Culture: CUL-050 / CUL-059 (material used for wayang kulit).
- History: HIS-010 / HIS-063 (Srivijaya as a maritime kingdom).
- General: GEN-058 / GEN-086 (the Indonesian state audit institution).
- Sports: SPO-051 / SPO-057 (the clay-court Grand Slam tournament).

The repository validator detects exact duplicate question text but does not detect paraphrases or establish that two questions test distinct knowledge. Human semantic review remains required before accepting future batches.

## Culture difficulty distribution after the new batch

| Difficulty | Count |
|---|---:|
| Easy | 48 |
| Medium | 51 |
| Hard | 14 |
| **Total** | **113** |

## CI status

The latest question-bank balancing commit triggered the following GitHub Actions workflows:

- Validate TRIVION Question Bank — run #110, queued at the latest check.
- TRIVION Security Baseline — run #103, in progress at the latest check.
- Build TRIVION Android App Bundle — run #27, pending at the latest check.

These workflows had not completed at the time of this audit update. Their conclusions must be rechecked before reporting final CI status.

usions must be checked before reporting CI success.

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
- Re-fetch and verify the committed file after every successful batch.
- Do not claim CI passed unless a workflow run for the relevant commit confirms it.
- Use release validation only when all 11 category counts are exactly 800.

## Audit conclusion

The bank now contains 971 of 8,800 target questions. The Culture batch CUL-064–CUL-113 has been committed and its stored contents have been re-fetched and structurally verified. The next balanced production priority is one of the still least-populated categories, Sports or Economics (63 each), but the existing records in those categories require careful review for repeated prompts and bilingual quality before adding new questions.
