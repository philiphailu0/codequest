# CodeQuest backend and learner accounts

## Run locally

- `npm run dev` starts Vite and its same-origin API middleware. Account creation, sign-in, and course progress work in this mode.
- `npm test` runs the curriculum and account/mastery checks.
- `npm run build` builds the React application.
- `npm run api` starts the standalone API on port 3001. A deployment must serve the built frontend and reverse-proxy `/api/*` to this process on the same origin.

## Current account behavior

- Sign-up validates a name, email and 10-character minimum password.
- Passwords are stored as scrypt hashes with a random per-account salt.
- Sign-in uses an HTTP-only, same-site session cookie. Sign-out invalidates the session.
- User records and course progress are stored under `server/data/`, which is ignored by Git.
- A module is mastered only when the server has re-graded a correct answer for every idea in it (`server/game.js`). Hearts, review dates, unit quiz scores, challenge solves and exam marks live in the same per-learner record.
- `users.json` and `progress.json` are each written to a temporary file and swapped in. Every read-then-write runs one at a time behind a lock per file (sign-up, first Google sign-in and account deletion for users; game actions and account deletion for progress), so requests at the same moment cannot overwrite each other. A sign-up checks the email again inside the lock; the password hash is worked out before taking it.
- Sign-in limit: 20 failed attempts per network address in 15 minutes (wrong password, an email that is already taken, a Google credential that does not verify). Successful sign-ups and sign-ins are not counted, so a whole class behind one school address can sign up together. After 20 failures that address gets 429 until the 15 minutes pass.

## Game API

All routes need the session cookie. Bodies are JSON objects of at most 16,000 characters. Every reply that carries `progress` includes:

- `progress.now`: the server clock in milliseconds. Compare `nextHeartAt` and review `due` times with this, not with the browser clock.
- `progress.hearts`, `maxHearts`, `nextHeartAt` (null when full), `xp`, `uncheckedXp`, `streak`, `review`, `reviewCorrect`, `quizResults`, `unitQuiz`, `challenges`, `exam`, and the completed lists. `completedLessons` holds proven ideas (`unit:3.1.3b`); `completedModules` holds finished lessons (`ch12-1`).

| Route | Body | 200 reply (plus `progress`) |
|---|---|---|
| `GET /api/progress` | – | `{ progress }` |
| `POST /api/progress/miss` | `{ id, response, attempt? }` | `{ penalised, repeated }` |
| `POST /api/progress/complete` | `{ lessonId, attempt?, answers:[{id,response}], misses?:[{id,response}] }` | `{ earned, flawless, firstTime, mistakes, repeated }` |
| `POST /api/progress/review` | `{ id, response }` | `{ correct, earned, heartEarned, retired, counted, towardHeart }` |
| `POST /api/progress/quiz` | `{ unitId, answers:[{id,response}] }` | `{ score, total, passed, earned, results:[{id,correct}] }` |
| `POST /api/progress/skip` | `{ lessonId }` | `{}` |
| `POST /api/challenges/complete` | `{ id, language, code }` | `{ earned, firstTime, verified }` |
| `POST /api/exam/mark` | `{ id, text }` | `{ result:{marks,max,awarded[]}, earned, best, firstAttempt }` |
| `GET /api/leaderboard` | – | `{ top:[{rank,name,xp,streak,mastered,you}], you, learners }` (no `progress`) |

Errors are `{ error }` with status 400 (bad request), 401 (not signed in), 403 (refused by a rule), 409 or 413.

### Lessons

- `attempt` is a string of 1–40 characters that the browser makes up for each run of a lesson. Send the same one with every miss and with the completion of that run. Use a new one for every run.
- A miss is charged once per attempt and question: a heart is lost and the question joins the review queue. Sending it again returns `penalised:false, repeated:true`.
- A new attempt id starts the module's miss count again, so `flawless` is judged on that run only.
- `misses` on the completion lists every wrong answer of the run. Ones the server has not seen in this attempt are charged then; ones it has seen are not charged again.
- `answers` holds one entry per question. A repeated id gives 400. A wrong entry is charged as a miss. The same id may be in both `misses` and `answers` (a retry of the same question).
- Completion is refused with 403 when hearts are 0 after the charges, or when an idea has no correct answer: `{ error, missingCount, progress }` (`missingCount` only in the second case). It does not say which ideas. Charges made by a refused request are saved, which is why the reply carries `progress`.
- Sending the same completion again with the same attempt id returns the first result with `repeated:true` and changes nothing.
- The reply's `flawless` is about this run. `quizResults[moduleId].flawless` is true once any run was flawless and stays true.
- Requests with no `attempt` still work: every miss is charged, and the miss count runs from the last completion.

### Review

- XP (2) is paid only when the question is due and only for a step of its schedule it has not been paid for before.
- A question moves to its next step only when it is due. A wrong answer is free and puts it back to "due in 10 minutes".
- Any correct answer counts toward a heart (4 win one), but the same question counts once per 10 minutes. `counted` says whether this answer counted.

### Unit quizzes

- A quiz is 10 different questions from one unit's quiz list. The browser picks them; the server refuses a repeat, a lesson question or another unit's question.
- No hearts are lost. Misses join the review queue. 8 right is a pass.
- XP (30) is paid for the first pass only. `unitQuiz[unitId]` keeps `best`, `passed` and `tries`.
- Quiz questions cannot be used to finish a lesson.

### Challenges, exam, leaderboard

- Pseudocode is re-run on the server against every test (`verified:true`). A run is limited to 20,000 steps, 100,000 characters per value and 200,000 characters of output.
- Python is run only in the browser. A Python pass pays XP, and the same amount is added to `uncheckedXp`. A later pseudocode pass of the same challenge takes it out again.
- The exam marker pays XP for the first attempt at a question only. `best` keeps the highest mark of any attempt.
- Leaderboard XP is `xp - uncheckedXp`. A streak that was not kept up shows as 0.

### Saved records

`hydrate` in `server/game.js` repairs a record every time it is loaded: missing fields are added, numbers are forced into range, review entries for questions that no longer exist are dropped, and a streak with a missed day becomes 0.

## Deployment boundary

This is a real local-development backend, not a hardened public multi-user service. Sessions currently live in API process memory and records use a local JSON file. Before a public launch, move users and progress to a transactional database, persist sessions in a shared store, add account recovery and email verification, configure HTTPS and operational backups, and run a security review. No AI API key or external paid service is used.

## Learning content status

The course follows the 29 chapters of the Pearson student book and covers all 89 exam outcomes. `SPECIFICATION_COVERAGE.md` and `AUDIT_REPORT.md` are written by `npm run audit`. To add or change content, see `WRITING_GUIDE.md`.
