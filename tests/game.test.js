import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { courseModules, questionById, questionCount, quizByUnit, QUIZ_LENGTH, QUIZ_PASS } from '../src/curriculum/courseLessons.js';
import { challenges } from '../src/curriculum/challenges.js';
import { examQuestions } from '../src/curriculum/examQuestions.js';
import { gradeQuestion, correctAnswerText, normalize } from '../src/lib/grade.js';
import { markAnswer } from '../src/lib/examMarker.js';
import { blankProgress, hydrate, publicProgress, recordMiss, completeModule, reviewAnswer, finishQuiz, completeChallenge, markExam, leaderboard, MAX_HEARTS, HEART_REFILL_MS, REVIEW_STEPS_MS, REVIEW_CREDIT_GAP_MS, XP } from '../server/game.js';

const T0 = Date.UTC(2026, 11, 1, 9);
const firstModule = courseModules[0];
/** A response the grader accepts / rejects for any question type. */
const rightResponse = question => question.type === 'mc' ? question.answer : question.type === 'order' ? question.lines.map((_, index) => index) : question.type === 'fill' ? question.accept[0] : question.expect;
const wrongResponse = question => question.type === 'mc' ? (question.answer + 1) % question.options.length : question.type === 'order' ? question.lines.map((_, index) => index).reverse() : 'definitely not the answer';
const fullAnswers = module => module.topics.map(topic => ({ id: topic.pool[0].id, response: rightResponse(topic.pool[0]) }));

test('every idea has at least three questions with stable ids, and the grader accepts each right answer', () => {
  assert.ok(questionCount >= 89 * 3, `only ${questionCount} questions`);
  for (const module of courseModules) for (const topic of module.topics) {
    assert.ok(topic.pool.length >= 3, `${topic.code} has ${topic.pool.length} questions`);
    topic.pool.forEach((question, index) => {
      assert.equal(question.id, `${topic.code}#${index}`);
      assert.equal(gradeQuestion(question, rightResponse(question)), true, `${question.id} rejects its own answer`);
      assert.equal(gradeQuestion(question, wrongResponse(question)), false, `${question.id} accepts a wrong answer`);
      assert.ok(correctAnswerText(question).length > 0);
    });
  }
  assert.equal(normalize('  “Binary  Search”. '), 'binary search');
  assert.equal(normalize('−22'), '-22');
  const capitals = { type: 'trace', expect: 'oka11', matchCase: true };
  assert.equal(gradeQuestion(capitals, ' oka11 '), true); assert.equal(gradeQuestion(capitals, 'Oka11'), false); assert.equal(gradeQuestion({ ...capitals, matchCase: false }, 'Oka11'), true);
});

test('hearts: a wrong answer costs one, a right one costs nothing, and they refill with time', () => {
  const progress = blankProgress(T0);
  const question = firstModule.topics[0].pool[0];
  assert.equal(recordMiss(progress, { id: question.id, response: rightResponse(question) }, T0).penalised, false);
  assert.equal(progress.hearts, MAX_HEARTS);
  assert.equal(recordMiss(progress, { id: question.id, response: wrongResponse(question) }, T0).penalised, true);
  assert.equal(progress.hearts, MAX_HEARTS - 1);
  assert.equal(progress.review[question.id].box, 0);
  assert.equal(publicProgress(progress).nextHeartAt, T0 + HEART_REFILL_MS);
  assert.equal(hydrate(progress, T0 + HEART_REFILL_MS - 1).hearts, MAX_HEARTS - 1);
  assert.equal(hydrate(progress, T0 + HEART_REFILL_MS).hearts, MAX_HEARTS);
  assert.equal(recordMiss(progress, { id: 'nope#9', response: 0 }, T0).status, 400);
  const empty = { ...blankProgress(T0), hearts: 0, heartsAt: T0 };
  assert.equal(hydrate(empty, T0 + 3 * HEART_REFILL_MS + 5).hearts, 3);
  assert.equal(hydrate({ xp: 25, completedLessons: ['problem-solving:1.1.1'] }, T0).hearts, MAX_HEARTS, 'records saved by v1 gain hearts');
});

test('mastery needs a correct answer for every idea, is re-graded on the server, and pays once', () => {
  const progress = blankProgress(T0);
  const answers = fullAnswers(firstModule);
  const partial = completeModule(progress, { lessonId: firstModule.id, answers: answers.slice(1) }, T0);
  assert.equal(partial.status, 403);
  assert.equal(partial.missingCount, 1); assert.equal(partial.missing, undefined, 'the refusal does not say which outcomes were wrong');
  const forger = blankProgress(T0);
  const forged = completeModule(forger, { lessonId: firstModule.id, answers: answers.map(answer => ({ id: answer.id, response: wrongResponse(questionById[answer.id]) })) }, T0);
  assert.equal(forged.status, 403); assert.equal(forger.hearts, Math.max(0, MAX_HEARTS - answers.length), 'wrong answers sent for marking cost hearts');
  assert.equal(completeModule(progress, { lessonId: 'missing', answers }, T0).status, 400);
  const passed = completeModule(progress, { lessonId: firstModule.id, answers }, T0);
  assert.equal(passed.status, 200); assert.equal(passed.flawless, true); assert.equal(passed.earned, XP.module + XP.flawless);
  assert.deepEqual(progress.completedLessons, firstModule.outcomeIds); assert.equal(progress.streak, 1);
  assert.equal(completeModule(progress, { lessonId: firstModule.id, answers }, T0).earned, 0, 'a replay pays nothing');
  assert.equal(progress.xp, XP.module + XP.flawless);

  const second = courseModules[1], careless = blankProgress(T0), missed = second.topics[0].pool[0];
  recordMiss(careless, { id: missed.id, response: wrongResponse(missed) }, T0);
  const result = completeModule(careless, { lessonId: second.id, answers: fullAnswers(second) }, T0);
  assert.equal(result.flawless, false); assert.equal(result.earned, XP.module);
  assert.equal(careless.quizResults[second.id].mistakes, 1);
  const broke = { ...blankProgress(T0), hearts: 0 };
  assert.equal(completeModule(broke, { lessonId: firstModule.id, answers }, T0).status, 403, 'no mastery with zero hearts');
});

test('review: spaced repetition, XP only when due, four correct answers win a heart, and it never costs one', () => {
  const progress = blankProgress(T0);
  const question = firstModule.topics[1].pool[0];
  recordMiss(progress, { id: question.id, response: wrongResponse(question) }, T0);
  const early = reviewAnswer(progress, { id: question.id, response: rightResponse(question) }, T0 + 1000);
  assert.equal(early.correct, true); assert.equal(early.earned, 0, 'not due yet, so no XP');
  assert.equal(progress.review[question.id].box, 0, 'and it does not move on until it is due');
  let now = T0;
  for (let box = 0; box < REVIEW_STEPS_MS.length; box++) {
    now += REVIEW_STEPS_MS[box];
    const step = reviewAnswer(progress, { id: question.id, response: rightResponse(question) }, now);
    assert.equal(step.earned, XP.review);
    assert.equal(step.retired, box === REVIEW_STEPS_MS.length - 1);
  }
  assert.equal(progress.review[question.id], undefined, 'five recalls retire a question');
  const lost = blankProgress(T0); lost.hearts = 2; lost.heartsAt = T0;
  const four = courseModules[1].topics.flatMap(topic => topic.pool).slice(0, 4);
  four.forEach((item, index) => assert.equal(reviewAnswer(lost, { id: item.id, response: rightResponse(item) }, T0).heartEarned, index === 3, 'free practice on four different questions wins a heart'));
  assert.equal(lost.hearts, 3);
  const free = courseModules[2].topics[0].pool[0];
  reviewAnswer(lost, { id: free.id, response: wrongResponse(free) }, T0);
  assert.equal(lost.hearts, 3, 'a wrong review answer keeps your hearts');
  assert.equal(lost.review[free.id].box, 0, 'but the question joins the queue');
});

test('challenges: pseudocode is re-run on the server; a wrong program is refused; XP is paid once', () => {
  const challenge = challenges.find(item => item.languages.includes('pseudocode'));
  const progress = blankProgress(T0);
  assert.equal(completeChallenge(progress, { id: challenge.id, language: 'pseudocode', code: 'SEND "nope" TO DISPLAY' }, T0).status, 403);
  assert.equal(completeChallenge(progress, { id: challenge.id, language: 'cobol', code: 'x' }, T0).status, 400);
  const solved = completeChallenge(progress, { id: challenge.id, language: 'pseudocode', code: challenge.solution.pseudocode }, T0);
  assert.equal(solved.status, 200); assert.equal(solved.verified, true); assert.equal(solved.earned, XP.challenge);
  assert.equal(completeChallenge(progress, { id: challenge.id, language: 'pseudocode', code: challenge.solution.pseudocode }, T0).earned, 0);
  assert.equal(progress.xp, XP.challenge);
});

test('exam marker: the model answer earns full marks, only the first attempt pays XP, nonsense earns nothing', () => {
  const progress = blankProgress(T0);
  const question = examQuestions.find(item => item.marks >= 2);
  const blank = markExam(progress, { id: question.id, text: 'I do not know' }, T0);
  assert.equal(blank.result.marks, 0); assert.equal(blank.firstAttempt, true);
  const copied = markExam(progress, { id: question.id, text: question.model }, T0);
  assert.equal(copied.result.marks, question.marks); assert.equal(copied.earned, 0, 'only the first attempt pays, because the model answer can be read after it');
  assert.equal(copied.best, question.marks); assert.equal(progress.exam[question.id].best, question.marks, 'the best mark still updates');
  assert.equal(progress.exam[question.id].attempts, 2); assert.equal(progress.xp, 0);
  const other = examQuestions.find(item => item.id !== question.id && item.marks >= 2);
  const first = markExam(progress, { id: other.id, text: other.model }, T0);
  assert.equal(first.earned, other.marks * XP.examMark, 'a first attempt is paid for its marks');
  assert.equal(markExam(progress, { id: other.id, text: other.model }, T0).earned, 0);
  assert.equal(markExam(progress, { id: 'ex-none', text: 'x' }, T0).status, 400);
  for (const item of examQuestions) assert.equal(markAnswer(item, item.model).marks, item.marks, item.id);
});

test('leaderboard ranks by XP and never exposes emails or full surnames', () => {
  const users = [{ id: 'a', name: 'Ada Lovelace', email: 'ada@example.test' }, { id: 'b', name: 'Grace', email: 'grace@example.test' }, { id: 'c', name: 'Alan Mathison Turing', email: 'alan@example.test' }];
  const board = leaderboard(users, { a: { xp: 40 }, b: { xp: 90, streak: 3 }, c: {} }, 'a');
  assert.deepEqual(board.top.map(row => row.name), ['Grace', 'Ada L.', 'Alan T.']);
  assert.equal(board.you.rank, 2); assert.equal(board.learners, 3);
  assert.equal(JSON.stringify(board).includes('@'), false);
});

test('API: game routes need a session, apply the rules, and survive quick back-to-back requests', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'codequest-game-'));
  process.env.CODEQUEST_DATA_DIR = directory;
  t.after(async () => { await rm(directory, { recursive: true, force: true }); delete process.env.CODEQUEST_DATA_DIR; });
  const { handleApi } = await import(`../server/api.js?game=${Date.now()}`);
  async function call(url, { method = 'GET', data, cookie } = {}) {
    const req = Readable.from(data === undefined ? [] : [JSON.stringify(data)]); req.url = url; req.method = method; req.headers = { host: 'localhost:5173', ...(cookie ? { cookie } : {}) }; req.socket = { remoteAddress: 'game-test' };
    const res = { headers: {}, setHeader(key, value) { this.headers[key] = value; }, writeHead(status, headers) { this.status = status; Object.assign(this.headers, headers); }, end(value = '') { this.text = value; } };
    await handleApi(req, res); return { status: res.status, headers: res.headers, json: () => JSON.parse(res.text) };
  }
  assert.equal((await call('/api/progress/miss', { method: 'POST', data: { id: '1.1.1#0', response: 0 } })).status, 401);
  const signup = await call('/api/auth/signup', { method: 'POST', data: { name: 'Game Tester', email: 'game@example.test', password: 'a long test password' } });
  const cookie = signup.headers['Set-Cookie'].split(';')[0];
  const start = (await call('/api/progress', { cookie })).json().progress;
  assert.equal(start.hearts, MAX_HEARTS); assert.equal(start.nextHeartAt, null);
  const targets = firstModule.topics.flatMap(topic => topic.pool).slice(0, 3);
  const misses = await Promise.all(targets.map(question => call('/api/progress/miss', { method: 'POST', cookie, data: { id: question.id, response: wrongResponse(question) } })));
  assert.ok(misses.every(result => result.status === 200));
  const after = (await call('/api/progress', { cookie })).json().progress;
  assert.equal(after.hearts, MAX_HEARTS - 3, 'three simultaneous misses each cost a heart');
  assert.equal(Object.keys(after.review).length, 3);
  const review = await call('/api/progress/review', { method: 'POST', cookie, data: { id: targets[0].id, response: rightResponse(targets[0]) } });
  assert.equal(review.json().correct, true);
  const done = await call('/api/progress/complete', { method: 'POST', cookie, data: { lessonId: firstModule.id, answers: fullAnswers(firstModule) } });
  assert.equal(done.status, 200); assert.equal(done.json().earned, XP.module, 'misses remove the flawless bonus');
  const [quizUnit, quizBank] = Object.entries(quizByUnit)[0];
  const quiz = await call('/api/progress/quiz', { method: 'POST', cookie, data: { unitId: quizUnit, answers: quizBank.slice(0, QUIZ_LENGTH).map(question => ({ id: question.id, response: rightResponse(question) })) } });
  assert.equal(quiz.status, 200); assert.equal(quiz.json().passed, true); assert.equal(quiz.json().progress.unitQuiz[quizUnit].best, QUIZ_LENGTH);
  const exam = await call('/api/exam/mark', { method: 'POST', cookie, data: { id: examQuestions[0].id, text: examQuestions[0].model } });
  assert.equal(exam.json().result.marks, examQuestions[0].marks);
  const board = await call('/api/leaderboard', { cookie });
  assert.equal(board.json().top[0].name, 'Game T.'); assert.equal(board.json().top[0].you, true);
});

test('a trace question keeps its program text; the outcome it belongs to is stored separately', () => {
  const traces = Object.values(questionById).filter(question => question.type === 'trace');
  assert.ok(traces.length >= 30);
  for (const question of traces) { assert.ok(question.code.length > 10 && /\n|\(/.test(question.code), `${question.id} lost its program`); assert.match(question.outcome, /^\d\.\d+\.\d+[a-z]?$/); }
});

test('unit quiz: ten questions graded together, no hearts, XP for the first pass only, misses go to Review', () => {
  const [unitId, bank] = Object.entries(quizByUnit)[0];
  const sheet = wrong => bank.slice(0, QUIZ_LENGTH).map((question, index) => ({ id: question.id, response: index < wrong ? wrongResponse(question) : rightResponse(question) }));
  const progress = blankProgress(T0); progress.hearts = 1; progress.heartsAt = T0;
  const failed = finishQuiz(progress, { unitId, answers: sheet(QUIZ_LENGTH - QUIZ_PASS + 1) }, T0);
  assert.equal(failed.status, 200); assert.equal(failed.passed, false); assert.equal(failed.earned, 0); assert.equal(failed.score, QUIZ_PASS - 1);
  assert.equal(progress.hearts, 1, 'a quiz never costs hearts');
  assert.equal(Object.keys(progress.review).length, QUIZ_LENGTH - QUIZ_PASS + 1);
  assert.deepEqual(failed.results.map(result => result.correct), bank.slice(0, QUIZ_LENGTH).map((_, index) => index > QUIZ_LENGTH - QUIZ_PASS));
  const passed = finishQuiz(progress, { unitId, answers: sheet(QUIZ_LENGTH - QUIZ_PASS) }, T0);
  assert.equal(passed.passed, true); assert.equal(passed.earned, XP.unitQuiz); assert.equal(progress.unitQuiz[unitId].best, QUIZ_PASS);
  const perfect = finishQuiz(progress, { unitId, answers: sheet(0) }, T0);
  assert.equal(perfect.earned, 0, 'the second pass pays nothing'); assert.equal(progress.unitQuiz[unitId].best, QUIZ_LENGTH);
  finishQuiz(progress, { unitId, answers: sheet(QUIZ_LENGTH) }, T0);
  assert.equal(progress.unitQuiz[unitId].best, QUIZ_LENGTH, 'the best score is kept'); assert.equal(progress.unitQuiz[unitId].passed, true); assert.equal(progress.unitQuiz[unitId].tries, 4);
  assert.equal(progress.xp, XP.unitQuiz);
  // Refused: too few, a question twice, another unit's question, a lesson question, a made-up unit.
  const good = sheet(0), swap = id => [...good.slice(1), { id, response: 0 }];
  const otherQuiz = Object.values(quizByUnit)[1][0].id;
  for (const answers of [good.slice(1), swap(good[1].id), swap(otherQuiz), swap(firstModule.topics[0].pool[0].id), 'none', null]) assert.equal(finishQuiz(blankProgress(T0), { unitId, answers }, T0).status, 400);
  assert.equal(finishQuiz(blankProgress(T0), { unitId: 'constructor', answers: good }, T0).status, 400);
  // Quiz questions can be reviewed, but they cannot stand in for lesson answers.
  assert.equal(reviewAnswer(blankProgress(T0), { id: bank[0].id, response: rightResponse(bank[0]) }, T0).correct, true);
  assert.equal(recordMiss(blankProgress(T0), { id: bank[0].id, response: 0 }, T0).status, 400);
  assert.notEqual(completeModule(blankProgress(T0), { lessonId: firstModule.id, answers: [{ id: bank[0].id, response: rightResponse(bank[0]) }] }, T0).status, 200);
});

// ---------- Regression tests for the December 2026 review ----------

test('mastery cannot be guessed: one answer per question, wrong answers cost hearts, and the refusal names nothing', () => {
  const progress = blankProgress(T0);
  const everyOption = firstModule.topics.flatMap(topic => [0, 1, 2, 3].map(response => ({ id: topic.pool[0].id, response })));
  const shotgun = completeModule(progress, { lessonId: firstModule.id, answers: everyOption }, T0);
  assert.equal(shotgun.status, 400, 'the same question twice is refused');
  assert.equal(progress.hearts, MAX_HEARTS); assert.deepEqual(progress.completedLessons, []);
  const guesses = firstModule.topics.map((topic, index) => ({ id: topic.pool[0].id, response: index ? 0 : wrongResponse(topic.pool[0]) }));
  const wrongCount = guesses.filter(guess => !gradeQuestion(questionById[guess.id], guess.response)).length;
  assert.ok(wrongCount >= 1);
  const guessed = completeModule(progress, { lessonId: firstModule.id, answers: guesses }, T0);
  assert.equal(guessed.status, 403); assert.equal(guessed.save, true, 'the charge is saved although the request is refused');
  assert.equal(guessed.missing, undefined); assert.equal(Object.keys(guessed).some(key => Array.isArray(guessed[key])), false);
  assert.equal(progress.hearts, Math.max(0, MAX_HEARTS - wrongCount));
  assert.equal(Object.keys(progress.review).length, wrongCount, 'each wrong guess joins the review queue');
});

test('lesson attempts: a miss is charged once per attempt, unseen misses are charged at the end, and flawless is judged per attempt and kept', () => {
  const module = courseModules[1], progress = blankProgress(T0);
  const [first, second] = module.topics;
  const answers = fullAnswers(module);
  const miss = question => ({ id: question.id, response: wrongResponse(question) });
  assert.equal(recordMiss(progress, { ...miss(first.pool[0]), attempt: 'run-1' }, T0).penalised, true);
  const again = recordMiss(progress, { ...miss(first.pool[0]), attempt: 'run-1' }, T0);
  assert.equal(again.penalised, false); assert.equal(again.repeated, true);
  assert.equal(progress.hearts, MAX_HEARTS - 1, 'the same miss sent twice costs one heart');
  // The second miss never reached the server; it arrives with the completion. The first one is listed again and is not charged again.
  const done = completeModule(progress, { lessonId: module.id, attempt: 'run-1', answers, misses: [miss(first.pool[0]), miss(second.pool[1])] }, T0);
  assert.equal(done.status, 200); assert.equal(done.flawless, false); assert.equal(done.mistakes, 2); assert.equal(done.earned, XP.module);
  assert.equal(progress.hearts, MAX_HEARTS - 2);
  assert.ok(progress.review[second.pool[1].id], 'the late miss joins the review queue');
  const resent = completeModule(progress, { lessonId: module.id, attempt: 'run-1', answers, misses: [miss(first.pool[0]), miss(second.pool[1])] }, T0);
  assert.equal(resent.status, 200); assert.equal(resent.repeated, true); assert.equal(resent.earned, XP.module, 'a re-sent completion gets the same answer');
  assert.equal(progress.xp, XP.module); assert.equal(progress.hearts, MAX_HEARTS - 2);

  // A new attempt starts the count again, so a clean run is flawless even after an abandoned one with misses.
  recordMiss(progress, { ...miss(first.pool[2]), attempt: 'run-2' }, T0);
  const clean = completeModule(progress, { lessonId: module.id, attempt: 'run-3', answers }, T0);
  assert.equal(clean.flawless, true); assert.equal(clean.mistakes, 0); assert.equal(clean.earned, 0, 'replays pay nothing');
  assert.equal(progress.quizResults[module.id].flawless, true);
  // Flawless once earned stays earned.
  const sloppy = completeModule(progress, { lessonId: module.id, attempt: 'run-4', answers, misses: [miss(first.pool[0])] }, T0);
  assert.equal(sloppy.flawless, false); assert.equal(progress.quizResults[module.id].flawless, true);

  // A pool of one: the retry is the same question, so its id is in both lists.
  const solo = blankProgress(T0), target = module.topics[0].pool[0];
  const both = completeModule(solo, { lessonId: module.id, attempt: 'solo', answers, misses: [miss(target)] }, T0);
  assert.equal(both.status, 200); assert.equal(both.mistakes, 1); assert.equal(solo.hearts, MAX_HEARTS - 1);
  // Wrong shapes are refused; requests with no attempt still work.
  assert.equal(completeModule(blankProgress(T0), { lessonId: module.id, attempt: 'x'.repeat(41), answers }, T0).status, 400);
  assert.equal(recordMiss(blankProgress(T0), { ...miss(target), attempt: 7 }, T0).status, 400);
  assert.equal(completeModule(blankProgress(T0), { lessonId: module.id, answers, misses: 'none' }, T0).status, 400);
  const old = blankProgress(T0);
  recordMiss(old, miss(target), T0); recordMiss(old, miss(target), T0);
  assert.equal(old.hearts, MAX_HEARTS - 2, 'without an attempt id every miss is charged, as before');
  assert.equal(completeModule(old, { lessonId: module.id, answers }, T0).status, 200);
});

test('review cannot be farmed: a step pays once, and one question counts toward a heart once per 10 minutes', () => {
  const progress = blankProgress(T0); progress.hearts = 0; progress.heartsAt = T0;
  const question = firstModule.topics[0].pool[0];
  const right = { id: question.id, response: rightResponse(question) }, wrong = { id: question.id, response: wrongResponse(question) };
  let now = T0, paid = 0;
  for (let cycle = 0; cycle < 6; cycle++) {      // wrong (free), wait 10 minutes, right, and again
    reviewAnswer(progress, wrong, now); now += REVIEW_STEPS_MS[0];
    paid += reviewAnswer(progress, right, now).earned;
  }
  assert.equal(paid, XP.review, 'relearning the same step is not paid again');
  assert.equal(progress.xp, XP.review);
  const replay = blankProgress(T0); replay.hearts = 0; replay.heartsAt = T0;
  const results = Array.from({ length: 20 }, () => reviewAnswer(replay, right, T0 + 1000));
  assert.equal(replay.hearts, 0, 'replaying one correct answer wins no heart');
  assert.deepEqual(results.map(result => result.counted), [true, ...Array(19).fill(false)]);
  assert.equal(replay.reviewCorrect, 1);
  assert.equal(reviewAnswer(replay, right, T0 + 1000 + REVIEW_CREDIT_GAP_MS).counted, true, 'it counts again after 10 minutes');
  // Answering early does not move a missed question toward retirement.
  const early = blankProgress(T0);
  recordMiss(early, wrong, T0);
  for (let i = 0; i < 5; i++) reviewAnswer(early, right, T0 + 1000 + i);
  assert.equal(early.review[question.id].box, 0); assert.equal(early.xp, 0);
});

test('Python challenge XP is kept apart and left off the leaderboard; a later server-checked pass moves it back', () => {
  const both = challenges.find(item => item.languages.includes('python') && item.languages.includes('pseudocode'));
  const progress = blankProgress(T0);
  const python = completeChallenge(progress, { id: both.id, language: 'python', code: 'pass' }, T0);
  assert.equal(python.status, 200); assert.equal(python.verified, false); assert.equal(python.earned, XP.challenge);
  assert.equal(progress.xp, XP.challenge); assert.equal(progress.uncheckedXp, XP.challenge);
  const users = [{ id: 'p', name: 'Py Thon', email: 'p@example.test' }];
  assert.equal(leaderboard(users, { p: progress }, 'p', T0).you.xp, 0, 'unchecked XP is not ranked');
  const pseudo = completeChallenge(progress, { id: both.id, language: 'pseudocode', code: both.solution.pseudocode }, T0);
  assert.equal(pseudo.verified, true); assert.equal(pseudo.earned, 0);
  assert.equal(progress.uncheckedXp, 0); assert.equal(progress.challenges[both.id].verified, true);
  assert.equal(leaderboard(users, { p: progress }, 'p', T0).you.xp, XP.challenge);
  // A record saved before uncheckedXp existed is counted on load.
  const legacy = hydrate({ xp: 45, challenges: { a: { verified: false }, b: { verified: true }, c: { verified: false } } }, T0);
  assert.equal(legacy.uncheckedXp, 2 * XP.challenge);
});

test('saved records are repaired on load, a missed day ends the streak, and ids that are not real are refused', () => {
  const day = 86_400_000;
  const odd = hydrate({ xp: '120', hearts: -3, heartsAt: T0 + 9e9, streak: 'lots', reviewCorrect: null, review: [], quizResults: 'x', completedLessons: 'all', uncheckedXp: 5000 }, T0);
  assert.equal(odd.xp, 120); assert.equal(odd.hearts, 0); assert.equal(odd.heartsAt, T0); assert.equal(odd.streak, 0);
  assert.equal(odd.reviewCorrect, 0); assert.deepEqual(odd.review, {}); assert.deepEqual(odd.quizResults, {}); assert.deepEqual(odd.completedLessons, []);
  assert.equal(odd.uncheckedXp, 120, 'unchecked XP can never be more than XP');
  assert.equal(hydrate({ hearts: 9 }, T0).hearts, MAX_HEARTS);
  assert.equal(hydrate('nonsense', T0).xp, 0);
  const real = firstModule.topics[0].pool[0].id;
  const junk = hydrate({ review: { constructor: { box: 0, due: T0 }, 'gone#9': { box: 1, due: T0 }, [real]: { box: 1, due: T0, misses: 2 }, [firstModule.topics[1].pool[0].id]: 'soon' } }, T0);
  assert.deepEqual(Object.keys(junk.review), [real], 'review entries for questions that do not exist are dropped');
  const input = { review: { [real]: { box: 1, due: T0 } } };
  hydrate(input, T0).review[real] = null;
  assert.deepEqual(input.review[real], { box: 1, due: T0 }, 'hydrate works on a copy');

  const today = new Date(T0).toISOString().slice(0, 10), yesterday = new Date(T0 - day).toISOString().slice(0, 10), lastWeek = new Date(T0 - 7 * day).toISOString().slice(0, 10);
  assert.equal(hydrate({ streak: 7, lastStudyDate: today }, T0).streak, 7);
  assert.equal(hydrate({ streak: 7, lastStudyDate: yesterday }, T0).streak, 7, 'yesterday still counts: today is not over');
  assert.equal(hydrate({ streak: 7, lastStudyDate: lastWeek }, T0).streak, 0);
  const board = leaderboard([{ id: 'a', name: 'A B' }], { a: { xp: 10, streak: 7, lastStudyDate: lastWeek } }, 'a', T0);
  assert.equal(board.top[0].streak, 0, 'the leaderboard does not show a streak that has ended');
  assert.equal(typeof publicProgress(blankProgress(T0), T0 + 5).now, 'number'); assert.equal(publicProgress(blankProgress(T0), T0 + 5).now, T0 + 5);

  for (const id of ['constructor', 'toString', '__proto__', 'hasOwnProperty', 7, null, undefined, ['1.1.1#0']]) {
    const progress = blankProgress(T0);
    assert.equal(recordMiss(progress, { id, response: 0 }, T0).status, 400, `miss ${String(id)}`);
    assert.equal(reviewAnswer(progress, { id, response: 0 }, T0).status, 400, `review ${String(id)}`);
    assert.equal(completeModule(progress, { lessonId: id, answers: [] }, T0).status, 400);
    assert.equal(completeChallenge(progress, { id, language: 'python', code: 'x' }, T0).status, 400);
    assert.equal(markExam(progress, { id, text: 'x' }, T0).status, 400);
    assert.equal(progress.hearts, MAX_HEARTS); assert.deepEqual(progress.review, {}); assert.deepEqual(progress.lessonMisses, {});
  }
  for (const rule of [recordMiss, completeModule, reviewAnswer, finishQuiz, completeChallenge, markExam]) for (const input of [null, undefined, 'text', 5, []]) assert.equal(rule(blankProgress(T0), input, T0).status, 400);
});

test('a short program cannot exhaust the server: the grader keeps no trace and long values are refused', () => {
  const challenge = challenges.find(item => item.languages.includes('pseudocode'));
  const bomb = 'SET s TO "x"\nREPEAT 24 TIMES\n  SET s TO s & s\nEND REPEAT\nREPEAT 1900 TIMES\n  SET t TO 1\nEND REPEAT\nSEND "done" TO DISPLAY';
  const before = process.memoryUsage().heapUsed, started = Date.now();
  const result = completeChallenge(blankProgress(T0), { id: challenge.id, language: 'pseudocode', code: bomb }, T0);
  assert.equal(result.status, 403);
  assert.ok(Date.now() - started < 2000, 'refused quickly');
  assert.ok(process.memoryUsage().heapUsed - before < 100e6, 'without holding copies of the variables');
});

test('API: the file is swapped in whole, refusals that charged are saved, and deleting an account cannot undo another learner\'s answer', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'codequest-lock-'));
  process.env.CODEQUEST_DATA_DIR = directory;
  t.after(async () => { await rm(directory, { recursive: true, force: true }); delete process.env.CODEQUEST_DATA_DIR; });
  const { handleApi } = await import(`../server/api.js?lock=${Date.now()}`);
  let caller = 0;
  async function call(url, { method = 'GET', data, cookie, raw } = {}) {
    const req = Readable.from(raw !== undefined ? [raw] : data === undefined ? [] : [JSON.stringify(data)]); req.url = url; req.method = method; req.headers = { host: 'localhost:5173', ...(cookie ? { cookie } : {}) }; req.socket = { remoteAddress: `lock-test-${caller++}` };
    const res = { headers: {}, setHeader(key, value) { this.headers[key] = value; }, writeHead(status, headers) { this.status = status; Object.assign(this.headers, headers); }, end(value = '') { this.text = value; } };
    await handleApi(req, res); return { status: res.status, headers: res.headers, json: () => JSON.parse(res.text) };
  }
  const signup = async name => (await call('/api/auth/signup', { method: 'POST', data: { name: `Lock ${name}`, email: `${name}@example.test`, password: 'a long test password' } })).headers['Set-Cookie'].split(';')[0];
  const keeper = await signup('keeper');
  const question = firstModule.topics[0].pool[0];

  // 1. A refused completion that charged a heart is saved, and the reply carries the new progress and the server clock.
  const refused = await call('/api/progress/complete', { method: 'POST', cookie: keeper, data: { lessonId: firstModule.id, attempt: 'api-1', answers: [{ id: question.id, response: wrongResponse(question) }] } });
  assert.equal(refused.status, 403);
  assert.equal(refused.json().missingCount, firstModule.topics.length); assert.equal(refused.json().missing, undefined);
  assert.equal(refused.json().progress.hearts, MAX_HEARTS - 1);
  const afterRefusal = (await call('/api/progress', { cookie: keeper })).json().progress;
  assert.equal(afterRefusal.hearts, MAX_HEARTS - 1); assert.ok(Math.abs(afterRefusal.now - Date.now()) < 5000, 'progress carries the server clock');
  assert.equal((await call('/api/progress/miss', { method: 'POST', cookie: keeper, data: { id: question.id, response: wrongResponse(question), attempt: 'api-1' } })).json().penalised, false, 'already charged in this attempt');

  // 2. Only JSON objects are accepted.
  for (const raw of ['null', '[1]', '"text"', '7']) assert.equal((await call('/api/progress/miss', { method: 'POST', cookie: keeper, raw })).status, 400, raw);
  assert.equal((await call('/api/progress/skip', { method: 'POST', cookie: keeper, data: { lessonId: 'constructor' } })).status, 400);

  // 3. Another learner deletes their account at the same moment as an answer is saved: the answer must survive.
  for (let round = 0; round < 12; round++) {
    const learner = await signup(`learner${round}`), leaver = await signup(`leaver${round}`);
    const [, miss] = await Promise.all([
      call('/api/auth/account', { method: 'DELETE', cookie: leaver }),
      call('/api/progress/miss', { method: 'POST', cookie: learner, data: { id: question.id, response: wrongResponse(question) } }),
    ]);
    assert.equal(miss.status, 200);
    assert.equal((await call('/api/progress', { cookie: learner })).json().progress.hearts, MAX_HEARTS - 1, `round ${round}: the miss was lost`);
  }

  // 4. Reading while answers are being saved never sees a half-written file.
  const writes = Array.from({ length: 25 }, () => call('/api/progress/review', { method: 'POST', cookie: keeper, data: { id: question.id, response: wrongResponse(question) } }));
  const reads = [];
  for (let i = 0; i < 150; i++) { reads.push(call('/api/progress', { cookie: keeper })); reads.push(call('/api/leaderboard', { cookie: keeper })); await new Promise(resolve => setImmediate(resolve)); }
  const statuses = (await Promise.all([...writes, ...reads])).map(result => result.status);
  assert.deepEqual([...new Set(statuses)], [200]);
  assert.deepEqual((await readdir(directory)).sort(), ['progress.json', 'users.json'], 'no temporary file is left behind');
});
