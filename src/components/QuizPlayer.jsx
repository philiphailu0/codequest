import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, X, Zap } from 'lucide-react';
import Byte from './Byte.jsx';
import { Rich } from './TeachCard.jsx';
import QuestionCard from './QuestionCard.jsx';
import { LeaveDialog } from './LessonPlayer.jsx';
import { questionById, quizByUnit, QUIZ_LENGTH, QUIZ_PASS, topicByCode } from '../curriculum/courseLessons.js';
import { api } from '../lib/client.js';
import { correctAnswerText } from '../lib/grade.js';
import { play } from '../lib/sound.js';
import { unitClass, unitNo } from '../lib/unitTheme.js';

const draw = list => { const copy = [...list]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy.slice(0, QUIZ_LENGTH); };

/** Ten mixed questions with no hints on the way. Results, and what to study again, come at the end. */
export default function QuizPlayer({ unit, stats, onClose, onProgress, onStudy, onSignedOut }) {
  const [questions, setQuestions] = useState(() => draw(quizByUnit[unit.id]));
  const [phase, setPhase] = useState('intro');       // intro | play | saving | done | error
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [problem, setProblem] = useState('');
  const [leaving, setLeaving] = useState(false);
  const answers = useRef([]), body = useRef(null), primary = useRef(null);
  const best = stats.unitQuiz?.[unit.id];
  const size = questions.length;

  async function send() {
    setPhase('saving'); setProblem('');
    try { const data = await api('/api/progress/quiz', { unitId: unit.id, answers: answers.current }); onProgress(data.progress); setResult(data); setPhase('done'); play(data.passed ? 'done' : 'right'); }
    catch (error) { if (error.status === 401) { onSignedOut(); return; } setProblem(error.message); setPhase('error'); }
  }
  function answered(response) { answers.current.push({ id: questions[index].id, response }); if (index + 1 < size) setIndex(index + 1); else send(); }
  function again() { answers.current = []; setQuestions(draw(quizByUnit[unit.id])); setIndex(0); setResult(null); setPhase('play'); }
  const close = () => { if (phase === 'play' && answers.current.length) setLeaving(true); else onClose(); };
  useEffect(() => { body.current?.scrollTo(0, 0); primary.current?.focus({ preventScroll: true }); }, [phase, index]);
  useEffect(() => { const onKey = event => { if (event.key === 'Escape' && !event.defaultPrevented) { event.preventDefault(); if (leaving) setLeaving(false); else close(); } }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); });
  const missed = useMemo(() => (result?.results || []).filter(item => !item.correct).map(item => questionById[item.id]), [result]);

  return <><section className={`player ${unitClass[unit.id]}`} role="dialog" aria-modal="true" aria-labelledby="player-title" inert={leaving}>
    <header className="player-top"><button className="round" onClick={close} aria-label="Close quiz"><X size={21}/></button>
      <div className="player-track" role="progressbar" aria-valuemin={0} aria-valuemax={size} aria-valuenow={answers.current.length} aria-label="Questions answered">{questions.map((question, position) => { const mark = result?.results.find(item => item.id === question.id); return <i key={question.id} className={mark ? (mark.correct ? 'right' : 'wrong') : phase === 'play' && position === index ? 'now' : position < index ? 'sent' : ''}/>; })}</div>
      <span className="quiz-count">{phase === 'play' ? `${index + 1}/${size}` : `Unit ${unitNo(unit)}`}</span></header>
    <div className="player-body" ref={body}>
      {phase === 'intro' && <div className="moment"><Byte mood="thinking" className="moment-byte"/><h1 id="player-title">Unit {unitNo(unit)} quiz</h1>
        <p>{size} mixed questions on {unit.title.toLowerCase()}. No hearts at risk. You see your results at the end, and {QUIZ_PASS} right is a pass.</p>
        {best && <p className="level-up">Your best so far: {best.best} of {best.total}</p>}
        <div className="row"><button className="btn btn-soft" onClick={onClose}>Not now</button><button ref={primary} className="btn btn-main" onClick={() => setPhase('play')}>Start the quiz <ArrowRight size={18}/></button></div></div>}
      {phase === 'play' && <div className="card-flow" key={questions[index].id}><QuestionCard question={questions[index]} quiet onAnswered={answered} continueLabel={index + 1 === size ? 'Finish' : 'Next'}/></div>}
      {phase === 'saving' && <div className="moment"><Byte mood="thinking" className="moment-byte"/><h1 id="player-title">Marking your quiz…</h1></div>}
      {phase === 'error' && <div className="moment"><Byte mood="thinking" className="moment-byte"/><h1 id="player-title">That did not save</h1><p>{problem}</p><div className="row"><button className="btn btn-soft" onClick={onClose}>Close</button><button ref={primary} className="btn btn-main" onClick={send}>Try again</button></div></div>}
      {phase === 'done' && <div className="moment quiz-result"><Byte mood={result.passed ? 'happy' : 'thinking'} className="moment-byte"/>
        <h1 id="player-title">{result.score} of {result.total}</h1>
        <p>{result.passed ? `That is a pass. ${missed.length ? 'Your misses are in Review.' : 'Not one mistake.'}` : `${QUIZ_PASS} is a pass. Study the ideas below, then try again with new questions.`}</p>
        {result.earned > 0 && <div className="prizes"><span className="prize sun"><Zap size={22} fill="currentColor"/><b>+{result.earned}</b><small>XP</small></span></div>}
        {missed.length > 0 && <ol className="quiz-misses">{missed.map(question => { const { topic, module } = topicByCode[question.outcome]; return <li key={question.id}>
          <p className="quiz-q"><Rich text={question.prompt || 'What does this program display?'} words={false}/></p>{question.type === 'trace' && <pre>{question.code}</pre>}
          <p className="quiz-a"><Check size={17} strokeWidth={3}/><span>{question.type === 'order' ? question.lines.map((line, position) => <span key={position} className="quiz-line">{position + 1}. {line}</span>) : <Rich text={correctAnswerText(question)} words={false}/>}</span></p><p><Rich text={question.why} words={false}/></p>
          <button className="btn btn-soft" onClick={() => onStudy({ ...module, startAtCode: topic.code })}>Chapter {module.chapter}: {topic.title} <ArrowRight size={16}/></button></li>; })}</ol>}
        <div className="row"><button className="btn btn-soft" onClick={onClose}>Done</button><button ref={primary} className="btn btn-main" onClick={again}>New questions</button></div></div>}
    </div>
  </section>{leaving && <LeaveDialog title="Leave this quiz?" text="Your answers so far won’t be marked." leave="Leave quiz" onStay={() => setLeaving(false)} onLeave={onClose}/>}</>;
}
