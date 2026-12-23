import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import AuthScreen from './components/AuthScreen.jsx';
import CodingArena from './components/CodingArena.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import CourseMap from './components/CourseMap.jsx';
import ExamMarker from './components/ExamMarker.jsx';
import HomePage from './components/HomePage.jsx';
import LessonPlayer from './components/LessonPlayer.jsx';
import KeyWords from './components/KeyWords.jsx';
import QuizPlayer from './components/QuizPlayer.jsx';
import PracticeHub from './components/PracticeHub.jsx';
import ReviewPage from './components/ReviewPage.jsx';
import { Nav, PAGES, TopBar } from './components/Shell.jsx';
import { AchievementsPage, ProgressPage, SettingsPage } from './components/AccountPages.jsx';
import LabsPage from './labs/LabsPage.jsx';
import { api, clock, syncClock } from './lib/client.js';
import { setSound, soundOn } from './lib/sound.js';

const INITIAL = { xp: 0, streak: 0, hearts: 5, maxHearts: 5, nextHeartAt: null, completedLessons: [], completedModules: [], review: {}, reviewCorrect: 0, challenges: {}, exam: {}, quizResults: {}, unitQuiz: {} };
const PRACTICE_PAGES = ['review', 'words', 'arena', 'exam', 'labs'];
const ALL_PAGES = [...PAGES.map(page => page.id), ...PRACTICE_PAGES];
const list = value => Array.isArray(value) ? value : [];
const toStats = (progress, name) => ({ ...INITIAL, ...progress, name, completedLessons: list(progress.completedLessons), completedModules: list(progress.completedModules) });
const pageFromAddress = () => { const id = location.hash.slice(1); return ALL_PAGES.includes(id) ? id : 'home'; };
const THEME_KEY = 'codequest-theme';
const savedTheme = () => { try { const saved = localStorage.getItem(THEME_KEY); return saved === 'light' || saved === 'dark' ? saved : 'system'; } catch { return 'system'; } };

export default function App() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(INITIAL);
  const [page, setPage] = useState(pageFromAddress);
  const [target, setTarget] = useState(null);          // a challenge or exam question to open straight away
  const [lesson, setLesson] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [searching, setSearching] = useState(false);
  const [booting, setBooting] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [themeChoice, setThemeChoice] = useState(savedTheme);
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  const [sound, setSoundState] = useState(soundOn);
  const opener = useRef(null);
  const theme = themeChoice === 'system' ? (systemDark ? 'dark' : 'light') : themeChoice;

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { try { if (themeChoice === 'system') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, themeChoice); } catch { /* storage blocked */ } }, [themeChoice]);
  useEffect(() => { const media = matchMedia('(prefers-color-scheme: dark)'), update = event => setSystemDark(event.matches); media.addEventListener('change', update); return () => media.removeEventListener('change', update); }, []);
  // The page lives in the address, so the browser's back button works.
  useEffect(() => { const onHash = () => { setPage(pageFromAddress()); window.scrollTo(0, 0); }; window.addEventListener('hashchange', onHash); return () => window.removeEventListener('hashchange', onHash); }, []);
  useEffect(() => {
    const onKey = event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && user && !lesson && !quiz) { event.preventDefault(); setSearching(open => !open); } };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [user, lesson, quiz]);

  const applyProgress = progress => { syncClock(progress.now); setStats(current => toStats(progress, current.name)); };
  async function loadProgress(account) {
    const { progress } = await api('/api/progress').catch(() => { throw new Error('Could not load your saved course progress. Reload the page to try again.'); });
    syncClock(progress.now); setStats(toStats(progress, account.name)); setUser(account);
  }
  useEffect(() => {
    let active = true;
    api('/api/auth/me').then(data => active && loadProgress(data.user)).catch(error => { if (active && error.status !== 401) setLoadError(error.message); }).finally(() => { if (active) setBooting(false); });
    return () => { active = false; };
  }, []);
  // When a heart is due back, ask the server. If it is not there yet, ask again every 5 seconds.
  useEffect(() => {
    if (!user || !stats.nextHeartAt) return undefined;
    let timer;
    const ask = () => api('/api/progress').then(({ progress }) => { applyProgress(progress); timer = setTimeout(ask, 5000); }).catch(() => { timer = setTimeout(ask, 5000); });
    timer = setTimeout(ask, Math.max(1000, stats.nextHeartAt - clock() + 500));
    return () => clearTimeout(timer);
  }, [user, stats.nextHeartAt, stats.hearts]);

  function go(id, open = null) { setTarget(open ? { page: id, id: open, at: Date.now() } : null); if (pageFromAddress() === id) { setPage(id); window.scrollTo(0, 0); } else location.hash = id; }
  function signedOut() { setLesson(null); setQuiz(null); setSearching(false); setUser(null); setStats(INITIAL); history.replaceState(null, '', location.pathname); setPage('home'); }
  async function logout() { await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }); signedOut(); }
  async function deleteAccount() {
    const response = await fetch('/api/auth/account', { method: 'DELETE', credentials: 'same-origin' });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not delete your account.');
    try { localStorage.removeItem(`codequest-coding-${user.id}`); } catch { /* storage blocked */ }
    signedOut();
  }
  async function saveChallenge(submission) { const data = await api('/api/challenges/complete', submission); applyProgress(data.progress); return data; }
  const startLesson = module => { opener.current = document.activeElement; setQuiz(null); setLesson({ ...module, run: Date.now() }); };
  const startQuiz = unit => { opener.current = document.activeElement; setLesson(null); setQuiz(unit); };
  const startStep = step => { if (step.quiz) startQuiz(step.quiz); else startLesson(step.module); };
  const closeLesson = () => { setLesson(null); setQuiz(null); requestAnimationFrame(() => opener.current?.focus?.({ preventScroll: true })); };
  const changeSound = on => { setSound(on); setSoundState(on); };
  const flipTheme = () => setThemeChoice(theme === 'light' ? 'dark' : 'light');

  if (booting) return <div className="boot"><span className="brand-chip">&lt;/&gt;</span><p>Opening your course…</p></div>;
  if (!user) return <>{loadError && <p className="boot-error" role="alert">{loadError}</p>}<AuthScreen theme={theme} onToggleTheme={flipTheme} onAuthenticated={account => { setLoadError(''); loadProgress(account).catch(error => setLoadError(error.message)); }}/></>;

  const openId = target?.page === page ? target.id : null;
  const view = {
    home: () => <HomePage stats={stats} onStart={startLesson} onStep={startStep} onSelect={go}/>,
    path: () => <CourseMap stats={stats} onStart={startLesson} onQuiz={startQuiz} onWords={chapter => go('words', chapter)}/>,
    practice: () => <PracticeHub stats={stats} onSelect={go}/>,
    review: () => <ReviewPage stats={stats} onProgress={applyProgress}/>,
    words: () => <KeyWords key={target?.at} stats={stats} initialId={openId} onStart={startLesson}/>,
    arena: () => <CodingArena key={target?.at} userId={user.id} solved={stats.challenges} onSolved={saveChallenge} initialId={openId}/>,
    exam: () => <ExamMarker key={target?.at} stats={stats} onProgress={applyProgress} initialId={openId}/>,
    labs: () => <LabsPage userId={user.id}/>,
    achievements: () => <AchievementsPage stats={stats}/>,
    progress: () => <ProgressPage stats={stats} onStart={startLesson} onReview={() => go('review')}/>,
    settings: () => <SettingsPage themeChoice={themeChoice} onTheme={setThemeChoice} sound={sound} onSound={changeSound} onDeleteAccount={deleteAccount} onSignOut={logout} name={user.name} email={user.email}/>,
  }[page]();
  const inPractice = PRACTICE_PAGES.includes(page);
  return <>
    <div className="app" inert={Boolean(lesson) || Boolean(quiz) || searching}>
      <Nav active={inPractice ? 'practice' : page} onSelect={go} name={user.name}/>
      <div className="main"><TopBar stats={stats} onSelect={go} onSearch={() => setSearching(true)}/>
        <div className="view" key={page}>{inPractice && <button className="back back-top" onClick={() => go('practice')}><ArrowLeft size={18}/> Practice</button>}{view}</div></div>
    </div>
    {searching && <CommandPalette onClose={() => setSearching(false)} go={{ page: go, lesson: startLesson, quiz: startQuiz, theme: flipTheme, sound: () => changeSound(!sound) }}/>}
    {lesson && <LessonPlayer key={lesson.run} courseModule={lesson} stats={stats} sound={sound} onSound={changeSound} onClose={closeLesson} onProgress={applyProgress} onOpenReview={() => { setLesson(null); go('review'); }} onStartNext={startStep} onSignedOut={signedOut}/>}
    {quiz && <QuizPlayer key={quiz.id} unit={quiz} stats={stats} onClose={closeLesson} onProgress={applyProgress} onStudy={startLesson} onSignedOut={signedOut}/>}
  </>;
}
