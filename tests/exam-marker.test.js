import test from 'node:test';
import assert from 'node:assert/strict';
import { examQuestions } from '../src/curriculum/examQuestions.js';
import { hasTerm, pointMet, markAnswer, validateExamQuestion } from '../src/lib/examMarker.js';

const met = (terms, answer, label = 'A positive statement') => pointMet({ label, all: [terms] }, answer);

test('ordinary terms are word-stems', () => {
  assert.equal(met(['sort'], 'It is sorting the list'), true);
  assert.equal(met(['encrypt'], 'The data is ENCRYPTED.'), true);
  assert.equal(met(['sort'], 'a resort'), false, 'a stem must start a word');
  assert.equal(met(['volatile'], 'ROM is non-volatile'), false, 'a dash inside a word keeps it one word');
});

test('a term of three characters or fewer must be a whole word, with only an ordinary ending', () => {
  const wrong = [['exe', 'the interpreter executes it'], ['mar', 'I would like the marks'], ['gui', 'it guides the user'], ['key', 'use the keyboard'],
    ['ip', 'on your iPad'], ['pin', 'ping the server'], ['ram', 'a random number'], ['run', 'at runtime'], ['let', 'letters and numbers'], ['cop', 'copper wire'], ['pc', 'a pcb'], ['255', 'it holds 2550']];
  for (const [term, answer] of wrong) assert.equal(met([term], answer), false, `"${term}" must not match "${answer}"`);
  const fair = [['key', 'the keys'], ['key', 'a KEY.'], ['gui', 'GUIs'], ['ip', 'the IP address'], ['ip', 'IPs'], ['exe', 'an .exe file'], ['mar', 'copied to the MAR'],
    ['sav', 'it saves files'], ['sav', 'save'], ['sav', 'saving'], ['mov', 'moves'], ['mov', 'moved'], ['cop', 'copy'], ['cop', 'copies'], ['cop', 'copying'], ['giv', 'given'], ['giv', 'gives'],
    ['hid', 'hidden'], ['hid', 'hides'], ['run', 'running'], ['let', 'lets you'], ['lag', 'laggy'], ['fix', 'fixed'], ['spy', 'spies'], ['spy', 'spying'], ['old', 'older people'],
    ['255', 'up to 255.'], ['+1', 'PC+1'], ['+1', 'add +1 to it'], ['c++', 'written in C++']];
  for (const [term, answer] of fair) assert.equal(met([term], answer), true, `"${term}" should match "${answer}"`);
  assert.equal(met(['+1'], 'x+10'), false);
});

test('a term written with a space at its end is a whole word', () => {
  assert.equal(met(['file '], 'the file is saved'), true);
  assert.equal(met(['file '], 'the files are saved'), false);
  assert.equal(met(['file'], 'the files are saved'), true);
  assert.equal(met(['key '], 'the keyboard'), false);
  assert.equal(met(['key '], 'the key.'), true);
});

test('a dash in front of a word and a slash between words separate them', () => {
  assert.equal(met(['faster'], '-faster to load\n-smaller files'), true);
  assert.equal(met(['smaller'], '-faster to load\n-smaller files'), true);
  assert.equal(met(['faster'], '– faster'), true);
  assert.equal(met(['ram'], 'CPU/RAM'), true);
  assert.equal(met(['output'], 'input/output devices'), true);
  assert.equal(met(['high-level'], 'a high-level language'), true, 'a dash inside a term still works');
});

test('a comparing word that is directly negated does not earn a positive point', () => {
  for (const answer of ['It is not faster.', "It isn't faster", 'it isnt faster', 'it is never faster', 'it cannot faster']) assert.equal(met(['faster', 'quicker'], answer), false, answer);
  for (const answer of ['It is faster.', 'not only faster but smaller', 'It is not slow, it is faster', 'not faster at first, but faster later']) assert.equal(met(['faster', 'quicker'], answer), true, answer);
  assert.equal(met(['slow'], 'it is not slower'), false, 'the word in the answer decides, not the stem in the scheme');
  // Other words are left alone: a negative is often the right answer.
  assert.equal(met(['repeat'], "you don't repeat the code"), true);
  assert.equal(met(['notice'], 'people will not notice'), true);
  assert.equal(met(['not as secure', 'less secure'], 'it is not as secure'), true, 'a term that starts with "not" is matched as written');
  // A point that is itself about something not happening keeps every match.
  assert.equal(met(['faster'], 'it is not faster', 'It is not faster than a wired link'), true);
  assert.equal(hasTerm(' it is not faster ', 'faster'), true, 'hasTerm alone does not skip negation unless asked');
  assert.equal(hasTerm(' it is not faster ', 'faster', { skipNegated: true }), false);
});

test('every mark scheme still passes its own checks with the stricter matcher', () => {
  for (const question of examQuestions) {
    assert.deepEqual(validateExamQuestion(question), [], question.id);
    assert.equal(markAnswer(question, question.model).marks, question.marks, `${question.id}: model answer`);
    assert.equal(markAnswer(question, question.model.split(/(?<=[.;])\s+/).map(sentence => `-${sentence}`).join('\n')).marks, question.marks, `${question.id}: model answer as dash bullets`);
    assert.equal(markAnswer(question, question.prompt).marks, 0, `${question.id}: copying the question`);
    assert.equal(markAnswer(question, 'I do not know').marks, 0, question.id);
    assert.equal(markAnswer(question, '').marks, 0, question.id);
  }
});
