# TRIVION Question Bank Audit

Audit date: 2027-01-01  
Branch: `feature/trivion-playstore-release`  
Latest observed commit: `d05817c9ceb1e7c3524203c98917ffbf44f7cb2c`  
Question bank: `data/questions.json`  
Question bank blob SHA: `d76b3599b7f626612ff86954a926455f0d6c88d8`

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
| Culture | 63 | 800 | 737 |
| Sports | 63 | 800 | 737 |
| Trivia | 73 | 800 | 727 |
| Economics | 63 | 800 | 737 |
| **Total** | **921** | **8,800** | **7,879** |

The three least-populated categories are Culture, Sports, and Economics (63 each). Technology and Geography each contain 64. Balanced production should prioritize these least-populated categories, one category per batch, with exactly 50 new questions per batch.

## Structural audit observations

- The JSON root is an array containing 921 question records.
- All 921 IDs are unique.
- All records use one of the 11 recognized categories.
- All records have an allowed difficulty value (`easy`, `medium`, or `hard`).
- All records have non-empty Indonesian and English question text and explanations.
- All records have four options (A–D), each with non-empty Indonesian and English text.
- All answer keys are one of A, B, C, or D.
- No exact duplicate question text was found within a category after lowercase, Unicode normalization, punctuation removal, and whitespace normalization.

These checks establish structural consistency only. They do not establish factual accuracy or semantic uniqueness.

## Semantic duplicate review

A token-overlap screening (Jaccard similarity threshold 0.68) identified 50 same-category question pairs for manual review. This is a candidate list, not a finding that all 50 pairs are duplicates: some pairs differ in meaningful facts, numbers, or requested properties.

Examples that deserve review include:

- Culture: CUL-038 / CUL-052 (regional language in West Java).
- Culture: CUL-054 / CUL-063 and CUL-057 / CUL-063 (origin of the sasando).
- Culture: CUL-009 / CUL-045 (UNESCO recognition year for Indonesian batik).
- Culture: CUL-050 / CUL-059 (material used for wayang kulit).
- History: HIS-010 / HIS-063 (Srivijaya as a maritime kingdom).
- General: GEN-058 / GEN-086 (the Indonesian state audit institution).
- Sports: SPO-051 / SPO-057 (the clay-court Grand Slam tournament).

The existing validator detects exact normalized question-text duplicates, but does not detect paraphrases or establish that two questions test distinct knowledge. Human semantic review remains required before accepting new batches.

## Difficulty distribution

| Category | Easy | Medium | Hard |
|---|---:|---:|---:|
| General | 83 | 82 | 40 |
| Science | 42 | 32 | 11 |
| Technology | 30 | 24 | 10 |
| History | 31 | 32 | 11 |
| Geography | 34 | 20 | 10 |
| Mathematics | 24 | 50 | 20 |
| Nature | 32 | 28 | 13 |
| Culture | 28 | 24 | 11 |
| Sports | 30 | 24 | 9 |
| Trivia | 37 | 24 | 12 |
| Economics | 24 | 28 | 11 |

## CI status

The latest observed commit is `d05817c9ceb1e7c3524203c98917ffbf44f7cb2c`. A lookup for GitHub Actions runs associated with this commit and the `push` event returned no workflow runs. Therefore, CI status for this exact commit is unconfirmed; do not infer a pass from earlier commits.

## Validator coverage and limitations

`scripts/validate-question-bank.mjs` checks JSON structure, unique IDs, category prefixes, allowed categories and difficulty values, bilingual question and explanation text, four bilingual options, answer-key format, calculation worked-solution structure, and the 800-question category ceiling. Its release mode additionally requires exactly 800 questions in every category.

The validator does not independently verify facts, translation equivalence, answer correctness, option ambiguity, or semantic/paraphrase duplication. These require editorial review and appropriate source checking.

## Production controls

- Never exceed 800 questions in any category.
- Produce exactly 50 new questions in one category per batch.
- Select the next category using the latest category counts; prioritize the categories most behind.
- Review existing questions for exact and semantic overlap before drafting.
- Preserve bilingual question text, four bilingual options, one correct answer, and bilingual explanations.
- Quantitative questions must include a bilingual worked solution with formula, result, and bilingual steps, following the repository schema.
- Validate the full bank and inspect the diff before every write.
- Re-fetch and verify the committed file after every successful batch.
- Do not claim CI passed unless a workflow run for the relevant commit confirms it.
- Use release validation only when all 11 category counts are exactly 800.

## Audit conclusion

The current bank is structurally consistent under the checks performed, but it is far from the 8,800-question target and has semantic-duplicate candidates requiring editorial review. The next production batch should not be drafted by merely rephrasing these existing prompts. Select a genuinely distinct topic within one of the least-populated categories and verify all 50 questions before committing.
