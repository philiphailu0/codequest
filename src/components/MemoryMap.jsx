import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { units } from '../curriculum/units.js';
import { modulesByUnit, reviewCodes, unitClass, unitNo } from '../lib/unitTheme.js';

/** Every idea in the course as a memory cell. A filled cell is proven; a ringed one has a question waiting in Review. */
export default function MemoryMap({ stats, onStart, onReview }) {
  const done = useMemo(() => new Set(stats.completedLessons), [stats.completedLessons]);
  const shaky = useMemo(() => reviewCodes(stats.review), [stats.review]);
  const rows = useMemo(() => units.map(unit => ({ unit, cells: modulesByUnit[unit.id].flatMap(module => module.topics.map((topic, index) => ({ id: module.outcomeIds[index], topic, module, unit }))) })), []);
  const all = rows.flatMap(row => row.cells);
  const nextId = all.find(cell => !done.has(cell.id))?.id;
  const [openId, setOpenId] = useState(null);
  const open = all.find(cell => cell.id === (openId || nextId)) || all[0];
  const state = cell => shaky.has(cell.topic.code) ? 'shaky' : done.has(cell.id) ? 'done' : 'todo';
  const words = { shaky: 'waiting in Review', done: 'proven', todo: 'not proven yet' };
  return <div className="memory">
    <div className="memory-rows">{rows.map(({ unit, cells }) => <div key={unit.id} className={`memory-row ${unitClass[unit.id]}`}>
      <div className="memory-label"><b>{unitNo(unit)}</b><span>{unit.title}</span><small>{cells.filter(cell => done.has(cell.id)).length}/{cells.length}</small></div>
      <div className="memory-cells">{cells.map(cell => <button key={cell.id} className={`cell ${state(cell)} ${cell.id === open.id ? 'open' : ''}`} onClick={() => setOpenId(cell.id)} onMouseEnter={() => setOpenId(cell.id)} aria-pressed={cell.id === open.id} aria-label={`${cell.topic.title}, ${words[state(cell)]}`}/>)}</div>
    </div>)}</div>
    <div className={`memory-info ${unitClass[open.unit.id]}`}>
      <code>{open.topic.spec}</code>
      <p><b>{open.topic.title}</b><small>Chapter {open.module.chapter}, {words[state(open)]}</small></p>
      {state(open) === 'shaky'
        ? <button className="btn btn-soft" onClick={onReview}>Review</button>
        : <button className="btn btn-soft" onClick={() => onStart({ ...open.module, startAtCode: open.topic.code })}>Study <ArrowRight size={16}/></button>}
    </div>
  </div>;
}
