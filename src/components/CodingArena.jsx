import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Braces, Check, ChevronDown, Code2, Lightbulb, Lock, Play, RotateCcw, Square, Terminal, X } from 'lucide-react';
import { challenges } from '../curriculum/challenges.js';
import { allPassed, gradePseudocode, resultRow } from '../lib/codeGrader.js';
import { runPseudocode } from '../lib/pseudocode.js';
import Code from '../lib/highlight.jsx';
import { play } from '../lib/sound.js';
import './coding-arena.css';

const XP_PER_CHALLENGE = 15;
const LOAD_LIMIT = 60000;   // downloading and starting Python
const RUN_LIMIT = 8000;     // a free run, once Python is ready
const CHECK_LIMIT = 10000;  // a whole set of tests, once Python is ready
const TRACE_ROWS = 200;
const TIERS = ['Starter', 'Core', 'Stretch'];
const LANGUAGES = {
  python: { label: 'Python', name: 'Python', file: 'main.py', bar: 'Python 3', ready: 'Python runs in your browser.' },
  pseudocode: { label: 'Pseudocode', name: 'Pearson pseudocode', file: 'algorithm.pseudo', bar: 'Pearson 4CP0', ready: 'Pseudocode interpreter ready.' },
};
const playground = {
  id: 'playground', title: 'Playground', tier: 'Free practice', codes: [], tests: null,
  brief: 'No tests and no marks. Write any program you like and run it.',
  languages: ['python', 'pseudocode'],
  starter: {
    python: '# This is your space. Try anything.\nprint("Ready")\n',
    pseudocode: '# This is your space. Try anything.\nSEND "Ready" TO DISPLAY\n',
  },
};
const entries = [...challenges, playground];
const findEntry = id => entries.find(item => item.id === id) || playground;
const sampleInput = entry => (entry.tests?.find(test => !test.hidden)?.inputs || []).join('\n');
const clip = (text, limit) => (text.length > limit ? `${text.slice(0, limit)}\n… (cut short)` : text);

function readDrafts(userId) {
  try { return JSON.parse(localStorage.getItem(`codequest-coding-${userId}`) || '{}') || {}; } catch { return {}; }
}

function CodeEditor({ value, onChange, language, lang, onRun, disabled }) {
  const numbers = useRef(null), paint = useRef(null);
  function follow(event) { const { scrollTop, scrollLeft } = event.currentTarget; if (numbers.current) numbers.current.scrollTop = scrollTop; if (paint.current) paint.current.style.transform = `translate(${-scrollLeft}px, ${-scrollTop}px)`; }
  const lines = value.split('\n').length;
  function handleKey(event) {
    if (event.key === 'Tab' && !event.shiftKey) {
      event.preventDefault();
      const target = event.currentTarget;
      const start = target.selectionStart;
      onChange(`${value.slice(0, start)}    ${value.slice(target.selectionEnd)}`);
      requestAnimationFrame(() => { target.selectionStart = target.selectionEnd = start + 4; });
    }
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); onRun(); }
  }
  return <div className="code-editor">
    <div className="line-numbers" aria-hidden="true" ref={numbers}>{Array.from({ length: lines }, (_, index) => <span key={index}>{index + 1}</span>)}</div>
    <div className="code-paint" aria-hidden="true"><pre ref={paint}><Code code={value} lang={lang}/></pre></div>
    <textarea value={value} onChange={event => onChange(event.target.value)} onKeyDown={handleKey} onScroll={follow} wrap="off" spellCheck="false" autoCapitalize="off" autoCorrect="off" autoComplete="off" aria-label={`${language} code editor`} disabled={disabled}/>
  </div>;
}

function Picker({ open, onToggle, selected, solved, onChoose, disabled }) {
  const solvedCount = challenges.filter(item => solved[item.id]).length;
  const tile = item => {
    const done = Boolean(solved[item.id]);
    return <li key={item.id}><button type="button" className={`challenge-tile${done ? ' solved' : ''}`} aria-current={item.id === selected ? 'true' : undefined} aria-label={`${item.title}${done ? ', solved' : ''}`} disabled={disabled} onClick={() => onChoose(item.id)}><i aria-hidden="true">{done && <Check size={12}/>}</i><span>{item.title}</span></button></li>;
  };
  return <section className="arena-picker">
    <button type="button" className="picker-toggle" aria-expanded={open} aria-controls="challenge-list" onClick={onToggle}>
      <span className="picker-label"><b>All challenges</b><small>{solvedCount} / {challenges.length} solved</small></span>
      <span className="picker-bar" aria-hidden="true"><i style={{ width: `${(solvedCount / challenges.length) * 100}%` }}/></span>
      <ChevronDown size={18} className={open ? 'flipped' : ''}/>
    </button>
    {open && <div className="picker-list" id="challenge-list">
      {TIERS.map(tier => {
        const items = challenges.filter(item => item.tier === tier);
        return <div key={tier} className="picker-tier"><h3>{tier}<small>{items.filter(item => solved[item.id]).length} / {items.length}</small></h3><ul>{items.map(tile)}</ul></div>;
      })}
      <div className="picker-tier"><h3>Free practice</h3><ul>{tile(playground)}</ul></div>
    </div>}
  </section>;
}

function TestRow({ row, test, label }) {
  const mark = <span className="test-mark" aria-hidden="true">{row.pass ? <Check size={14}/> : <X size={14}/>}</span>;
  const verdict = <span className="test-verdict">{row.pass ? 'Pass' : 'Fail'}</span>;
  if (row.hidden) return <li className={`test-row ${row.pass ? 'pass' : 'fail'}`}><div className="test-head">{mark}<b><Lock size={12}/> {label}</b>{verdict}</div></li>;
  return <li className={`test-row ${row.pass ? 'pass' : 'fail'}`}>
    <div className="test-head">{mark}<b>{row.name}</b>{verdict}</div>
    <dl>
      <div><dt>Input</dt><dd>{test.inputs.length ? test.inputs.join('\n') : '(none)'}</dd></div>
      <div><dt>Expected</dt><dd>{row.expected}</dd></div>
      <div><dt>Your output</dt><dd>{row.got ? clip(row.got, 600) : '(nothing printed)'}</dd></div>
    </dl>
    {row.error && <p className="test-error">{clip(row.error, 600)}</p>}
  </li>;
}

function Results({ result, save, onRetrySave, next, onNext }) {
  if (result.problem) return <div className="results-body"><p className="results-problem" role="alert">{result.problem}</p></div>;
  const { rows, tests } = result;
  const passed = rows.filter(row => row.pass).length;
  let hiddenNumber = 0;
  return <div className="results-body">
    {allPassed(rows)
      ? <div className="solved-banner">
        <Check size={20}/>
        <div>
          <b>{save.state === 'saved' ? (result.first ? `Solved · +${XP_PER_CHALLENGE} XP` : 'Solved again') : 'All tests passed'}</b>
          {save.state === 'saving' && <small>Saving…</small>}
          {save.state === 'error' && <small className="save-error" role="alert">Not saved: {save.message} <button type="button" onClick={onRetrySave}>Try saving again</button></small>}
        </div>
        {next && save.state === 'saved' && <button type="button" className="next-button" onClick={() => onNext(next.id)}>Next: {next.title} <ArrowRight size={15}/></button>}
      </div>
      : <p className="results-summary"><b>{passed} of {rows.length} tests passed.</b> {rows.some(row => !row.hidden && !row.pass) ? 'Compare your output with what was expected.' : 'The visible tests pass. Think about unusual inputs: the smallest, the largest, or exactly on a limit.'}</p>}
    <ul className="test-list">{rows.map((row, index) => <TestRow key={index} row={row} test={tests[index]} label={row.hidden ? `Hidden test ${++hiddenNumber}` : ''}/>)}</ul>
  </div>;
}

export default function CodingArena({ userId = 'learner', solved: solvedProp, onSolved, initialId = null }) {
  const solved = solvedProp || {};
  const [drafts, setDrafts] = useState(() => readDrafts(userId));
  const [entryId, setEntryId] = useState(() => initialId || (challenges.find(item => !solved[item.id]) || playground).id);
  const [preferred, setPreferred] = useState('python');
  const [inputs, setInputs] = useState(() => sampleInput(findEntry(entryId)));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [busy, setBusy] = useState('');            // '' | 'run' | 'check'
  const [status, setStatus] = useState('');
  const [view, setView] = useState('output');      // 'output' (free run) | 'results' (tests)
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [trace, setTrace] = useState([]);
  const [variables, setVariables] = useState({});
  const [result, setResult] = useState(null);      // { rows, tests, first, solve } | { problem }
  const [save, setSave] = useState({ state: 'idle' });
  const [finished, setFinished] = useState(0);     // counts finished runs, to bring the panel into view on phones
  const workerRef = useRef(null);
  const timeoutRef = useRef(null);
  const checkRef = useRef(0);                      // only the newest check may change the save message
  const taskRef = useRef(null);
  const panelRef = useRef(null);

  const entry = findEntry(entryId);
  const language = entry.languages.includes(preferred) ? preferred : entry.languages[0];
  const draftKey = `${language}:${entry.id}`;
  const code = drafts[draftKey] ?? entry.starter[language];
  const info = LANGUAGES[language];
  const graded = Boolean(entry.tests);
  const position = challenges.findIndex(item => item.id === entry.id);
  const next = [...challenges.slice(position + 1), ...challenges.slice(0, position + 1)].find(item => item.id !== entry.id && !solved[item.id]);

  useEffect(() => stopWorker, []);
  useEffect(() => {
    if (finished && window.matchMedia?.('(max-width: 940px)').matches) panelRef.current?.scrollIntoView({ block: 'start' });
  }, [finished]);

  function stopWorker() {
    workerRef.current?.terminate();
    workerRef.current = null;
    clearTimeout(timeoutRef.current);
  }
  function saveDrafts(nextDrafts) {
    setDrafts(nextDrafts);
    try { localStorage.setItem(`codequest-coding-${userId}`, JSON.stringify(nextDrafts)); } catch { /* storage full or blocked: keep the draft in memory */ }
  }
  function clearPanel() {
    checkRef.current += 1;
    setView('output'); setOutput(''); setError(''); setTrace([]); setVariables({}); setResult(null); setSave({ state: 'idle' }); setStatus('');
  }
  function chooseEntry(id) {
    if (busy) return;
    setEntryId(id); setInputs(sampleInput(findEntry(id))); setPickerOpen(false); setHintOpen(false); clearPanel();
    requestAnimationFrame(() => taskRef.current?.scrollIntoView({ block: 'nearest' }));
  }
  function chooseLanguage(id) {
    if (busy || id === language) return;
    setPreferred(id); clearPanel();
  }
  function reset() {
    if (busy) return;
    if (code !== entry.starter[language] && !window.confirm('Clear your code and go back to the starting lines?')) return;
    const { [draftKey]: _removed, ...rest } = drafts;
    saveDrafts(rest); setInputs(sampleInput(entry)); clearPanel();
  }
  function stop() { stopWorker(); setBusy(''); setStatus('Stopped.'); }

  // Runs one job in a fresh worker. The time limit starts only when Python has finished loading.
  function askPython(message, limit, { onResult, onTimeout, onProblem }) {
    stopWorker();
    const worker = new Worker(new URL('../workers/python.worker.js', import.meta.url), { type: 'module' });
    workerRef.current = worker;
    const finish = action => { stopWorker(); setBusy(''); action(); setFinished(count => count + 1); };
    timeoutRef.current = setTimeout(() => finish(() => onProblem('Python is taking too long to load. Check your connection and try again.')), LOAD_LIMIT);
    worker.onmessage = ({ data }) => {
      if (data.type === 'status') { setStatus(data.message); return; }
      if (data.type === 'ready') {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => finish(onTimeout), limit);
        setStatus(message.type === 'grade' ? 'Checking your code…' : 'Running…');
        return;
      }
      if (data.type === 'failed') { finish(() => onProblem(`Python could not start. Check your connection and try again. (${data.error})`)); return; }
      finish(() => onResult(data));
    };
    worker.onerror = event => finish(() => onProblem(event.message || 'Python could not start. Check your connection and try again.'));
    worker.postMessage(message);
  }

  function run() {
    if (busy) return;
    clearPanel();
    if (language === 'pseudocode') {
      const done = runPseudocode(code, { inputs: inputs.length ? inputs.split(/\r?\n/) : [] });
      setOutput(done.output || (done.error ? '' : '(No output)')); setError(done.error || ''); setTrace(done.trace || []); setVariables(done.variables || {});
      setStatus(done.error ? 'Finished with an error.' : 'Run complete.');
      setFinished(count => count + 1);
      return;
    }
    setBusy('run'); setStatus('Starting Python…');
    askPython({ type: 'run', code, inputs }, RUN_LIMIT, {
      onResult: data => { setOutput(data.output || (data.error ? '' : '(No output)')); setError(data.error || ''); setStatus(data.error ? 'Finished with an error.' : 'Run complete.'); },
      onTimeout: () => { setError('Stopped after 8 seconds. Is there an endless loop?'); setStatus('Stopped.'); },
      onProblem: text => { setError(text); setStatus('Python is not available.'); },
    });
  }

  function check() {
    if (busy || !graded) return;
    clearPanel();
    setView('results');
    const { tests } = entry;
    const solve = { id: entry.id, language, code };
    const first = !solved[entry.id];
    const showRows = rows => {
      setResult({ rows, tests, first, solve });
      setStatus('Check complete.');
      play(allPassed(rows) ? 'done' : 'wrong');
      if (allPassed(rows)) saveSolve(solve);
    };
    if (language === 'pseudocode') { showRows(gradePseudocode(code, tests)); setFinished(count => count + 1); return; }
    setBusy('check'); setStatus('Starting Python…');
    askPython({ type: 'grade', code, tests }, CHECK_LIMIT, {
      onResult: data => showRows(tests.map((test, index) => resultRow(test, data.results[index]?.output, data.results[index]?.error))),
      onTimeout: () => { setResult({ problem: 'Your code took too long — is there an endless loop?' }); setStatus('Stopped.'); },
      onProblem: text => { setResult({ problem: text }); setStatus('Python is not available.'); },
    });
  }

  async function saveSolve(solve) {
    const token = ++checkRef.current;
    setSave({ state: 'saving' });
    try {
      await onSolved?.(solve);
      if (token === checkRef.current) setSave({ state: 'saved' });
    } catch (problem) {
      if (token === checkRef.current) setSave({ state: 'error', message: problem?.message || 'please try again.' });
    }
  }

  const runLabel = busy === 'run' ? 'Running…' : 'Run';
  return <div className="coding-page">
    <header className="page-head"><div><h1>Coding arena</h1><p>Write it in Python or pseudocode. Tests run your code to check it.</p></div></header>

    <Picker open={pickerOpen} onToggle={() => setPickerOpen(open => !open)} selected={entry.id} solved={solved} onChoose={chooseEntry} disabled={Boolean(busy)}/>

    <section className="arena-task" ref={taskRef}>
      <div className="task-meta"><span className="task-level">{entry.tier}</span>{entry.codes.length > 0 && <span className="task-spec">4CP0 · {entry.codes.join(', ')}</span>}{solved[entry.id] && <span className="task-solved"><Check size={13}/> Solved</span>}</div>
      <h2>{entry.title}</h2>
      <p>{entry.brief}</p>
      {entry.hint && <button type="button" className="hint-toggle" aria-expanded={hintOpen} onClick={() => setHintOpen(open => !open)}><Lightbulb size={15}/> {hintOpen ? 'Hide hint' : 'Show hint'}</button>}
      {entry.hint && hintOpen && <p className="hint-text">{entry.hint}</p>}
    </section>

    <div className="editor-workspace">
      <section className="editor-panel" aria-label="Code editor">
        <div className="editor-toolbar"><div className="language-tabs">{entry.languages.map(id => <button type="button" key={id} disabled={Boolean(busy)} aria-pressed={language === id} className={language === id ? 'active' : ''} onClick={() => chooseLanguage(id)}>{id === 'python' ? <Code2 size={16}/> : <Braces size={16}/>} {LANGUAGES[id].label}</button>)}</div><button type="button" className="reset-button" onClick={reset} disabled={Boolean(busy)}><RotateCcw size={14}/> Reset</button></div>
        <div className="editor-subbar"><span>{info.bar}</span><span>{info.file}</span></div>
        <CodeEditor key={draftKey} value={code} onChange={value => saveDrafts({ ...drafts, [draftKey]: value })} language={info.name} lang={language} onRun={run} disabled={Boolean(busy)}/>
        <label className="input-box"><span>Input for Run <small>one value per line</small></span><textarea rows="2" value={inputs} onChange={event => setInputs(event.target.value)} placeholder="Type sample input here…" spellCheck="false" autoCapitalize="off" autoCorrect="off"/></label>
        <div className="editor-actions">
          {busy ? <button type="button" className="ghost-button" onClick={stop}><Square size={13} fill="currentColor"/> Stop</button>
            : <button type="button" className={graded ? 'ghost-button' : 'run-button'} onClick={run} title="Ctrl + Enter"><Play size={14} fill="currentColor"/> Run</button>}
          {graded ? <button type="button" className="run-button" onClick={check} disabled={Boolean(busy)}><Check size={16}/> {busy === 'check' ? 'Checking…' : busy ? runLabel : 'Check my code'}</button> : busy && <span className="busy-note">{runLabel}</span>}
        </div>
      </section>

      <aside className="output-panel" ref={panelRef} aria-label={view === 'results' ? 'Test results' : 'Program output'}>
        <div className="output-heading"><span>{view === 'results' ? <Check size={15}/> : <Terminal size={15}/>} {view === 'results' ? 'Test results' : 'Output'}</span><span className={`runtime-chip ${busy ? 'loading' : ''}`} role="status"><i/>{status || info.ready}</span></div>
        {view === 'results'
          ? (result ? <Results result={result} save={save} onRetrySave={() => saveSolve(result.solve)} next={next} onNext={chooseEntry}/> : <p className="inspect-empty results-wait">Running the tests…</p>)
          : <>
            {(output || !error) && <pre>{output ? clip(output, 20000) : busy ? '' : graded ? 'Run your code to see its output here.\nWhen it looks right, check it.' : 'Your program output will appear here.'}</pre>}
            {error && <pre className="output-error" role="alert">{error}</pre>}
            {language === 'pseudocode' && <>
              <div className="inspect-section"><div className="inspect-title">Variables at the end</div>{Object.keys(variables).length ? <div className="variable-list">{Object.entries(variables).map(([name, value]) => <div key={name}><code>{name}</code><span>{clip(JSON.stringify(value) ?? '', 300)}</span></div>)}</div> : <p className="inspect-empty">No variables yet. Set one, then run your code.</p>}</div>
              <details className="trace-details"><summary>Step trace <span>{trace.length} steps</span></summary>{trace.length ? <div className="trace-scroll"><table><thead><tr><th>Line</th><th>Command</th><th>Variables before</th></tr></thead><tbody>{trace.slice(0, TRACE_ROWS).map((row, index) => <tr key={index}><td>{row.line}</td><td><code>{row.command}</code></td><td><code>{clip(JSON.stringify(row.variables), 300)}</code></td></tr>)}</tbody></table>{trace.length > TRACE_ROWS && <p className="inspect-empty">Showing the first {TRACE_ROWS} steps.</p>}</div> : <p className="inspect-empty">A step-by-step trace appears after a run.</p>}</details>
            </>}
          </>}
      </aside>
    </div>

    <details className="arena-notes"><summary>What the pseudocode supports</summary><p>SET, SEND, RECEIVE, IF / ELSE, WHILE, FOR, FOR EACH, REPEAT, arrays (positions start at 0), LENGTH, RANDOM, DIV, MOD and &amp;. For a second decision, put an IF inside ELSE. Procedures, functions and files are not supported, so subprogram challenges are Python only. Python runs in your browser and needs a connection the first time.</p></details>
  </div>;
}
