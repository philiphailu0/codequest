// One definition of "correct", shared by the browser and the server.
// Question types: mc · fill · trace · order (see WRITING_GUIDE.md).

/** Strip quotes and trailing full stops, collapse spaces. */
const tidy = value => String(value ?? '')
  .replace(/[−–—]/g, '-')
  .replace(/[“”"'`’‘]/g, '')
  .replace(/\s+/g, ' ')
  .trim()
  .replace(/[.!]+$/, '')
  .trim();
/** The same, ignoring capital letters. */
export const normalize = value => tidy(value).toLowerCase();

/**
 * @param question a bank question
 * @param response mc: original option index · fill/trace: typed text ·
 *                 order: array of original line indexes in the learner's order
 */
export function gradeQuestion(question, response) {
  if (!question) return false;
  switch (question.type) {
    case 'mc': return Number.isInteger(response) && response === question.answer;
    case 'fill': return typeof response === 'string' && question.accept.some(item => normalize(item) === normalize(response));
    case 'trace': return typeof response === 'string' && (question.matchCase ? tidy(question.expect) === tidy(response) : normalize(question.expect) === normalize(response));   // matchCase: the program is about capital letters
    case 'order': return Array.isArray(response) && response.length === question.lines.length && response.every((value, index) => value === index);
    default: return false;
  }
}

/** The answer shown to a learner after a miss. */
export function correctAnswerText(question) {
  switch (question.type) {
    case 'mc': return question.options[question.answer];
    case 'fill': return question.accept[0];
    case 'trace': return question.expect;
    case 'order': return question.lines.join('\n');
    default: return '';
  }
}

const isText = (value, min = 1, max = 600) => typeof value === 'string' && value.trim().length >= min && value.length <= max;

/** Returns a list of problems; an empty list means the question is well formed. */
export function validateQuestion(question) {
  const errors = [];
  if (!question || typeof question !== 'object') return ['not an object'];
  if (!['mc', 'fill', 'trace', 'order'].includes(question.type)) return [`unknown type "${question.type}"`];
  if (!isText(question.why, 8, 400)) errors.push('why must be 8–400 characters');
  if (question.type !== 'trace' && !isText(question.prompt, 8, 300)) errors.push('prompt must be 8–300 characters');
  if (question.type === 'mc') {
    if (!Array.isArray(question.options) || question.options.length < 2 || question.options.length > 4) errors.push('mc needs 2–4 options');
    else {
      if (question.options.some(option => !isText(option, 1, 140))) errors.push('every option must be 1–140 characters');
      if (new Set(question.options.map(normalize)).size !== question.options.length) errors.push('options must be different from each other');
      if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) errors.push('answer index is out of range');
    }
  }
  if (question.type === 'fill') {
    if (!Array.isArray(question.accept) || !question.accept.length || question.accept.some(item => !isText(item, 1, 40))) errors.push('fill needs accept[] of 1–40 character answers');
    else if (question.accept.some(item => normalize(item).length === 0)) errors.push('an accepted answer is empty after normalising');
  }
  if (question.type === 'trace') {
    if (!['pseudo', 'python'].includes(question.lang)) errors.push('trace lang must be "pseudo" or "python"');
    if (!isText(question.code, 5, 700)) errors.push('trace code must be 5–700 characters');
    if (!isText(question.expect, 1, 30) || /\n/.test(question.expect)) errors.push('trace expect must be one line, 1–30 characters');
    if (question.inputs !== undefined && (!Array.isArray(question.inputs) || question.inputs.some(item => typeof item !== 'string'))) errors.push('trace inputs must be an array of strings');
    if (question.prompt !== undefined && !isText(question.prompt, 8, 300)) errors.push('trace prompt must be 8–300 characters when given');
  }
  if (question.type === 'order') {
    if (!Array.isArray(question.lines) || question.lines.length < 3 || question.lines.length > 6) errors.push('order needs 3–6 lines');
    else {
      if (question.lines.some(line => !isText(line, 1, 120))) errors.push('every line must be 1–120 characters');
      if (new Set(question.lines.map(normalize)).size !== question.lines.length) errors.push('lines must be different from each other');
    }
  }
  return errors;
}
