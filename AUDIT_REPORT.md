# CodeQuest content audit

Generated 2026-12-23T08:59:08.761Z by `npm run audit` (tools/check-content.mjs). Result: **all checks passed**.

| Area | What was checked | Result |
|---|---|---|
| Course | 29 chapters in book order, 65 lessons, 208 ideas, covering 89/89 exam outcomes. 342 key words, each with a meaning. | pass |
| Questions | 879 questions: 807 in lessons, 72 in unit quizzes. Multiple choice 385, typed answer 268, read the code 119, put in order 107. No repeats. | pass |
| Code in lessons and questions | Every program was executed (189 run, 0 skipped) and its real output compared with what we say it prints. | pass |
| Exam mark schemes | 36 questions, 92 marks. Model answer earns full marks and meets every marking point; copying the question back earns 0; "I do not know" earns 0. | pass |
| Coding challenges | 24 challenges. 46 reference solutions executed against every test (pseudocode in the built-in interpreter, Python in python3); a starter that already passes is rejected. | pass |

## What this audit cannot tell you

- It proves answers are consistent and code behaves as stated. It does not prove a question is well taught, well worded, or pitched at the right level. A subject teacher should still read the content.
- The exam marker looks for the ideas in a mark scheme by matching word stems (very short terms must be whole words). It does not count "not faster" as "faster", but it cannot tell who or what a sentence is about, so it can still credit an answer that uses the right words wrongly, and miss a right answer phrased unusually.
- Python passes in the Coding arena are run in the learner's browser and recorded as reported. They pay XP, but that XP is left out of the leaderboard. Pseudocode passes are re-run on the server.
