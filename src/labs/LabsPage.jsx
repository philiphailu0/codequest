import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Binary, Check, Delete, ListOrdered, RotateCcw, ToggleRight, X } from 'lucide-react';
import {
  BLITZ_SECONDS, PLACE_VALUES, TRACE_PROGRAMS, accuracy, applyAnswer, checkQuestion, checkTable, checkTrace,
  levelForStreak, makeLogicPuzzle, makeQuestion, multiplierForStreak, newRound, parseBests, shuffled, substitute,
  traceQuestion, withBest,
} from './logic.js';
import Code from '../lib/highlight.jsx';
import { play } from '../lib/sound.js';
import './labs.css';

const NO_BITS = [0, 0, 0, 0, 0, 0, 0, 0];
const RIGHT_PAUSE_MS = 260;
const WRONG_PAUSE_MS = 1400;

/* Check turns into the "next" button in the same place, so a double tap must not skip the result. */
const DOUBLE_TAP_MS = 400;

/* ---------- Binary Blitz ---------- */

function Keypad({ hex, onKey, onDelete, onEnter }) {
  const keys = hex ? [...'0123456789ABCDEF'] : [...'0123456789'];
  return <div className="lab-keypad">
    {keys.map((key) => <button type="button" key={key} onClick={() => onKey(key)}>{key}</button>)}
    <button type="button" onClick={onDelete} aria-label="Delete last character"><Delete size={19} aria-hidden="true" /></button>
    <button type="button" className="lab-key-enter" onClick={onEnter} aria-label="Submit answer"><Check size={20} aria-hidden="true" /></button>
  </div>;
}

function BinaryBlitz({ best, onBest }) {
  const [phase, setPhase] = useState('ready');
  const [secondsLeft, setSecondsLeft] = useState(BLITZ_SECONDS);
  const [round, setRound] = useState(newRound);
  const [question, setQuestion] = useState(null);
  const [bits, setBits] = useState(NO_BITS);
  const [typed, setTyped] = useState('');
  const [flash, setFlash] = useState(null);
  const [bestBefore, setBestBefore] = useState(best);
  const [canReplay, setCanReplay] = useState(false);
  const [isTouch] = useState(() => window.matchMedia?.('(pointer: coarse)').matches ?? false);
  const endsAt = useRef(0);
  const nextTimer = useRef(null);
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const toggleRef = useRef(null);

  function start() {
    clearTimeout(nextTimer.current);
    endsAt.current = Date.now() + BLITZ_SECONDS * 1000;
    setBestBefore(best);
    setCanReplay(false);
    setSecondsLeft(BLITZ_SECONDS);
    setRound(newRound());
    showQuestion(makeQuestion(1));
    setPhase('playing');
  }

  function showQuestion(next) {
    setQuestion(next);
    setBits(NO_BITS);
    setTyped('');
    setFlash(null);
  }

  function settle(correct) {
    if (flash || phase !== 'playing') return;
    play(correct ? 'right' : 'wrong');
    const updated = applyAnswer(round, correct);
    const next = makeQuestion(levelForStreak(updated.streak), Math.random, question);
    setRound(updated);
    setFlash({ correct, points: updated.score - round.score });
    nextTimer.current = setTimeout(() => showQuestion(next), correct ? RIGHT_PAUSE_MS : WRONG_PAUSE_MS);
  }

  function toggleBit(index) {
    if (flash) return;
    const next = bits.map((bit, i) => (i === index ? 1 - bit : bit));
    setBits(next);
    if (checkQuestion(question, next)) settle(true);
  }

  function submitTyped() {
    if (typed.trim()) settle(checkQuestion(question, typed));
  }

  // The clock is read from a fixed end time, so a slow or hidden tab cannot stretch the round.
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const tick = setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) setPhase('over');
    }, 100);
    return () => { clearInterval(tick); clearTimeout(nextTimer.current); };
  }, [phase]);

  // "Play again" wakes up a moment late, so a tap meant for the last question cannot skip the result.
  useEffect(() => {
    if (phase !== 'over') return undefined;
    resultRef.current?.focus({ preventScroll: true });
    const wake = setTimeout(() => setCanReplay(true), 700);
    return () => clearTimeout(wake);
  }, [phase]);
  useEffect(() => { if (phase === 'over') onBest(round.score); }, [phase, round.score, onBest]);

  useEffect(() => { if (phase === 'playing') inputRef.current?.focus({ preventScroll: true }); }, [phase, question]);

  // Keys 1–8 flip the bits. The ref keeps the listener on the latest state.
  useEffect(() => { toggleRef.current = toggleBit; });
  const bitKeysOn = phase === 'playing' && question?.input === 'bits';
  useEffect(() => {
    if (!bitKeysOn) return undefined;
    const onKeyDown = (event) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || !/^[1-8]$/.test(event.key)) return;
      event.preventDefault();
      toggleRef.current(Number(event.key) - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bitKeysOn]);

  if (phase === 'ready') {
    return <section className="lab-card lab-center">
      <h1 className="lab-title">Binary Blitz</h1>
      <p className="lab-lead">Convert as many as you can in {BLITZ_SECONDS} seconds.</p>
      <button type="button" className="lab-primary lab-big" onClick={start} autoFocus>Start</button>
      <p className="lab-note">{best ? `Best score ${best}` : '5 in a row scores double, 10 in a row scores triple.'}</p>
    </section>;
  }

  if (phase === 'over') {
    const isNewBest = round.score > bestBefore;
    return <section className="lab-card lab-center">
      <h1 className="lab-title" tabIndex={-1} ref={resultRef}>{isNewBest ? 'New best score' : 'Time’s up'}</h1>
      <p className="lab-final"><strong>{round.score}</strong> points</p>
      <dl className="lab-results">
        <div><dt>Accuracy</dt><dd>{accuracy(round)}%</dd></div>
        <div><dt>Correct</dt><dd>{round.correct} of {round.attempts}</dd></div>
        <div><dt>Longest streak</dt><dd>{round.bestStreak}</dd></div>
        <div><dt>Best score</dt><dd>{Math.max(bestBefore, round.score)}</dd></div>
      </dl>
      <button type="button" className="lab-primary lab-big" onClick={start} disabled={!canReplay}><RotateCcw size={17} aria-hidden="true" /> Play again</button>
    </section>;
  }

  const multiplier = multiplierForStreak(round.streak);
  const state = flash ? (flash.correct ? 'is-right' : 'is-wrong') : '';
  const isHex = question.input === 'hex';
  return <section className={`lab-card lab-blitz ${state}`}>
    <h1 className="lab-sr">Binary Blitz</h1>
    <div className="lab-hud">
      <span><small>Score</small><b>{round.score}</b></span>
      <span><small>Streak</small><b>{round.streak}{multiplier > 1 && <em>x{multiplier}</em>}</b></span>
      <span role="timer" aria-label={`${secondsLeft} seconds left`} className={secondsLeft <= 10 ? 'lab-hurry' : ''}><small>Time</small><b>{secondsLeft}</b></span>
    </div>
    <div className="lab-timebar" aria-hidden="true"><i style={{ width: `${(secondsLeft / BLITZ_SECONDS) * 100}%` }} /></div>
    <div className="lab-question" aria-live="polite">
      <p>{question.ask}</p>
      <div className="lab-prompt">{question.prompt.map((line, index) => <span key={index}>{line}</span>)}</div>
    </div>
    <p className="lab-flash" role="status">{flash && (flash.correct
      ? <><Check size={17} aria-hidden="true" /> +{flash.points}</>
      : <><X size={17} aria-hidden="true" /> Answer: <b>{question.answer}</b></>)}</p>
    {question.input === 'bits'
      ? <div className="lab-bits" role="group" aria-label="Your 8-bit answer">
        {PLACE_VALUES.map((place, index) => {
          const label = question.kind === 'twos' && index === 0 ? `−${place}` : String(place);
          return <button type="button" key={place} className={bits[index] ? 'on' : ''} aria-pressed={bits[index] === 1} aria-label={`Bit worth ${label}`} onClick={() => toggleBit(index)}><small>{label}</small><b>{bits[index]}</b></button>;
        })}
      </div>
      : <form className="lab-typed" onSubmit={(event) => { event.preventDefault(); submitTyped(); }}>
        <input ref={inputRef} value={typed} readOnly={Boolean(flash)} onChange={(event) => setTyped(event.target.value)} aria-label={`Answer in ${isHex ? 'hexadecimal' : 'denary'}`} placeholder={isHex ? 'Hexadecimal' : 'Denary'} inputMode={isTouch ? 'none' : isHex ? 'text' : 'numeric'} maxLength={8} autoComplete="off" autoCapitalize="characters" autoCorrect="off" spellCheck="false" enterKeyHint="go" />
        {isTouch
          ? <Keypad hex={isHex} onKey={(key) => { if (!flash) setTyped((text) => (text + key).slice(0, 8)); }} onDelete={() => { if (!flash) setTyped((text) => text.slice(0, -1)); }} onEnter={submitTyped} />
          : <button type="submit" className="lab-primary">Enter</button>}
      </form>}
    <div className="lab-blitz-foot">
      <span className="lab-note">{question.input === 'bits' && !isTouch ? 'Keys 1–8 flip the bits' : ''}</span>
      <button type="button" className="lab-quiet" onClick={() => settle(false)} disabled={Boolean(flash)}>Skip</button>
    </div>
  </section>;
}

/* ---------- Logic Lab ---------- */

const LEVELS = [[1, 'Easy'], [2, 'Medium'], [3, 'Hard']];

function LogicLab({ best, onBest }) {
  const [level, setLevel] = useState(1);
  const [puzzle, setPuzzle] = useState(() => makeLogicPuzzle(1));
  const [answers, setAnswers] = useState(() => puzzle.rows.map(() => null));
  const [marks, setMarks] = useState(() => puzzle.rows.map(() => null));
  const [missed, setMissed] = useState(false);
  const [run, setRun] = useState(0);
  const cellRefs = useRef([]);
  const titleRef = useRef(null);
  const solvedAt = useRef(0);
  useEffect(() => { titleRef.current?.focus({ preventScroll: true }); }, []);

  const blanks = answers.filter((answer) => answer === null).length;
  const solved = marks.every((mark) => mark === true);
  const firstWrong = marks.indexOf(false);

  function newPuzzle(nextLevel) {
    const next = makeLogicPuzzle(nextLevel, Math.random, puzzle.expression);
    setLevel(nextLevel);
    setPuzzle(next);
    setAnswers(next.rows.map(() => null));
    setMarks(next.rows.map(() => null));
    setMissed(false);
  }

  function nextPuzzle() {
    if (Date.now() - solvedAt.current < DOUBLE_TAP_MS) return;
    newPuzzle(level);
    cellRefs.current[0]?.focus({ preventScroll: true });
  }

  function setCell(index, value) {
    if (solved) return;
    setAnswers(answers.map((answer, i) => (i === index ? value : answer)));
    setMarks(marks.map((mark, i) => (i === index ? null : mark)));
  }

  function onCellKey(event, index) {
    if (event.key === '0' || event.key === '1') {
      event.preventDefault();
      setCell(index, Number(event.key));
      cellRefs.current[index + 1]?.focus();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      cellRefs.current[index + (event.key === 'ArrowDown' ? 1 : -1)]?.focus();
    }
  }

  function check() {
    const result = checkTable(puzzle.rows, answers);
    setMarks(result);
    if (!result.every(Boolean)) {
      setMissed(true);
      setRun(0);
      return;
    }
    solvedAt.current = Date.now();
    if (!missed) {
      setRun(run + 1);
      onBest(run + 1);
    }
  }

  let message = blanks ? 'Tap the Q column to fill it in.' : 'Ready to check.';
  if (solved) message = missed ? 'Fixed. Get the next one first time to start a run.' : 'All correct.';
  else if (firstWrong >= 0) {
    const { values } = puzzle.rows[firstWrong];
    message = `Look again at ${puzzle.inputs.map((name) => `${name}=${values[name]}`).join(', ')}: ${substitute(puzzle.expression, values)}`;
  }

  return <section className="lab-card">
    <div className="lab-head">
      <h1 className="lab-title" tabIndex={-1} ref={titleRef}>Logic Lab</h1>
      <p className="lab-run">In a row <b>{run}</b><span>Best {Math.max(best, run)}</span></p>
    </div>
    <div className="lab-levels" role="group" aria-label="Difficulty">
      {LEVELS.map(([value, name]) => <button type="button" key={value} aria-pressed={level === value} onClick={() => newPuzzle(value)}>{name}</button>)}
    </div>
    {level === 3 && <p className="lab-note lab-extra">XOR is an extra beyond 4CP0. It gives 1 when its two inputs differ.</p>}
    <p className="lab-expression"><span>Q =</span> {puzzle.expression}</p>
    <table className="lab-truth">
      <caption className="lab-sr">Truth table for Q = {puzzle.expression}</caption>
      <thead><tr>{puzzle.inputs.map((name) => <th scope="col" key={name}>{name}</th>)}<th scope="col">Q</th></tr></thead>
      <tbody>{puzzle.rows.map((row, index) => {
        const mark = marks[index];
        const inputs = puzzle.inputs.map((name) => `${name} ${row.values[name]}`).join(', ');
        const verdict = mark === true ? ', correct' : mark === false ? ', wrong' : '';
        return <tr key={index} className={mark === true ? 'is-right' : mark === false ? 'is-wrong' : ''}>
          {puzzle.inputs.map((name) => <td key={name}>{row.values[name]}</td>)}
          <td><button type="button" ref={(node) => { cellRefs.current[index] = node; }} aria-disabled={solved} aria-label={`Q when ${inputs}: ${answers[index] ?? 'blank'}${verdict}`} onClick={() => setCell(index, answers[index] === 1 ? 0 : 1)} onKeyDown={(event) => onCellKey(event, index)}>
            <b>{answers[index] ?? '·'}</b>{mark === true && <Check size={15} aria-hidden="true" />}{mark === false && <X size={15} aria-hidden="true" />}
          </button></td>
        </tr>;
      })}</tbody>
    </table>
    <p className={`lab-message ${solved ? 'is-right' : firstWrong >= 0 ? 'is-wrong' : ''}`} role="status">{message}</p>
    <div className="lab-actions">
      <button type="button" className="lab-primary" onClick={solved ? nextPuzzle : check} disabled={blanks > 0}>{solved ? 'New expression' : 'Check'}</button>
      {!solved && <button type="button" className="lab-quiet" onClick={nextPuzzle}>New expression</button>}
    </div>
  </section>;
}

/* ---------- Trace Lab ---------- */

const dealPrograms = (lastId) => {
  const deck = shuffled(TRACE_PROGRAMS);
  return deck[0].id === lastId ? [...deck.slice(1), deck[0]] : deck;
};

function TraceField({ field, value, mark, onChange, onKeyDown }) {
  const verdictId = `lab-verdict-${field.id}`;
  return <label className={`lab-field ${mark === true ? 'is-right' : mark === false ? 'is-wrong' : ''}`}>
    <span>{field.label}</span>
    <input value={value} onChange={(event) => onChange(event.target.value)} onKeyDown={onKeyDown} aria-label={field.kind === 'variable' ? `Final value of ${field.label}` : `Displayed: ${field.label}`} aria-invalid={mark === false} aria-describedby={mark === undefined ? undefined : verdictId} placeholder={Array.isArray(field.expected) ? 'e.g. 1, 2, 3' : ''} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck="false" />
    {mark !== undefined && <i id={verdictId}>{mark ? <Check size={17} aria-hidden="true" /> : <X size={17} aria-hidden="true" />}<span className="lab-sr">{mark ? 'Correct' : 'Wrong'}</span></i>}
  </label>;
}

function TraceLab({ best, onBest }) {
  const [deck, setDeck] = useState(() => dealPrograms());
  const [question, setQuestion] = useState(() => traceQuestion(deck[0]));
  const [answers, setAnswers] = useState({});
  const [marks, setMarks] = useState({});
  const [checked, setChecked] = useState(false);
  const [missed, setMissed] = useState(false);
  const [showTrace, setShowTrace] = useState(false);
  const [run, setRun] = useState(0);
  const titleRef = useRef(null);
  const solvedAt = useRef(0);
  useEffect(() => { titleRef.current?.focus({ preventScroll: true }); }, []);

  const { program, fields, table } = question;
  const isFilled = (field) => Boolean(answers[field.id]?.trim());
  const solved = checked && fields.every((field) => marks[field.id] === true);
  const wrongCount = fields.filter((field) => marks[field.id] === false).length;

  function change(id, value) {
    setAnswers({ ...answers, [id]: value });
    setMarks({ ...marks, [id]: undefined });
  }

  // Enter goes to the next empty box first, so a half-filled answer is not marked by accident.
  function onFieldKey(event) {
    const nextBlank = fields.findIndex((field) => !isFilled(field));
    if (event.key !== 'Enter' || nextBlank < 0) return;
    event.preventDefault();
    event.currentTarget.form.querySelectorAll('input')[nextBlank]?.focus();
  }

  function submit(event) {
    event.preventDefault();
    if (solved) {
      nextProgram();
      return;
    }
    const result = checkTrace(fields, answers);
    setMarks(result);
    setChecked(true);
    if (!Object.values(result).every(Boolean)) {
      setMissed(true);
      setRun(0);
      return;
    }
    solvedAt.current = Date.now();
    if (!missed) {
      setRun(run + 1);
      onBest(run + 1);
    }
  }

  function nextProgram() {
    if (Date.now() - solvedAt.current < DOUBLE_TAP_MS) return;
    const rest = deck.length > 1 ? deck.slice(1) : dealPrograms(program.id);
    setDeck(rest);
    setQuestion(traceQuestion(rest[0]));
    setAnswers({});
    setMarks({});
    setChecked(false);
    setMissed(false);
    setShowTrace(false);
    titleRef.current?.focus({ preventScroll: true });
    titleRef.current?.scrollIntoView?.({ block: 'center' });
  }

  let message = '';
  if (solved) message = missed ? 'Fixed. Get the next one first time to start a run.' : 'All correct.';
  else if (wrongCount) message = `${wrongCount} to fix. Change ${wrongCount === 1 ? 'it' : 'them'}, or look at the trace.`;

  const group = (kind) => fields.filter((field) => field.kind === kind).map((field) => <TraceField key={field.id} field={field} value={answers[field.id] ?? ''} mark={marks[field.id]} onChange={(value) => { if (!solved) change(field.id, value); }} onKeyDown={onFieldKey} />);
  return <section className="lab-card">
    <div className="lab-head">
      <h1 className="lab-title" tabIndex={-1} ref={titleRef}>Trace Lab<small>{program.title}</small></h1>
      <p className="lab-run">In a row <b>{run}</b><span>Best {Math.max(best, run)}</span></p>
    </div>
    <div className="lab-trace-layout">
      <ol className="lab-code" tabIndex={0} aria-label={`Program: ${program.title}`}>
        {program.code.split('\n').map((line, index) => <li key={`${program.id}-${index}`}><code><Code code={line} lang="pseudocode" /></code></li>)}
      </ol>
      <form key={program.id} onSubmit={submit} noValidate>
        <fieldset><legend>Final values</legend>{group('variable')}</fieldset>
        <fieldset><legend>Displayed</legend>{group('output')}</fieldset>
        <p className={`lab-message ${solved ? 'is-right' : wrongCount ? 'is-wrong' : ''}`} role="status">{message}</p>
        <div className="lab-actions">
          <button type="submit" className="lab-primary" disabled={!fields.some(isFilled)}>{solved ? 'Next program' : 'Check'}</button>
          {!solved && <button type="button" className="lab-quiet" onClick={nextProgram}>Next program</button>}
        </div>
      </form>
    </div>
    {checked && <button type="button" className="lab-quiet lab-trace-toggle" aria-expanded={showTrace} aria-controls="lab-trace-table" onClick={() => setShowTrace(!showTrace)}>{showTrace ? 'Hide the trace' : 'Show the trace'}</button>}
    {checked && showTrace && <div className="lab-trace-scroll" id="lab-trace-table" tabIndex={0} role="region" aria-label="Step-by-step trace">
      <table>
        <caption>Values just before each line runs. New values are highlighted.</caption>
        <thead><tr><th scope="col">Line</th><th scope="col">Code</th>{table.names.map((name) => <th scope="col" key={name}>{name}</th>)}</tr></thead>
        <tbody>{table.rows.map((row, index) => <tr key={index}><td>{row.line ?? ''}</td><td><code>{row.command}</code></td>{row.cells.map((cell) => <td key={cell.name} className={cell.changed ? 'changed' : ''}>{cell.text}</td>)}</tr>)}</tbody>
      </table>
    </div>}
  </section>;
}

/* ---------- Page ---------- */

const LABS = [
  { id: 'blitz', name: 'Binary Blitz', text: 'Convert numbers against the clock.', meta: '60 seconds', bestLabel: 'Best score', Icon: Binary, Lab: BinaryBlitz },
  { id: 'logic', name: 'Logic Lab', text: 'Fill in the truth table.', meta: 'AND, OR, NOT', bestLabel: 'Best run', Icon: ToggleRight, Lab: LogicLab },
  { id: 'trace', name: 'Trace Lab', text: 'Work out what the program does.', meta: `${TRACE_PROGRAMS.length} programs`, bestLabel: 'Best run', Icon: ListOrdered, Lab: TraceLab },
];

function readBests(key) {
  try { return parseBests(localStorage.getItem(key)); } catch { return parseBests(null); }
}

function Labs({ storageKey }) {
  const [openId, setOpenId] = useState(null);
  const [bests, setBests] = useState(() => readBests(storageKey));
  const cardRefs = useRef({});
  const lastOpen = useRef(null);
  const lab = LABS.find((item) => item.id === openId);

  // One stable callback per lab, so a parent re-render never re-runs a lab's effects.
  const [report] = useState(() => Object.fromEntries(LABS.map(({ id }) => [id, (value) => setBests((current) => withBest(current, id, value))])));

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(bests)); } catch { /* private mode: keep playing without saving */ }
  }, [storageKey, bests]);

  useEffect(() => {
    if (openId) {
      lastOpen.current = openId;
      window.scrollTo(0, 0);
    } else if (lastOpen.current) cardRefs.current[lastOpen.current]?.focus();
  }, [openId]);

  if (lab) {
    const { Lab } = lab;
    return <main className="labs-page">
      <button type="button" className="lab-back" onClick={() => setOpenId(null)}><span aria-hidden="true">←</span> Labs</button>
      <Lab best={bests[lab.id]} onBest={report[lab.id]} />
    </main>;
  }
  return <main className="labs-page">
    <header className="page-head"><div><h1>Labs</h1><p>Quick games for the skills you need to do fast.</p></div></header>
    <div className="labs-grid">
      {LABS.map(({ id, name, text, meta, bestLabel, Icon }) => <button type="button" className={`labs-choice labs-${id}`} key={id} ref={(node) => { cardRefs.current[id] = node; }} onClick={() => setOpenId(id)}>
        <span className="labs-icon"><Icon size={21} aria-hidden="true" /></span>
        <strong>{name}</strong>
        <span className="labs-text">{text}</span>
        <span className="labs-meta">{bests[id] ? `${bestLabel} ${bests[id]}` : meta}<ArrowRight size={17} aria-hidden="true" /></span>
      </button>)}
    </div>
  </main>;
}

export default function LabsPage({ userId = 'learner' }) {
  const storageKey = `codequest-labs-${userId}`;
  return <Labs key={storageKey} storageKey={storageKey} />;
}
