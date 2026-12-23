// Turns the course files into what the app and the server use: chapters, lessons, ideas, questions, unit quizzes.
import { units } from './units.js';
import { courseUnits } from './course/index.js';
import { courseLessonId } from '../progress/courseProgress.js';

/** '2.3.4b' is the second idea taught for exam outcome 2.3.4. */
export const specCode = code => String(code).replace(/[a-z]$/, '');
const outcomeText = Object.fromEntries(units.flatMap(unit => unit.sections.flatMap(section => section.points)));

export const chapters = units.flatMap((unit, unitIndex) => courseUnits[unitIndex].chapters.map(chapter => {
  const lessons = chapter.lessons.map((lesson, index) => {
    const topics = lesson.ideas.map(({ questions, ...idea }) => {
      const spec = specCode(idea.code);
      if (!outcomeText[spec]) throw new Error(`${idea.code} is not a Pearson outcome`);
      // `outcome` is the idea a question belongs to; a trace question keeps its program in `code`.
      return { ...idea, spec, outcomeText: outcomeText[spec], pool: questions.map((question, position) => ({ ...question, id: `${idea.code}#${position}`, outcome: idea.code })) };
    });
    return {
      id: `ch${chapter.n}-${index + 1}`, chapter: chapter.n, chapterTitle: chapter.title, part: index + 1, parts: chapter.lessons.length,
      unitId: unit.id, unitTitle: unit.title, unitNumber: unit.number, title: lesson.title,
      topics, outcomeIds: topics.map(topic => courseLessonId(unit.id, topic.code)),
    };
  });
  return { ...chapter, id: `ch${chapter.n}`, unitId: unit.id, lessons, outcomeIds: lessons.flatMap(lesson => lesson.outcomeIds) };
}));

/** One lesson is one sitting: two to five ideas. Finishing it records its ideas as proven. */
export const courseModules = chapters.flatMap(chapter => chapter.lessons);
export const courseModuleById = Object.fromEntries(courseModules.map(module => [module.id, module]));
export const chapterByNumber = Object.fromEntries(chapters.map(chapter => [chapter.n, chapter]));
export const topicByCode = Object.fromEntries(courseModules.flatMap(module => module.topics.map(topic => [topic.code, { topic, module }])));
export const ideaCount = Object.keys(topicByCode).length;

/** Unit quizzes: harder, mixed questions. `outcome` is the idea to go back to after a miss. */
export const QUIZ_LENGTH = 10;
export const QUIZ_PASS = 8;
export const quizByUnit = Object.fromEntries(units.map((unit, index) => [unit.id, courseUnits[index].quiz.map(({ idea, ...question }, position) => ({ ...question, id: `quiz-${index + 1}#${position}`, outcome: idea, quiz: unit.id }))]));

export const lessonQuestions = courseModules.flatMap(module => module.topics.flatMap(topic => topic.pool));
export const questionById = Object.fromEntries([...lessonQuestions, ...Object.values(quizByUnit).flat()].map(question => [question.id, question]));
export const questionCount = Object.keys(questionById).length;
