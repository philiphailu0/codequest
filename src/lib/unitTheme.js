import { Binary, Brain, Code2, Cpu, Globe2, Network } from 'lucide-react';
import { units } from '../curriculum/units.js';
import { chapters, courseModules, questionById } from '../curriculum/courseLessons.js';
import { getCourseProgress } from '../progress/courseProgress.js';
import { clock } from './client.js';

export const unitIcon = { brain: Brain, code: Code2, binary: Binary, cpu: Cpu, network: Network, globe: Globe2 };
/** Each unit owns one colour (u1–u6 in ui.css). */
export const unitClass = Object.fromEntries(units.map((unit, index) => [unit.id, `u${index + 1}`]));
export const unitNo = unit => Number(unit.number);
export const unitById = Object.fromEntries(units.map(unit => [unit.id, unit]));
export const modulesByUnit = Object.fromEntries(units.map(unit => [unit.id, courseModules.filter(module => module.unitId === unit.id)]));
export const chaptersByUnit = Object.fromEntries(units.map(unit => [unit.id, chapters.filter(chapter => chapter.unitId === unit.id)]));
export const minutes = module => Math.max(4, module.topics.length * 2);
export const pageRange = chapter => chapter.lastPage > chapter.page ? `pages ${chapter.page}–${chapter.lastPage}` : `page ${chapter.page}`;
export const courseOf = stats => getCourseProgress(courseModules, stats.completedLessons, stats.completedModules);

/** What to do next: the first unfinished lesson of a unit, then that unit's quiz, then the next unit. */
export function nextStep(stats, course = courseOf(stats)) {
  for (const unit of units) {
    const module = modulesByUnit[unit.id].find(item => !course.completedModules.has(item.id));
    if (module) return { module };
    if (!stats.unitQuiz?.[unit.id]?.passed) return { quiz: unit };
  }
  return null;
}
export const reviewCodes = review => new Set(Object.keys(review || {}).map(id => questionById[id]?.outcome).filter(Boolean));
export const dueCount = review => Object.entries(review || {}).filter(([id, entry]) => questionById[id] && entry.due <= clock()).length;
