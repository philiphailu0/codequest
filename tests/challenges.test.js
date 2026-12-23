import test from 'node:test';
import assert from 'node:assert/strict';
import { challenges } from '../src/curriculum/challenges.js';
import { validateChallenge, gradePseudocode, allPassed } from '../src/lib/codeGrader.js';

test('every challenge matches the schema and has 4–6 tests', () => {
  for (const challenge of challenges) {
    assert.deepEqual(validateChallenge(challenge), [], challenge.id);
    assert.ok(challenge.tests.length >= 4 && challenge.tests.length <= 6, challenge.id);
  }
});

test('ids are unique and never clash with the playground', () => {
  const ids = challenges.map(challenge => challenge.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!ids.includes('playground'));
});

test('there are 8 Starter, 10 Core and 6 Stretch challenges, easiest first', () => {
  const tiers = challenges.map(challenge => challenge.tier);
  assert.deepEqual(tiers, [...Array(8).fill('Starter'), ...Array(10).fill('Core'), ...Array(6).fill('Stretch')]);
});

test('every pseudocode reference solution passes all its tests', () => {
  for (const challenge of challenges.filter(item => item.languages.includes('pseudocode'))) {
    const failed = gradePseudocode(challenge.solution.pseudocode, challenge.tests).filter(row => !row.pass);
    assert.deepEqual(failed, [], challenge.id);
  }
});

test('every starter fails at least one test and is not the answer', () => {
  for (const challenge of challenges) {
    for (const language of challenge.languages) {
      assert.notEqual(challenge.starter[language].trim(), challenge.solution[language].trim(), `${challenge.id} (${language})`);
      if (language === 'pseudocode') assert.equal(allPassed(gradePseudocode(challenge.starter.pseudocode, challenge.tests)), false, challenge.id);
    }
  }
});
