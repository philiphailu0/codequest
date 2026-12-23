import React from 'react';
import { ArrowRight, Binary, BookA, Code2, PenLine, RotateCcw } from 'lucide-react';
import { challenges } from '../curriculum/challenges.js';
import { examQuestions } from '../curriculum/examQuestions.js';
import { chapters } from '../curriculum/courseLessons.js';
import { dueCount } from '../lib/unitTheme.js';

/** A small picture of what each kind of practice feels like. */
const Art = {
  review: () => <div className="art art-review" aria-hidden="true">{['10 min', '1 day', '3 days', '1 week', '16 days'].map((label, index) => <span key={label} style={{ '--i': index }}><i/>{label}</span>)}</div>,
  words: () => <div className="art art-words" aria-hidden="true"><b>overflow</b><p>a result too big for the bits it has</p></div>,
  arena: () => <div className="art art-code" aria-hidden="true"><p><em>for</em> n <em>in</em> range(3):</p><p>{'    '}print(n)</p><p className="ok">3 of 3 tests passed</p></div>,
  exam: () => <div className="art art-exam" aria-hidden="true"><p/><p/><p/><b>2/3</b></div>,
  labs: () => <div className="art art-bits" aria-hidden="true">{[0, 1, 0, 1, 1, 0, 1, 0].map((bit, index) => <i key={index} className={bit ? 'on' : ''}>{bit}</i>)}<b>= 90</b></div>,
};

/** One door per kind of practice. Each says what it is and how far you are. */
export default function PracticeHub({ stats, onSelect }) {
  const due = dueCount(stats.review), waiting = Object.keys(stats.review || {}).length;
  const solved = Object.keys(stats.challenges || {}).length;
  const banked = examQuestions.reduce((sum, question) => sum + (stats.exam?.[question.id]?.best || 0), 0);
  const available = examQuestions.reduce((sum, question) => sum + question.marks, 0);
  const doors = [
    { id: 'review', icon: RotateCcw, title: 'Review', text: 'Your misses come back until you know them. Wins hearts.', meta: due ? `${due} due now` : waiting ? `${waiting} waiting` : 'Free practice' },
    { id: 'words', icon: BookA, title: 'Key words', text: 'Flip the cards for every chapter. Learn the words examiners want.', meta: `${chapters.reduce((sum, chapter) => sum + chapter.words.length, 0)} words` },
    { id: 'arena', icon: Code2, title: 'Coding arena', text: 'Write real Python or pseudocode. Tests run your code.', meta: `${solved} of ${challenges.length} solved` },
    { id: 'exam', icon: PenLine, title: 'Exam marker', text: 'Answer in your own words. See which marks you earned.', meta: `${banked} of ${available} marks` },
    { id: 'labs', icon: Binary, title: 'Labs', text: 'Quick games with binary, logic gates and trace tables.', meta: '3 games' },
  ];
  return <main>
    <header className="page-head"><div><h1>Practice</h1><p>Lessons teach it. This makes it stick.</p></div></header>
    <section className="doors">{doors.map(({ id, icon: Icon, title, text, meta }) => { const Picture = Art[id]; return <button key={id} className={`door door-${id}`} onClick={() => onSelect(id)}><Picture/><span className="door-text"><b><Icon size={20}/> {title}</b><small>{text}</small></span><span className="door-meta">{meta}<ArrowRight size={18}/></span></button>; })}</section>
  </main>;
}
