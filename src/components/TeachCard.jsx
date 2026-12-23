import React from 'react';
import Figure from './Figures.jsx';
import Code from '../lib/highlight.jsx';

/** Plain text with **key words** and `code`. Questions use `code` only, because ** is a power in Python. */
export function Rich({ text, words = true }) {
  return text.split(words ? /(`[^`]+`|\*\*.+?\*\*)/ : /(`[^`]+`)/).map((part, index) => words && part.startsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part.startsWith('`') && part.length > 1 ? <code key={index} className="in-code">{part.slice(1, -1)}</code> : part);
}
const LANGUAGE = { python: 'Python', pseudo: 'Pseudocode' };

/** One idea: the big point, the details, a picture or table where it helps, then a worked example. */
export default function TeachCard({ topic }) {
  const { teach, table, figure, example, tip } = topic;
  return <>
    <p className="teach-lead"><Rich text={teach[0]}/></p>
    {figure && <Figure name={figure}/>}
    <ul className="teach-more">{teach.slice(1).map((line, index) => <li key={index}><Rich text={line}/></li>)}</ul>
    {table && <div className="teach-table"><table><thead><tr>{table.head.map((cell, index) => <th key={index} scope="col"><Rich text={cell}/></th>)}</tr></thead><tbody>{table.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => <td key={column}><Rich text={cell}/></td>)}</tr>)}</tbody></table></div>}
    <aside className="teach-example"><h2>For example</h2><p><Rich text={example.text}/></p>
      {example.code && <div className="code"><p className="code-lang">{LANGUAGE[example.lang]}</p><pre tabIndex={0}><Code code={example.code} lang={example.lang}/></pre>
        {example.inputs?.length > 0 && <p>Typed in: {example.inputs.map((value, index) => <kbd key={index}>{value}</kbd>)}</p>}
        {example.output && <p className="code-out"><span>Displays</span><samp>{example.output.trim()}</samp></p>}</div>}</aside>
    {tip && <p className="teach-tip"><b>Exam tip</b> <Rich text={tip}/></p>}
  </>;
}
