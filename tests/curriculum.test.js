import test from 'node:test';
import assert from 'node:assert/strict';
import { specificationPointCount, units } from '../src/curriculum/units.js';
import { courseLessonId, getCourseProgress } from '../src/progress/courseProgress.js';
import { chapters, courseModules, ideaCount, quizByUnit, QUIZ_LENGTH, specCode } from '../src/curriculum/courseLessons.js';
import { nextStep } from '../src/lib/unitTheme.js';

test('course map uses the six Pearson 4CP0 topic areas', () => {
  assert.deepEqual(units.map(unit => unit.title), [
    'Problem solving', 'Programming', 'Data', 'Computers',
    'Communication and the internet', 'The bigger picture',
  ]);
});

test('all 89 numbered specification outcomes are present exactly once', () => {
  const outcomes = units.flatMap(unit => unit.sections.flatMap(section => section.points.map(([code]) => code)));
  assert.equal(specificationPointCount, 89);
  assert.equal(outcomes.length, 89);
  assert.equal(new Set(outcomes).size, outcomes.length);
  assert.ok(outcomes.every(code => /^\d\.\d\.\d$/.test(code)));
});

const STARTS = [4, 12, 15, 23, 34, 51, 54, 62, 70, 82, 92, 110, 125, 136, 144, 160, 165, 181, 187, 194, 202, 221, 233, 244, 250, 255, 258, 260, 264];

test('the course has the student book\'s 29 chapters, in order, on the right pages', () => {
  assert.deepEqual(chapters.map(chapter => chapter.n), Array.from({ length: 29 }, (_, index) => index + 1));
  assert.deepEqual(chapters.map(chapter => chapter.page), STARTS);
  chapters.forEach((chapter, index) => assert.ok(chapter.lastPage >= chapter.page && chapter.lastPage < (STARTS[index + 1] || 272), chapter.title));
});

test('every exam outcome is taught, and each idea belongs to one', () => {
  const official = new Set(units.flatMap(unit => unit.sections.flatMap(section => section.points.map(([code]) => code))));
  const taught = courseModules.flatMap(module => module.topics.map(topic => topic.code));
  assert.equal(new Set(taught).size, taught.length);
  assert.deepEqual(new Set(taught.map(specCode)), official);
  assert.ok(ideaCount > 89);
});

test('lessons are short sittings and every idea can be asked three ways', () => {
  for (const module of courseModules) {
    assert.ok(module.topics.length >= 2 && module.topics.length <= 5, module.id);
    for (const topic of module.topics) assert.ok(topic.pool.length >= 3, topic.code);
  }
  for (const questions of Object.values(quizByUnit)) assert.ok(questions.length >= QUIZ_LENGTH);
});

test('course mastery only counts valid saved ideas', () => {
  const none = getCourseProgress(courseModules, []);
  assert.equal(none.total, ideaCount); assert.equal(none.totalDone, 0); assert.equal(none.percent, 0);
  assert.equal(none.currentModuleId, 'ch1-1');
  const first = courseModules[0];
  const one = getCourseProgress(courseModules, [first.outcomeIds[0], 'fake-demo-lesson']);
  assert.equal(one.totalDone, 1); assert.equal(one.chapterProgress[1].completed, 1); assert.equal(one.unitProgress['problem-solving'].completed, 1);
  assert.equal(one.currentId, first.outcomeIds[1]);
  assert.equal(getCourseProgress(courseModules, courseModules.flatMap(module => module.outcomeIds)).percent, 100);
  assert.equal(courseLessonId('problem-solving', '1.1.1'), 'problem-solving:1.1.1');
});

test('the next step is the next lesson, then the unit quiz, then the next unit', () => {
  const unitOne = courseModules.filter(module => module.unitId === 'problem-solving');
  assert.equal(nextStep({ completedLessons: [] }).module.id, 'ch1-1');
  const completedLessons = unitOne.flatMap(module => module.outcomeIds);
  assert.equal(nextStep({ completedLessons }).quiz.id, 'problem-solving');
  assert.equal(nextStep({ completedLessons, unitQuiz: { 'problem-solving': { passed: true } } }).module.chapter, 5);
  const everything = { completedLessons: courseModules.flatMap(module => module.outcomeIds), unitQuiz: Object.fromEntries(units.map(unit => [unit.id, { passed: true }])) };
  assert.equal(nextStep(everything), null);
});
