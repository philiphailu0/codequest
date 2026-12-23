/** Levels come only from XP the server has recorded. Names climb the units of memory taught in Topic 3. */
const NAMES = ['Bit', 'Nibble', 'Byte', 'Kibibyte', 'Mebibyte', 'Gibibyte', 'Tebibyte', 'Pebibyte', 'Exbibyte'];
const floorOf = level => 25 * (level - 1) ** 2;
export function levelFor(xp = 0) {
  const level = Math.floor(Math.sqrt(Math.max(0, xp) / 25)) + 1;
  const from = floorOf(level), to = floorOf(level + 1);
  return { level, name: NAMES[Math.min(level, NAMES.length) - 1], from, to, left: to - xp, percent: Math.round((xp - from) / (to - from) * 100) };
}
