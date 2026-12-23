export const courseLessonId = (unitId, code) => `${unitId}:${code}`;

const tally = (ids, valid) => { const completed = ids.filter(id => valid.has(id)).length; return { completed, total: ids.length, percent: ids.length ? Math.round(completed / ids.length * 100) : 0 }; };

/** Derive visible mastery only from explicitly recorded ideas. `modules` is the ordered list of lessons. */
export function getCourseProgress(modules, completedLessonIds = [], completedModuleIds = []) {
  const recorded = new Set(Array.isArray(completedLessonIds) ? completedLessonIds : []);
  const skipped = new Set(Array.isArray(completedModuleIds) ? completedModuleIds : []);
  const allIds = modules.flatMap(module => module.outcomeIds);
  const valid = new Set(allIds.filter(id => recorded.has(id)));
  const doneModules = new Set(modules.filter(module => skipped.has(module.id) || module.outcomeIds.every(id => valid.has(id))).map(module => module.id));
  const group = key => { const sets = {}; for (const module of modules) (sets[module[key]] ||= []).push(...module.outcomeIds); return Object.fromEntries(Object.entries(sets).map(([id, ids]) => [id, tally(ids, valid)])); };
  const all = tally(allIds, valid);
  return {
    completed: valid, total: all.total, totalDone: all.completed, percent: all.percent,
    currentId: allIds.find(id => !valid.has(id)) || null,
    currentModuleId: modules.find(module => !doneModules.has(module.id))?.id || null,
    completedModules: doneModules,
    unitProgress: group('unitId'), chapterProgress: group('chapter'),
  };
}
