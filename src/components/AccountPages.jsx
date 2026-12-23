import React from 'react';
import { ArrowRight, Award, BadgeCheck, BrainCircuit, CalendarCheck, ClipboardCheck, Code2, Crown, Flag, LogOut, Mountain, PenLine, Star, Terminal, Trash2, X, Zap } from 'lucide-react';
import { Ring } from './Shell.jsx';
import { units } from '../curriculum/units.js';
import { ideaCount } from '../curriculum/courseLessons.js';
import { api } from '../lib/client.js';
import { levelFor } from '../lib/level.js';
import { courseOf, modulesByUnit, unitClass, unitIcon, unitNo } from '../lib/unitTheme.js';
import audit from '../audit/report.json';

const PageHead = ({ title, text, children }) => <header className="page-head"><div><h1>{title}</h1><p>{text}</p></div>{children}</header>;

export function ProgressPage({ stats, onStart, onReview }) {
  const progress = courseOf(stats);
  const results = Object.values(stats.quizResults || {});
  const answered = results.reduce((sum, result) => sum + (result.total || 0), 0);
  const correct = results.reduce((sum, result) => sum + (result.score || 0), 0);
  const level = levelFor(stats.xp);
  const rows = units.map(unit => ({ unit, ...progress.unitProgress[unit.id] }));
  const started = rows.filter(row => row.completed > 0 && row.percent < 100);
  const weakest = (started.length ? started : rows.filter(row => row.percent < 100)).sort((a, b) => a.percent - b.percent)[0];
  const nextModule = weakest && modulesByUnit[weakest.unit.id].find(module => module.outcomeIds.some(id => !progress.completed.has(id)));
  return <main>
    <PageHead title="Progress" text="What you have proven so far."/>
    <section className="level-card"><Ring percent={level.percent} size={116} width={12}>{level.level}</Ring><div><h2>{level.name}</h2><p>{stats.xp} XP so far. {level.left} more to reach level {level.level + 1}.</p></div>
      <dl><div><dt>Ideas proven</dt><dd>{progress.totalDone}<small>/{ideaCount}</small></dd></div><div><dt>Right first time</dt><dd>{answered ? <>{Math.round(correct / answered * 100)}<small>%</small></> : '–'}</dd></div><div><dt>Day streak</dt><dd>{stats.streak}</dd></div></dl></section>
    <section className="block"><h2>Units</h2><div className="unit-bars">{rows.map(({ unit, percent, completed, total }) => { const Icon = unitIcon[unit.icon]; return <div key={unit.id} className={unitClass[unit.id]}><span className="unit-bar-icon"><Icon size={20}/></span><div><p><b>{unitNo(unit)}. {unit.title}</b><span>{completed}/{total}</span></p><div className="bar-line"><i style={{ width: `${percent}%` }}/></div></div></div>; })}</div>
      {nextModule && <div className="nudge"><p><b>Where to go next</b> {weakest.unit.title} is your {started.length ? 'lowest open unit' : 'first unit'}. Try {nextModule.title.toLowerCase()}.</p><button className="btn btn-main" onClick={() => onStart(nextModule)}>Study it <ArrowRight size={17}/></button></div>}</section>
    <section className="block"><div className="block-head"><div><h2>How the questions are checked</h2><p>An auditor program tests all the content before release.</p></div>{audit.ok && <span className="ok-tag"><BadgeCheck size={18}/> All checks passed</span>}</div>
      <dl className="facts"><div><dt>questions, covering all {audit.specOutcomes} outcomes</dt><dd>{audit.course.questions}</dd></div><div><dt>code answers proved by running the code</dt><dd>{audit.course.programsRun}</dd></div><div><dt>model solutions run against the tests</dt><dd>{audit.challenges.referenceSolutionsRun}</dd></div><div><dt>exam mark schemes tested for fairness</dt><dd>{audit.exam.questions}</dd></div></dl>
      <p className="hint">Last audit {new Date(audit.generatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. It checks that answers are right and code behaves as stated. It cannot judge teaching; a teacher should still read the content.</p></section>
  </main>;
}

function Leaderboard() {
  const [board, setBoard] = React.useState(null);
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => { let live = true; api('/api/leaderboard').then(data => { if (live) setBoard(data); }).catch(() => { if (live) setFailed(true); }); return () => { live = false; }; }, []);
  if (failed) return <p className="hint">The leaderboard could not be loaded.</p>;
  if (!board) return <p className="hint">Loading…</p>;
  const rows = board.you && !board.top.some(row => row.you) ? [...board.top, board.you] : board.top;
  const most = Math.max(1, ...rows.map(row => row.xp));
  return <ol className="board-list">{rows.map(row => <li key={`${row.rank}-${row.name}`} className={row.you ? 'you' : ''}><span className="rank">{row.rank}</span><div><p><b>{row.name}{row.you ? ' (you)' : ''}</b><span>{row.xp} XP</span></p><div className="bar-line"><i style={{ width: `${row.xp / most * 100}%` }}/></div><small>{row.mastered} proven, {row.streak} day streak</small></div></li>)}</ol>;
}

export function AchievementsPage({ stats }) {
  const mastered = courseOf(stats).totalDone;
  const first = courseOf(stats).unitProgress['problem-solving'];
  const solved = Object.keys(stats.challenges || {}).length;
  const flawless = Object.values(stats.quizResults || {}).filter(result => result.flawless).length;
  const marks = Object.values(stats.exam || {}).reduce((sum, entry) => sum + (entry.best || 0), 0);
  const passed = Object.values(stats.unitQuiz || {}).filter(quiz => quiz.passed).length;
  const half = Math.ceil(ideaCount / 2);
  const badges = [
    { title: 'First proof', detail: 'Finish your first lesson.', at: mastered, target: 1, icon: Flag },
    { title: 'Flawless', detail: 'Finish a lesson with no mistakes.', at: flawless, target: 1, icon: Star },
    { title: 'Ten down', detail: 'Prove ten ideas.', at: mastered, target: 10, icon: Zap },
    { title: 'Problem solver', detail: 'Prove all of unit 1.', at: first.completed, target: first.total, icon: BrainCircuit },
    { title: 'Quiz day', detail: 'Pass a unit quiz.', at: passed, target: 1, icon: ClipboardCheck },
    { title: 'Full board', detail: 'Pass all six unit quizzes.', at: passed, target: units.length, icon: Crown },
    { title: 'It runs', detail: 'Solve a coding challenge.', at: solved, target: 1, icon: Terminal },
    { title: 'Ten green', detail: 'Solve ten coding challenges.', at: solved, target: 10, icon: Code2 },
    { title: 'Examiner’s tick', detail: 'Bank 20 marks in the exam marker.', at: marks, target: 20, icon: PenLine },
    { title: 'It stuck', detail: 'Get 25 review answers right.', at: stats.reviewCorrect || 0, target: 25, icon: Award },
    { title: 'Full week', detail: 'Study seven days in a row.', at: stats.streak || 0, target: 7, icon: CalendarCheck },
    { title: 'Half way up', detail: `Prove ${half} of the ${ideaCount} ideas.`, at: mastered, target: half, icon: Mountain },
  ].map((badge, index) => ({ ...badge, at: Math.min(badge.at, badge.target), tint: `u${index % 6 + 1}` }));
  const earned = badges.filter(badge => badge.at >= badge.target).length;
  return <main>
    <PageHead title="Awards" text="You can’t buy these. Each one needs proof."><strong className="big-count">{earned}<small>/{badges.length}</small></strong></PageHead>
    <section className="badges">{badges.map(({ title, detail, at, target, icon: Icon, tint }) => <article key={title} className={`${tint} ${at >= target ? 'earned' : ''}`}><span className="medal"><Icon size={30}/></span><h2>{title}</h2><p>{detail}</p>{at >= target ? <small className="got">Earned</small> : <small>{at} of {target}</small>}<div className="bar-line" aria-hidden="true"><i style={{ width: `${at / target * 100}%` }}/></div></article>)}</section>
    <section className="block"><h2>Leaderboard</h2><Leaderboard/></section>
  </main>;
}

function DeleteDialog({ onClose, onDelete }) {
  const [confirmation, setConfirmation] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  const box = React.useRef(null);
  async function remove() { setBusy(true); setError(''); try { await onDelete(); } catch (problem) { setError(problem.message || 'Could not delete your account.'); setBusy(false); } }
  function onKey(event) {
    if (event.key === 'Escape' && !busy) { event.preventDefault(); onClose(); }
    if (event.key === 'Tab') { const all = [...box.current.querySelectorAll('button:not(:disabled), input:not(:disabled)')], at = all.indexOf(document.activeElement); event.preventDefault(); all[(at + (event.shiftKey ? -1 : 1) + all.length) % all.length]?.focus(); }
  }
  return <div className="veil veil-middle"><section className="dialog" ref={box} role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-text" onKeyDown={onKey}>
    <button className="round dialog-close" onClick={onClose} disabled={busy} aria-label="Cancel"><X size={20}/></button><h2 id="delete-title">Delete your account?</h2><p id="delete-text">Your sign-in and all saved progress are removed for good. This cannot be undone.</p>
    <label htmlFor="delete-word">Type <b>Delete account</b> to confirm</label><input id="delete-word" className="answer-input" autoFocus autoComplete="off" value={confirmation} onChange={event => setConfirmation(event.target.value)} disabled={busy}/>
    {error && <p className="error" role="alert">{error}</p>}
    <div className="row"><button className="btn btn-soft" onClick={onClose} disabled={busy}>Keep account</button><button className="btn btn-danger" onClick={remove} disabled={busy || confirmation.trim().toLowerCase() !== 'delete account'}>{busy ? 'Deleting…' : 'Delete account'}</button></div></section></div>;
}

export function SettingsPage({ themeChoice, onTheme, sound, onSound, onDeleteAccount, onSignOut, name, email }) {
  const [deleting, setDeleting] = React.useState(false);
  return <main className="narrow">
    <PageHead title="Settings" text="Make CodeQuest yours."/>
    <section className="settings">
      <div><p><b>Theme</b><small>Match my device follows your phone or computer.</small></p><div className="switch" role="group" aria-label="Theme">{[['light', 'Light'], ['dark', 'Dark'], ['system', 'Match my device']].map(([id, label]) => <button key={id} aria-pressed={themeChoice === id} onClick={() => onTheme(id)}>{label}</button>)}</div></div>
      <div><p><b>Sounds</b><small>Short tones for right and wrong answers.</small></p><div className="switch" role="group" aria-label="Sounds">{[[true, 'On'], [false, 'Off']].map(([value, label]) => <button key={label} aria-pressed={sound === value} onClick={() => onSound(value)}>{label}</button>)}</div></div>
      <div><p><b>{name}</b><small>{email}</small></p><button className="btn btn-soft" onClick={onSignOut}><LogOut size={18}/> Sign out</button></div>
      <div><p><b>Delete account</b><small>Removes your account and progress from this server for good.</small></p><button className="btn btn-danger-soft" onClick={() => setDeleting(true)}><Trash2 size={18}/> Delete</button></div>
    </section>
    {deleting && <DeleteDialog onClose={() => setDeleting(false)} onDelete={onDeleteAccount}/>}
  </main>;
}
