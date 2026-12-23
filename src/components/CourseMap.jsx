import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookA, BookOpen, Check, ClipboardCheck, RotateCcw, Star, X } from 'lucide-react';
import { units } from '../curriculum/units.js';
import { chapters, ideaCount, QUIZ_LENGTH, QUIZ_PASS } from '../curriculum/courseLessons.js';
import { chaptersByUnit, courseOf, minutes, nextStep, pageRange, reviewCodes, unitClass, unitIcon, unitNo } from '../lib/unitTheme.js';

const ROW = 148, CHIP = 84, TOP = 34;
/** The chips on the board: a unit's chapters in book order, then its quiz. */
const chipsByUnit = Object.fromEntries(units.map(unit => [unit.id, [...chaptersByUnit[unit.id].map(chapter => ({ id: chapter.id, unit, chapter })), { id: `quiz-${unit.id}`, unit, quiz: true }]]));
const flat = units.flatMap(unit => chipsByUnit[unit.id]);
const chipOf = step => step ? flat.find(chip => step.quiz ? chip.quiz && chip.unit.id === step.quiz.id : chip.chapter?.n === step.module.chapter) : null;

/** Three parallel circuit tracks from one chip to the next, with 45° corners. */
function tracks(x0, y0, x1, y1) {
  const middle = (y0 + y1) / 2, way = Math.sign(x1 - x0), bend = 16;
  return [-9, 0, 9].map(k => { const y = middle - k * way; return `M${x0 + k} ${y0}V${y - bend}L${x0 + k + bend * way} ${y}H${x1 + k - bend * way}L${x1 + k} ${y + bend}V${y1}`; });
}
const straight = (x, y0, y1) => [-9, 0, 9].map(k => `M${x + k} ${y0}V${y1}`);

function useWidth(ref) {
  const [width, setWidth] = useState(400);
  useLayoutEffect(() => { const watch = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width))); watch.observe(ref.current); return () => watch.disconnect(); }, []);
  return width;
}
function useWide() {
  const query = '(min-width: 1080px)';
  const [wide, setWide] = useState(() => matchMedia(query).matches);
  useEffect(() => { const media = matchMedia(query), update = () => setWide(media.matches); media.addEventListener('change', update); return () => media.removeEventListener('change', update); }, []);
  return wide;
}

function Board({ unit, width, offset, view, selectedId, onSelect }) {
  const chips = chipsByUnit[unit.id];
  const left = CHIP / 2 + 10, right = width - CHIP / 2 - 10;
  const xOf = index => (offset + index) % 2 ? right : left;
  const height = TOP + chips.length * ROW;
  const lines = chips.map((chip, index) => {
    const y = TOP + index * ROW;
    return { id: chip.id, state: view.state(chip), paths: index ? tracks(xOf(index - 1), y - ROW + CHIP, xOf(index), y) : straight(xOf(0), 0, TOP) };
  });
  const last = chips.length - 1;
  return <div className="board" style={{ height }}>
    <svg width={width} height={height} aria-hidden="true">
      {lines.map(line => <g key={line.id} className={`wire ${line.state}`}>{line.paths.map((d, index) => <path key={index} d={d}/>)}{line.state === 'current' && <path className="wire-pulse" d={line.paths[1]}/>}</g>)}
      {unit !== units[units.length - 1] && <g className={`wire ${view.state(chips[last])}`}>{straight(xOf(last), TOP + last * ROW + CHIP, height).map((d, index) => <path key={index} d={d}/>)}</g>}
    </svg>
    {chips.map((chip, index) => {
      const status = view.state(chip), onRight = xOf(index) === right, { chapter } = chip;
      const tally = chapter && view.progress.chapterProgress[chapter.n], best = view.quizzes[unit.id];
      return <button key={chip.id} id={`chip-${chip.id}`} className={`chip-row ${status} ${onRight ? 'on-right' : ''} ${chip.quiz ? 'is-quiz' : ''}`} style={{ top: TOP + index * ROW }} aria-pressed={selectedId === chip.id} onClick={() => onSelect(chip)}>
        <span className="chip"><span className="chip-face">{status === 'done' ? <Check size={34} strokeWidth={3}/> : chip.quiz ? <ClipboardCheck size={32}/> : <b>{chapter.n}</b>}</span></span>
        {chapter ? <span className="chip-text"><b>{chapter.title}</b><small>{status === 'done' ? 'Mastered' : tally.completed ? `${tally.completed} of ${tally.total} proven` : `${tally.total} ideas, ${pageRange(chapter)}`}</small></span>
          : <span className="chip-text"><b>Unit {unitNo(unit)} quiz</b><small>{best ? `Best ${best.best} of ${best.total}` : `${QUIZ_LENGTH} mixed questions`}</small></span>}
        {status === 'current' && <span className="chip-flag">Next</span>}
      </button>;
    })}
  </div>;
}

function QuizPanel({ unit, view, onQuiz, onClose }) {
  const best = view.quizzes[unit.id];
  return <div className={`module ${unitClass[unit.id]}`}><header className="module-head">{onClose && <button className="round" onClick={onClose} aria-label="Close"><X size={20}/></button>}
    <p>End of unit {unitNo(unit)}</p><h2>{unit.title} quiz</h2><p>{QUIZ_LENGTH} questions that mix the whole unit. {QUIZ_PASS} right is a pass. No hearts at risk.</p>
    <button className="btn btn-hero" onClick={() => onQuiz(unit)}>{best ? <><RotateCcw size={18}/> Try it again</> : <>Take the quiz <ArrowRight size={18}/></>}</button></header>
    <footer className="module-book"><ClipboardCheck size={16}/><p>{best ? `Best so far: ${best.best} of ${best.total}. ${best.passed ? 'Passed.' : 'Not passed yet.'}` : 'You can take it at any time. Finishing the chapters first helps.'}</p></footer></div>;
}

function ChapterPanel({ chapter, view, stats, onStart, onWords, onClose }) {
  const { progress } = view, shaky = reviewCodes(stats.review);
  const proven = id => progress.completed.has(id);
  const done = chapter.outcomeIds.filter(proven).length, whole = done === chapter.outcomeIds.length;
  const next = chapter.lessons.find(lesson => !progress.completedModules.has(lesson.id)) || chapter.lessons[0];
  const flawless = chapter.lessons.every(lesson => stats.quizResults?.[lesson.id]?.flawless);
  return <div className={`module ${unitClass[chapter.unitId]}`}>
    <header className="module-head">{onClose && <button className="round" onClick={onClose} aria-label="Close"><X size={20}/></button>}
      <p>Chapter {chapter.n}{flawless && <span className="module-star"><Star size={14} fill="currentColor"/> Flawless</span>}</p><h2>{chapter.title}</h2><p>{chapter.goal}</p>
      <div className="meter" aria-hidden="true">{chapter.outcomeIds.map(id => <i key={id} className={proven(id) ? 'on' : ''}/>)}</div>
      <button className="btn btn-hero" onClick={() => onStart(next)}>{whole ? <><RotateCcw size={18}/> Do it again</> : <>{done ? 'Continue' : 'Start'} <ArrowRight size={18}/></>}</button></header>
    {chapter.lessons.map(lesson => <section key={lesson.id} className="lesson-block">
      <h3><span>{lesson.title}</span><small>{progress.completedModules.has(lesson.id) ? 'Mastered' : `${minutes(lesson)} min`}</small></h3>
      <ol className="outcomes">{lesson.topics.map((topic, position) => { const on = proven(lesson.outcomeIds[position]); return <li key={topic.code}><button onClick={() => onStart({ ...lesson, startAtCode: topic.code })}><span className={`dot ${on ? 'on' : ''}`}>{on && <Check size={14} strokeWidth={3}/>}</span><span><b>{topic.title}</b><small>p.{topic.pages.split('–')[0]}{shaky.has(topic.code) ? ', in Review' : ''}</small></span><ArrowRight size={16}/></button></li>; })}</ol></section>)}
    <div className="module-more"><button className="btn btn-soft" onClick={() => onWords(chapter.n)}><BookA size={18}/> {chapter.words.length} key words</button></div>
    <footer className="module-book"><BookOpen size={16}/><p>Pearson Student Book, {pageRange(chapter)}. Exam outcomes {[...new Set(chapter.lessons.flatMap(lesson => lesson.topics.map(topic => topic.spec)))].join(', ')}.</p></footer>
  </div>;
}

export default function CourseMap({ stats, onStart, onQuiz, onWords }) {
  const view = useMemo(() => {
    const progress = courseOf(stats), quizzes = stats.unitQuiz || {}, current = chipOf(nextStep(stats, progress));
    const isDone = chip => chip.quiz ? Boolean(quizzes[chip.unit.id]?.passed) : chip.chapter.lessons.every(lesson => progress.completedModules.has(lesson.id));
    return { progress, quizzes, current, state: chip => isDone(chip) ? 'done' : chip === current ? 'current' : 'open' };
  }, [stats.completedLessons, stats.completedModules, stats.unitQuiz]);
  const { progress } = view;
  const wide = useWide();
  const [picked, setPicked] = useState(null);
  const column = useRef(null), sheet = useRef(null), opener = useRef(null);
  const width = useWidth(column);
  const current = view.current || flat[0];
  const shown = picked || (wide ? current : null);
  const [here, setHere] = useState(current.unit.id);
  useEffect(() => { if (progress.totalDone) document.getElementById(`chip-${current.id}`)?.scrollIntoView({ block: 'center' }); }, []);
  useEffect(() => {
    const watch = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setHere(entry.target.dataset.unit); }), { rootMargin: '-30% 0px -60% 0px' });
    column.current.querySelectorAll('[data-unit]').forEach(node => watch.observe(node));
    return () => watch.disconnect();
  }, []);
  const hide = () => { setPicked(null); opener.current?.focus({ preventScroll: true }); };
  useEffect(() => {
    if (!picked || wide) return undefined;
    sheet.current?.focus();
    const onKey = event => { if (event.key === 'Escape') hide(); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [picked, wide]);
  const panel = chip => { const close = wide ? undefined : hide, leave = action => value => { setPicked(null); action(value); };
    return chip.quiz ? <QuizPanel key={chip.id} unit={chip.unit} view={view} onQuiz={leave(onQuiz)} onClose={close}/> : <ChapterPanel key={chip.id} chapter={chip.chapter} view={view} stats={stats} onStart={leave(onStart)} onWords={leave(onWords)} onClose={close}/>; };
  let offset = 0;
  return <main className="course">
    <header className="page-head"><div><h1>Course map</h1><p>{chapters.length} chapters in the order of your Pearson book. Follow the wire or jump to any chip.</p></div><strong className="big-count">{progress.totalDone}<small>/{ideaCount}</small></strong></header>
    <nav className="unit-tabs" aria-label="Jump to a unit">{units.map(unit => { const Icon = unitIcon[unit.icon]; return <button key={unit.id} className={unitClass[unit.id]} aria-current={here === unit.id ? 'true' : undefined} aria-label={`Unit ${unitNo(unit)}, ${unit.title}`} title={unit.title} onClick={() => document.getElementById(`unit-${unit.id}`)?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}><Icon size={20}/></button>; })}</nav>
    <div className="course-grid"><div className="course-column" ref={column}>{units.map(unit => {
      const Icon = unitIcon[unit.icon], tally = progress.unitProgress[unit.id], start = offset;
      offset += chipsByUnit[unit.id].length;
      return <section key={unit.id} id={`unit-${unit.id}`} data-unit={unit.id} className={`unit ${unitClass[unit.id]}`}>
        <header className="unit-head"><span><Icon size={26}/></span><div><h2>{unitNo(unit)}. {unit.title}</h2><p>{unit.subtitle}</p></div><b>{tally.completed}/{tally.total}</b></header>
        <Board unit={unit} width={width} offset={start} view={view} selectedId={shown?.id} onSelect={chip => { opener.current = document.activeElement; setPicked(chip); }}/>
      </section>;
    })}</div>
    {wide && <aside className="course-side" aria-label="Chosen chapter">{panel(shown)}</aside>}</div>
    {!wide && picked && <div className="veil veil-bottom" onClick={event => { if (event.target === event.currentTarget) hide(); }}><section className="sheet" role="dialog" aria-modal="true" aria-label={picked.quiz ? `Unit ${unitNo(picked.unit)} quiz` : picked.chapter.title} tabIndex={-1} ref={sheet}>{panel(picked)}</section></div>}
  </main>;
}
