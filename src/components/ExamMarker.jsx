import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, X, Zap } from 'lucide-react';
import { examQuestions } from '../curriculum/examQuestions.js';
import { units } from '../curriculum/units.js';
import { api } from '../lib/client.js';
import { play } from '../lib/sound.js';
import { unitClass, unitNo } from '../lib/unitTheme.js';

const unitOf = question => units.find(unit => String(unitNo(unit)) === question.code.split('.')[0]);
const marksWord = count => `${count} ${count === 1 ? 'mark' : 'marks'}`;

export default function ExamMarker({ stats, onProgress, initialId = null }) {
  const [topic, setTopic] = useState('all');
  const [openId, setOpenId] = useState(initialId);
  const [text, setText] = useState('');
  const [marked, setMarked] = useState(null);     // { marks, max, awarded[], earned }
  const [showModel, setShowModel] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const schemeRef = useRef(null);
  useEffect(() => { if (marked && window.matchMedia('(max-width: 899px)').matches) schemeRef.current?.scrollIntoView({ block: 'start' }); }, [marked]);
  const best = stats.exam || {};
  const list = useMemo(() => examQuestions.filter(question => topic === 'all' || unitOf(question).id === topic), [topic]);
  const banked = examQuestions.reduce((sum, question) => sum + (best[question.id]?.best || 0), 0);
  const available = examQuestions.reduce((sum, question) => sum + question.marks, 0);
  const question = examQuestions.find(item => item.id === openId);

  function open(id) { setOpenId(id); setText(''); setMarked(null); setShowModel(false); setError(''); window.scrollTo(0, 0); }
  async function mark() {
    setBusy(true); setError('');
    try { const data = await api('/api/exam/mark', { id: question.id, text }); onProgress(data.progress); setMarked({ ...data.result, earned: data.earned }); play(data.result.marks ? 'right' : 'wrong'); }
    catch (problem) { setError(problem.message); } finally { setBusy(false); }
  }
  function nextQuestion() { const position = list.findIndex(item => item.id === question.id); open(list[(position + 1) % list.length].id); }

  if (question) {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    return <main className={`exam ${unitClass[unitOf(question).id]}`}>
      <button className="back" onClick={() => setOpenId(null)}><ArrowLeft size={18}/> All exam questions</button>
      <div className="exam-desk">
        <section className="paper"><p className="kicker"><code>{question.code}</code>{unitOf(question).title}</p>
          <h1>{question.prompt} <span className="paper-marks">({question.marks})</span></h1>
          <textarea rows={Math.max(6, question.marks * 3)} value={text} onChange={event => setText(event.target.value)} readOnly={Boolean(marked)} maxLength={3000} placeholder={`Write as you would in the exam. Make ${question.marks} clear ${question.marks === 1 ? 'point' : 'points'}.`} aria-label="Your answer"/>
          <div className="paper-foot"><small>{words} {words === 1 ? 'word' : 'words'}</small>{!marked ? <button className="btn btn-main" disabled={busy || text.trim().length < 3} onClick={mark}>{busy ? 'Marking…' : 'Mark my answer'}</button> : <button className="btn btn-soft" onClick={() => { setMarked(null); setShowModel(false); }}>Improve it</button>}</div>
          {error && <p className="error" role="alert">{error}</p>}</section>
        <section className="scheme" aria-live="polite" ref={schemeRef}>{marked ? <>
          <div className="score"><strong>{marked.marks}<small>/{marked.max}</small></strong><p>{marked.marks === marked.max ? 'Full marks.' : marked.marks ? 'Good start. Look at what is missing.' : 'None of the mark points were found.'}{marked.earned > 0 && <span><Zap size={15} fill="currentColor"/> +{marked.earned} XP</span>}</p></div>
          <ul className="points">{question.points.map((point, index) => <li key={index} className={marked.awarded[index] ? 'met' : 'missed'}><span className="key">{marked.awarded[index] ? <Check size={15} strokeWidth={3}/> : <X size={15} strokeWidth={3}/>}</span>{point.label}</li>)}</ul>
          {question.points.length > question.marks && <p className="hint">Any {question.marks} of these {question.points.length} earn full marks.</p>}
          {showModel ? <div className="model"><h2>A model answer</h2><p>{question.model}</p></div> : <button className="text-btn" onClick={() => setShowModel(true)}>Show a model answer</button>}
          <button className="btn btn-main btn-wide" onClick={nextQuestion}>Next question <ArrowRight size={18}/></button></>
          : <div className="scheme-wait"><h2>Mark scheme</h2><ul>{Array.from({ length: question.marks }, (_, index) => <li key={index}><span className="key"/><i style={{ width: `${88 - index * 17 % 40}%` }}/></li>)}</ul><p>The mark points open when you hand in your answer.</p></div>}
          <p className="hint">This practice marker looks for the ideas in the mark scheme. It can be fooled by a mixed-up answer; a real examiner cannot.</p></section>
      </div></main>;
  }

  return <main>
    <header className="page-head"><div><h1>Exam marker</h1><p>Write a real exam answer and see each mark you earned.</p></div><strong className="big-count">{banked}<small>/{available}</small></strong></header>
    <div className="filter" role="group" aria-label="Filter by unit">{[['all', 'All units'], ...units.map(unit => [unit.id, unit.title])].map(([id, label]) => <button key={id} aria-pressed={topic === id} onClick={() => setTopic(id)}>{label}</button>)}</div>
    <section className="questions">{list.map(item => { const score = best[item.id], full = score?.best === item.marks; return <button key={item.id} className={`${unitClass[unitOf(item).id]} ${full ? 'full' : score ? 'tried' : ''}`} onClick={() => open(item.id)}>
      <span className="q-marks">{full ? <Check size={20} strokeWidth={3}/> : score ? `${score.best}/${item.marks}` : item.marks}</span>
      <span className="q-text"><b>{item.prompt}</b><small>{unitOf(item).title}, {score ? `best ${score.best} of ${marksWord(item.marks)}` : marksWord(item.marks)}</small></span><ArrowRight size={17}/></button>; })}</section>
  </main>;
}
