import { PYTHON_TEST_HARNESS } from '../lib/codeGrader.js';

const PYODIDE_VERSION = '314.0.7';
let runtimePromise;
let pyodide;

async function getRuntime(postStatus) {
  if (!runtimePromise) {
    postStatus('Loading the Python runtime (first load may take a few seconds)…');
    const runtimeUrl = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/pyodide.mjs`;
    // This URL is deliberately resolved by the browser, not Vite's local-module scanner.
    runtimePromise = import(/* @vite-ignore */ runtimeUrl)
      .then(({ loadPyodide }) => loadPyodide({ indexURL: `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/` }));
  }
  pyodide = await runtimePromise;
  return pyodide;
}

// Messages out: status (loading text), ready (the learner's code starts now, so the page can start
// its time limit), done (free run), graded (test results), failed (Python itself could not start).
self.onmessage = ({ data }) => {
  if (data.type === 'run') return runProgram(data);
  if (data.type === 'grade') return gradeProgram(data);
};

async function gradeProgram({ code, tests }) {
  try {
    const runtime = await getRuntime(message => self.postMessage({ type:'status', message }));
    runtime.setStderr({ batched: () => {} });
    await runtime.loadPackagesFromImports(code);
    await runtime.runPythonAsync(PYTHON_TEST_HARNESS);
    const runTest = runtime.globals.get('__cq_run');
    self.postMessage({ type:'ready' });
    const results = tests.map(test => {
      const inputs = runtime.toPy(test.inputs || []);
      try {
        const { output, error } = JSON.parse(runTest(code, inputs));
        return { name:test.name, hidden:Boolean(test.hidden), output, error };
      } finally { inputs.destroy(); }
    });
    runTest.destroy();
    self.postMessage({ type:'graded', results });
  } catch (error) {
    self.postMessage({ type:'failed', error:String(error?.message || error).slice(0,4000) });
  }
}

async function runProgram(data) {
  let output = '';
  try {
    const runtime = await getRuntime(message => self.postMessage({ type:'status', message }));
    runtime.setStdout({ batched: text => { output += `${text}\n`; } });
    runtime.setStderr({ batched: text => { output += `${text}\n`; } });
    const inputs = data.inputs ? String(data.inputs).split(/\r?\n/) : [];
    let inputIndex = 0;
    runtime.setStdin({ stdin: () => inputIndex < inputs.length ? inputs[inputIndex++] : null });
    await runtime.loadPackagesFromImports(data.code);
    self.postMessage({ type:'ready' });
    const result = await runtime.runPythonAsync(data.code);
    if (result !== undefined && result !== null) {
      try {
        const value = result.toJs ? result.toJs() : result;
        if (value !== undefined && value !== null && typeof value !== 'object') output += `${value}\n`;
      } finally { result.destroy?.(); }
    }
    self.postMessage({ type:'done', output:output.trimEnd() || '(Program finished with no printed output.)' });
  } catch (error) {
    self.postMessage({ type:'done', output:output.trimEnd(), error:String(error?.message || error).slice(0,4000) });
  }
}
