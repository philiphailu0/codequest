// Content auditor. Run:  node tools/check-content.mjs [--json out.json] [--quiet]
// Checks every question, exam mark scheme and coding challenge that exists so far.
// Nothing here is a matter of opinion: each check is a rule a machine can verify.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { units } from '../src/curriculum/units.js';
import { validateQuestion, normalize } from '../src/lib/grade.js';
import { validateExamQuestion, markAnswer } from '../src/lib/examMarker.js';
import { validateChallenge, gradePseudocode, allPassed, resultRow, PYTHON_TEST_HARNESS } from '../src/lib/codeGrader.js';
import { runPseudocode } from '../src/lib/pseudocode.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const mdOut = args.includes('--md') ? args[args.indexOf('--md') + 1] : null;
const coverageOut = args.includes('--coverage') ? args[args.indexOf('--coverage') + 1] : null;
const quiet = args.includes('--quiet');
const load = async relative => { const file = path.join(root, relative); return existsSync(file) ? import(pathToFileURL(file).href) : null; };

const specCodes = units.flatMap(unit => unit.sections.flatMap(section => section.points.map(([code]) => code)));
const failures = [];
const notes = [];
const fail = (area, where, message) => failures.push({ area, where, message });

// ---------- Python runner (used only by this tool, never by the app server) ----------
const pythonBin = ['python3', 'python'].find(bin => spawnSync(bin, ['-I', '-c', 'print(1)'], { encoding: 'utf8' }).stdout?.trim() === '1') || null;
function runPython(code, inputs = []) {
  const program = `${PYTHON_TEST_HARNESS}\nimport sys, json\njob = json.loads(sys.stdin.read())\nsys.stdout.write(__cq_run(job['code'], job['inputs']))\n`;
  const run = spawnSync(pythonBin, ['-I', '-c', program], { input: JSON.stringify({ code, inputs }), encoding: 'utf8', timeout: 8000 });
  if (run.error || run.status !== 0) return { output: '', error: run.error ? String(run.error.message) : (run.stderr || 'Python stopped').trim().split('\n').pop() };
  try { return JSON.parse(run.stdout); } catch { return { output: '', error: 'Could not read the Python result.' }; }
}

// ---------- 1. The course: chapters, lessons, ideas, key words, questions, unit quizzes ----------
const course = { chapters: 0, lessons: 0, ideas: 0, outcomesCovered: 0, keyWords: 0, questions: 0, lessonQuestions: 0, quizQuestions: 0, byType: { mc: 0, fill: 0, trace: 0, order: 0 }, programsRun: 0, programsSkipped: 0 };
const lessonsModule = await load('src/curriculum/courseLessons.js');
const { figureNames } = { figureNames: (readFileSync(path.join(root, 'src/components/Figures.jsx'), 'utf8').match(/^  '?([a-z-]+)'?: \{ size/gm) || []).map(line => line.match(/[a-z-]+/)[0]) };
const execute = (lang, code, inputs = []) => {
  if (lang === 'python' && !pythonBin) { course.programsSkipped++; return null; }
  course.programsRun++;
  return lang === 'python' ? runPython(code, inputs) : runPseudocode(code, { inputs });
};
const seenIds = new Set(), seenPrompts = new Map();
function checkQuestion(question, where) {
  course.questions++;
  if (course.byType[question.type] !== undefined) course.byType[question.type]++;
  validateQuestion(question).forEach(message => fail('question', where, message));
  if (seenIds.has(question.id)) fail('question', where, `duplicate id ${question.id}`);
  seenIds.add(question.id);
  const prompt = normalize(`${question.prompt || ''} ${question.type === 'trace' ? question.code : ''} ${(question.lines || question.options || []).join(' ')}`);
  if (seenPrompts.has(prompt)) fail('question', where, `is the same question as ${seenPrompts.get(prompt)}`);
  seenPrompts.set(prompt, question.id);
  if (question.type !== 'trace' || !question.code || typeof question.expect !== 'string') return;
  if (!normalize(question.expect)) fail('question', where, 'trace expect is empty once punctuation is ignored, so any punctuation would be marked right');
  const run = execute(question.lang, question.code, question.inputs);
  if (!run) return;
  if (run.error) fail('question', where, `trace code fails when run: ${run.error}`);
  else if (normalize(run.output) !== normalize(question.expect)) fail('question', where, `trace code really prints "${run.output}", but expect says "${question.expect}"`);
  else if (/\n/.test(run.output.trim())) fail('question', where, 'trace code must print exactly one line');
}
const plain = text => String(text ?? '').split('\n').map(line => line.trimEnd()).join('\n').trim();
if (!lessonsModule) fail('course', 'courseLessons.js', 'file not found');
else {
  const { chapters, quizByUnit, topicByCode, specCode, QUIZ_LENGTH } = lessonsModule;
  const covered = new Set();
  let lastPage = 0;
  chapters.forEach((chapter, index) => {
    const at = `chapter ${chapter.n}`;
    course.chapters++;
    if (chapter.n !== index + 1) fail('course', at, 'chapters are not in book order');
    if (!(chapter.page > lastPage)) fail('course', at, 'starts before the previous chapter ends');
    lastPage = chapter.lastPage;
    const words = new Set();
    for (const word of chapter.words) {
      course.keyWords++;
      if (!word.term?.trim() || !word.def?.trim()) fail('words', at, 'a key word has no term or meaning');
      if (words.has(normalize(word.term))) fail('words', at, `"${word.term}" is listed twice`);
      words.add(normalize(word.term)); (word.also || []).forEach(also => words.add(normalize(also)));
      if (!topicByCode[word.code]) fail('words', at, `"${word.term}" points at idea ${word.code}, which does not exist`);
    }
    for (const lesson of chapter.lessons) {
      course.lessons++;
      if (lesson.topics.length < 2 || lesson.topics.length > 5) fail('course', lesson.id, `has ${lesson.topics.length} ideas; a sitting is 2 to 5`);
      for (const topic of lesson.topics) {
        course.ideas++; covered.add(topic.spec);
        const [first, last = first] = topic.pages.split('–').map(Number);
        if (!(first >= chapter.page && last <= chapter.lastPage)) fail('course', topic.code, `pages ${topic.pages} are outside its chapter`);
        if (topic.figure && !figureNames.includes(topic.figure)) fail('course', topic.code, `there is no figure called ${topic.figure}`);
        for (const [, starred] of [...topic.teach, topic.tip || '', topic.example?.text || ''].join('\n').matchAll(/\*\*(.+?)\*\*/g)) if (!words.has(normalize(starred))) fail('words', topic.code, `"${starred}" is marked as a key word but has no meaning listed`);
        if (topic.table && topic.table.rows.some(row => row.length !== topic.table.head.length)) fail('course', topic.code, 'a table row does not match its headings');
        const { example } = topic;
        if (!example?.text) fail('course', topic.code, 'has no example');
        else if (example.code && !example.show) {
          const run = execute(example.lang, example.code, example.inputs);
          if (run?.error) fail('course', topic.code, `the example fails when run: ${run.error}`);
          else if (run && plain(run.output) !== plain(example.output)) fail('course', topic.code, `the example really prints ${JSON.stringify(run.output)}`);
        }
        if (topic.pool.length < 3) fail('course', topic.code, `has ${topic.pool.length} questions; it needs 3`);
        topic.pool.forEach((question, position) => { course.lessonQuestions++; checkQuestion(question, `${topic.code} question ${position + 1}`); });
      }
    }
  });
  for (const [unitId, questions] of Object.entries(quizByUnit)) {
    if (questions.length < QUIZ_LENGTH) fail('quiz', unitId, `has ${questions.length} questions; it needs at least ${QUIZ_LENGTH}`);
    questions.forEach((question, position) => {
      course.quizQuestions++; checkQuestion(question, `${unitId} quiz ${position + 1}`);
      if (topicByCode[question.outcome]?.module.unitId !== unitId) fail('quiz', `${unitId} ${position + 1}`, `idea ${question.outcome} is not in this unit`);
    });
  }
  for (const code of specCodes) if (!covered.has(code)) fail('course', code, 'exam outcome is not taught anywhere');
  for (const code of Object.keys(topicByCode)) if (!specCodes.includes(specCode(code))) fail('course', code, 'is not an exam outcome');
  course.outcomesCovered = covered.size;
  if (chapters.length !== 29) fail('course', 'chapters', `${chapters.length} chapters; the student book has 29`);
  if ((course.questions - course.byType.mc) / course.questions < 0.4) fail('question', 'mix', 'fewer than 40% of the questions are something other than multiple choice');
}

// ---------- 2. Exam mark schemes ----------
const examModule = await load('src/curriculum/examQuestions.js');
const examQuestions = examModule?.examQuestions || [];
const examIds = new Set();
for (const question of examQuestions) {
  const where = question?.id || '(no id)';
  validateExamQuestion(question).forEach(message => fail('exam', where, message));
  if (examIds.has(question.id)) fail('exam', where, 'duplicate id');
  examIds.add(question.id);
  if (!specCodes.includes(question.code)) fail('exam', where, `"${question.code}" is not a specification point`);
  if (markAnswer(question, 'I do not know').marks !== 0) fail('exam', where, 'a blank-style answer scores marks');
}

// ---------- 3. Coding challenges ----------
const challengeModule = await load('src/curriculum/challenges.js');
const challenges = challengeModule?.challenges || [];
const challengeIds = new Set();
let solutionsRun = 0, pythonSkipped = 0;
for (const challenge of challenges) {
  const where = challenge?.id || '(no id)';
  const problems = validateChallenge(challenge);
  problems.forEach(message => fail('challenge', where, message));
  if (challengeIds.has(challenge.id)) fail('challenge', where, 'duplicate id');
  challengeIds.add(challenge.id);
  (challenge.codes || []).forEach(code => { if (!specCodes.includes(code)) fail('challenge', where, `"${code}" is not a specification point`); });
  if (problems.length) continue;
  for (const language of challenge.languages) {
    const grade = code => language === 'pseudocode'
      ? gradePseudocode(code, challenge.tests)
      : challenge.tests.map(test => { const run = runPython(code, test.inputs); return resultRow(test, run.output, run.error); });
    if (language === 'python' && !pythonBin) { pythonSkipped++; continue; }
    solutionsRun++;
    const reference = grade(challenge.solution[language]);
    reference.filter(row => !row.pass).forEach(row => fail('challenge', `${where} (${language})`, `reference solution fails "${row.name}": ${row.error || `printed "${row.got}", expected "${row.expected}"`}`));
    if (allPassed(grade(challenge.starter[language]))) fail('challenge', `${where} (${language})`, 'the starter code already passes every test, so there is nothing to solve');
  }
}

// ---------- Report ----------
if (!pythonBin) notes.push('python3 was not found, so Python trace questions and Python reference solutions were not executed.');
const report = {
  generatedAt: new Date().toISOString(),
  ok: failures.length === 0,
  specOutcomes: specCodes.length,
  course,
  exam: { questions: examQuestions.length, marksAvailable: examQuestions.reduce((sum, question) => sum + (question.marks || 0), 0) },
  challenges: { count: challenges.length, referenceSolutionsRun: solutionsRun, pythonSkipped },
  pythonAvailable: Boolean(pythonBin),
  notes,
  failures,
};
if (jsonOut) { mkdirSync(path.dirname(path.resolve(jsonOut)), { recursive: true }); writeFileSync(path.resolve(jsonOut), JSON.stringify(report, null, 2)); }
if (mdOut) {
  const lines = [
    '# CodeQuest content audit', '',
    `Generated ${report.generatedAt} by \`npm run audit\` (tools/check-content.mjs). Result: **${report.ok ? 'all checks passed' : `${failures.length} problem(s)`}**.`, '',
    '| Area | What was checked | Result |', '|---|---|---|',
    `| Course | ${course.chapters} chapters in book order, ${course.lessons} lessons, ${course.ideas} ideas, covering ${course.outcomesCovered}/${specCodes.length} exam outcomes. ${course.keyWords} key words, each with a meaning. | ${failures.some(item => ['course', 'words'].includes(item.area)) ? 'PROBLEMS' : 'pass'} |`,
    `| Questions | ${course.questions} questions: ${course.lessonQuestions} in lessons, ${course.quizQuestions} in unit quizzes. Multiple choice ${course.byType.mc}, typed answer ${course.byType.fill}, read the code ${course.byType.trace}, put in order ${course.byType.order}. No repeats. | ${failures.some(item => ['question', 'quiz'].includes(item.area)) ? 'PROBLEMS' : 'pass'} |`,
    `| Code in lessons and questions | Every program was executed (${course.programsRun} run, ${course.programsSkipped} skipped) and its real output compared with what we say it prints. | ${failures.some(item => /really prints|fails when run/.test(item.message)) ? 'PROBLEMS' : 'pass'} |`,
    `| Exam mark schemes | ${examQuestions.length} questions, ${report.exam.marksAvailable} marks. Model answer earns full marks and meets every marking point; copying the question back earns 0; "I do not know" earns 0. | ${failures.some(item => item.area === 'exam') ? 'PROBLEMS' : 'pass'} |`,
    `| Coding challenges | ${challenges.length} challenges. ${solutionsRun} reference solutions executed against every test (pseudocode in the built-in interpreter, Python in python3); a starter that already passes is rejected. | ${failures.some(item => item.area === 'challenge') ? 'PROBLEMS' : 'pass'} |`,
    '', '## What this audit cannot tell you', '',
    '- It proves answers are consistent and code behaves as stated. It does not prove a question is well taught, well worded, or pitched at the right level. A subject teacher should still read the content.',
    '- The exam marker looks for the ideas in a mark scheme by matching word stems (very short terms must be whole words). It does not count "not faster" as "faster", but it cannot tell who or what a sentence is about, so it can still credit an answer that uses the right words wrongly, and miss a right answer phrased unusually.',
    '- Python passes in the Coding arena are run in the learner\'s browser and recorded as reported. They pay XP, but that XP is left out of the leaderboard. Pseudocode passes are re-run on the server.',
    ...(notes.length ? ['', '## Notes', '', ...notes.map(note => `- ${note}`)] : []),
    ...(failures.length ? ['', '## Problems', '', ...failures.map(item => `- [${item.area}] ${item.where}: ${item.message}`)] : []), '',
  ];
  writeFileSync(path.resolve(mdOut), lines.join('\n'));
}
if (coverageOut && lessonsModule) {
  const taught = lessonsModule.courseModules.flatMap(module => module.topics.map(topic => ({ ...topic, chapter: module.chapter })));
  const rows = units.flatMap(unit => unit.sections.flatMap(section => section.points.map(([code, text]) => {
    const mine = taught.filter(topic => topic.spec === code);
    return `| ${code} | ${text} | ${[...new Set(mine.map(topic => topic.chapter))].join(', ')} | ${mine.map(topic => `${topic.title} (p.${topic.pages})`).join('; ')} | ${mine.reduce((sum, topic) => sum + topic.pool.length, 0)} |`;
  })));
  writeFileSync(path.resolve(coverageOut), ['# Exam coverage', '', 'Written by `npm run audit`, so it always matches the course files. Do not edit it by hand.', '',
    `Every one of the ${specCodes.length} numbered outcomes in the Pearson Edexcel International GCSE Computer Science (4CP0) specification is listed with the chapters and ideas that teach it. Outcome wording is paraphrased; page numbers are the printed pages of the Pearson student book. "Taught" here means the topic is explained, has a worked example and is asked about. It does not mean a teacher has approved it.`, '',
    '## Chapters', '', '| Chapter | Book pages | Lessons | Ideas | Key words |', '|---|---|---|---|---|',
    ...lessonsModule.chapters.map(chapter => `| ${chapter.n}. ${chapter.title} | ${chapter.page}–${chapter.lastPage} | ${chapter.lessons.length} | ${chapter.outcomeIds.length} | ${chapter.words.length} |`), '',
    '## Exam outcomes', '', '| Outcome | What the exam asks (paraphrased) | Chapter | Ideas in the course | Questions |', '|---|---|---|---|---|', ...rows, ''].join('\n'));
}
if (!quiet) {
  console.log(`Course        : ${course.chapters} chapters, ${course.lessons} lessons, ${course.ideas} ideas, ${course.outcomesCovered}/${specCodes.length} exam outcomes, ${course.keyWords} key words`);
  console.log(`Questions     : ${course.questions} (${course.quizQuestions} in unit quizzes)  mc ${course.byType.mc}, fill ${course.byType.fill}, trace ${course.byType.trace}, order ${course.byType.order}; ${course.programsRun} programs run`);
  console.log(`Exam marker   : ${examQuestions.length} questions, ${report.exam.marksAvailable} marks`);
  console.log(`Challenges    : ${challenges.length} challenges, ${solutionsRun} reference solutions run`);
  notes.forEach(note => console.log(`note: ${note}`));
  if (failures.length) { console.log(`\n${failures.length} PROBLEM(S):`); failures.forEach(item => console.log(`  [${item.area}] ${item.where}: ${item.message}`)); }
  else console.log('\nAll checks passed.');
}
process.exitCode = failures.length ? 1 : 0;
export { report };
