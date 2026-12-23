// Grades a learner's program against a challenge's tests.
// Pseudocode runs in the built-in interpreter (browser and server).
// Python runs through PYTHON_TEST_HARNESS (Pyodide in the browser, python3 in the audit tool).
import { runPseudocode } from './pseudocode.js';

/** Trailing spaces and blank lines at the ends never decide a result. */
export const normalizeOutput = text => String(text ?? '').replace(/\r/g, '').split('\n').map(line => line.trimEnd()).join('\n').trim();
export const sameOutput = (got, expected) => normalizeOutput(got) === normalizeOutput(expected);

/** One result row per test: { name, hidden, pass, got, expected, error }. */
export function resultRow(test, output, error = '') {
  return { name: test.name, hidden: Boolean(test.hidden), pass: !error && sameOutput(output, test.expect), got: normalizeOutput(output), expected: normalizeOutput(test.expect), error: error || '' };
}

/** Runs the program once per test. Only the output matters here, so the variable trace is switched off (it is the costly part). */
export function gradePseudocode(code, tests) {
  return tests.map(test => {
    try {
      const run = runPseudocode(String(code ?? ''), { inputs: test.inputs || [], maxSteps: 20000, trace: false });
      return resultRow(test, run.output, run.error);
    } catch (problem) {
      return resultRow(test, '', problem?.message || 'The program could not be run.');
    }
  });
}

export const allPassed = rows => rows.length > 0 && rows.every(row => row.pass);

/**
 * Python source that defines __cq_run(code, inputs) -> JSON string {output, error}.
 * input() reads the test's values and never prints its prompt, so prompts cannot break a test.
 */
export const PYTHON_TEST_HARNESS = `
import sys, io, json
def __cq_run(code, inputs):
    values = iter(list(inputs))
    def _input(prompt=''):
        try:
            return str(next(values))
        except StopIteration:
            raise EOFError('The program asked for more input than this test provides.')
    out = io.StringIO()
    previous = sys.stdout
    sys.stdout = out
    error = ''
    try:
        exec(compile(code, 'main.py', 'exec'), {'__name__': '__main__', 'input': _input})
    except BaseException as problem:
        error = type(problem).__name__ + ': ' + str(problem)
    finally:
        sys.stdout = previous
    return json.dumps({'output': out.getvalue(), 'error': error})
`;

const isText = (value, min, max) => typeof value === 'string' && value.trim().length >= min && value.length <= max;

/** Returns a list of problems; an empty list means the challenge is well formed. */
export function validateChallenge(challenge) {
  const errors = [];
  if (!challenge || typeof challenge !== 'object') return ['not an object'];
  if (!isText(challenge.id, 2, 40) || !/^[a-z0-9-]+$/.test(challenge.id)) errors.push('id must be lower-case letters, digits and dashes');
  if (!isText(challenge.title, 3, 60)) errors.push('title must be 3–60 characters');
  if (!['Starter', 'Core', 'Stretch'].includes(challenge.tier)) errors.push('tier must be Starter, Core or Stretch');
  if (!Array.isArray(challenge.codes) || !challenge.codes.length || challenge.codes.some(code => !/^\d\.\d+\.\d+$/.test(code))) errors.push('codes must list spec points such as 2.2.2');
  if (!isText(challenge.brief, 20, 500)) errors.push('brief must be 20–500 characters');
  if (!isText(challenge.hint, 8, 300)) errors.push('hint must be 8–300 characters');
  const languages = Array.isArray(challenge.languages) ? challenge.languages : [];
  if (!languages.length || languages.some(language => !['python', 'pseudocode'].includes(language))) errors.push('languages must contain python and/or pseudocode');
  for (const language of languages) {
    if (typeof challenge.starter?.[language] !== 'string') errors.push(`starter.${language} is missing`);
    if (!isText(challenge.solution?.[language], 5, 2500)) errors.push(`solution.${language} is missing`);
  }
  if (!Array.isArray(challenge.tests) || challenge.tests.length < 3 || challenge.tests.length > 8) errors.push('tests must have 3–8 entries');
  else {
    challenge.tests.forEach((test, index) => {
      if (!isText(test.name, 3, 60)) errors.push(`test ${index + 1}: name must be 3–60 characters`);
      if (!Array.isArray(test.inputs) || test.inputs.some(item => typeof item !== 'string')) errors.push(`test ${index + 1}: inputs must be an array of strings`);
      if (typeof test.expect !== 'string' || !normalizeOutput(test.expect).length) errors.push(`test ${index + 1}: expect must be the exact printed output`);
    });
    if (!challenge.tests.some(test => !test.hidden)) errors.push('at least one test must be visible');
    if (!challenge.tests.some(test => test.hidden)) errors.push('at least one test must be hidden');
  }
  return errors;
}
