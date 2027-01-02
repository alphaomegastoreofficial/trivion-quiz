# TRIVION — THE ULTIMATE QUIZ EXPERIENCE

**Developed by Alpha Omega Store**

TRIVION adalah game kuis mobile bilingual (Bahasa Indonesia dan English) yang dirancang untuk menghadirkan pengalaman belajar dan bermain yang informatif, interaktif, stabil, aman, serta dapat digunakan secara online maupun offline.

## 1. Project Information

- Project Name: TRIVION
- Developer: Alpha Omega Store
- Genre: Educational Quiz Game
- Platform: Android (planned), PWA
- Languages: Indonesian & English
- Architecture: Hybrid Online + Offline
- Question Bank Target: 8,800 Questions
- Categories: 11

## 2. Official Categories

1. General
2. Science
3. Technology
4. History
5. Geography
6. Mathematics
7. Nature
8. Culture
9. Sports
10. Trivia
11. Economics

Each category targets 800 verified questions.

## 3. Core Gameplay

- Multiple-choice questions (A–D).
- Three difficulty levels: Easy, Medium, Hard.
- Configurable question timers.
- Optional unlimited-time mode.
- Bilingual questions, answers, and explanations.
- Score and progress tracking.
- Leaderboard.
- Offline casual gameplay.
- Online ranked gameplay.
- Accessibility settings.

## 4. Question Bank Standards

All questions must:
- Have unique identifiers.
- Provide Indonesian and English content.
- Use four answer options (A–D).
- Have one verified correct answer.
- Include meaningful explanations.
- Avoid duplicates and fabricated facts.

Calculation-based questions must include verified formulas, variable definitions, units, substitutions, and step-by-step solutions.

## 5. Hybrid Online and Offline Architecture

Offline gameplay supports cached application content and provisional local scores.

Online services are responsible for authoritative score validation, user accounts, synchronized progress, and official leaderboard records.

Local device storage must not be trusted as the authority for competitive scores or sensitive account data.

## 6. Security Principles

TRIVION follows a layered security approach:

1. Hosting and network protection.
2. Application security and input validation.
3. Service worker and cache integrity.
4. Game integrity and score validation.
5. Backend authentication and authorization.
6. Repository and software supply-chain security.
7. Automated testing and security auditing.

No system is considered completely secure without continuous testing and maintenance.

## 7. Development Principles

- Quality over speed.
- Accurate and verified educational content.
- Stable and reliable gameplay.
- Accessible and responsive interface.
- Fair competition.
- Secure data handling.
- Maintainable and updateable architecture.
- Thorough testing before release.

## 8. Development Status

TRIVION is under active development.

Planned production milestones:
- Repository and documentation cleanup.
- Completion of the 8,800-question bank.
- Application feature integration.
- Backend implementation.
- Security testing.
- Android packaging.
- Google Play release preparation.

## 9. Android release signing

The current CI pipeline produces an unsigned Android App Bundle for packaging verification. A signed Google Play release requires a separately reviewed upload-key setup and protected GitHub Actions secrets. See [docs/ANDROID_RELEASE_SIGNING.md](docs/ANDROID_RELEASE_SIGNING.md) for the release signing requirements and checklist.

## 10. Copyright

TRIVION is developed and maintained by **Alpha Omega Store**.

All project identity and developer attribution must remain under Alpha Omega Store.
