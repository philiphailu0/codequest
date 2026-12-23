// The taught course, unit by unit, in the student book's chapter order. All wording is our own.
import unit1 from './unit1.js';
import unit2a from './unit2a.js';
import unit2b from './unit2b.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';
import unit6 from './unit6.js';

const join = (...parts) => ({ chapters: parts.flatMap(part => part.chapters), quiz: parts.flatMap(part => part.quiz || []) });
export const courseUnits = [unit1, join(unit2a, unit2b), unit3, unit4, unit5, unit6];
