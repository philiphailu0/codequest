import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { gradeQuestion, correctAnswerText } from '../lib/grade.js';
import { Rich } from './TeachCard.jsx';
import Code from '../lib/highlight.jsx';
import { specCode } from '../curriculum/courseLessons.js';

// A fair shuffle that never returns the original order (so an "order" question is never pre-solved).
function shuffledIndexes(length, keepOriginalAllowed) {
  const indexes = Array.from({ length }, (_, index) => index);
  for (let attempt = 0; attempt < 8; attempt++) {
    for (let i = indexes.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [indexes[i], indexes[j]] = [indexes[j], indexes[i]]; }
    if (keepOriginalAllowed || length < 2 || indexes.some((value, index) => value !== index)) break;
  }
  return indexes;
}
const TYPE_LABEL = { mc: 'Choose one', fill: 'Type the answer', trace: 'Read the code', order: 'Put in order' };
const LANGUAGE = { python: 'Python', pseudo: 'Pseudocode' };

/**
 * One question, answered once. The first checked answer is final.
 * onAnswered(response, correct) fires when the learner checks; onContinue when they move on.
 * `quiet` is for quizzes: the answer is handed over without saying whether it was right.
 */
export default function QuestionCard({ question, onAnswered, onContinue, continueLabel = 'Continue', note, quiet = false }) {
  const order = useMemo(() => question.type === 'mc' ? shuffledIndexes(question.options.length, true) : question.type === 'order' ? shuffledIndexes(question.lines.length, false) : [], [question]);
  const [choice, setChoice] = useState(null);        // mc: original option index
  const [text, setText] = useState('');              // fill / trace
  const [picked, setPicked] = useState([]);          // order: original line indexes, in the learner's order
  const [result, setResult] = useState(null);        // null | { correct }
  const root = useRef(null), input = useRef(null), checkButton = useRef(null), continueButton = useRef(null);
  const checked = useRef(false);                     // a double click must not grade twice

  useEffect(() => { if (question.type === 'fill' || question.type === 'trace') input.current?.focus({ preventScroll: true }); else root.current?.focus({ preventScroll: true }); }, [question]);
  useEffect(() => { if (result) continueButton.current?.focus({ preventScroll: true }); }, [result]);

  const response = question.type === 'mc' ? choice : question.type === 'order' ? picked : text;
  const ready = question.type === 'mc' ? choice !== null : question.type === 'order' ? picked.length === question.lines.length : text.trim().length > 0;
  const locked = Boolean(result);

  function check() {
    if (!ready || checked.current) return;
    checked.current = true;
    const correct = gradeQuestion(question, response);
    if (quiet) { onAnswered(response); return; }
    setResult({ correct });
    onAnswered?.(response, correct);
  }
  // Enter checks only from the question itself, the answer box or the chosen option. Any other focused control keeps its own Enter.
  function onKeyDown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat || locked) return;
    const at = event.target;
    if (event.key === 'Enter' && ready && (at === root.current || at === input.current || at.getAttribute('aria-checked') === 'true')) { event.preventDefault(); check(); }
    else if (question.type === 'mc' && /^[1-9]$/.test(event.key) && Number(event.key) <= order.length) { event.preventDefault(); setChoice(order[Number(event.key) - 1]); }
    else if (question.type === 'mc' && /^Arrow(Up|Down)$/.test(event.key)) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1, from = order.indexOf(choice);
      const position = from < 0 ? (step > 0 ? 0 : order.length - 1) : (from + step + order.length) % order.length;
      setChoice(order[position]); root.current.querySelectorAll('[role="radio"]')[position]?.focus();
    }
  }
  function place(original) {
    const next = [...picked, original];
    setPicked(next);
    requestAnimationFrame(() => (root.current?.querySelector('.pool button') || checkButton.current)?.focus({ preventScroll: true }));
  }
  function unplace(original) { setPicked(picked.filter(value => value !== original)); requestAnimationFrame(() => root.current?.querySelector('.pool button')?.focus({ preventScroll: true })); }

  const prompt = question.prompt || 'What does this program display?';
  const long = prompt.length > 110;
  return <div className="question" ref={root} tabIndex={-1} onKeyDown={onKeyDown}>
    <p className="kicker"><code>{specCode(question.outcome)}</code>{TYPE_LABEL[question.type]}{note && <span className="kicker-note">{note}</span>}</p>
    <h1 id="player-title" className={long ? 'is-long' : ''}><Rich text={prompt} words={false}/></h1>

    {question.type === 'trace' && <figure className="code"><figcaption>{LANGUAGE[question.lang] || 'Pseudocode'}</figcaption><pre><Code code={question.code} lang={question.lang}/></pre>
      {question.inputs?.length > 0 && <p>Typed in: {question.inputs.map((value, index) => <kbd key={index}>{value}</kbd>)}</p>}</figure>}

    {question.type === 'mc' && <div className="options" role="radiogroup" aria-label="Answers">{order.map((original, position) => {
      const state = !locked ? (choice === original ? 'chosen' : '') : original === question.answer ? 'right' : choice === original ? 'wrong' : 'dim';
      return <button key={original} type="button" role="radio" aria-checked={choice === original} disabled={locked} className={`option ${state}`} onClick={() => setChoice(original)}>
        <span className="key">{state === 'right' ? <Check size={16} strokeWidth={3}/> : state === 'wrong' ? <X size={16} strokeWidth={3}/> : position + 1}</span><span><Rich text={question.options[original]} words={false}/></span></button>;
    })}</div>}

    {(question.type === 'fill' || question.type === 'trace') && <input ref={input} className={`answer-input ${locked ? (result.correct ? 'right' : 'wrong') : ''}`} value={text} maxLength={200} onChange={event => setText(event.target.value)} readOnly={locked} placeholder={question.type === 'trace' ? 'Type exactly what is displayed' : 'Type your answer'} aria-label="Your answer" autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false"/>}

    {question.type === 'order' && <div className="order">
      <ol className={`slots ${locked ? (result.correct ? 'right' : 'wrong') : ''}`} aria-label="Your order">{question.lines.map((_, position) => { const original = picked[position]; return <li key={position} className={original === undefined ? 'empty' : ''}><span className="key">{position + 1}</span>{original !== undefined && <button type="button" disabled={locked} onClick={() => unplace(original)} aria-label={`Take back step ${position + 1}: ${question.lines[original]}`}>{question.lines[original]}</button>}</li>; })}</ol>
      {!locked && picked.length < question.lines.length && <div className="pool" aria-label="Steps to place">{order.filter(original => !picked.includes(original)).map(original => <button key={original} type="button" onClick={() => place(original)}>{question.lines[original]}</button>)}</div>}
    </div>}

    {!locked ? <div className="dock"><button ref={checkButton} type="button" className="btn btn-main btn-wide" disabled={!ready} onClick={check}>{quiet ? continueLabel : 'Check'}</button></div>
      : <div className={`dock verdict ${result.correct ? 'right' : 'wrong'}`} role="status">
        <div className="verdict-text"><h2>{result.correct ? 'Correct' : 'Not quite'}</h2>
          {!result.correct && (question.type === 'order' ? <ol>{question.lines.map((line, index) => <li key={index}>{line}</li>)}</ol> : <p>Answer: <strong><Rich text={correctAnswerText(question)} words={false}/></strong></p>)}
          <p><Rich text={question.why} words={false}/></p></div>
        <button ref={continueButton} type="button" className="btn btn-verdict btn-wide" onClick={onContinue}>{continueLabel} <ArrowRight size={18}/></button>
      </div>}
  </div>;
}
