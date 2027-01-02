# TRIVION Gameplay Audit

Scope: source-level review of `src/js/app.js` on
`feature/trivion-playstore-release`. This is not a physical-device test.

## Findings and changes

### 1. Duplicate answer and progression protection

The answer handler rejects input after the current question has been answered.
The progression handler also clears the readiness flag before advancing. These
guards prevent rapid repeated answer taps and repeated next-question taps from
counting or advancing more than once in the same game state.

Status: source guards verified. Real-device rapid-tap testing remains required.

### 2. Timer deadline and background suspension

The timer already uses an absolute deadline rather than decrementing a counter.
A remaining race was identified: after Android/WebView background throttling,
a player could potentially tap an answer after the deadline but before the
interval callback processed the timeout.

Changes:
- Timer updates are centralized in `syncTimerWithDeadline()`.
- The timer is synchronized when the document becomes visible again.
- The answer handler checks the absolute deadline before accepting an answer;
  a late answer is converted into a timeout.

Status: source fix committed. Android background/foreground behavior still
requires device testing.

### 3. Score and statistics consistency

The answer handler changes score and correct/wrong counters only after the
answered guard. Timeout increments the wrong counter once and marks the
question answered. Game completion is guarded by `gameActive`, preventing
repeated result persistence from repeated finish calls.

Status: source review completed; storage quota and process interruption tests
remain required.

### 4. Question progression and anti-repetition history

A premature history update was found: the previous selection function marked
all questions in a selected batch as played before the player had actually
seen them. Exiting early could therefore cause unseen questions to be skipped
until the next cycle.

Change:
- Question history is now recorded when each question is rendered.
- Questions selected for later in the batch are not marked as played early.

Status: source fix committed. Full-cycle and interrupted-game tests remain
required.

### 5. Local storage and recovery

The application wraps localStorage reads/writes and JSON parsing in try/catch
blocks, and validates basic leaderboard/statistics values.

A robustness issue was identified in accessibility settings: malformed saved
JSON values such as `null`, arrays, or unsupported text-size values could
reach UI code without normalization.

Changes:
- Accessibility settings are normalized to an allowlisted text size and
  strict boolean values before use.
- Failed setting and JSON writes now announce a bilingual warning through the
  app's accessible live region instead of failing silently. The warning tells
  the player that the current change or game result may not have been saved.

Status: source-level improvements committed. Recovery after storage denial,
quota exhaustion, corrupted values, and app process recreation still requires
controlled tests. The warning does not make an unsuccessful write durable.

### 6. Small-screen layout and navigation

The source uses responsive CSS and semantic screen sections, but a reliable
small-screen assessment needs rendered screenshots or device/browser testing.
No claim is made that all screen sizes, font scaling, landscape mode, or
Android system navigation have passed.

Status: not yet verified on device.

## Commits

- `a87a6814bfc6b553b5c7c7cbc4e342c8bb9abb52` — enforce timer deadline after
  app resumes; normalize accessibility settings.
- `da8291b5be0aa8fe4c4debd5988b07fb2f49f7cf` — record questions when they
  are displayed rather than when a batch is selected.
- `42d4efbfb2007a56f4c37e7da78a692b3468f8e0` — announce local storage write
  failures in Indonesian and English.

## Verification still required

1. Confirm CI results for the latest gameplay commit, not only its parent.
2. Test rapid answer taps and rapid next-question taps.
3. Test backgrounding the app past a question deadline, then resuming and
   attempting to answer.
4. Test no-limit and flexible timer modes.
5. Test exiting halfway through a game and verify unseen questions remain
   eligible in the next game.
6. Test storage disabled/full/corrupt and app process recreation.
7. Test narrow Android screens, large system font settings, portrait/landscape,
   and Android back navigation.

## Conclusion

Several concrete source-level correctness issues have been addressed, but
gameplay is **not yet certified as fully tested**. Device testing and CI for
the latest commit remain outstanding.
