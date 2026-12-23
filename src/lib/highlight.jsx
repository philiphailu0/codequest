import React from 'react';

const PYTHON = new Set('False None True and as break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with'.split(' '));
const PYTHON_CALLS = new Set('print input int float str len range list dict set round abs min max sum sorted open bool ord chr append pop split join upper lower'.split(' '));
const PSEUDO = new Set('SET TO SEND DISPLAY RECEIVE FROM KEYBOARD IF THEN ELSE END WHILE DO FOR EACH REPEAT UNTIL TIMES STEP AND OR NOT MOD DIV PROCEDURE FUNCTION BEGIN RETURN READ WRITE FILE INTEGER REAL BOOLEAN CHARACTER STRING ARRAY CONST TRUE FALSE LENGTH RANDOM INT CALL'.split(' '));
const TOKEN = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+|[^\sA-Za-z_#"']+?)/g;

/** Colours code. The text itself never changes, so it can sit exactly under a textarea. */
export default function Code({ code, lang }) {
  const parts = [];
  for (const [text, comment, string, number, word] of code.matchAll(TOKEN)) {
    const kind = comment ? 'com' : string ? 'str' : number ? 'num'
      : word && (lang === 'python' ? (PYTHON.has(word) ? 'key' : PYTHON_CALLS.has(word) ? 'fn' : '') : PSEUDO.has(word) ? 'key' : '');
    const last = parts[parts.length - 1];
    if (!kind && last && !last.kind) last.text += text; else parts.push({ kind: kind || '', text });
  }
  return parts.map((part, index) => part.kind ? <span key={index} className={`tk-${part.kind}`}>{part.text}</span> : part.text);
}
