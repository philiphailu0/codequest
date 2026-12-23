import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import Byte from './Byte.jsx';
import { chapterByNumber, chapters } from '../curriculum/courseLessons.js';
import { units } from '../curriculum/units.js';
import { chaptersByUnit, courseOf, nextStep, unitClass, unitNo } from '../lib/unitTheme.js';

const capital = text => text.charAt(0).toUpperCase() + text.slice(1);

/** Flip a card, say what you know, repeat the ones you did not. The full list sits underneath. */
function Deck({ words }) {
  const [queue, setQueue] = useState(() => words.map((_, index) => index));
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const card = useRef(null), first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } card.current?.focus({ preventScroll: true }); }, [queue]);
  const word = words[queue[0]];
  function rate(knew) { setFlipped(false); if (knew) { setKnown(count => count + 1); setQueue(queue.slice(1)); } else setQueue([...queue.slice(1), queue[0]]); }
  function restart() { setQueue(words.map((_, index) => index)); setKnown(0); setFlipped(false); }
  if (!word) return <section className="panel moment"><Byte mood="happy" className="moment-byte"/><h2>All {words.length} known</h2><p>Come back in a few days and see how many stuck.</p><div className="row"><button className="btn btn-main" onClick={restart}><RotateCcw size={17}/> Go again</button></div></section>;
  return <section className="deck">
    <div className="player-track" aria-hidden="true">{words.map((_, index) => <i key={index} className={index < known ? 'right' : index === known ? 'now' : ''}/>)}</div>
    <button ref={card} key={`${queue.length}-${queue[0]}`} className={`flip ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped(!flipped)} aria-live="polite">
      <strong>{capital(word.term)}</strong>{flipped ? <span>{word.def}</span> : <small>Say what it means, then tap to check</small>}</button>
    {flipped ? <div className="row"><button className="btn btn-soft" onClick={() => rate(false)}>Not yet</button><button className="btn btn-main" onClick={() => rate(true)}><Check size={18}/> I knew it</button></div>
      : <div className="row"><button className="btn btn-main" onClick={() => setFlipped(true)}>Show the meaning</button></div>}
  </section>;
}

export default function KeyWords({ stats, initialId, onStart }) {
  const [number, setNumber] = useState(() => {
    if (chapterByNumber[initialId]) return Number(initialId);
    const step = nextStep(stats, courseOf(stats));
    return step?.module?.chapter || chapters[0].n;
  });
  const chapter = chapterByNumber[number];
  const next = chapter.lessons.find(lesson => !lesson.outcomeIds.every(id => stats.completedLessons.includes(id))) || chapter.lessons[0];
  return <main className={`narrow words ${unitClass[chapter.unitId]}`}>
    <header className="page-head"><div><h1>Key words</h1><p>The words examiners expect you to use.</p></div></header>
    <label className="picker"><span>Chapter</span><select value={number} onChange={event => setNumber(Number(event.target.value))}>{units.map(unit => <optgroup key={unit.id} label={`Unit ${unitNo(unit)}: ${unit.title}`}>{chaptersByUnit[unit.id].map(item => <option key={item.n} value={item.n}>{item.n}. {item.title} ({item.words.length})</option>)}</optgroup>)}</select></label>
    <Deck key={number} words={chapter.words}/>
    <section className="block"><h2>All {chapter.words.length} words in chapter {chapter.n}</h2><dl className="word-list">{chapter.words.map(word => <div key={word.term}><dt>{capital(word.term)}</dt><dd>{word.def}</dd></div>)}</dl>
      <button className="btn btn-soft" onClick={() => onStart(next)}>Study chapter {chapter.n} <ArrowRight size={17}/></button></section>
  </main>;
}
