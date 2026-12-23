import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TRACE_PROGRAMS, accuracy, applyAnswer, buildQuestion, checkQuestion, checkTable, checkTrace, checkValue,
  evaluateLogic, everyInputMatters, formatValue, levelForStreak, makeLogicPuzzle, makeQuestion, multiplierForStreak,
  newRound, parseBests, parseLogic, shuffled, substitute, traceQuestion, truthTable, withBest,
} from '../src/labs/logic.js';
import { runPseudocode } from '../src/lib/pseudocode.js';

function seeded(seed) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}
const bits = (text) => [...text.replace(/\s/g, '')].map(Number);

test('blitz: each kind of question has the right answer', () => {
  assert.equal(buildQuestion('den-bin', 45).answer, '0010 1101');
  assert.equal(buildQuestion('bin-den', 45).answer, '45');
  assert.equal(buildQuestion('den-hex', 175).answer, 'AF');
  assert.equal(buildQuestion('bin-hex', 10).answer, 'A');
  assert.equal(buildQuestion('hex-den', 255).prompt[0], 'FF');
  assert.equal(buildQuestion('add', 45, 19).answer, '0100 0000');
  assert.equal(buildQuestion('twos', -45).answer, '1101 0011');
  assert.equal(buildQuestion('twos', -128).answer, '1000 0000');
  assert.equal(buildQuestion('twos', -1).answer, '1111 1111');
});

test('blitz: the checker accepts fair spellings and rejects wrong answers', () => {
  const hex = buildQuestion('den-hex', 175);
  for (const good of ['AF', 'af', ' 0xaf ', '0AF']) assert.equal(checkQuestion(hex, good), true, good);
  for (const bad of ['', 'FA', '175', 'AFG']) assert.equal(checkQuestion(hex, bad), false, bad);
  const denary = buildQuestion('bin-den', 45);
  assert.equal(checkQuestion(denary, '045'), true);
  for (const bad of ['', '-45', '4.5', '101101', '2D']) assert.equal(checkQuestion(denary, bad), false, bad);
  assert.equal(checkQuestion(buildQuestion('den-bin', 45), bits('00101101')), true);
  assert.equal(checkQuestion(buildQuestion('den-bin', 45), bits('10101101')), false);
});

test('blitz: generated questions stay in range, are answerable and never start solved', () => {
  const random = seeded(7);
  const seen = new Set();
  for (const level of [1, 2, 3]) {
    let previous = null;
    for (let i = 0; i < 1500; i++) {
      const question = makeQuestion(level, random, previous);
      seen.add(`${level}:${question.kind}`);
      assert.ok(question.target >= 1 && question.target <= 255);
      assert.equal(checkQuestion(question, question.input === 'bits' ? bits(question.answer) : question.answer), true);
      if (question.input === 'bits') assert.equal(checkQuestion(question, Array(8).fill(0)), false);
      if (level < 3) assert.ok(!['add', 'twos'].includes(question.kind));
      if (level === 1) assert.ok(question.target <= 31);
      previous = question;
    }
  }
  assert.equal(seen.size, 2 + 5 + 7);
  assert.ok(makeQuestion(1, () => 0, makeQuestion(1, () => 0)), 'a stuck random source must not hang');
});

test('blitz: scoring uses x2 at five in a row and x3 at ten', () => {
  let round = newRound();
  for (let i = 0; i < 4; i++) round = applyAnswer(round, true);
  assert.equal(round.score, 40);
  round = applyAnswer(round, true);
  assert.equal(round.score, 60);
  for (let i = 0; i < 5; i++) round = applyAnswer(round, true);
  assert.equal(round.score, 60 + 4 * 20 + 30);
  round = applyAnswer(round, false);
  assert.deepEqual(round, { score: 170, streak: 0, bestStreak: 10, correct: 10, attempts: 11 });
  assert.equal(accuracy(round), 91);
  assert.equal(accuracy(newRound()), 0);
  assert.deepEqual([0, 3, 7].map(levelForStreak), [1, 2, 3]);
  assert.deepEqual([4, 5, 9, 10].map(multiplierForStreak), [1, 2, 2, 3]);
});

test('best scores survive damaged storage and only go up', () => {
  const empty = { blitz: 0, logic: 0, trace: 0 };
  for (const raw of [null, '', '{bad', 'null', '[]', '{"blitz":"x","logic":-2}']) assert.deepEqual(parseBests(raw), empty);
  const bests = parseBests('{"blitz":120}');
  assert.equal(bests.blitz, 120);
  assert.equal(withBest(bests, 'blitz', 90), bests);
  assert.equal(withBest(bests, 'blitz', 150).blitz, 150);
});

test('logic: evaluator handles every operator, brackets and precedence', () => {
  const outputs = (text) => truthTable(text).rows.map((row) => row.output).join('');
  assert.equal(outputs('A AND B'), '0001');
  assert.equal(outputs('A OR B'), '0111');
  assert.equal(outputs('A XOR B'), '0110');
  assert.equal(outputs('NOT A'), '10');
  assert.equal(outputs('NOT (A AND B)'), '1110');
  assert.equal(outputs('NOT A AND B'), '0100');
  assert.equal(outputs('A OR B AND C'), '00011111');
  assert.equal(outputs('(A AND B) OR NOT C'), '10101011');
  assert.deepEqual(truthTable('B OR A').rows[1].values, { A: 0, B: 1 });
  assert.throws(() => evaluateLogic(parseLogic('A'), {}));
  for (const bad of ['', 'A AND', '(A OR B', 'A B', 'A + B', 'A)', 'HELLO']) assert.throws(() => parseLogic(bad), undefined, bad);
});

test('logic: generated puzzles use every input and do not repeat back to back', () => {
  const random = seeded(11);
  const sizes = { 1: new Set(), 2: new Set(), 3: new Set() };
  for (const level of [1, 2, 3]) {
    let previous = '';
    for (let i = 0; i < 500; i++) {
      const puzzle = makeLogicPuzzle(level, random, previous);
      assert.notEqual(puzzle.expression, previous);
      assert.ok(everyInputMatters(puzzle), puzzle.expression);
      assert.ok(checkTable(puzzle.rows, puzzle.rows.map((row) => row.output)).every(Boolean));
      if (level < 3) assert.ok(!puzzle.expression.includes('XOR'), 'XOR is outside 4CP0, so only Hard uses it');
      sizes[level].add(puzzle.inputs.length);
      previous = puzzle.expression;
    }
  }
  assert.deepEqual([...sizes[1]], [2]);
  assert.deepEqual([...sizes[2]].sort(), [2, 3]);
  assert.deepEqual([...sizes[3]], [3]);
  assert.ok(everyInputMatters(makeLogicPuzzle(2, () => 0, '(A AND B) AND C')));
  assert.equal(everyInputMatters(truthTable('(A OR B) OR NOT A')), false);
});

test('logic: checking marks each row, and blanks are wrong', () => {
  const { rows } = truthTable('A AND B');
  assert.deepEqual(checkTable(rows, [0, 1, null, 1]), [true, false, false, true]);
  assert.equal(substitute('(A AND B) OR NOT C', { A: 1, B: 0, C: 1 }), '(1 AND 0) OR NOT 1');
});

test('trace: every program runs cleanly and suits a phone', () => {
  assert.ok(TRACE_PROGRAMS.length >= 12);
  assert.equal(new Set(TRACE_PROGRAMS.map((program) => program.id)).size, TRACE_PROGRAMS.length);
  for (const program of TRACE_PROGRAMS) {
    const result = runPseudocode(program.code);
    assert.equal(result.error, undefined, program.id);
    const lines = program.code.split('\n').length;
    assert.ok(lines >= 5 && lines <= 10, `${program.id} has ${lines} lines`);
    const printed = result.output.split('\n');
    assert.ok(result.output && printed.length <= 2, `${program.id} prints ${printed.length} lines`);
    assert.ok(result.trace.length <= 30, `${program.id} takes ${result.trace.length} steps`);
  }
});

test('trace: true answers pass, blanks fail and the table ends on the final values', () => {
  for (const program of TRACE_PROGRAMS) {
    const { fields, table } = traceQuestion(program);
    const right = Object.fromEntries(fields.map((field) => [field.id, formatValue(field.expected)]));
    assert.ok(Object.values(checkTrace(fields, right)).every(Boolean), program.id);
    assert.ok(Object.values(checkTrace(fields, {})).every((ok) => !ok), program.id);
    const { variables } = runPseudocode(program.code);
    assert.deepEqual(table.rows.at(-1).cells.map((cell) => cell.text), table.names.map((name) => formatValue(variables[name])));
  }
  const ids = traceQuestion(TRACE_PROGRAMS.find((program) => program.id === 'running-total')).fields.map((field) => field.id);
  assert.deepEqual(ids, ['var-total', 'out-0'], 'the FOR counter is not asked for');
  const idsOf = (id) => traceQuestion(TRACE_PROGRAMS.find((program) => program.id === id)).fields.map((field) => field.id);
  assert.deepEqual(idsOf('largest'), ['var-best', 'var-mark', 'out-0'], 'an array that never changes is not asked for');
  assert.deepEqual(idsOf('bubble-pass'), ['var-list', 'var-temp', 'out-0'], 'an array that changes is asked for');
});

test('trace: answer checking is fair about layout but not about values', () => {
  assert.equal(checkValue([4, 8, 4], '4,8,4'), true);
  assert.equal(checkValue([4, 8, 4], '[4, 8, 4]'), true);
  assert.equal(checkValue([4, 8, 4], '[4, 8]'), false);
  assert.equal(checkValue(['Ali', 'Bea'], '["Ali", "bea"]'), true);
  assert.equal(checkValue(0, ''), false);
  assert.equal(checkValue(-3, '−3'), true);
  assert.equal(checkValue('Pay 6', '“pay 6”'), true);
  assert.equal(checkValue('Pay 6', 'Pay6'), false);
  assert.equal(checkValue(true, 'true'), true);
});

test('shuffled keeps every item and leaves the original alone', () => {
  const items = [1, 2, 3, 4, 5];
  assert.deepEqual([...shuffled(items, seeded(3))].sort(), items);
  assert.deepEqual(items, [1, 2, 3, 4, 5]);
});
