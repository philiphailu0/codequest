import { runPseudocode } from '../lib/pseudocode.js';

/* Shared helpers. Every generator takes `random` so tests can seed it. */

const randomInt = (random, low, high) => low + Math.floor(random() * (high - low + 1));
const pick = (random, items) => items[Math.floor(random() * items.length)];

export function shuffled(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(random, 0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const EMPTY_BESTS = { blitz: 0, logic: 0, trace: 0 };

export function parseBests(raw) {
  let saved = null;
  try { saved = JSON.parse(raw || '{}'); } catch { /* damaged save: start again */ }
  const bests = { ...EMPTY_BESTS };
  for (const name of Object.keys(bests)) {
    const value = saved?.[name];
    if (Number.isFinite(value) && value > 0) bests[name] = value;
  }
  return bests;
}

export function withBest(bests, name, value) {
  return value > bests[name] ? { ...bests, [name]: value } : bests;
}

/* ---------- Binary Blitz ---------- */

export const BLITZ_SECONDS = 60;
export const PLACE_VALUES = [128, 64, 32, 16, 8, 4, 2, 1];

export const toBinary = (value) => value.toString(2).padStart(8, '0');
export const toHex = (value) => value.toString(16).toUpperCase();
export const nibbles = (binary) => `${binary.slice(0, 4)} ${binary.slice(4)}`;
export const twosComplement = (negative) => toBinary(256 + negative);
export const bitsToNumber = (bits) => bits.reduce((total, bit) => total * 2 + bit, 0);

const KINDS_BY_LEVEL = {
  1: ['den-bin', 'bin-den'],
  2: ['den-bin', 'bin-den', 'den-hex', 'bin-hex', 'hex-den'],
  3: ['den-bin', 'bin-den', 'den-hex', 'bin-hex', 'hex-den', 'add', 'add', 'twos', 'twos'],
};

export const levelForStreak = (streak) => (streak >= 7 ? 3 : streak >= 3 ? 2 : 1);
export const multiplierForStreak = (streak) => (streak >= 10 ? 3 : streak >= 5 ? 2 : 1);

/* `target` is the unsigned value of the right answer; `input` says how it is entered. */
export function buildQuestion(kind, value, second = 0) {
  switch (kind) {
    case 'den-bin': return { kind, ask: 'Denary to 8-bit binary', prompt: [String(value)], input: 'bits', target: value, answer: nibbles(toBinary(value)) };
    case 'bin-den': return { kind, ask: 'Binary to denary', prompt: [nibbles(toBinary(value))], input: 'denary', target: value, answer: String(value) };
    case 'den-hex': return { kind, ask: 'Denary to hexadecimal', prompt: [String(value)], input: 'hex', target: value, answer: toHex(value) };
    case 'bin-hex': return { kind, ask: 'Binary to hexadecimal', prompt: [nibbles(toBinary(value))], input: 'hex', target: value, answer: toHex(value) };
    case 'hex-den': return { kind, ask: 'Hexadecimal to denary', prompt: [toHex(value)], input: 'denary', target: value, answer: String(value) };
    case 'add': return { kind, ask: 'Add these. Answer in binary', prompt: [nibbles(toBinary(value)), `+ ${nibbles(toBinary(second))}`], input: 'bits', target: value + second, answer: nibbles(toBinary(value + second)) };
    case 'twos': return { kind, ask: '8-bit two’s complement', prompt: [`−${Math.abs(value)}`], input: 'bits', target: 256 + value, answer: nibbles(twosComplement(value)) };
    default: throw new Error(`Unknown question kind: ${kind}`);
  }
}

export function makeQuestion(level, random = Math.random, previous = null) {
  let question;
  for (let attempt = 0; attempt < 8; attempt++) {
    const kind = pick(random, KINDS_BY_LEVEL[level]);
    if (kind === 'add') {
      const first = randomInt(random, 9, 200);
      question = buildQuestion(kind, first, randomInt(random, 1, 255 - first));
    } else if (kind === 'twos') {
      question = buildQuestion(kind, -randomInt(random, 1, level === 3 ? 128 : 16));
    } else {
      const low = kind.includes('hex') ? 10 : 1;
      question = buildQuestion(kind, randomInt(random, low, level === 1 ? 31 : 255));
    }
    if (!previous || question.kind !== previous.kind || question.target !== previous.target) break;
  }
  return question;
}

/* `response` is an array of eight 0/1 values for bit questions, otherwise typed text. */
export function checkQuestion(question, response) {
  if (question.input === 'bits') return bitsToNumber(response) === question.target;
  const text = String(response).replace(/\s/g, '').toUpperCase();
  if (question.input === 'hex') return /^(0X)?[0-9A-F]+$/.test(text) && parseInt(text, 16) === question.target;
  return /^\d+$/.test(text) && Number(text) === question.target;
}

export const newRound = () => ({ score: 0, streak: 0, bestStreak: 0, correct: 0, attempts: 0 });

/* The answer that brings the streak to 5 already earns x2, and to 10 earns x3. */
export function applyAnswer(round, isCorrect) {
  const attempts = round.attempts + 1;
  if (!isCorrect) return { ...round, attempts, streak: 0 };
  const streak = round.streak + 1;
  return {
    score: round.score + 10 * multiplierForStreak(streak),
    streak,
    bestStreak: Math.max(round.bestStreak, streak),
    correct: round.correct + 1,
    attempts,
  };
}

export const accuracy = ({ correct, attempts }) => (attempts ? Math.round((correct / attempts) * 100) : 0);

/* ---------- Logic Lab ---------- */

function tokenizeLogic(text) {
  const tokens = text.toUpperCase().match(/[A-Z]+|[()]|\S/g) || [];
  for (const token of tokens) {
    if (!/^(AND|OR|XOR|NOT|[A-Z]|[()])$/.test(token)) throw new Error(`Unexpected “${token}” in expression.`);
  }
  return tokens;
}

/* NOT binds tightest, then AND, then XOR, then OR. */
export function parseLogic(text) {
  const tokens = tokenizeLogic(text);
  let position = 0;
  const binary = (op, next) => () => {
    let left = next();
    while (tokens[position] === op) {
      position++;
      left = { op, left, right: next() };
    }
    return left;
  };
  const unary = () => {
    const token = tokens[position++];
    if (token === 'NOT') return { op: 'NOT', value: unary() };
    if (token === '(') {
      const inner = expression();
      if (tokens[position++] !== ')') throw new Error('Missing “)”.');
      return inner;
    }
    if (token && /^[A-Z]$/.test(token)) return { op: 'INPUT', name: token };
    throw new Error(token ? `Unexpected “${token}”.` : 'The expression is not finished.');
  };
  const expression = binary('OR', binary('XOR', binary('AND', unary)));
  const tree = expression();
  if (position < tokens.length) throw new Error(`Unexpected “${tokens[position]}”.`);
  return tree;
}

export function evaluateLogic(node, values) {
  switch (node.op) {
    case 'INPUT':
      if (values[node.name] !== 0 && values[node.name] !== 1) throw new Error(`No value for input ${node.name}.`);
      return values[node.name];
    case 'NOT': return 1 - evaluateLogic(node.value, values);
    case 'AND': return evaluateLogic(node.left, values) & evaluateLogic(node.right, values);
    case 'OR': return evaluateLogic(node.left, values) | evaluateLogic(node.right, values);
    case 'XOR': return evaluateLogic(node.left, values) ^ evaluateLogic(node.right, values);
    default: throw new Error(`Unknown operator ${node.op}.`);
  }
}

export function truthTable(text) {
  const tree = parseLogic(text);
  const inputs = [...new Set(tokenizeLogic(text).filter((token) => /^[A-Z]$/.test(token)))].sort();
  const rows = Array.from({ length: 2 ** inputs.length }, (_, index) => {
    const values = Object.fromEntries(inputs.map((name, i) => [name, (index >> (inputs.length - 1 - i)) & 1]));
    return { values, output: evaluateLogic(tree, values) };
  });
  return { inputs, rows };
}

/* False when some input never changes the output, which also rules out constant tables. */
export function everyInputMatters({ inputs, rows }) {
  return inputs.every((_, i) => {
    const mask = 1 << (inputs.length - 1 - i);
    return rows.some((row, index) => row.output !== rows[index ^ mask].output);
  });
}

/* Each ? becomes an operator. 4CP0 only examines AND, OR and NOT, so XOR waits for level 3. Brackets are always shown, so order is never in doubt. */
const LOGIC_SHAPES = {
  1: ['A ? B', 'A ? B', 'NOT A ? B', 'A ? NOT B', 'NOT (A ? B)'],
  2: ['(A ? B) ? C', 'A ? (B ? C)', '(A ? B) ? NOT C', '(A ? B) ? NOT A', 'NOT (A ? B) ? A'],
  3: ['(A ? NOT B) ? (B ? C)', 'NOT (A ? B) ? (B ? C)', '(A ? B) ? (NOT A ? C)', 'A ? NOT (B ? C)', 'NOT ((A ? B) ? NOT C)'],
};

export function makeLogicPuzzle(level, random = Math.random, previous = '') {
  const operators = level === 3 ? ['AND', 'OR', 'XOR'] : ['AND', 'OR'];
  for (let attempt = 0; attempt < 40; attempt++) {
    const expression = pick(random, LOGIC_SHAPES[level]).replace(/\?/g, () => pick(random, operators));
    const table = truthTable(expression);
    if (expression !== previous && everyInputMatters(table)) return { expression, ...table };
  }
  const expression = level === 1 ? 'A AND B' : level === 2 ? '(A AND B) OR NOT C' : '(A AND NOT B) OR (B AND C)';
  return { expression, ...truthTable(expression) };
}

export const checkTable = (rows, answers) => rows.map((row, index) => row.output === answers[index]);

/* "(A AND B) OR NOT C" with A=1 B=0 C=1 becomes "(1 AND 0) OR NOT 1". */
export const substitute = (expression, values) => expression.replace(/\b[A-Z]\b/g, (name) => values[name]);

/* ---------- Trace Lab ---------- */

export const TRACE_PROGRAMS = [
  { id: 'running-total', title: 'Running total', code: `SET total TO 0
FOR i FROM 1 TO 4 DO
    SET total TO total + i
END FOR
SEND total TO DISPLAY` },
  { id: 'doubling', title: 'Keep doubling', code: `SET number TO 3
SET count TO 0
WHILE number < 40 DO
    SET number TO number * 2
    SET count TO count + 1
END WHILE
SEND count TO DISPLAY` },
  { id: 'coins', title: 'Counting coins', code: `SET pence TO 137
SET pounds TO pence DIV 100
SET left TO pence MOD 100
SET coins TO left DIV 5
SEND pounds TO DISPLAY
SEND coins TO DISPLAY` },
  { id: 'largest', title: 'Find the largest', code: `SET marks TO [12, 19, 7, 15]
SET best TO marks[0]
FOR EACH mark FROM marks DO
    IF mark > best THEN
        SET best TO mark
    END IF
END FOREACH
SEND best TO DISPLAY` },
  { id: 'evens', title: 'Even or odd', code: `SET evens TO 0
SET odds TO 0
FOR n FROM 3 TO 9 DO
    IF n MOD 2 = 0 THEN
        SET evens TO evens + 1
    ELSE
        SET odds TO odds + 1
    END IF
END FOR
SEND odds - evens TO DISPLAY` },
  { id: 'swap', title: 'Swap two values', code: `SET a TO 8
SET b TO 5
SET temp TO a
SET a TO b
SET b TO temp
SEND a - b TO DISPLAY` },
  { id: 'ticket', title: 'Ticket price', code: `SET age TO 15
SET price TO 12
IF age < 16 THEN
    SET price TO price DIV 2
ELSE
    SET price TO price + 3
END IF
SEND "Pay " & price TO DISPLAY` },
  { id: 'digit-sum', title: 'Add the digits', code: `SET number TO 472
SET total TO 0
REPEAT
    SET total TO total + number MOD 10
    SET number TO number DIV 10
UNTIL number = 0
SEND total TO DISPLAY` },
  { id: 'reverse', title: 'Turn it around', code: `SET number TO 385
SET result TO 0
WHILE number > 0 DO
    SET result TO result * 10 + number MOD 10
    SET number TO number DIV 10
END WHILE
SEND result TO DISPLAY` },
  { id: 'change-array', title: 'Change the array', code: `SET scores TO [4, 7, 2]
FOR i FROM 0 TO 2 DO
    SET scores[i] TO scores[i] + i
END FOR
SEND scores[0] TO DISPLAY
SEND scores[2] TO DISPLAY` },
  { id: 'bubble-pass', title: 'One bubble sort pass', code: `SET list TO [7, 3, 5]
FOR i FROM 0 TO 1 DO
    IF list[i] > list[i + 1] THEN
        SET temp TO list[i]
        SET list[i] TO list[i + 1]
        SET list[i + 1] TO temp
    END IF
END FOR
SEND list[2] TO DISPLAY` },
  { id: 'powers', title: 'Repeat a sum', code: `SET value TO 2
REPEAT 3 TIMES
    SET value TO value * value - 1
END REPEAT
SEND value TO DISPLAY` },
  { id: 'search', title: 'Linear search', code: `SET names TO ["Ali", "Bea", "Cy", "Dee"]
SET index TO 0
WHILE names[index] <> "Cy" DO
    SET index TO index + 1
END WHILE
SEND "Found at " & index TO DISPLAY` },
  { id: 'backwards', title: 'Build a word', code: `SET word TO "STAR"
SET result TO ""
FOR EACH letter FROM word DO
    SET result TO letter & result
END FOREACH
SEND result TO DISPLAY` },
  { id: 'step-down', title: 'Count down in steps', code: `SET total TO 0
FOR n FROM 10 TO 5 STEP -4 DO
    SET total TO total + n
    SEND n TO DISPLAY
END FOR
SET total TO total - 1` },
  { id: 'grade', title: 'Pass or fail', code: `SET test TO 48
SET project TO 71
SET average TO (test + project) DIV 2
IF average >= 50 AND test >= 50 THEN
    SEND "Pass" TO DISPLAY
ELSE
    SEND "Resit" TO DISPLAY
END IF
SEND average TO DISPLAY` },
  { id: 'below-average', title: 'Count the low ones', code: `SET temps TO [14, 9, 21, 6]
SET low TO 0
FOR i FROM 0 TO LENGTH(temps) - 1 DO
    IF temps[i] < 10 THEN
        SET low TO low + 1
    END IF
END FOR
SEND low TO DISPLAY` },
];

export function formatValue(value) {
  if (Array.isArray(value)) return `[${value.map(formatValue).join(', ')}]`;
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  return String(value);
}

/* A FOR counter is not asked for: languages disagree about its value after the loop ends. */
const loopCounters = (code) => new Set([...code.matchAll(/^\s*FOR\s+(?!EACH\b)(\w+)\s+FROM\b/gim)].map((match) => match[1]));

/* Copying out an array that never changes is typing, not tracing, so it is not asked for either. */
const isFixedArray = (code, name, value) => Array.isArray(value) && [...code.matchAll(new RegExp(`^\\s*SET\\s+${name}\\b`, 'gim'))].length === 1;

export function traceQuestion(program) {
  const run = runPseudocode(program.code);
  if (run.error) throw new Error(`${program.id}: ${run.error}`);
  const counters = loopCounters(program.code);
  const lines = run.output === '' ? [] : run.output.split('\n');
  const fields = [
    ...Object.entries(run.variables).filter(([name, value]) => !counters.has(name) && !isFixedArray(program.code, name, value)).map(([name, expected]) => ({ id: `var-${name}`, kind: 'variable', label: name, expected })),
    ...lines.map((expected, index) => ({ id: `out-${index}`, kind: 'output', label: lines.length > 1 ? `Line ${index + 1}` : 'Output', expected })),
  ];
  return { program, fields, table: traceTable(run) };
}

/* The interpreter records variables before each line runs, so the last row adds the final values. */
export function traceTable(run) {
  const names = Object.keys(run.variables);
  const states = [...run.trace, { line: null, command: 'End', variables: run.variables }];
  let before = {};
  const rows = states.map(({ line, command, variables }) => {
    const cells = names.map((name) => {
      const text = name in variables ? formatValue(variables[name]) : '';
      const changed = text !== (before[name] ?? '');
      return { name, text, changed };
    });
    before = Object.fromEntries(cells.map((cell) => [cell.name, cell.text]));
    return { line, command, cells };
  });
  return { names, rows };
}

const plainText = (text) => String(text).trim().replace(/[‘’“”]/g, '"').replace(/^["'](.*)["']$/, '$1').trim().replace(/\s+/g, ' ').toLowerCase();

export function checkValue(expected, typed) {
  const text = String(typed ?? '').trim();
  if (Array.isArray(expected)) {
    const items = text.replace(/^\[/, '').replace(/\]$/, '').split(',');
    return items.length === expected.length && expected.every((item, index) => checkValue(item, items[index]));
  }
  if (text === '') return expected === '';
  if (typeof expected === 'number') return Number(text.replace(/−/g, '-')) === expected;
  return plainText(text) === plainText(formatValue(expected));
}

export const checkTrace = (fields, answers) => Object.fromEntries(fields.map((field) => [field.id, checkValue(field.expected, answers[field.id])]));
