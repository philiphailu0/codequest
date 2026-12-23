import React from 'react';
import { ArrowRight, Check, Code2, PenLine, RotateCcw } from 'lucide-react';
import Byte from './Byte.jsx';
import MemoryMap from './MemoryMap.jsx';
import { challenges } from '../curriculum/challenges.js';
import { examQuestions } from '../curriculum/examQuestions.js';
import { chapterByNumber, ideaCount, QUIZ_LENGTH } from '../curriculum/courseLessons.js';
import { courseOf, dueCount, minutes, nextStep, pageRange, unitClass, unitNo } from '../lib/unitTheme.js';

const greeting = () => { const hour = new Date().getHours(); return hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'; };

/** Byte sitting on a chip, wired to the edges of the hero. */
function HeroArt({ mood }) {
  return <div className="hero-art" aria-hidden="true">
    <svg viewBox="0 0 420 340" preserveAspectRatio="xMidYMax meet">
      <g className="hero-wires" fill="none">
        <g className="wires-out">{[0, 1, 2, 3].map(i => <path key={i} d={`M110 ${232 + i * 18}H${74 - i * 12}l-26 ${-26 - i * 4}V${90 + i * 26}l-22-22H-240`}/>)}</g>
        <g className="wires-up">{[0, 1, 2, 3].map(i => <path key={i} d={`M110 ${232 + i * 18}H${74 - i * 12}l-22-22V-200`}/>)}</g>
        {[0, 1, 2, 3].map(i => <path key={`r${i}`} d={`M310 ${232 + i * 18}h${36 + i * 12}l22 ${-22 - i * 4}V${60 + i * 28}l20-20H700`}/>)}
        {[0, 1, 2, 3, 4].map(i => <path key={`b${i}`} d={`M${146 + i * 32} 300v80`}/>)}
      </g>
      <path className="hero-pulse wires-out" fill="none" d="M110 232H74l-26-26V90l-22-22H-240"/><path className="hero-pulse wires-up" fill="none" d="M110 232H74l-22-22V-200"/><path className="hero-pulse late" fill="none" d="M310 268h60l22-30V116l20-20H700"/>
      <g className="hero-pins">{[0, 1, 2, 3].map(i => <React.Fragment key={i}><rect x="94" y={226 + i * 18} width="22" height="11" rx="3"/><rect x="304" y={226 + i * 18} width="22" height="11" rx="3"/></React.Fragment>)}</g>
      <rect x="110" y="212" width="200" height="98" rx="18" className="hero-chip"/><rect x="122" y="224" width="176" height="74" rx="10" className="hero-chip-in"/><circle cx="138" cy="240" r="5" className="hero-dot"/>
      <g className="hero-byte"><Byte mood={mood} x="134" y="28" width="152" height="203"/></g>
    </svg>
  </div>;
}

function Task({ icon: Icon, title, text, action, onClick, tone, done }) {
  return <button className={`task ${tone} ${done ? 'is-done' : ''}`} onClick={onClick}><span className="task-icon">{done ? <Check size={20}/> : <Icon size={20}/>}</span><span className="task-text"><b>{title}</b><small>{text}</small></span><span className="task-go">{action}<ArrowRight size={16}/></span></button>;
}

/** The headline of the page: the next lesson, the next unit quiz, or the end. */
function headline(step) {
  if (!step) return { unit: 'u1', title: 'You finished the course', text: `All ${ideaCount} ideas are proven. Keep them fresh in Review.`, action: 'Open Review' };
  if (step.quiz) return { unit: unitClass[step.quiz.id], title: `Unit ${unitNo(step.quiz)} quiz`, text: `You finished ${step.quiz.title.toLowerCase()}. ${QUIZ_LENGTH} mixed questions, no hearts at risk.`, action: 'Take the quiz' };
  const { module } = step, chapter = chapterByNumber[module.chapter];
  return { unit: unitClass[module.unitId], title: module.title, text: `Chapter ${chapter.n}, ${chapter.title.toLowerCase()}${module.parts > 1 ? `, lesson ${module.part} of ${module.parts}` : ''}. ${module.topics.length} ideas, about ${minutes(module)} minutes. Student book ${pageRange(chapter)}.`, action: null };
}

export default function HomePage({ stats, onStart, onStep, onSelect }) {
  const course = courseOf(stats);
  const next = nextStep(stats, course), head = headline(next);
  const due = dueCount(stats.review), waiting = Object.keys(stats.review || {}).length;
  const challenge = challenges.find(item => !stats.challenges?.[item.id]);
  const exam = examQuestions.find(item => !stats.exam?.[item.id]);
  return <main className="home">
    <section className={`hero ${head.unit}`}>
      <div className="hero-text">
        <p>{greeting()}, {stats.name}</p>
        <h1>{head.title}</h1>
        <p className="hero-sub">{head.text}</p>
        <button className="btn btn-hero" onClick={() => next ? onStep(next) : onSelect('review')}>{head.action || (course.totalDone ? 'Continue' : 'Start learning')}<ArrowRight size={19}/></button>
      </div>
      <HeroArt mood={stats.hearts ? 'happy' : 'sleeping'}/>
    </section>

    <section className="block"><h2>Up next</h2><div className="tasks">
      <Task tone="t-review" icon={RotateCcw} title={due ? `Fix ${due} ${due === 1 ? 'miss' : 'misses'}` : waiting ? 'Nothing due right now' : 'Quick review'} text={due ? 'These are due now. Each one pays 2 XP.' : waiting ? `${waiting} will come back later. Practise freely until then.` : 'No hearts at risk. Four right answers win one back.'} action="Review" onClick={() => onSelect('review')}/>
      <Task tone="t-code" icon={Code2} done={!challenge} title={challenge ? challenge.title : 'Every challenge solved'} text={challenge ? `${challenge.tier} coding challenge, 15 XP` : 'Open the arena to try new ideas.'} action="Code" onClick={() => onSelect('arena', challenge?.id)}/>
      <Task tone="t-exam" icon={PenLine} done={!exam} title={exam ? exam.prompt : 'Every exam question tried'} text={exam ? `Exam question, ${exam.marks} ${exam.marks === 1 ? 'mark' : 'marks'}` : 'Go back and beat your best marks.'} action="Write" onClick={() => onSelect('exam', exam?.id)}/>
    </div></section>

    <section className="block"><div className="block-head"><div><h2>Your memory map</h2><p>One cell for each of the {ideaCount} ideas in the course. Prove an idea and its cell fills.</p></div><strong className="big-count">{course.totalDone}<small>/{ideaCount}</small></strong></div>
      <MemoryMap stats={stats} onStart={onStart} onReview={() => onSelect('review')}/></section>
  </main>;
}
