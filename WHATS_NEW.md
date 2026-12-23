# CodeQuest v2 — what changed

v1 looked good but played like a textbook with a quiz: nine pages of reading before the first question,
one multiple-choice question per outcome, answers you could change until they were right, hearts that
never moved, and coding "challenges" that arrived already solved. v2 keeps the syllabus map and replaces
the learning loop and the whole interface.

## The course now follows the student book

- The course map has the Pearson student book's 29 chapters, in the book's order, with its page numbers.
- Each chapter is cut into short lessons: 65 lessons, 208 ideas. Each idea is explained, shown in a worked
  example, then asked about. Many have a table, a diagram or a program with its real output.
- 342 key words, each with a plain meaning, as flip cards (Practice, then Key words) and in search.
- A quiz at the end of each of the six units: 10 mixed questions, no hearts, 8 to pass, and a list of what to study again.
- 879 questions in total. All 89 exam outcomes are covered; `SPECIFICATION_COVERAGE.md` shows where.
- The words, examples, diagrams and questions are our own. Nothing is copied from the book.

## The new interface

The course is drawn as a circuit. Chapters are chips on a track, and every idea is a cell in a memory map
that fills when you prove it. Each of the six units has its own colour everywhere.

- Built for phones first: a bottom tab bar on phones, an icon rail on tablets, a full menu on computers.
- Lessons, questions and results fill the screen, with one clear button at a time.
- Search everything with the search button or Cmd/Ctrl + K: lessons, ideas, key words, challenges, exam questions.
- Coloured code in lessons, labs and the editor.
- Light, dark or "match my device". Optional sounds (off until you turn them on). Motion follows the device setting.
- Every screen has its own address, so the browser's Back button works.
- One stylesheet, `src/ui.css`, replaces eleven that overrode each other.

## The game

| | v1 | v2 |
|---|---|---|
| Lesson | read every page, then a quiz | one idea, then one question, straight away |
| Questions | 89, all multiple choice, never answer D | 879: choose one, type the answer, read the code, put in order; options shuffled |
| Wrong answer | change it until it is right | first answer is final and costs a heart; the idea returns at the end with a different question |
| Hearts | decoration | 5; one back every 10 minutes, or win one with 4 correct Review answers |
| Missed questions | forgotten | Review: they come back after 10 minutes, then 1, 3, 7 and 16 days |
| Mastery | browser said so | the server re-grades every answer before saving |
| Coding | answer already in the editor | 24 challenges with empty starters, graded against visible and hidden tests |
| Written answers | none | Exam marker: 36 questions, 92 marks, marked point by point against a mark scheme |
| Extras | none | Labs (Binary Blitz, Logic Lab, Trace Lab), leaderboard, 12 achievements |

## Graders and auditors

- `src/lib/grade.js` — one definition of "correct" for the four question types, used by browser and server.
- `src/lib/codeGrader.js` — runs a program against a challenge's tests. Pseudocode passes are re-run on the server.
- `src/lib/examMarker.js` — awards marks when an answer contains the ideas in the mark scheme.
- `npm run audit` (`tools/check-content.mjs`) — the content auditor. It runs every read-the-code program and
  every reference solution, checks every mark scheme against its own model answer, and writes
  `AUDIT_REPORT.md` and the "How the questions are checked" panel on the Progress page. A challenge whose starter
  code already passes is rejected.
- `npm test` — 61 tests, including the game rules in `tests/game.test.js`.

## Run it

```
npm install
npm run dev      # app + API on http://localhost:5173
npm test
npm run audit
```

## Bugs fixed from v1

- Clicking an outcome in the learning path now opens that outcome (it always opened the first one).
- The mascot no longer covers the headline on phones; the "Module mastered" button no longer overlaps its icon.
- Three lesson examples used `INPUT` / `OUTPUT` / `←`, which are not Pearson pseudocode and which the app's own
  interpreter rejects. They now use `RECEIVE … FROM KEYBOARD`, `SET … TO` and `SEND … TO DISPLAY`.
- The interpreter's step trace is capped so an endless loop cannot use up memory.

## Found by the second review and fixed

- A module could be passed by guessing every option. Every wrong guess now costs a heart, and the server counts them.
- XP could be farmed by repeating Review or pasting a model answer. Each is now paid once.
- Several people signing up at the same moment lost accounts. Sign-ups now queue, and only failed attempts count toward the limit.
- A short pseudocode program could use up the server's memory. Programs now have size limits.
- Two saves at once could damage the progress file. Saves are now whole-file swaps.
- Python solves still earn XP but do not count on the leaderboard, because the server cannot check them.

## Removed from the package

- `server/data/users.json` and `progress.json` (real people's names, emails and password hashes).
- `work/` (scanned pages of the Pearson student book, which are copyright).

## Honest limits

- The exam marker matches word stems. It can give marks to an answer that swaps two things round. It can credit the right words used wrongly and miss a right answer
  phrased unusually. It says so on screen.
- A Python challenge pass is run in the learner's browser, so the server records it as reported and leaves
  its XP off the leaderboard. Solving it in pseudocode as well makes it count.
- Accounts and progress are still JSON files on one server. `BACKEND.md` lists what a public launch needs.
- The questions were written and cross-checked by AI. A subject teacher should read them before real students rely on them.

To add or edit questions, follow `WRITING_GUIDE.md` and run `npm run audit`.
