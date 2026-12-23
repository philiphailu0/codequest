// Practice marker for short written answers. Shared by the browser and the server.
// It checks an answer against a mark scheme of marking points. It is a study aid,
// not a Pearson examiner: it looks for the ideas, it cannot judge quality of writing.

// Letters, digits and a few symbols are kept; everything else separates words. "/" separates words too ("CPU/RAM"),
// and so does a dash in front of a word ("-faster", written as a bullet). A dash inside a word stays ("non-volatile").
const clean = text => ` ${String(text ?? '').toLowerCase().replace(/[^a-z0-9+\-% ]+/g, ' ')} `.replace(/ -+/g, ' ').replace(/\s+/g, ' ');

// A term of three characters or fewer ("key", "ip", "sav") is too short to be trusted as a word-stem:
// "key" must not match "keyboard", nor "ip" match "iPad". It has to be a whole word, with only an ordinary word ending:
// key/keys, sav/save/saved/saving, cop/copy/copies, run/running, hid/hidden.
const ENDINGS = ['s', 'es', 'e', 'ed', 'ing', 'er', 'ers', 'est', 'en', 'y', 'ies', 'ied', 'ying'];
const DOUBLED_ENDINGS = ['ing', 'ed', 'en', 'y'];
const Y_ENDINGS = ['ies', 'ied', 'ier'];
const NEGATORS = new Set(['not', 'never', 'cannot', 'isnt', 'arent', 'wasnt', 'werent', 'doesnt', 'dont', 'didnt', 'cant', 'wont', 'wouldnt', 'couldnt', 'shouldnt', 'hasnt', 'havent']);
// Negation is only trusted for comparing words, where "not" plainly reverses the meaning ("not faster").
// For most other words a negative is often the right answer ("you do not repeat the code", "people will not notice"), so they are left alone.
const COMPARING_WORDS = new Set(['faster', 'quicker', 'slower', 'smaller', 'bigger', 'larger', 'cheaper', 'easier', 'harder', 'safer', 'simpler', 'shorter', 'longer', 'better', 'worse', 'higher', 'lower', 'closer', 'clearer', 'tidier', 'neater', 'stronger', 'weaker', 'lighter', 'heavier', 'greater']);
const NEGATIVE_LABEL = /\b(?:not|no|never|cannot|without|none|nothing|neither|nor|unable)\b|n['’]t\b/i;

/** True when the word just before position `at` is "not", "never", "cannot" or an n't form ("isn't" is cleaned to "isn t"). */
function negatedAt(cleanText, at) {
  const words = cleanText.slice(Math.max(0, at - 24), at).trim().split(' ');
  const last = words.at(-1) || '', previous = words.at(-2) || '';
  return NEGATORS.has(last) || (last === 't' && previous.length > 1 && previous.endsWith('n'));
}

/** Every place `needle` starts a word in the text (or appears anywhere, when it starts with a symbol such as "+1"). */
function* wordStarts(cleanText, needle) {
  const anywhere = !/^[a-z0-9]/.test(needle);
  const probe = anywhere ? needle : ` ${needle}`;
  for (let found = cleanText.indexOf(probe); found >= 0; found = cleanText.indexOf(probe, found + 1)) yield anywhere ? found : found + 1;
}

/**
 * True when the term appears in the answer.
 * - Normally a term is a word-stem: "sort" matches "sorted" and "sorting".
 * - A term of 3 characters or fewer, or one written with a space at its end, must be a whole word
 *   (short terms may carry an ordinary ending: "key" matches "keys" but not "keyboard").
 * - With `skipNegated`, a comparing word ("faster", "cheaper") that directly follows "not", "never" or an n't form does not count.
 */
export function hasTerm(cleanText, term, { skipNegated = false } = {}) {
  const needle = clean(term).trim();
  if (!needle) return false;
  const short = needle.length <= 3;
  const whole = short || /\s$/.test(String(term));
  const accept = (at, length, tails) => {
    if (whole) {
      const stop = cleanText.indexOf(' ', at + length);
      const tail = cleanText.slice(at + length, stop < 0 ? cleanText.length : stop);
      if (tail !== '' && !tails.includes(tail)) return false;
    }
    if (!skipNegated) return true;
    const wordEnd = cleanText.indexOf(' ', at);
    return !(COMPARING_WORDS.has(cleanText.slice(at, wordEnd < 0 ? cleanText.length : wordEnd)) && negatedAt(cleanText, at));
  };
  const inflects = short && /^[a-z]+$/.test(needle);
  const last = needle.at(-1);
  const tails = inflects ? [...ENDINGS, ...DOUBLED_ENDINGS.map(ending => last + ending)] : [];
  for (const at of wordStarts(cleanText, needle)) if (accept(at, needle.length, tails)) return true;
  if (inflects && last === 'y' && needle.length > 1) {          // spy → spies, spied
    const stem = needle.slice(0, -1);
    for (const at of wordStarts(cleanText, stem)) if (accept(at, stem.length, Y_ENDINGS) && cleanText[at + stem.length] === 'i') return true;
  }
  return false;
}

/**
 * A marking point is met when every group in `all` has at least one of its terms in the answer.
 * When the point states something positive, a comparing word that is directly negated in the answer is not counted:
 * "it is not faster" does not earn "runs faster". Points that are themselves about something not happening
 * ("cannot be read", "no translator needed") are left alone. The marker still cannot tell who or what a sentence is about.
 */
export function pointMet(point, answerText) {
  const text = clean(answerText);
  const skipNegated = !NEGATIVE_LABEL.test(String(point.label ?? ''));
  return point.all.every(group => group.some(term => hasTerm(text, term, { skipNegated })));
}

/**
 * @returns {{marks:number,max:number,awarded:boolean[]}}
 */
export function markAnswer(question, answerText) {
  const awarded = question.points.map(point => pointMet(point, answerText));
  const hit = awarded.filter(Boolean).length;
  return { marks: Math.min(question.marks, hit), max: question.marks, awarded };
}

/** Returns a list of problems; an empty list means the exam question is well formed and fair. */
export function validateExamQuestion(question) {
  const errors = [];
  if (!question || typeof question !== 'object') return ['not an object'];
  if (typeof question.id !== 'string' || !/^ex-[a-z0-9.\-]+$/.test(question.id)) errors.push('id must look like ex-1.1.8-a');
  if (typeof question.code !== 'string' || !/^\d\.\d+\.\d+$/.test(question.code)) errors.push('code must be a spec point such as 1.1.8');
  if (!['State', 'Describe', 'Explain', 'Give', 'Compare', 'Identify'].includes(question.command)) errors.push('command must be State, Give, Identify, Describe, Explain or Compare');
  if (!Number.isInteger(question.marks) || question.marks < 1 || question.marks > 4) errors.push('marks must be 1–4');
  if (typeof question.prompt !== 'string' || question.prompt.length < 15 || question.prompt.length > 400) errors.push('prompt must be 15–400 characters');
  if (typeof question.model !== 'string' || question.model.length < 15 || question.model.length > 700) errors.push('model answer must be 15–700 characters');
  if (!Array.isArray(question.points) || question.points.length < (question.marks || 1) || question.points.length > 6) errors.push('points must have at least `marks` entries and at most 6');
  else {
    question.points.forEach((point, index) => {
      if (typeof point.label !== 'string' || point.label.length < 8 || point.label.length > 160) errors.push(`point ${index + 1}: label must be 8–160 characters`);
      if (!Array.isArray(point.all) || !point.all.length || point.all.some(group => !Array.isArray(group) || !group.length || group.some(term => typeof term !== 'string' || term.trim().length < 2))) errors.push(`point ${index + 1}: all must be a list of non-empty term groups`);
    });
    if (!errors.length) {
      const model = markAnswer(question, question.model);
      if (model.marks !== question.marks) errors.push(`model answer scores ${model.marks}/${question.marks} under its own mark scheme`);
      model.awarded.forEach((met, index) => { if (!met) errors.push(`point ${index + 1} is not met by the model answer`); });
      const echo = markAnswer(question, question.prompt);
      if (echo.marks > 0) errors.push(`copying the question back scores ${echo.marks} mark(s); pick terms that are not in the prompt`);
    }
  }
  return errors;
}
