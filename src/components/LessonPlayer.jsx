import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Flame, Heart, RotateCcw, Star, Volume2, VolumeX, X, Zap } from 'lucide-react';
import Byte from './Byte.jsx';
import QuestionCard from './QuestionCard.jsx';
import { api, heartCountdown } from '../lib/client.js';
import { levelFor } from '../lib/level.js';
import { play } from '../lib/sound.js';
import TeachCard from './TeachCard.jsx';
import { nextStep, unitClass, unitNo } from '../lib/unitTheme.js';

const pick = list => list[Math.floor(Math.random() * list.length)];

/** Teach one idea, ask about it straight away. Missed ideas come back at the end with a different question. */
function buildSteps(courseModule) {
  const start = Math.max(0, courseModule.topics.findIndex(topic => topic.code === courseModule.startAtCode));
  const topics = [...courseModule.topics.slice(start), ...courseModule.topics.slice(0, start)];
  return topics.flatMap(topic => [{ kind: 'teach', topic }, { kind: 'ask', topic, question: pick(topic.pool) }]);
}

function Confetti() {
  const bits = useMemo(() => Array.from({ length: 44 }, (_, index) => ({ left: Math.random() * 100, wait: Math.random() * .5, time: 1.8 + Math.random() * 1.4, turn: 200 + Math.random() * 500, sway: (Math.random() - .5) * 160, tint: index % 6 + 1, bit: Math.random() > .5 ? '1' : '0' })), []);
  return <div className="confetti" aria-hidden="true">{bits.map((bit, index) => <i key={index} className={`u${bit.tint}`} style={{ left: `${bit.left}%`, '--wait': `${bit.wait}s`, '--time': `${bit.time}s`, '--turn': `${bit.turn}deg`, '--sway': `${bit.sway}px` }}>{bit.bit}</i>)}</div>;
}

export function LeaveDialog({ onStay, onLeave, title = 'Leave this lesson?', text = 'Your place won’t be saved, and hearts you lost stay lost.', leave = 'Leave lesson' }) {
  const box = useRef(null);
  function onKey(event) {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onStay(); }
    if (event.key === 'Tab') { event.preventDefault(); const buttons = [...box.current.querySelectorAll('button')]; buttons[(buttons.indexOf(document.activeElement) + 1) % buttons.length].focus(); }
  }
  return <div className="veil veil-middle"><section className="dialog" ref={box} role="alertdialog" aria-modal="true" aria-labelledby="exit-title" aria-describedby="exit-text" onKeyDown={onKey}><h2 id="exit-title">{title}</h2><p id="exit-text">{text}</p><div className="row"><button className="btn btn-soft" onClick={onLeave}>{leave}</button><button className="btn btn-main" autoFocus onClick={onStay}>Keep learning</button></div></section></div>;
}

export default function LessonPlayer({ courseModule, stats, sound, onSound, onClose, onProgress, onOpenReview, onStartNext, onSignedOut }) {
  const { hearts, maxHearts, nextHeartAt } = stats;
  const [steps, setSteps] = useState(() => buildSteps(courseModule));
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState(hearts > 0 ? 'play' : 'out');   // play | out | saving | done | error
  const [marks, setMarks] = useState({});                            // outcome code -> 'right' | 'wrong'
  const [mistakes, setMistakes] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(hearts);
  const [outcome, setOutcome] = useState(null);
  const [saveError, setSaveError] = useState('');
  const [confirmExit, setConfirmExit] = useState(false);
  const [, tick] = useState(0);
  const attempt = useRef(`${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);
  const correct = useRef([]), missed = useRef([]);
  const answeredThisStep = useRef(false), stepOnReturn = useRef(false);
  const body = useRef(null), primary = useRef(null);
  const step = steps[index];

  useEffect(() => { setLives(hearts); }, [hearts]);
  useEffect(() => { if (phase !== 'out') return undefined; const timer = setInterval(() => tick(value => value + 1), 1000); return () => clearInterval(timer); }, [phase]);
  // A heart came back while the learner waited: carry on from the same place.
  useEffect(() => { if (phase === 'out' && hearts > 0) { setPhase('play'); if (stepOnReturn.current) { stepOnReturn.current = false; setIndex(value => value + 1); } } }, [hearts, phase]);
  useEffect(() => { body.current?.scrollTo(0, 0); primary.current?.focus({ preventScroll: true }); }, [index, phase]);

  function answered(response, isCorrect) {
    answeredThisStep.current = true;
    const code = step.topic.code, id = step.question.id;
    play(isCorrect ? 'right' : 'wrong');
    setMarks(current => ({ ...current, [code]: isCorrect ? 'right' : 'wrong' }));
    if (isCorrect) { correct.current.push({ id, response }); setCombo(count => count + 1); return; }
    missed.current.push({ id, response });
    setCombo(0); setMistakes(count => count + 1); setLives(count => Math.max(0, count - 1));
    // Bring this idea back at the end, with a different question when the pool has one.
    const others = step.topic.pool.filter(question => question.id !== id);
    setSteps(list => [...list, { kind: 'ask', topic: step.topic, question: pick(others.length ? others : step.topic.pool), retry: true }]);
    // If this request is lost, the miss is sent again when the lesson is saved.
    api('/api/progress/miss', { id, response, attempt: attempt.current }).then(data => onProgress(data.progress)).catch(error => { if (error.status === 401) onSignedOut(); });
  }

  async function finish() {
    setPhase('saving'); setSaveError('');
    try {
      const data = await api('/api/progress/complete', { lessonId: courseModule.id, attempt: attempt.current, answers: correct.current, misses: missed.current });
      onProgress(data.progress);
      const before = levelFor(data.progress.xp - data.earned), after = levelFor(data.progress.xp);
      setOutcome({ earned: data.earned, flawless: data.flawless, firstTime: data.firstTime, levelUp: after.level > before.level ? after : null });
      setPhase('done'); play('done');
    } catch (error) { if (error.status === 401) { onSignedOut(); return; } if (error.data?.progress) onProgress(error.data.progress); setSaveError(error.message); setPhase('error'); }
  }
  function next() {
    answeredThisStep.current = false;
    if (step.kind === 'ask' && lives <= 0) { stepOnReturn.current = index + 1 < steps.length; setPhase('out'); return; }
    if (index + 1 >= steps.length) { finish(); return; }
    setIndex(index + 1);
  }
  function requestClose() { if (phase === 'done' || (index === 0 && !answeredThisStep.current)) onClose(); else setConfirmExit(true); }
  useEffect(() => { const onKey = event => { if (event.key === 'Escape' && !event.defaultPrevented) { event.preventDefault(); if (confirmExit) setConfirmExit(false); else requestClose(); } }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); });

  const teaching = phase === 'play' && step.kind === 'teach';
  const upNext = phase === 'done' ? nextStep(stats) : null;
  return <><section className={`player ${unitClass[courseModule.unitId]}`} role="dialog" aria-modal="true" aria-labelledby="player-title" inert={confirmExit}>
    <header className="player-top">
      <button className="round" onClick={requestClose} aria-label="Close lesson"><X size={21}/></button>
      <div className="player-track" role="progressbar" aria-valuemin={0} aria-valuemax={courseModule.topics.length} aria-valuenow={Object.values(marks).filter(mark => mark === 'right').length} aria-label="Ideas proven in this lesson">{courseModule.topics.map(topic => <i key={topic.code} className={`${marks[topic.code] || ''} ${phase === 'play' && step.topic.code === topic.code ? 'now' : ''}`}/>)}</div>
      <button className="round" onClick={() => onSound(!sound)} aria-label={sound ? 'Turn sounds off' : 'Turn sounds on'} title={sound ? 'Sounds on' : 'Sounds off'}>{sound ? <Volume2 size={20}/> : <VolumeX size={20}/>}</button>
      <span className={`stat stat-heart ${lives <= 1 ? 'low' : ''}`} key={lives} aria-label={`${lives} of ${maxHearts} hearts left`}><Heart size={20} fill="currentColor"/><b>{lives}</b></span>
    </header>

    <div className="player-body" ref={body}>
      {teaching && <article className="card-flow" key={`teach-${index}`}>
        <p className="kicker"><code>{step.topic.spec}</code>Chapter {courseModule.chapter}, page {step.topic.pages.split('–')[0]}</p>
        <h1 id="player-title" className={step.topic.title.length > 44 ? 'is-long' : ''}>{step.topic.title}</h1>
        <TeachCard topic={step.topic}/>
        <div className="dock"><button ref={primary} className="btn btn-main btn-wide" onClick={next}>Got it, ask me <ArrowRight size={18}/></button></div>
      </article>}

      {phase === 'play' && step.kind === 'ask' && <div className="card-flow" key={`ask-${index}`}>
        <QuestionCard question={step.question} note={step.retry ? 'One more try' : combo >= 3 ? <span className="combo"><Flame size={15} fill="currentColor"/> {combo} in a row</span> : null} onAnswered={answered} onContinue={next} continueLabel={index + 1 >= steps.length && lives > 0 ? 'Finish' : 'Continue'}/>
      </div>}

      {phase === 'out' && <div className="moment"><Byte mood="sleeping" className="moment-byte"/><h1 id="player-title">Out of hearts</h1>
        <p>{nextHeartAt ? <>The next one is back in <b className="count">{heartCountdown(nextHeartAt)}</b>. Wait here and you carry on from this spot.</> : 'One comes back every 10 minutes.'} Or win one now: Review costs no hearts, and 4 right answers earn one back.</p>
        <div className="row"><button className="btn btn-soft" onClick={onClose}>Close</button><button ref={primary} className="btn btn-main" onClick={onOpenReview}><RotateCcw size={17}/> Win a heart</button></div></div>}

      {phase === 'saving' && <div className="moment"><Byte mood="thinking" className="moment-byte"/><h1 id="player-title">Checking your answers…</h1></div>}

      {phase === 'error' && <div className="moment"><Byte mood="thinking" className="moment-byte"/><h1 id="player-title">That did not save</h1><p>{saveError}</p><div className="row"><button className="btn btn-soft" onClick={onClose}>Close</button><button ref={primary} className="btn btn-main" onClick={finish}>Try again</button></div></div>}

      {phase === 'done' && <div className="moment moment-done"><Confetti/><Byte mood="happy" className="moment-byte"/>
        <h1 id="player-title">{outcome.firstTime ? 'Lesson mastered' : 'Still got it'}</h1>
        <p>{courseModule.title}: {courseModule.topics.length} ideas proven{mistakes ? `. ${mistakes} ${mistakes === 1 ? 'miss is' : 'misses are'} waiting in Review.` : ' without a single miss.'}</p>
        <div className="prizes"><span className="prize sun"><Zap size={22} fill="currentColor"/><b>+{outcome.earned}</b><small>XP</small></span><span className="prize coral"><Heart size={22} fill="currentColor"/><b>{lives}</b><small>{lives === 1 ? 'heart left' : 'hearts left'}</small></span>{outcome.flawless && <span className="prize mint"><Star size={22} fill="currentColor"/><b>0</b><small>mistakes</small></span>}</div>
        {outcome.levelUp && <p className="level-up">Level {outcome.levelUp.level}. You are now a <b>{outcome.levelUp.name}</b>.</p>}
        <div className="row"><button className="btn btn-soft" onClick={onClose}>Done</button>{upNext && <button ref={primary} className="btn btn-main" onClick={() => onStartNext(upNext)}>Next: {upNext.quiz ? `unit ${unitNo(upNext.quiz)} quiz` : upNext.module.title} <ArrowRight size={18}/></button>}</div></div>}
    </div>
  </section>
  {confirmExit && <LeaveDialog onStay={() => setConfirmExit(false)} onLeave={onClose}/>}</>;
}
