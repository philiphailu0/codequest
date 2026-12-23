# CodeQuest course files: writing guide

The course now follows the Pearson student book chapter by chapter. We follow its ORDER, SCOPE and KEY TERMS.
We never copy it: every sentence, example, number, scenario, question and definition is our own.
Reader: a 14–16 year old, often reading English as a second language, on a phone. British spelling.

## File shape: `src/curriculum/course/unitN.js`

```js
// Unit 3 · Data. Our own words; see WRITING_GUIDE.md.
export default {
  chapters: [{
    n: 12, title: 'Binary', page: 110, lastPage: 124,          // printed book pages
    goal: 'Read, convert and calculate with binary numbers.',   // one sentence, max 110 characters
    lessons: [                                                  // the chapter cut into short sittings
      { title: 'Counting in twos', ideas: [ /* 2–5 ideas */ ] },
    ],
    words: [ { term: 'bit', def: 'One binary digit: a 0 or a 1.', code: '3.1.1' } ],   // 4–16 key words
  }],
  quiz: [ /* unit quiz questions, see below */ ],
};
```

### An idea (one screen of teaching, then one question from its pool)

```js
{
  code: '3.1.3',            // specification outcome. A second, third… idea for the same outcome adds a letter: '3.1.3b', '3.1.3c'
  pages: '113',             // where the book teaches it: '113' or '113–114'
  title: 'Binary to denary',                       // max 60 characters, sentence case
  teach: ['Lead sentence…', 'Point…', 'Point…'],   // 3–6 strings, each max 230 characters; 60–150 words in total. First one is the big idea in one plain sentence.
  table: { head: ['128','64'], rows: [['0','1']] },// optional; max 8 columns, short cells (phone!)
  example: {                                       // required. A worked example that shows the thinking.
    text: 'Work out 0001 0110: 16 + 4 + 2 = 22.',  // max 420 characters
    code: `…`, lang: 'pseudo' | 'python', inputs: ['3'], output: '…',   // optional; really executed; output may have several lines
  },
  figure: 'flow-symbols',   // optional, only from the list below
  tip: 'In the exam…',      // optional, max 160 characters: a common mistake or how marks are won
  questions: [ q, q, q ],   // 3 or 4, of at least 2 different types where the idea allows, each answerable from THIS idea's teaching
}
```

Mark a key word with double stars the first time you teach it: `**overflow**`. Every starred word must be in `words`
(same spelling, or its plural/verb form listed as `also: ['bits']` on the word). Use `backticks` for code inside text.

Figures you may use (drawn in `src/components/Figures.jsx`): `flow-symbols` (start/end, process, input/output, decision, arrow), `flow-loop` (a small
count-to-5 flowchart), `ipo`, `cpu-parts` (control unit, ALU, registers, buses, main memory), `fde-cycle`, `bitmap` (small
pixel picture with its bits), `sound-samples`, `net-bus`, `net-ring`, `net-star`, `net-mesh`, `client-server`,
`peer-to-peer`, `tcpip-layers`, `hard-disk`. Your text must make sense without the picture.

### Questions

Four types; the exact schema is `validateQuestion()` in `src/lib/grade.js`:
```js
{ type:'mc',    prompt, options:[3–4 strings], answer:<index>, why }
{ type:'fill',  prompt, accept:['every','fair','spelling'], why }     // one short unambiguous answer
{ type:'order', prompt, lines:['first','second','third'], why }       // 3–6 lines in the CORRECT order
{ type:'trace', lang:'pseudo'|'python', code:`…`, inputs:['3'], expect:'14', why, prompt? }   // prints exactly ONE line; add matchCase:true when capitals matter
```
- Every question belongs to the idea that teaches it.
- At least 40% of all your questions are not `mc`. Spread correct `mc` positions evenly. Wrong options plausible, similar length.
- `why` teaches in one sentence. If three words could be right, do not use `fill`.
- Pseudocode: the Pearson subset in `src/lib/pseudocode.js` (samples in `tests/pseudocode.test.js`). It has no procedures,
  functions or files. To SHOW such pseudocode use `lang: 'pseudo'` with `show: true` (displayed, not executed) and follow Pearson's
  command set exactly (Appendix 3 of the book, printed page 294). Python 3 only, no imports except `random` in shown code.

### Unit quiz
Harder questions that mix the unit's chapters, like the start of an exam paper. Same question types plus `code:'3.1.3'`
(the idea to send the learner back to; note a `trace` keeps its program in `code`, so quiz items use the key `idea` instead):
`{ idea:'3.1.3', type:'fill', prompt, accept, why }`. At least half are not `mc`. Must be new, not repeats of idea questions.

## Rules
1. Every outcome code in your chapters appears, and each outcome's FIRST idea uses the plain code ('3.1.3', then '3.1.3b').
2. Every exam-relevant section of the book chapter is taught. Skip activities, history trivia and "did you know" boxes.
3. The Pearson 4CP0 specification decides facts when the book is loose. If the book is out of date or wrong, teach the correct
   fact. If unsure of a fact, leave it out.
4. Never copy or lightly reword the book: no sentence, example scenario, number set, table, activity or question.
   Read it, close it, explain it yourself.
   Standard facts (a byte is 8 bits, place values, protocol names) are of course fine.
5. Plain words, short sentences, no filler, no exclamation marks, no emoji, no em dashes. Never write "In this lesson you will".

## Check your work

`npm run audit` checks the shape, page numbers, key words, exam coverage and every question, and runs every program. `npm test` checks the course order. It cannot check for copied wording or good teaching; a person has to.
