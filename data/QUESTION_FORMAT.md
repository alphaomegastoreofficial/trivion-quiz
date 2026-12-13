# TRIVION Question Bank Format

## Official category IDs

The application uses these 11 category IDs. Do not introduce aliases or change IDs without updating the application configuration and validator together.

| ID | Category |
| --- | --- |
| `general` | General Knowledge |
| `science` | Science |
| `technology` | Technology |
| `history` | History |
| `geography` | Geography |
| `math` | Mathematics |
| `nature` | Nature |
| `culture` | Culture |
| `sports` | Sports |
| `trivia` | Trivia |
| `economics` | Economics |

The release target is exactly 800 questions in each category (8,800 total). The existing 100 questions must be retained and count toward their respective category totals.

## Required record structure

Every question must have:
- A unique, stable `id`.
- A valid category ID and difficulty (`easy`, `medium`, or `hard`).
- Question text in both `id` and `en`.
- Exactly four answer options (A-D), each in both languages.
- One correct answer key (A-D).
- A meaningful explanation in both languages. The explanation must teach why the answer is correct, not merely repeat it.

## Calculation questions

Set `requiresCalculation` to `true` whenever solving the question requires arithmetic, algebra, a scientific calculation, a chemistry calculation, or an economics calculation. Add a bilingual `workedSolution` object:

```json
{
  "requiresCalculation": true,
  "workedSolution": {
    "formula": {
      "id": "Luas persegi panjang = panjang × lebar",
      "en": "Rectangle area = length × width"
    },
    "variables": {
      "id": {
        "panjang": "7 cm",
        "lebar": "4 cm"
      },
      "en": {
        "length": "7 cm",
        "width": "4 cm"
      }
    },
    "steps": [
      {
        "id": "Masukkan nilai ke rumus: 7 cm × 4 cm.",
        "en": "Substitute the values into the formula: 7 cm × 4 cm."
      },
      {
        "id": "Kalikan 7 dengan 4 sehingga diperoleh 28.",
        "en": "Multiply 7 by 4 to obtain 28."
      }
    ],
    "result": {
      "id": "28 cm²",
      "en": "28 cm²"
    }
  }
}
```

Rules:
1. Use a real, appropriate formula; never invent or alter a formula to fit an answer.
2. Define every symbol and variable, with units where applicable.
3. Show substitutions and calculation steps in a logical order.
4. Check arithmetic, dimensions, rounding, and the final answer.
5. Keep Indonesian and English explanations equivalent in meaning.
6. Do not mark a question as calculation-based unless the full worked solution is present.

## Editorial and quality rules

- Preserve all legacy question IDs and content unless a specific factual or technical correction is documented.
- Do not pad category counts with duplicates, trivial rewordings, ambiguous questions, or fabricated facts.
- Verify factual claims against reliable primary or authoritative sources before adding them. Keep source references with the editorial working record.
- Avoid time-sensitive wording unless the question includes a clear reference date.
- Ensure exactly one answer is defensibly correct.
- Review spelling, translation quality, difficulty, answer key, and explanation before adding a question.
- Treat economics and investment topics as education, not personalized investment recommendations.
