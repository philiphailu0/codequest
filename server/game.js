// Game rules: hearts, mastery, spaced review, graded challenges, exam marks, leaderboard.
// Pure functions over one learner's progress record, so they are easy to test.
// api.js loads the record, calls one of these, and saves it.
import { courseModuleById, courseModules, questionById, quizByUnit, QUIZ_LENGTH, QUIZ_PASS } from '../src/curriculum/courseLessons.js';
import { challenges } from '../src/curriculum/challenges.js';
import { examQuestions } from '../src/curriculum/examQuestions.js';
import { gradeQuestion } from '../src/lib/grade.js';
import { gradePseudocode, allPassed } from '../src/lib/codeGrader.js';
import { markAnswer } from '../src/lib/examMarker.js';

export const MAX_HEARTS = 5;
export const HEART_REFILL_MS = 10 * 60_000;          // one heart back every 10 minutes
export const REVIEW_CORRECT_PER_HEART = 4;            // or earn one with 4 correct review answers
export const REVIEW_CREDIT_GAP_MS = 10 * 60_000;      // the same question counts toward a heart once per 10 minutes
export const MAX_ATTEMPT_ID = 40;
export const XP = { module: 25, flawless: 10, review: 2, challenge: 15, examMark: 3, unitQuiz: 30 };
const DAY = 86_400_000;
// A missed question comes back after 10 minutes, then 1, 3, 7 and 16 days. Five correct recalls retire it.
export const REVIEW_STEPS_MS = [10 * 60_000, DAY, 3 * DAY, 7 * DAY, 16 * DAY];

const challengeById = Object.fromEntries(challenges.map(challenge => [challenge.id, challenge]));
const examById = Object.fromEntries(examQuestions.map(question => [question.id, question]));
const moduleIdByCode = Object.fromEntries(courseModules.flatMap(module => module.topics.map(topic => [topic.code, module.id])));

/** Look an id up in a table. Only the table's own keys count, so "constructor" or "toString" find nothing. */
export const own = (table, key) => (typeof key === 'string' && Object.hasOwn(table, key) ? table[key] : undefined);
const isMap = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const wholeNumber = (value, max = Number.MAX_SAFE_INTEGER) => { const number = Math.floor(Number(value)); return Number.isFinite(number) ? Math.min(max, Math.max(0, number)) : 0; };
const dayOf = time => new Date(time).toISOString().slice(0, 10);

const LISTS = ['completedLessons', 'completedModules', 'skippedModules'];
const MAPS = ['quizResults', 'review', 'reviewPaid', 'reviewCredit', 'lessonMisses', 'lessonAttempt', 'challenges', 'exam', 'unitQuiz'];

export function blankProgress(now = Date.now()) {
  return { completedLessons: [], completedModules: [], skippedModules: [], xp: 0, uncheckedXp: 0, streak: 0, lastStudyDate: null, quizResults: {},
    hearts: MAX_HEARTS, heartsAt: now, review: {}, reviewPaid: {}, reviewCredit: {}, reviewCorrect: 0, lessonMisses: {}, lessonAttempt: {}, challenges: {}, exam: {}, unitQuiz: {} };
}

/**
 * Make any saved record safe to use: fill in fields older records lack, repair wrong types,
 * end a streak that was not kept up, and give back any hearts earned by waiting.
 * Returns a copy; the record passed in is not changed.
 */
export function hydrate(record, now = Date.now()) {
  const saved = isMap(record) ? record : {};
  const progress = { ...blankProgress(now), ...saved };
  for (const key of LISTS) progress[key] = Array.isArray(progress[key]) ? progress[key].filter(item => typeof item === 'string') : [];
  for (const key of MAPS) progress[key] = isMap(progress[key]) ? { ...progress[key] } : {};
  progress.xp = wholeNumber(progress.xp);
  progress.reviewCorrect = wholeNumber(progress.reviewCorrect);
  progress.streak = wholeNumber(progress.streak);
  if (typeof progress.lastStudyDate !== 'string') progress.lastStudyDate = null;
  if (progress.lastStudyDate !== dayOf(now) && progress.lastStudyDate !== dayOf(now - DAY)) progress.streak = 0;   // a missed day ends the streak

  // Review entries must point at a real question and carry a date.
  for (const [id, entry] of Object.entries(progress.review)) {
    if (!own(questionById, id) || !isMap(entry) || !Number.isFinite(entry.due)) delete progress.review[id];
    else progress.review[id] = { ...entry, box: wholeNumber(entry.box, REVIEW_STEPS_MS.length - 1), misses: wholeNumber(entry.misses) };
  }
  // XP the server could not check (Python challenge passes). Records from before this field existed are counted here.
  progress.uncheckedXp = saved.uncheckedXp === undefined
    ? Object.values(progress.challenges).filter(entry => isMap(entry) && !entry.verified).length * XP.challenge
    : wholeNumber(progress.uncheckedXp);
  progress.uncheckedXp = Math.min(progress.uncheckedXp, progress.xp);

  progress.hearts = Number.isInteger(progress.hearts) ? Math.min(MAX_HEARTS, Math.max(0, progress.hearts)) : MAX_HEARTS;
  if (!Number.isFinite(progress.heartsAt) || progress.heartsAt > now) progress.heartsAt = now;
  if (progress.hearts >= MAX_HEARTS) progress.heartsAt = now;
  else {
    const gained = Math.floor((now - progress.heartsAt) / HEART_REFILL_MS);
    if (gained > 0) {
      progress.hearts = Math.min(MAX_HEARTS, progress.hearts + gained);
      progress.heartsAt = progress.hearts >= MAX_HEARTS ? now : progress.heartsAt + gained * HEART_REFILL_MS;
    }
  }
  return progress;
}

/** What the browser receives. `now` is the server clock, so the browser can time refills and due dates against it. */
export function publicProgress(progress, now = Date.now()) {
  return { ...progress, maxHearts: MAX_HEARTS, nextHeartAt: progress.hearts < MAX_HEARTS ? progress.heartsAt + HEART_REFILL_MS : null, now };
}

function touchStreak(progress, now) {
  const today = dayOf(now);
  if (progress.lastStudyDate !== today) progress.streak = progress.lastStudyDate === dayOf(now - DAY) ? (progress.streak || 0) + 1 : 1;
  progress.lastStudyDate = today;
}

function loseHeart(progress, now) {
  if (progress.hearts >= MAX_HEARTS) progress.heartsAt = now;   // the refill clock starts at the first loss
  progress.hearts = Math.max(0, progress.hearts - 1);
}

const fail = (status, error, extra = {}) => ({ status, error, ...extra });
const validAttempt = attempt => attempt === undefined || attempt === null || (typeof attempt === 'string' && attempt.length >= 1 && attempt.length <= MAX_ATTEMPT_ID);

/**
 * The lesson run a request belongs to. The browser names each run with an attempt id.
 * A new id starts the module's miss count again, so "flawless" is judged on one run only.
 * Requests without an id (older browsers) get no run and no duplicate protection.
 */
function openAttempt(progress, moduleId, attempt) {
  if (!attempt) return null;
  let run = progress.lessonAttempt[moduleId];
  if (!isMap(run) || run.id !== attempt || !Array.isArray(run.missed)) {
    run = progress.lessonAttempt[moduleId] = { id: attempt, missed: [] };
    progress.lessonMisses[moduleId] = 0;
  }
  return run;
}

/** Charge one wrong answer: a heart, and a place in the review queue. Within one attempt a question is charged once. */
function chargeMiss(progress, question, attempt, now) {
  const moduleId = moduleIdByCode[question.outcome];
  const run = openAttempt(progress, moduleId, attempt);
  if (run) {
    if (run.missed.includes(question.id)) return false;
    run.missed.push(question.id);
  }
  loseHeart(progress, now);
  progress.review[question.id] = { box: 0, due: now + REVIEW_STEPS_MS[0], misses: (progress.review[question.id]?.misses || 0) + 1 };
  progress.lessonMisses[moduleId] = (progress.lessonMisses[moduleId] || 0) + 1;
  return true;
}

/** A wrong answer inside a lesson: costs a heart and queues the question for review. */
export function recordMiss(progress, input, now = Date.now()) {
  const { id, response, attempt } = isMap(input) ? input : {};
  const question = own(questionById, id);
  if (!question || question.quiz) return fail(400, 'That question could not be found.');
  if (!validAttempt(attempt)) return fail(400, 'That lesson attempt is not valid.');
  if (gradeQuestion(question, response)) return { status: 200, penalised: false, repeated: false };
  const penalised = chargeMiss(progress, question, attempt, now);
  return { status: 200, penalised, repeated: !penalised };
}

const validAnswerList = list => Array.isArray(list) && list.length <= 200 && list.every(item => isMap(item) && typeof item.id === 'string');

/**
 * Mastery: one correctly answered question for every outcome in the module, re-graded here.
 * `answers` holds one entry per question (a repeated id is refused). A wrong entry is charged as a miss,
 * and so is every entry in `misses` that this attempt has not been charged for yet.
 */
export function completeModule(progress, input, now = Date.now()) {
  const { lessonId, answers, misses = [], attempt } = isMap(input) ? input : {};
  const module = own(courseModuleById, lessonId);
  if (!module || !validAnswerList(answers) || !validAnswerList(misses) || !validAttempt(attempt)) return fail(400, 'Checkpoint answers are invalid.');
  if (new Set(answers.map(answer => answer.id)).size !== answers.length) return fail(400, 'Each question can be answered only once.');

  const run = openAttempt(progress, module.id, attempt);
  if (run?.result) return { status: 200, ...run.result, repeated: true };   // the same attempt sent twice gets the same answer

  const inModule = id => { const question = own(questionById, id); return question && !question.quiz && moduleIdByCode[question.outcome] === module.id ? question : null; };
  const chargedNow = new Set();
  const charge = question => { if (!chargedNow.has(question.id)) { chargedNow.add(question.id); chargeMiss(progress, question, attempt, now); } };
  for (const miss of misses) {
    const question = inModule(miss.id);
    if (question && !gradeQuestion(question, miss.response)) charge(question);
  }
  const proven = new Set();
  for (const answer of answers) {
    const question = inModule(answer.id);
    if (!question) continue;
    if (gradeQuestion(question, answer.response)) proven.add(question.outcome);
    else charge(question);
  }
  // From here on the record may have changed (hearts, review queue), so a refusal is still saved.
  if (progress.hearts <= 0) return fail(403, 'You are out of hearts. Win one back in Review, or wait for a refill.', { save: true });
  const missingCount = module.topics.filter(topic => !proven.has(topic.code)).length;
  if (missingCount) return fail(403, `Not mastered yet: ${missingCount} of ${module.topics.length} outcomes still need a correct answer.`, { missingCount, save: true });

  const previous = progress.quizResults[module.id];
  const wasComplete = module.outcomeIds.every(id => progress.completedLessons.includes(id));
  const mistakes = progress.lessonMisses[module.id] || 0;
  const flawless = mistakes === 0;
  let earned = 0;
  progress.completedModules = [...new Set([...progress.completedModules, module.id])];
  progress.skippedModules = progress.skippedModules.filter(id => id !== module.id);
  if (!wasComplete) {
    progress.completedLessons = [...new Set([...progress.completedLessons, ...module.outcomeIds])];
    earned = XP.module + (flawless ? XP.flawless : 0);
    progress.xp += earned;
  }
  touchStreak(progress, now);
  // `flawless` here is "ever finished without a miss": once earned it stays earned.
  progress.quizResults[module.id] = { score: module.topics.length, total: module.topics.length + mistakes, mistakes, flawless: flawless || Boolean(previous?.flawless), outcomeIds: module.outcomeIds, completedAt: new Date(now).toISOString() };
  progress.lessonMisses[module.id] = 0;
  const result = { earned, flawless, firstTime: !wasComplete, mistakes };
  if (run) run.result = result;
  return { status: 200, ...result, repeated: false };
}

/**
 * Unit quiz: ten different questions from the unit, graded together. It never costs hearts.
 * Misses go to Review. The first pass pays XP; the best score is kept.
 */
export function finishQuiz(progress, input, now = Date.now()) {
  const { unitId, answers } = isMap(input) ? input : {};
  const bank = own(quizByUnit, unitId);
  const size = bank ? Math.min(QUIZ_LENGTH, bank.length) : 0;
  if (!bank || !validAnswerList(answers) || answers.length !== size || new Set(answers.map(answer => answer.id)).size !== size) return fail(400, 'Those quiz answers are not valid.');
  if (answers.some(answer => own(questionById, answer.id)?.quiz !== unitId)) return fail(400, 'Those quiz answers are not valid.');
  const results = answers.map(answer => ({ id: answer.id, correct: gradeQuestion(questionById[answer.id], answer.response) }));
  for (const { id, correct } of results) if (!correct) progress.review[id] = { box: 0, due: now + REVIEW_STEPS_MS[0], misses: (progress.review[id]?.misses || 0) + 1 };
  const score = results.filter(result => result.correct).length, passed = score >= QUIZ_PASS;
  const previous = isMap(progress.unitQuiz[unitId]) ? progress.unitQuiz[unitId] : null;
  const earned = passed && !previous?.passed ? XP.unitQuiz : 0;
  progress.xp += earned;
  progress.unitQuiz[unitId] = { best: Math.max(wholeNumber(previous?.best, size), score), total: size, passed: passed || Boolean(previous?.passed), tries: wholeNumber(previous?.tries) + 1, at: new Date(now).toISOString() };
  touchStreak(progress, now);
  return { status: 200, score, total: size, passed, earned, results };
}

/**
 * Review never costs hearts.
 * - XP is paid only when the question is due, and only for a step it has not been paid for before.
 * - The question moves to its next step only when it is due.
 * - Any correct answer counts toward a heart, but the same question only once per 10 minutes.
 */
export function reviewAnswer(progress, input, now = Date.now()) {
  const { id, response } = isMap(input) ? input : {};
  const question = own(questionById, id);
  if (!question) return fail(400, 'That question could not be found.');
  const entry = progress.review[id];
  const correct = gradeQuestion(question, response);
  let earned = 0, heartEarned = false, retired = false, counted = false;
  if (correct) {
    if (entry && entry.due <= now) {
      const box = (entry.box || 0) + 1;
      if (box > (progress.reviewPaid[id] || 0)) { earned = XP.review; progress.xp += earned; progress.reviewPaid[id] = box; }
      if (box >= REVIEW_STEPS_MS.length) { delete progress.review[id]; retired = true; }
      else progress.review[id] = { ...entry, box, due: now + REVIEW_STEPS_MS[box] };
    }
    for (const [key, at] of Object.entries(progress.reviewCredit)) if (!(at <= now && now - at < REVIEW_CREDIT_GAP_MS)) delete progress.reviewCredit[key];
    if (!Object.hasOwn(progress.reviewCredit, id)) {
      counted = true;
      progress.reviewCredit[id] = now;
      progress.reviewCorrect += 1;
      if (progress.reviewCorrect % REVIEW_CORRECT_PER_HEART === 0 && progress.hearts < MAX_HEARTS) {
        progress.hearts += 1; heartEarned = true;
        if (progress.hearts >= MAX_HEARTS) progress.heartsAt = now;
      }
    }
    touchStreak(progress, now);
  } else {
    progress.review[id] = { box: 0, due: now + REVIEW_STEPS_MS[0], misses: (entry?.misses || 0) + 1 };
  }
  return { status: 200, correct, earned, heartEarned, retired, counted, towardHeart: progress.reviewCorrect % REVIEW_CORRECT_PER_HEART };
}

/**
 * Pseudocode is re-run here against every test. Python cannot be run safely on this server, so a Python
 * pass is recorded as reported by the browser: it still pays XP, but that XP is kept apart in `uncheckedXp`
 * and does not count on the leaderboard.
 */
export function completeChallenge(progress, input, now = Date.now()) {
  const { id, language, code } = isMap(input) ? input : {};
  const challenge = own(challengeById, id);
  if (!challenge || !challenge.languages.includes(language) || typeof code !== 'string' || !code.trim() || code.length > 8000) return fail(400, 'That submission is not valid.');
  let verified = false;
  if (language === 'pseudocode') {
    const rows = gradePseudocode(code, challenge.tests);
    if (!allPassed(rows)) return fail(403, `${rows.filter(row => !row.pass).length} of ${rows.length} tests failed when the server re-ran your code.`);
    verified = true;
  }
  const previous = isMap(progress.challenges[id]) ? progress.challenges[id] : null;
  const firstTime = !previous;
  const earned = firstTime ? XP.challenge : 0;
  progress.xp += earned;
  if (firstTime && !verified) progress.uncheckedXp += earned;
  if (previous && !previous.verified && verified) progress.uncheckedXp = Math.max(0, progress.uncheckedXp - XP.challenge);   // now proven on the server
  progress.challenges[id] = { language, at: new Date(now).toISOString(), verified: verified || Boolean(previous?.verified), solves: (previous?.solves || 0) + 1 };
  touchStreak(progress, now);
  return { status: 200, earned, firstTime, verified };
}

/** Marks a written answer. XP is paid for the first attempt only (the model answer can be read after it); the best mark still updates. */
export function markExam(progress, input, now = Date.now()) {
  const { id, text } = isMap(input) ? input : {};
  const question = own(examById, id);
  if (!question || typeof text !== 'string' || text.length > 3000) return fail(400, 'That answer could not be marked.');
  const result = markAnswer(question, text);
  const previous = isMap(progress.exam[id]) ? progress.exam[id] : null;
  const best = Math.max(wholeNumber(previous?.best, question.marks), result.marks);
  const earned = previous ? 0 : result.marks * XP.examMark;
  progress.xp += earned;
  progress.exam[id] = { best, max: question.marks, attempts: wholeNumber(previous?.attempts) + 1, at: new Date(now).toISOString() };
  if (result.marks > 0) touchStreak(progress, now);
  return { status: 200, result, earned, best, firstAttempt: !previous };
}

const displayName = name => { const parts = String(name || 'Learner').trim().split(/\s+/); return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.` : parts[0]; };

/** Top ten by XP the server has checked. Shows first name and last initial only; never emails. */
export function leaderboard(users, allProgress, userId, now = Date.now()) {
  const rows = users.map(user => {
    const progress = hydrate(own(allProgress, user.id), now);
    return { id: user.id, name: displayName(user.name), xp: Math.max(0, progress.xp - progress.uncheckedXp), streak: progress.streak, mastered: progress.completedLessons.length };
  }).sort((a, b) => b.xp - a.xp || b.mastered - a.mastered || a.name.localeCompare(b.name));
  const ranked = rows.map((row, index) => ({ rank: index + 1, name: row.name, xp: row.xp, streak: row.streak, mastered: row.mastered, you: row.id === userId }));
  return { top: ranked.slice(0, 10), you: ranked.find(row => row.you) || null, learners: ranked.length };
}
