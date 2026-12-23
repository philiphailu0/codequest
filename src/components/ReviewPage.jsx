import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Heart, Zap } from 'lucide-react';
import QuestionCard from './QuestionCard.jsx';
import Byte from './Byte.jsx';
import { courseModules, questionById } from '../curriculum/courseLessons.js';
import { api, clock } from '../lib/client.js';
import { play } from '../lib/sound.js';
import { dueCount } from '../lib/unitTheme.js';

const SESSION_LENGTH = 8;
const PER_HEART = 4;
const shuffle = list => { const copy = [...list]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; };

/** Missed questions that are due come first. With nothing due, practise questions from what you have studied. */
function buildSession(stats) {
  const now = clock();
  const due = Object.entries(stats.review || {}).filter(([id, entry]) => entry.due <= now && questionById[id]).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
  if (due.length) return { mode: 'due', ids: due.slice(0, SESSION_LENGTH) };
  const done = new Set(stats.completedLessons || []);
  const studied = courseModules.filter(module => module.outcomeIds.some(id => done.has(id)));
  const source = studied.length ? studied : courseModules.slice(0, 1);
  const waiting = new Set(Object.keys(stats.review || {}));
  const ids = shuffle(source.flatMap(module => module.topics.flatMap(topic => topic.pool.map(question => question.id))).filter(id => !waiting.has(id)));
  return { mode: 'free', ids: ids.slice(0, SESSION_LENGTH) };
}

export default function ReviewPage({ stats, onProgress }) {
  const [session, setSession] = useState(() => buildSession(stats));
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [earned, setEarned] = useState(0);
  const [toward, setToward] = useState((stats.reviewCorrect || 0) % PER_HEART);
  const [heartWon, setHeartWon] = useState(false);
  const [error, setError] = useState('');
  const latest = useRef(stats); latest.current = stats;
  const waiting = Object.keys(stats.review || {}).length;
  const due = useMemo(() => dueCount(stats.review), [stats.review]);
  const question = questionById[session.ids[index]];
  const finished = index >= session.ids.length;
  const score = results.filter(Boolean).length;

  async function answered(response, correct) {
    play(correct ? 'right' : 'wrong');
    setResults(list => [...list, correct]);
    const before = latest.current.xp;
    try {
      const data = await api('/api/progress/review', { id: question.id, response });
      onProgress(data.progress); setToward(data.towardHeart); setEarned(value => value + Math.max(0, data.progress.xp - before)); setError('');
      if (data.heartEarned) { setHeartWon(true); setTimeout(() => setHeartWon(false), 3000); }
    } catch (problem) { setError(`${problem.message} That answer was not saved.`); }
  }
  function restart() { setSession(buildSession(latest.current)); setIndex(0); setResults([]); setEarned(0); }
  useEffect(() => { if (!session.ids.length) setSession(buildSession(stats)); /* refill once progress arrives */ }, [stats.completedLessons?.length]);

  return <main className="narrow">
    <header className="page-head"><div><h1>Review</h1><p>{due ? `${due} due now` : waiting ? `Nothing due yet, ${waiting} on the way` : 'Free practice'}. No hearts at risk here.</p></div>
      <span className={`heart-bank ${heartWon ? 'won' : ''}`} aria-label={`${toward} of ${PER_HEART} right answers toward the next heart`}><Heart size={20} fill="currentColor"/>{heartWon ? <b>Heart won</b> : <span>{Array.from({ length: PER_HEART }, (_, pip) => <i key={pip} className={pip < toward ? 'on' : ''}/>)}</span>}</span></header>
    {error && <p className="error" role="alert">{error}</p>}
    {!finished && question && <section className="panel panel-question">
      <div className="player-track" aria-hidden="true">{session.ids.map((id, position) => <i key={id} className={`${results[position] === undefined ? '' : results[position] ? 'right' : 'wrong'} ${position === index ? 'now' : ''}`}/>)}</div>
      <QuestionCard key={`${index}-${question.id}`} question={question} note={session.mode === 'due' ? 'You missed this before' : null} onAnswered={answered} onContinue={() => setIndex(index + 1)} continueLabel={index + 1 >= session.ids.length ? 'Finish' : 'Next'}/>
    </section>}
    {finished && <section className="panel moment"><Byte mood="happy" className="moment-byte"/>
      <h2>{session.ids.length ? `${score} of ${session.ids.length} right` : 'Nothing to review yet'}</h2>
      <p>{session.ids.length ? (session.mode === 'due' ? 'What you got right comes back later each time. What you missed returns in 10 minutes.' : 'Nothing was due, so this was free practice. Every 4 right answers win back a heart.') : 'Finish a lesson first. Anything you miss there will appear here.'}</p>
      {earned > 0 && <div className="prizes"><span className="prize sun"><Zap size={22} fill="currentColor"/><b>+{earned}</b><small>XP</small></span></div>}
      <div className="row"><button className="btn btn-main" onClick={restart}>Go again <ArrowRight size={18}/></button></div></section>}
  </main>;
}
