import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookA, BookOpen, ClipboardCheck, Code2, CornerDownLeft, Moon, PenLine, Search, Volume2 } from 'lucide-react';
import { challenges } from '../curriculum/challenges.js';
import { examQuestions } from '../curriculum/examQuestions.js';
import { chapters, courseModules } from '../curriculum/courseLessons.js';
import { units } from '../curriculum/units.js';
import { unitClass, unitNo } from '../lib/unitTheme.js';
import { PAGES } from './Shell.jsx';

const flat = text => text.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}.\s]/gu, ' ');

function buildIndex() {
  const list = [];
  for (const page of PAGES) list.push({ id: `p-${page.id}`, group: 'Go to', icon: page.icon, title: page.label, run: go => go.page(page.id) });
  list.push({ id: 'a-theme', group: 'Actions', icon: Moon, title: 'Switch light or dark theme', words: 'appearance colour mode', run: go => go.theme() });
  list.push({ id: 'a-sound', group: 'Actions', icon: Volume2, title: 'Turn sounds on or off', words: 'audio mute', run: go => go.sound() });
  for (const module of courseModules) {
    list.push({ id: `m-${module.id}`, group: 'Lessons', icon: BookOpen, unit: unitClass[module.unitId], title: module.title, note: `Chapter ${module.chapter}, ${module.chapterTitle}`, words: `chapter ${module.chapter}`, run: go => go.lesson(module) });
    for (const topic of module.topics) list.push({ id: `o-${topic.code}`, group: 'Ideas', code: topic.spec, unit: unitClass[module.unitId], title: topic.title, note: `Chapter ${module.chapter}, page ${topic.pages.split('–')[0]}`, words: topic.outcomeText, run: go => go.lesson({ ...module, startAtCode: topic.code }) });
  }
  for (const chapter of chapters) for (const word of chapter.words) list.push({ id: `w-${chapter.n}-${word.term}`, group: 'Key words', icon: BookA, unit: unitClass[chapter.unitId], title: word.term, note: word.def, run: go => go.page('words', chapter.n) });
  for (const unit of units) list.push({ id: `q-${unit.id}`, group: 'Unit quizzes', icon: ClipboardCheck, unit: unitClass[unit.id], title: `Unit ${unitNo(unit)} quiz`, note: unit.title, run: go => go.quiz(unit) });
  for (const item of challenges) list.push({ id: `c-${item.id}`, group: 'Coding challenges', icon: Code2, title: item.title, note: item.tier, words: item.brief, run: go => go.page('arena', item.id) });
  for (const item of examQuestions) list.push({ id: `e-${item.id}`, group: 'Exam questions', icon: PenLine, title: item.prompt, note: `${item.marks} ${item.marks === 1 ? 'mark' : 'marks'}`, run: go => go.page('exam', item.id) });
  return list.map(item => ({ ...item, head: flat(item.title), text: flat(`${item.code || ''} ${item.title} ${item.note || ''} ${item.words || ''}`) }));
}

function search(index, query) {
  const words = flat(query).split(/\s+/).filter(Boolean);
  if (!words.length) return index.filter(item => item.group === 'Go to' || item.group === 'Actions');
  const score = item => (item.code && item.code.startsWith(words[0]) ? 8 : 0) + (item.head.startsWith(words[0]) ? 4 : 0) + words.filter(word => item.head.includes(word)).length;
  const hits = index.filter(item => words.every(word => item.text.includes(word))).map(item => ({ item, score: score(item) })).sort((a, b) => b.score - a.score).slice(0, 24).map(hit => hit.item);
  const groups = [...new Set(hits.map(item => item.group))];
  return groups.flatMap(group => hits.filter(item => item.group === group));
}

export default function CommandPalette({ onClose, go }) {
  const [query, setQuery] = useState('');
  const [at, setAt] = useState(0);
  const index = useMemo(buildIndex, []);
  const hits = useMemo(() => search(index, query), [index, query]);
  const listRef = useRef(null);
  const before = useRef(document.activeElement);
  useEffect(() => () => before.current?.focus?.(), []);
  useEffect(() => { listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }); }, [at, hits]);
  const run = item => { if (!item) return; onClose(); item.run(go); };
  function onKey(event) {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose(); }
    else if (event.key === 'ArrowDown') { event.preventDefault(); setAt(value => Math.min(value + 1, hits.length - 1)); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setAt(value => Math.max(value - 1, 0)); }
    else if (event.key === 'Enter') { event.preventDefault(); run(hits[at]); }
    else if (event.key === 'Tab') event.preventDefault();
  }
  return <div className="veil veil-top" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="palette" role="dialog" aria-modal="true" aria-label="Search CodeQuest" onKeyDown={onKey}>
      <label className="palette-box"><Search size={20}/><input autoFocus role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={hits[at] ? `hit-${at}` : undefined} value={query} onChange={event => { setQuery(event.target.value); setAt(0); }} placeholder="Try binary, 2.3.1 or bubble sort" autoComplete="off" autoCorrect="off" spellCheck="false"/><button className="text-btn" onClick={onClose}>Close</button></label>
      <div className="palette-list" id="palette-list" role="listbox" ref={listRef}>
        {hits.map((item, position) => <React.Fragment key={item.id}>
          {item.group !== hits[position - 1]?.group && <h2>{item.group}</h2>}
          <button id={`hit-${position}`} role="option" tabIndex={-1} aria-selected={position === at} className={item.unit || ''} onMouseMove={() => setAt(position)} onClick={() => run(item)}>
            <span className="hit-mark">{item.code ? <code>{item.code}</code> : <item.icon size={17}/>}</span><span className="hit-text"><b>{item.title}</b>{item.note && <small>{item.note}</small>}</span><CornerDownLeft size={15} className="hit-go"/>
          </button>
        </React.Fragment>)}
        {!hits.length && <p className="palette-none">Nothing matches “{query}”. Try one word, a chapter number, or an exam code like 3.1.2.</p>}
      </div>
    </section>
  </div>;
}
