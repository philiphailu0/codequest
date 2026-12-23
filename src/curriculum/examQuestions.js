// Exam-style written questions with mark schemes for the practice marker (see src/lib/examMarker.js).
// Original questions. Terms are word-stems: "encrypt" matches encrypts, encrypted and encryption.

/** Every phrase made by taking one item from each list: say(['it is'], ['faster','quicker']). */
const say = (...lists) => lists.reduce((made, list) => made.flatMap(start => list.map(next => `${start} ${next}`.trim())), ['']);

// Students write can't, cant and cannot for the same idea, so each term is expanded to all of them.
const longForms = [["can't", 'cannot'], ["won't", 'will not'], ["n't", ' not']];
const spellings = term => {
  const long = longForms.reduce((text, [short, full]) => text.replaceAll(short, full), term);
  return [term, term.replaceAll("'", ''), long, long.replaceAll('colour', 'color'), long.replaceAll('cannot', 'can not')];
};
const expand = question => ({
  ...question,
  points: question.points.map(point => ({ ...point, all: point.all.map(group => [...new Set(group.flatMap(spellings))]) })),
});

// ex-4.4.1-a asks for jobs an operating system carries out, so naming a part of the computer is not enough:
// the answer must also say that the operating system does something with it.
const osAction = ['manag', 'control', 'allocat', 'shar', 'organis', 'organiz', 'schedul', 'handl', 'provid', 'let', 'allow', 'load', 'creat', 'sav', 'delet', 'mov', 'cop', 'renam', 'communicat', 'run', 'switch', 'decid', 'keep', 'assign', 'giv', 'protect', 'check', 'deal', 'look after', 'looks after', 'coordinat', 'co-ordinat', 'divid', 'split', 'track', 'enabl', 'set up', 'sets up', 'open', 'clos', 'install', 'talk', 'prevent', 'stop', 'restrict', 'ask', 'requir', 'display', 'show', 'offer', 'make sure', 'makes sure', 'ensur', 'take care', 'takes care', 'oversee', 'supervis', 'prioriti'];

export const examQuestions = [
  // ---------- Topic 1 · Problem solving ----------
  { id: 'ex-1.1.1-a', code: '1.1.1', command: 'Give', marks: 2,
    prompt: 'A flowchart is one way to show an algorithm. Give two other ways.',
    points: [
      { label: 'Pseudocode', all: [['pseudo']] },
      { label: 'A written description, such as steps in plain English', all: [['english', 'written description', 'written steps', 'written instructions', 'written explanation', 'written list', 'written out', 'written down', 'written in words', 'in writing', 'words', 'sentence', 'bullet', 'natural language', 'list of steps', 'list of instructions', 'numbered', 'paragraph', 'text']] },
      { label: 'Program code in a programming language', all: [['program', 'python', 'high-level', 'high level', 'java', 'c++', 'source code', 'actual code', 'real code', 'computer code', 'in code', 'as code', 'coding', 'coded']] },
    ],
    model: 'An algorithm can be written in pseudocode. It can also be given as a written description, with numbered steps in plain English, or as program code in a language such as Python.' },

  { id: 'ex-1.1.8-a', code: '1.1.8', command: 'Describe', marks: 3,
    prompt: 'A sorted list holds 1000 surnames. Describe how a binary search looks for one surname in the list.',
    points: [
      { label: 'It compares the target with the middle item', all: [['middle', 'midpoint', 'mid-point', 'mid point', 'centre', 'center', 'median', 'halfway']] },
      { label: 'It decides whether the target comes before or after that item', all: [['before or after', 'comes before', 'comes after', 'come before', 'come after', 'is before', 'is after', 'goes before', 'goes after', 'before the middle', 'after the middle', 'before it', 'after it', 'smaller', 'bigger', 'larger', 'greater', 'less than', 'lower', 'higher', 'earlier', 'later', 'alphabet', 'left half', 'left side', 'to the left', 'right half', 'right side', 'to the right', 'which half', 'which side']] },
      { label: 'It discards the half that cannot contain the target', all: [['half', 'halves', 'halv', 'side'], ['discard', 'ignor', 'throw', 'thrown', 'remov', 'eliminat', 'reject', 'cut', 'rule', 'delet', 'get rid', 'gets rid', 'forget', 'only search', 'only look', 'only check']] },
      { label: 'It repeats on the remaining half until the item is found or nothing is left', all: [['repeat', 'again', 'keep', 'until', 'continu', 'carr', 'same thing', 'same process', 'over and over'], ['half', 'halv', 'middle', 'midpoint', 'centre', 'center', 'remaining', 'other part', 'what is left', 'whats left', 'what s left', 'new list', 'smaller list']] },
    ],
    model: 'The search compares the target surname with the middle item. If they do not match, it checks whether the target comes before or after the middle item in the alphabet. It then discards the half that cannot contain the target. This is repeated on the remaining half until the surname is found or there is nothing left to check.' },

  { id: 'ex-1.1.8-b', code: '1.1.8', command: 'Compare', marks: 3,
    prompt: 'Compare a bubble sort with a merge sort for putting a very large list in order.',
    points: [
      { label: 'Merge sort is faster than bubble sort on a large list', all: [[
        ...say(['merge sort', 'merge', 'a merge sort', 'merge sorts'], ['is', 'are', 'will be', 'would be', "is a lot", 'is usually', 'is generally'], ['faster', 'much faster', 'far faster', 'quicker', 'much quicker', 'more efficient', 'much more efficient', 'better', 'much better', 'fast', 'quick', 'efficient', 'very fast', 'very efficient']),
        ...say(['bubble sort', 'bubble', 'bubble sorts'], ['is', 'are', 'will be', 'would be', 'is a lot', 'is usually', 'is generally'], ['slower', 'much slower', 'far slower', 'slow', 'very slow', 'too slow', 'really slow', 'less efficient', 'much less efficient', 'inefficient', 'very inefficient']),
        ...say(['bubble sort', 'bubble'], ['takes', 'would take', 'will take', 'needs', 'makes', 'does', 'has'], ['longer', 'much longer', 'a long time', 'a very long time', 'ages', 'more time', 'too long', 'many passes', 'lots of passes', 'more passes', 'many comparisons', 'more comparisons', 'far more comparisons', 'many more comparisons', 'lots of comparisons']),
        ...say(['merge sort', 'merge'], ['takes', 'would take', 'will take', 'needs', 'makes', 'does'], ['less time', 'far fewer comparisons', 'fewer comparisons', 'less comparisons']),
        ...say(['faster', 'quicker', 'more efficient', 'better'], ['than'], ['bubble', 'a bubble', 'the bubble']),
        ...say(['slower', 'less efficient', 'longer'], ['than'], ['merge', 'a merge', 'the merge']),
      ]] },
      { label: 'Bubble sort swaps neighbouring items over many passes', all: [['adjacent', 'neighbour', 'neighbor', 'next to each', 'next to it', 'in pairs', 'pairs of', 'each pair', 'side by side', 'swap', 'passes', 'one pass']] },
      { label: 'Merge sort splits the list into small parts and joins them in order', all: [['split', 'divid', 'halves', 'halv', 'half', 'break', 'broken', 'sublist', 'sub-list', 'smaller list', 'smaller part', 'smaller piece', 'recurs']] },
      { label: 'Merge sort needs more memory than bubble sort', all: [[
        ...say(['merge sort', 'merge', 'but', 'but it', 'it', 'it also', 'merge sort also', 'though it'], ['needs', 'uses', 'takes', 'requires', 'takes up', 'use', 'need'], ['more', 'extra', 'additional', 'a lot of', 'lots of', 'a lot more'], ['memory', 'space', 'storage', 'ram']),
        ...say(['bubble sort', 'bubble'], ['needs', 'uses', 'takes', 'requires', 'takes up'], ['less', 'little', 'very little', 'almost no extra', 'no extra', 'hardly any'], ['memory', 'space', 'storage', 'ram']),
        'sorts in place', 'extra memory', 'extra space', 'extra storage',
      ]] },
    ],
    model: 'A bubble sort compares and swaps adjacent items over many passes. A merge sort splits the list into smaller lists and then joins them back together in order. On a very large list, merge sort is much faster because it makes far fewer comparisons. However, merge sort needs extra memory for the separate parts, while bubble sort sorts in place.' },

  { id: 'ex-1.1.5-a', code: '1.1.5', command: 'Explain', marks: 3,
    prompt: 'Explain how a trace table helps a programmer to find a logic error.',
    points: [
      { label: 'It records the values of the variables', all: [['variable'], ['record', 'value', 'show', 'write', 'writing', 'written', 'track', 'list', 'note', 'chang', 'store', 'what is in']] },
      { label: 'It does this for each step, line or pass of the loop', all: [['each line', 'every line', 'line by line', 'each step', 'every step', 'step by step', 'step-by-step', 'at each', 'at every', 'each pass', 'every pass', 'each loop', 'each time', 'every time', 'iteration', 'a new row', 'each row', 'after each', 'after every', 'each stage', 'each instruction', 'one line at a time']] },
      { label: 'The values can be compared with what was expected', all: [['expect', 'should be', 'should have', 'should hold', 'should happen', 'should do', 'should output', 'should give', 'should produce', 'should contain', 'intended', 'supposed', 'compar', 'meant to', 'wanted']] },
      { label: 'It shows where the values first go wrong', all: [['where', 'which line', 'which step', 'exact', 'pinpoint', 'point at', 'the point', 'the line', 'the step'], ['wrong', 'mistake', 'incorrect', 'differ', 'bug', 'fault', 'problem', 'error']] },
    ],
    model: 'A trace table records the value of each variable after every step of the program. The programmer can compare these values with the ones they expected. The first row that is different shows exactly where the program goes wrong, so they know which line to correct.' },

  { id: 'ex-1.2.2-a', code: '1.2.2', command: 'Give', marks: 2,
    prompt: 'A large program is decomposed before it is written. Give two benefits of doing this.',
    points: [
      { label: 'Each smaller part is easier to understand and solve', all: [['understand', 'solve', 'solving', 'manageable', 'easier to manage', 'less complex', 'less complicated', 'simpler', 'easier to follow', 'easier to code', 'easier to write', 'easier to program', 'easier to work on', 'focus', 'overwhelm', 'one at a time', 'smaller problems']] },
      { label: 'Different people can work on different parts', all: [['team', 'share', 'sharing', 'different people', 'different programmers', 'different person', 'more people', 'divide the work', 'split the work', 'split between', 'at the same time', 'several people', 'several programmers', 'other programmers', 'multiple people', 'multiple programmers', 'someone else', 'each person', 'each programmer', 'group']] },
      { label: 'Each part can be tested and debugged on its own', all: [['test', 'debug', 'find errors', 'find bugs', 'finding errors', 'fix', 'find mistakes', 'spot errors', 'find the error']] },
      { label: 'Parts can be reused in other places', all: [['reus', 're-us', 're us', 'used again', 'use again', 'use them again', 'use it again', 'other programs', 'another program', 'other projects']] },
    ],
    model: 'Each part is smaller, so it is simpler to understand and solve. Different programmers in a team can work on different parts at the same time. Each part can also be tested on its own, and some parts can be reused in other programs.' },

  { id: 'ex-1.2.3-a', code: '1.2.3', command: 'Explain', marks: 2,
    prompt: 'A metro map shows the stations and the order they come in. The real distances and bends in the track are not drawn. Explain why the map is an abstraction.',
    points: [
      { label: 'Detail that is not needed has been left out', all: [['remov', 'leav', 'left out', 'ignor', 'hid', 'omit', 'takes out', 'taken out', 'taken away', 'exclud', 'get rid', 'gets rid', 'got rid', 'strip', 'not includ', "doesn't includ", "doesn't show", "don't show", 'miss'], ['detail', 'unnecess', 'irrelevant', 'not need', "don't need", "doesn't need", "isn't need", "aren't need", 'information', 'unimportant', 'not important', 'not relevant', 'distance', 'bends', 'useless', "doesn't matter", "don't matter", 'things']] },
      { label: 'It keeps only what is important for the purpose', all: [['keep', 'only', 'focus', 'just', 'still show', 'kept'], ['relevant', 'important', 'need', 'essential', 'useful', 'matter', 'necessary', 'key ']] },
      { label: 'This makes it simpler for passengers to plan a journey', all: [['simpl', 'easier', 'easy', 'clear', 'quick'], ['plan', 'journey', 'read', 'route', 'travel', 'understand', 'to use', 'passenger', 'follow', 'navigat', 'way', 'people']] },
    ],
    model: 'The map leaves out details that passengers do not need, such as how far apart the stations are. It keeps only the important information, which is the stations and how they connect. This makes the map simpler to read, so it is easier to plan a journey.' },

  // ---------- Topic 2 · Programming ----------
  { id: 'ex-2.1.2-a', code: '2.1.2', command: 'Give', marks: 3,
    prompt: 'Give three things a programmer can do to make code easier for other people to read.',
    points: [
      { label: 'Add comments', all: [['comment', 'annotat']] },
      { label: 'Use meaningful names for variables and subprograms', all: [['name', 'naming', 'identifier'], ['meaningful', 'descriptive', 'sensibl', 'clear', 'good', 'proper', 'suitable', 'appropriate', 'useful', 'relevant', 'explain', 'describ', 'mean', 'make sense', 'makes sense', 'understandable', 'say what', 'tell you', 'obvious']] },
      { label: 'Use indentation', all: [['indent']] },
      { label: 'Use blank lines or white space', all: [['white space', 'whitespace', 'white-space', 'blank line', 'spacing', 'spaces', 'empty line', 'gaps', 'line break', 'space out', 'leave space', 'leave a line']] },
      { label: 'Split the code into subprograms', all: [['subprogram', 'sub-program', 'function', 'procedure', 'subroutine', 'modul', 'smaller parts', 'sections']] },
    ],
    model: 'The programmer can add comments that explain the purpose of the code. They can use meaningful names for variables, such as totalPrice. They can indent the code inside loops and IF statements, leave blank lines between sections, and split long code into subprograms.' },

  { id: 'ex-2.1.3-a', code: '2.1.3', command: 'Explain', marks: 2,
    prompt: 'Explain why a logic error is often harder to find than a syntax error.',
    points: [
      { label: 'With a logic error the program still runs and gives no warning', all: [['still run', 'still work', 'still execut', 'runs but', 'run but', 'runs without', 'run without', 'runs normally', 'runs fine', 'runs ok', 'will run', 'can run', 'program runs', 'code runs', 'it runs', 'continues to run', 'program works', 'no error message', 'no message', 'no warning', 'without crash', "doesn't crash", "won't crash", 'without an error', "doesn't give an error", "won't give an error", "doesn't show an error", "won't show an error", "isn't reported", 'not reported', "doesn't tell", "won't tell", "doesn't stop", "won't stop", 'without stopping', 'not detected', "isn't detected", "can't detect"]] },
      { label: 'A syntax error is reported by the translator, often with a line number', all: [['line number', 'which line', 'gives an error', 'gives you an error', 'shows an error', 'shows you an error', 'get an error', 'produces an error', 'an error message will', 'highlight', 'underlin', 'flagged', 'is reported', 'are reported', 'reports', 'tells you', 'points out', 'pointed out', 'is detected', 'are detected', 'detects', 'picked up by', 'found by', 'spotted by', 'compiler', 'interpreter', 'translator', "won't run", 'will not start', "can't run", 'stops the program', 'prevents the program']] },
      { label: 'A logic error is only noticed when the output is checked', all: [['output', 'result', 'answer', 'outcome'], ['check', 'compar', 'test', 'expect', 'wrong', 'incorrect', 'unexpected', 'not what', 'not right']] },
    ],
    model: 'When there is a logic error, the program still runs, so the programmer is not warned about it. They only notice it if they check the output and see that it is wrong. A syntax error is found by the translator, which stops and usually reports the line number.' },

  { id: 'ex-2.1.4-a', code: '2.1.4', command: 'Explain', marks: 2,
    prompt: 'A program accepts whole numbers from 1 to 100. Explain why it should be tested with boundary data as well as normal data.',
    points: [
      { label: 'Boundary data tests the values at the limits of the range', all: [['limit', 'edge', 'ends of', 'end of', 'either end', 'both ends', 'extreme', 'highest', 'lowest', 'maximum', 'minimum', 'smallest', 'largest', 'biggest']] },
      { label: 'Mistakes are common there, such as using < in place of <=', all: [['mistake', 'error', 'bug', 'wrong', 'fault', 'problem', 'fail', 'mix up', 'confus', 'incorrect'], ['comparison', 'operator', 'condition', 'less than', 'greater than', 'sign', 'symbol', 'often', 'common', 'likely', 'usually', 'easy to', 'off by one', 'off-by-one', 'where']] },
      { label: 'It checks that values on the limit are accepted and values just outside are rejected', all: [['accepted', 'allow', 'valid', 'let in', 'lets in', 'let through', 'work', 'includ'], ['reject', 'outside', 'refus', 'invalid', 'not accept', "doesn't accept", "aren't accept", "isn't accept", 'not allow', "doesn't allow", "aren't allow", "isn't allow", 'block', '101']] },
    ],
    model: 'Boundary data tests the limits of the range. Mistakes are common there, for example when a programmer uses the wrong comparison operator. The tests check that 1 and 100 are accepted and that 0 and 101 are rejected, which normal data such as 50 would not show.' },

  { id: 'ex-2.3.5-a', code: '2.3.5', command: 'Explain', marks: 3,
    prompt: 'Explain why programmers are advised to use local variables rather than global variables where possible.',
    points: [
      { label: 'A local variable can only be used inside its own subprogram', all: [['only', 'inside', 'within', 'limited', 'restricted', 'belong', 'outside'], ['subprogram', 'sub-program', 'function', 'procedure', 'subroutine', 'module', 'block', 'scope', 'where it', 'where they']] },
      { label: 'Other parts of the program cannot change it by accident', all: [['accident', 'mistake', 'unexpected', 'unintent', 'by other', 'elsewhere', 'another part', 'other part', 'other function', 'other subprogram', 'other procedure', 'another function', 'another subprogram', 'other code', 'anywhere', 'rest of', 'whole program', 'side effect', 'side-effect'], ['chang', 'alter', 'modif', 'affect', 'overwrit', 'edit', 'interfer', 'side effect', 'side-effect', 'corrupt', 'mess']] },
      { label: 'Its memory is freed when the subprogram ends', all: [['memory', 'ram'], ['free', 'releas', 'less', 'sav', 'delet', 'remov', 'clear', 'destroy', 'wast', 'only', 'efficien', 'global variables use more', 'global variables take more', 'global variables take up more', 'global variables need more', 'globals use more', 'globals take more', 'global ones use more', 'not take up', "doesn't take up"]] },
      { label: 'Names cannot clash, and the subprogram is easier to test or reuse', all: [['same name', 'same variable name', 'clash', 'conflict', 'reus', 're-us', 'used again', 'other programs', 'another program', 'self-contained', 'debug', 'to test', 'tested', 'trace', 'find errors', 'find bugs', 'find mistakes', 'maintain']] },
    ],
    model: 'A local variable can only be used inside the subprogram that created it. This means other parts of the program cannot change it by accident. The memory it uses is freed when the subprogram ends. The same name can also be used in another subprogram without a clash, so each subprogram is easier to test and reuse.' },

  { id: 'ex-2.4.2-a', code: '2.4.2', command: 'Describe', marks: 2,
    prompt: 'A website asks each new member to choose a username. Describe two validation checks it could carry out on the username.',
    points: [
      { label: 'Presence check: something has been typed in', all: [['presence', 'blank', 'empty', 'left out', 'something has been', 'something is', 'something was', 'nothing', 'typed something', 'entered something', 'typed anything', 'entered anything', 'filled in', 'null']] },
      { label: 'Length check: it has an acceptable number of characters', all: [['length', 'too short', 'too long', 'number of char', 'number of letters', 'how many char', 'how many letters', 'at least', 'minimum', 'maximum', 'long enough', 'characters long', 'letters long', 'no more than', 'more than', 'less than', 'fewer than', 'how long']] },
      { label: 'Format or character check: only allowed characters are used', all: [['format', 'pattern', 'symbol', 'special char', 'only letters', 'only contains', 'letters and numbers', 'letters or numbers', 'no spaces', 'contain spaces', 'any spaces', 'have spaces', 'type check', 'allowed char', 'illegal char', 'invalid char', 'certain char', 'punctuation', 'swear', 'rude']] },
      { label: 'Look-up check: the name is not already taken', all: [['already', 'taken', 'unique', 'exists', 'look-up', 'lookup', 'look up', 'someone else', 'somebody else', 'another user', 'same as', 'duplicate', 'in use']] },
    ],
    model: 'A presence check makes sure the box is not blank. A length check makes sure there are between 5 and 15 characters. The site could also use a format check so that only letters and numbers are allowed, and look up the name to see if it is already taken.' },

  { id: 'ex-2.6.1-a', code: '2.6.1', command: 'Explain', marks: 3,
    prompt: 'A shop program works out sales tax in eight different places. Explain how using a function for this would improve the program.',
    points: [
      { label: 'The code is written once, so there is less repetition', all: [['once', 'one time', 'repeat', 'repetit', 'duplicat', 'rewrit', 'copy', 'copies', 'copied', 'again and again', 'over and over', 'same code', 'shorter', 'fewer lines', 'less lines', 'less code', 'smaller']] },
      { label: 'A change only has to be made in one place', all: [['change', 'changing', 'update', 'updating', 'edit', 'fix', 'alter', 'correct', 'modif', 'maintain', 'maintenance'], ['one place', 'once', 'single place', 'only', 'one change', 'all eight', 'everywhere', 'every place', 'in the function', 'one spot', 'easier', 'easy', 'one time', 'each place', 'every time', 'just']] },
      { label: 'The function is called whenever it is needed', all: [['call', 'reus', 're-us', 're us', 'use it', 'used again', 'use again', 'used whenever', 'used anywhere', 'used many', 'used multiple', 'used every', 'its name']] },
      { label: 'The program is easier to test, debug and read', all: [['test', 'debug', 'errors', 'bugs', 'mistakes', 'read', 'understand'], ['easier', 'once', 'separate', 'on its own', 'simpl', 'less', 'fewer', 'quick', 'easy', 'clearer']] },
    ],
    model: 'The tax calculation is written once instead of being repeated eight times. The program can call the function wherever the tax is needed. If the tax rate changes, the programmer only has to update it in one place. The function can be tested on its own, so there are likely to be fewer mistakes.' },

  // ---------- Topic 3 · Data ----------
  { id: 'ex-3.1.5-a', code: '3.1.5', command: 'Explain', marks: 2,
    prompt: 'Explain why programmers often write binary values in hexadecimal.',
    points: [
      { label: 'Hexadecimal is shorter, with fewer digits', all: [['shorter', 'fewer digit', 'fewer char', 'fewer number', 'fewer symbol', 'less digit', 'less number', 'less char', 'compact', 'condens', 'not as long', "isn't as long", 'less long', 'two digits', '2 digits', 'less writing', 'less to write', 'quicker to write', 'quicker to type', 'faster to write', 'faster to type']] },
      { label: 'It is easier for people to read and remember, so there are fewer mistakes', all: [['easier to read', 'easier to remember', 'easier to understand', 'easier to work', 'easier to type', 'easier to write', 'easier for', 'easy to read', 'easy to remember', 'simpler to read', 'more readable', 'remember', 'mistake', 'fewer error', 'less error', 'less likely', 'confus', 'typo']] },
      { label: 'It converts easily because one hex digit is exactly four bits', all: [['four bits', '4 bits', 'nibble', '4-bit', 'four-bit', '4 binary', 'four binary', 'groups of 4', 'groups of four', 'easy to convert', 'easily convert', 'converts easily', 'easier to convert', 'convert easily', 'converted easily', 'quick to convert', 'simple to convert']] },
    ],
    model: 'Hexadecimal is much shorter than binary because one hex digit stands for four bits. This makes values easier to read and remember, so programmers make fewer mistakes when they copy them. It is also quick to convert between the two.' },

  { id: 'ex-3.1.4-a', code: '3.1.4', command: 'Explain', marks: 2,
    prompt: 'Two unsigned 8-bit numbers are added and the true total is 300. The answer must be stored in 8 bits. Explain what happens.',
    points: [
      { label: 'Overflow occurs', all: [['overflow', 'over flow', 'over-flow']] },
      { label: '300 is bigger than 255, the largest value 8 bits can hold', all: [['255', 'largest', 'biggest', 'maximum', 'max', 'highest', 'too big', 'too large', 'too high', 'not enough', "isn't enough", 'nine', '9 bits', '9 bit', '9-bit', '9th', 'more bits', 'extra bit', "can't fit", "doesn't fit", "won't fit", 'not fit', "can't hold", "can't be stored", "can't store", "can't be held", 'out of range']] },
      { label: 'The extra bit is lost, so the stored answer is wrong', all: [['lost', 'lose', 'losing', 'dropped', 'discard', 'wrong', 'incorrect', '44', 'wrap', 'cut off', 'inaccurate', 'not stored', "isn't stored", 'ignored', 'thrown away', 'not correct', 'not be correct', 'removed']] },
    ],
    model: 'An overflow error happens. The largest value that fits in 8 unsigned bits is 255, so 300 needs a ninth bit. That extra bit is lost, so the stored answer is wrong: it would be 44.' },

  { id: 'ex-3.2.3-a', code: '3.2.3', command: 'Describe', marks: 3,
    prompt: 'Describe how sound picked up by a microphone is turned into binary.',
    points: [
      { label: 'The height (amplitude) of the wave is measured, or sampled', all: [['amplitude', 'height', 'sampl', 'measur']] },
      { label: 'This is done at regular time intervals', all: [['regular', 'interval', 'every second', 'per second', 'times a second', 'each second', 'a second', 'fixed time', 'equal time', 'frequency', 'sample rate', 'sampling rate', 'set time', 'evenly', 'every few', 'fraction of a second', 'milliseconds']] },
      { label: 'Each sample is stored as a number made of bits', all: [['as a number', 'as number', 'a binary number', 'binary number', 'into a number', 'into number', 'given a number', 'gives a number', 'bits', '0s and 1s', '1s and 0s', 'ones and zero', 'zeros and one', 'zeroes and one', '0 and 1', '1 and 0', '0 s and 1 s', '1 s and 0 s', 'binary value', 'binary code', 'binary pattern', 'rounded', 'nearest level', 'nearest value']] },
      { label: 'An analogue signal is converted to digital', all: [['analogue', 'analog', 'adc', 'digital', 'digitis', 'digitiz', 'continuous']] },
    ],
    model: 'The microphone produces an analogue signal. An analogue-to-digital converter measures the amplitude of the wave at regular intervals, many thousands of times per second. Each sample is rounded to the nearest level and stored as a number with a fixed quantity of bits.' },

  { id: 'ex-3.3.2-a', code: '3.3.2', command: 'Explain', marks: 3,
    prompt: 'A photographer puts photos on her website using lossy compression. She keeps the originals in a lossless format. Explain her choices.',
    points: [
      { label: 'Lossy compression gives much smaller files', all: [['smaller', 'less space', 'less storage', 'small file', 'less memory', 'reduces the', 'reduce the', 'reduced', 'not as big', 'not as large', 'tiny', 'takes up less', 'take up less']] },
      { label: 'Smaller files load faster and use less bandwidth', all: [['load', 'download', 'bandwidth', 'faster', 'quicker', 'quickly', 'less data', 'transmit', 'send', 'speed']] },
      { label: 'The loss of quality is hard to notice on a screen', all: [['notice', 'noticing', 'barely', 'hardly', "can't see", "don't see", "won't see", "can't tell", 'not visible', "isn't visible", 'human eye', 'good enough', "doesn't matter", 'still look']] },
      { label: 'Lossless keeps every detail, so the original can be restored exactly', all: [['no data', 'nothing is', 'nothing gets', 'no quality', 'no detail', 'no information', 'no loss', 'all the data', 'all the detail', 'all of the data', 'all the information', 'all the original', 'exact', 'full quality', 'without losing', 'without any loss', 'best quality', 'high quality', 'highest quality', 'original quality', 'good quality', 'perfect', 'every detail', 'every pixel', 'not lose', "doesn't lose", "don't lose", "won't lose", 'never lose', 'keeps the quality', 'keep the quality']] },
      { label: 'She may need full quality later, such as for editing or printing', all: [['edit', 'print', 'later', 'future', 'master', 'backup', 'back up', 'sell', 'enlarg', 'zoom', 'poster', 'customers']] },
    ],
    model: 'Lossy compression makes the files much smaller, so the pages load faster for visitors. Some detail is removed, but people will hardly notice this on a screen. Lossless compression keeps all the data, so no quality is lost. She needs this for the originals because she may want to edit or print them later.' },

  { id: 'ex-3.3.3-a', code: '3.3.3', command: 'Explain', marks: 2,
    prompt: 'Explain why run-length encoding shrinks a simple logo well but does not work well on a photograph.',
    points: [
      { label: 'The logo has long runs of pixels with the same colour', all: [['same colour', 'same pixel', 'same value', 'same shade', 'repeated', 'repeating', 'lots of repeat', 'many repeat', 'repeats a lot', 'long runs', 'long run', 'runs of', 'identical', 'block of', 'blocks of', 'area of', 'areas of', 'large area', 'big area', 'few colours', 'only a few', 'solid colour', 'plain']] },
      { label: 'Each run is stored as one value and a count', all: [['count', 'how many', 'number of times', 'number of pixels', 'just once', 'only once', 'stored once', 'length of', 'pair', 'one value', 'how long']] },
      { label: 'In a photo the colours keep changing, so there are few runs to shorten', all: [['different colour', 'different shade', 'different pixel', 'different value', 'pixels are different', 'pixel is different', 'chang', 'vary', 'varie', 'variation', 'many colours', 'lots of colours', 'more colours', 'millions of', 'shades', 'few repeat', 'not repeat', "don't repeat", 'no repeat', 'fewer repeat', 'less repeat', 'short runs', 'few runs', 'no runs', 'bigger', 'larger', 'rarely', 'complex', 'more detail']] },
    ],
    model: 'A simple logo has large areas where the pixels are the same colour. Run-length encoding stores each run as one colour and a count of how many pixels it covers, which takes little space. In a photograph the colour keeps changing from pixel to pixel, so the runs are very short and little or no space is saved.' },

  { id: 'ex-3.4.1-a', code: '3.4.1', command: 'Explain', marks: 2,
    prompt: 'A clinic encrypts patient files before it emails them to a hospital. Explain why.',
    points: [
      { label: 'Anyone who intercepts the files cannot read them', all: [["can't read", "can't be read", 'not be able to read', "won't be able to read", "wouldn't be able to read", "couldn't read", "couldn't be read", 'not readable', "isn't readable", 'unreadable', 'unable to read', 'no one else can read', 'nobody else can read', 'scrambl', 'cipher', "can't understand", "can't be understood", 'not be able to understand', "won't be able to understand", "won't understand", "wouldn't understand", 'unable to understand', 'not understand', 'meaningless', 'gibberish', 'nonsense', 'jumbled', 'makes no sense', "won't make sense", "wouldn't make sense", "doesn't make sense"]] },
      { label: 'Only someone with the key can decrypt them', all: [['key', 'decrypt', 'decipher', 'decod', 'unlock', 'unscrambl']] },
      { label: 'The files hold private data that must stay confidential', all: [['private', 'privacy', 'confidential', 'sensitive', 'personal', 'secret', 'law', 'legal', 'data protection', 'gdpr']] },
    ],
    model: 'Medical records are personal and must be kept confidential. If someone intercepts the email, the files are scrambled, so they cannot be read. Only the hospital has the key that is needed to decrypt them.' },

  // ---------- Topic 4 · Computers ----------
  { id: 'ex-4.2.2-a', code: '4.2.2', command: 'Explain', marks: 3,
    prompt: 'A laptop has a small amount of RAM. It becomes slow when many programs are open. Explain why.',
    points: [
      { label: 'Open programs are held in RAM, and it fills up', all: [['ram', 'memory'], ['full', 'fill', 'run out', 'runs out', 'running out', 'ran out', 'not enough', "isn't enough", "doesn't have enough", 'no space', 'no room', 'not much space', 'used up', 'uses up', 'use up', "can't fit", "don't fit", "won't fit", 'no more', 'held in', 'loaded into', 'stored in', 'kept in', 'takes up', 'take up']] },
      { label: 'Virtual memory is used, which is part of secondary storage', all: [['virtual', 'swap file', 'page file', 'swap space', 'paging']] },
      { label: 'Data has to be moved between RAM and secondary storage', all: [['swap', 'moved', 'moving', 'moves', 'move', 'transfer', 'copied', 'copying', 'back and forth', 'paging', 'pages']] },
      { label: 'Secondary storage is slower to access than RAM', all: [['storage', 'disk', 'drive', 'ssd', 'hdd', 'virtual', 'secondary'], ['slower', 'disk is slow', 'disc is slow', 'drive is slow', 'storage is slow', 'memory is slow', 'ssd is slow', 'hdd is slow', 'disks are slow', 'drives are slow', 'which is slow', 'this is slow', 'that is slow', 'takes longer', 'take longer', 'not as fast', "isn't as fast", "aren't as fast", 'less fast', 'longer to', 'more time']] },
    ],
    model: 'Every open program has to be loaded into RAM, so a small RAM soon becomes full. The operating system then uses virtual memory, which is space on the disk. Data has to be swapped between RAM and the disk. The disk is much slower than RAM, so the programs have to wait.' },

  { id: 'ex-4.2.3-a', code: '4.2.3', command: 'Describe', marks: 4,
    prompt: 'Describe what happens in the fetch stage of the fetch–decode–execute cycle. Name the registers and buses that are used.',
    points: [
      { label: 'The program counter holds the address of the next instruction', all: [['program counter', 'pc'], ['address', 'next', 'location', 'where']] },
      { label: 'The address is copied to the MAR and sent along the address bus', all: [['mar', 'memory address reg', 'address bus']] },
      { label: 'The instruction is read from main memory', all: [['main memory', 'ram', 'from memory', 'in memory', 'from the memory', 'to memory', 'control bus', 'read signal']] },
      { label: 'The instruction returns along the data bus to the MDR', all: [['mdr', 'memory data reg', 'data bus', 'mbr', 'memory buffer']] },
      { label: 'The program counter is increased by one', all: [['increment', 'increase', 'add 1', 'adds 1', 'add one', 'adds one', 'added to the', 'plus 1', 'plus one', '+1', '+ 1', 'goes up', 'go up', 'moves on', 'updated', 'points to the next', 'point to the next']] },
    ],
    model: 'The program counter holds the address of the next instruction. This address is copied into the memory address register and sent along the address bus. The instruction is read from main memory and travels along the data bus to the memory data register. The program counter is then incremented so that it is ready for the next fetch.' },

  { id: 'ex-4.2.4-a', code: '4.2.4', command: 'Explain', marks: 2,
    prompt: 'Explain how a larger cache can improve the performance of a CPU.',
    points: [
      { label: 'Cache holds instructions and data that are used often', all: [['frequent', 'often', 'recent', 'regularly', 'used a lot', 'uses a lot', 'needs a lot', 'commonly', 'most used', 'repeatedly', 'used again', 'needed again', 'needs again', 'soon']] },
      { label: 'Cache is faster to access than RAM because it is close to the CPU', all: [['faster', 'quicker', 'closer', 'close to', 'near', 'next to', 'on the cpu', 'inside the', 'high-speed', 'high speed', 'very fast', 'is fast', 'quickly'], ['ram', 'main memory', 'memory', 'access', 'closer', 'close to', 'near', 'next to', 'on the cpu', 'inside the', 'built into', 'to read', 'to reach', 'to get']] },
      { label: 'The CPU spends less time fetching from RAM', all: [['ram', 'main memory', 'memory'], ['less', 'fewer', 'not have to', "doesn't have to", "won't have to", 'without', 'instead of', 'rather than', 'reduc', 'avoid', 'wait', "doesn't need to", 'no need', 'not need']] },
    ],
    model: 'Cache stores the instructions and data that the CPU uses most often. It is closer to the CPU and much faster than RAM. With a larger cache, more of what the CPU needs is already there, so it spends less time waiting for data from main memory.' },

  { id: 'ex-4.2.7-a', code: '4.2.7', command: 'Give', marks: 2,
    prompt: 'A microwave oven is controlled by an embedded system. Give two ways this computer differs from a laptop.',
    points: [
      { label: 'It does one dedicated job, not many', all: [['one task', 'single task', 'one job', 'single job', 'one purpose', 'single purpose', 'one specific', 'dedicated', 'specific', 'one function', 'single function', 'one thing', 'speciali', 'only cook', 'only heat', 'only does', 'only do', 'certain task', 'particular', 'limited function', 'few tasks', 'general purpose', 'general-purpose']] },
      { label: 'It is built into a larger device', all: [['built into', 'built in', 'built-in', 'part of a larger', 'part of a bigger', 'part of the microwave', 'part of the oven', 'part of another', 'part of a machine', 'part of the machine', 'part of a device', 'part of the device', 'part of an appliance', 'part of the appliance', 'part of something', 'inside a larger', 'inside a bigger', 'inside a device', 'inside a machine', 'inside an appliance', 'inside the microwave', 'inside the oven', 'inside the device', 'inside the machine', 'inside the appliance', 'inside something', 'inside it', 'inside another', 'larger device', 'bigger device', 'larger machine', 'bigger machine', 'larger system', 'bigger system']] },
      { label: 'It has less memory, processing power or energy use', all: [['less memory', 'less ram', 'little memory', 'not much memory', 'small amount of', 'limited memory', 'less storage', 'less processing', 'less power', 'low power', 'less energy', 'less electricity', 'slower processor', 'simpler processor', 'smaller processor', 'less powerful', 'not as powerful', "isn't as powerful", 'microcontroller', 'fewer resources', 'limited resources', 'cheaper']] },
      { label: 'Its program is fixed, usually in ROM, and users do not install software', all: [['rom', 'firmware', "can't be changed", "can't change", "can't install", "can't add", "can't download", "don't install", "doesn't let you install", 'not install', 'fixed program', 'program is fixed', 'pre-installed', 'preinstalled', 'no operating system', "doesn't have an operating"]] },
      { label: 'It has a very simple user interface', all: [['few buttons', 'only buttons', 'just buttons', 'buttons', 'keypad', 'simple interface', 'simpler interface', 'simple user interface', 'simpler user interface', 'no keyboard', "doesn't have a keyboard", 'no mouse', 'few controls', 'simple display', 'small display', 'small screen', 'no screen', 'dial']] },
    ],
    model: 'The embedded system does one dedicated job, while a laptop can run many different programs. It is built into a larger device. It needs less memory and a less powerful processor. Its program is fixed in ROM, so the owner cannot install new software, and it has a simple interface with a few buttons.' },

  { id: 'ex-4.4.1-a', code: '4.4.1', command: 'Describe', marks: 3,
    prompt: 'Describe three jobs that are carried out by an operating system.',
    points: [
      { label: 'It manages files and folders', all: [['file', 'folder', 'director'], osAction] },
      { label: 'It shares out memory between programs', all: [['memory', 'ram'], osAction] },
      { label: 'It schedules processes on the CPU', all: [[
        ...say(['manages', 'manage', 'managing', 'controls', 'control', 'schedules', 'schedule', 'scheduling', 'runs', 'run', 'handles', 'the', 'which', 'between', 'running', 'all the', 'multiple', 'several', 'different', 'many'], ['processes']),
        'process manag', 'process schedul', 'each process is', 'each process gets', 'each process a', 'which process',
        'cpu time', 'processor time', 'time on the cpu', 'time on the processor', 'share the cpu', 'shares the cpu', 'sharing the cpu', 'use of the cpu', 'use the cpu', 'uses the cpu', 'turn on the cpu',
        'schedul', 'multitask', 'multi-task', 'multi task', 'running program', 'running app', 'several programs', 'multiple programs', 'more than one program', 'different programs',
      ], osAction] },
      { label: 'It controls hardware and peripherals through drivers', all: [['driver', 'hardware', 'peripheral', 'printer', 'device', 'keyboard', 'external'], osAction] },
      { label: 'It provides a user interface', all: [['interface', 'gui', 'desktop', 'icons', 'menus'], osAction] },
      { label: 'It manages user accounts and security', all: [['password', 'log in', 'login', 'log on', 'account', 'security', 'permission', 'access right', 'who can'], osAction] },
    ],
    model: 'The operating system manages files, so users can save, move and delete them. It shares out memory and CPU time between the programs that are running. It controls hardware such as printers by using device drivers. It also provides the user interface and lets people log in to their own accounts.' },

  { id: 'ex-4.5.2-a', code: '4.5.2', command: 'Explain', marks: 3,
    prompt: 'A company is ready to sell its finished game. Explain why it would use a compiler and not an interpreter.',
    points: [
      { label: 'The compiled game runs faster because it is already translated', all: [['faster', 'quicker', 'slow', 'speed', 'quickly', 'translated once', 'translates once', 'already translated', 'already been translated', 'translated beforehand', 'translated before', 'translated in advance', 'less lag']] },
      { label: 'Customers do not see the source code, so it is harder to copy', all: [['source', 'code'], ['hid', 'not see', "can't see", "don't see", "won't see", "can't be seen", "isn't seen", 'not visible', 'secret', 'copy', 'copied', 'copying', 'steal', 'stolen', 'protect', 'private', 'not given', "isn't given", 'without giving', 'without shar', 'not share', "can't read", "can't be read", 'theft', "isn't shared", 'secure']] },
      { label: 'It produces an executable file of machine code', all: [['executable', 'exe file', 'an exe', 'the exe', 'machine code', 'object code', 'standalone', 'stand-alone', 'stand alone', 'binary']] },
      { label: 'Customers do not need a translator to run it', all: [["don't need", "doesn't need", "won't need", 'without needing', 'no need', 'without install', "don't have to", "doesn't have to", "won't have to", 'without having', 'without a translator', 'without the translator', 'without any']] },
    ],
    model: 'A compiler translates the whole program once into an executable file of machine code. The game runs faster because no translation is needed while it is being played. Customers do not need a translator on their own computers. They also do not get the source code, so it is harder for other companies to copy the game.' },

  // ---------- Topic 5 · Communication and the internet ----------
  { id: 'ex-5.1.3-a', code: '5.1.3', command: 'Explain', marks: 2,
    prompt: 'A school library changes its network from cables to Wi-Fi. Explain one benefit and one drawback of this change.',
    points: [
      { label: 'Benefit: users can move around, and devices are easier to connect', all: [['move', 'moving', 'mobil', 'anywhere', 'portable', 'any seat', 'any table', 'sit where', 'wherever', 'walk around', 'no wires', 'no cables', 'without cable', 'without wire', 'without needing', "don't need cable", "don't need wire", 'fewer cables', 'less cables', 'fewer wires', 'less wires', 'trip', 'tidier', 'neater', 'own device', 'own laptop', 'phones', 'tablets', 'easier to add', 'easier to connect', 'more devices can', 'flexib', 'cheaper to install', 'cheaper to set', 'easier to install']] },
      { label: 'Drawback: it can be slower, less reliable or less secure', all: [['slower', 'slow', 'interfer', 'unstable', 'less stable', 'not as stable', 'less reliable', 'not as reliable', 'unreliable', 'drop', 'weak', 'lose signal', 'lose connection', 'lose the', 'poor signal', 'bad signal', 'signal strength', 'signal can', 'signal may', 'signal might', 'blocked by', 'thick walls', 'limited range', 'out of range', 'intercept', 'hack', 'less secure', 'not as secure', 'eavesdrop', 'lag', 'congest', 'disconnect', 'not as fast']] },
    ],
    model: 'One benefit is that students can use laptops and tablets anywhere in the library, because they do not have to sit near a network socket. One drawback is that Wi-Fi can be slower and less reliable, because walls and other devices interfere with the signal.' },

  { id: 'ex-5.1.6-a', code: '5.1.6', command: 'Describe', marks: 4,
    prompt: 'Describe how a photo is sent across the internet using packet switching.',
    points: [
      { label: 'The photo is split into packets', all: [['split', 'broken', 'break', 'divid', 'cut', 'chunk', 'pieces', 'small parts', 'smaller parts', 'separated']] },
      { label: 'Each packet has a header with addresses and a sequence number', all: [['header', 'address', 'label', 'packet number', 'sequence', 'numbered', 'a number', 'destination ip']] },
      { label: 'Routers forward the packets, which may take different routes', all: [['route', 'routing', 'paths', 'different path', 'different way', 'forwarded', 'hop']] },
      { label: 'The packets are put back in order at the destination', all: [['reassembl', 're-assembl', 'assembled', 'put back', 'back together', 'rebuil', 'reorder', 're-order', 'in order', 'right order', 'correct order', 'original order', 'joined', 'put together', 'reconstruct', 'recombin', 'combined']] },
      { label: 'Missing packets are sent again', all: [['resend', 're-send', 'resent', 're-sent', 'sent again', 'send again', 'missing', 'lost', 'acknowledg', 'retransmi', 'requested again', "don't arrive", "doesn't arrive"]] },
    ],
    model: 'The photo is split into small packets. Each packet is given a header with the destination address and a sequence number. Routers forward the packets, and they may take different routes. When they arrive, the packets are put back in the correct order to rebuild the photo. Any packets that are missing are sent again.' },

  { id: 'ex-5.1.7-a', code: '5.1.7', command: 'Explain', marks: 2,
    prompt: 'Explain why a damaged cable usually causes less trouble in a star network than in a bus network.',
    points: [
      { label: 'In a star, only the device on that cable is cut off', all: [['own cable', 'own connection', 'own wire', 'own link', 'separate cable', 'separate connection', 'separate wire', 'its own', 'their own', 'individual', 'only that', 'only the one', 'only one is', 'only one will', 'only one loses', 'only one goes', 'only one stops', 'only one gets', 'only affects', 'only affect', 'just one is', 'just one will', 'just one loses', 'just that', 'one device', 'one computer', 'others still', 'others will', 'others can', 'others keep', 'others are', 'other computers', 'other devices', 'rest still', 'rest can', 'rest will']] },
      { label: 'Each cable in a star runs to a central switch', all: [['switch', 'hub', 'central device', 'central point', 'central computer', 'central server']] },
      { label: 'In a bus, all devices share one main cable, so a break affects them all', all: [['share', 'sharing', 'single cable', 'single wire', 'backbone', 'main cable', 'main wire', 'one cable', 'one long', 'same cable', 'same wire', 'one main', 'central cable', 'one wire'], ['all', 'whole', 'every', 'entire', 'nobody', 'no one', 'stop', 'goes down', 'none']] },
    ],
    model: 'In a star network, each device has its own cable to a central switch. If one cable is damaged, only that device loses its connection. In a bus network, all the devices share one main cable, so a break in it can stop the whole network from working.' },

  { id: 'ex-5.2.1-a', code: '5.2.1', command: 'Explain', marks: 2,
    prompt: 'Explain how a firewall helps to protect a school network.',
    points: [
      { label: 'It monitors data coming into and leaving the network', all: [['monitor', 'filter', 'check', 'inspect', 'scan', 'examin', 'control', 'looks at', 'watch', 'analys'], ['traffic', 'packet', 'data', 'incoming', 'outgoing', 'in and out', 'connection', 'comes in', 'coming in', 'come in', 'going out', 'enter', 'everything that']] },
      { label: 'It compares the traffic with a set of rules', all: [['rule', 'criteria', 'whitelist', 'blacklist', 'allowed list', 'policy', 'policies', 'settings']] },
      { label: 'It blocks traffic that is not allowed', all: [['block', 'stop', 'prevent', 'reject', 'deny', 'denie', 'refus', 'keep out', 'keeps out', "doesn't let", "won't let", 'not let'], ['unauthor', 'hacker', 'malware', 'attack', 'suspicious', 'unwanted', 'harmful', 'malicious', 'not allowed', 'unsafe', 'dangerous', 'traffic', 'packet', 'outside', 'intruder', 'bad', 'virus', 'connection', 'break the', 'websites']] },
    ],
    model: 'A firewall monitors the traffic that enters and leaves the network. It compares each packet with a set of rules. Anything that breaks the rules, such as an unauthorised connection from outside, is blocked before it can reach the computers.' },

  { id: 'ex-5.2.3-a', code: '5.2.3', command: 'Give', marks: 3,
    prompt: 'Give three signs that an email may be a phishing attack.',
    points: [
      { label: 'The sender or their address looks wrong', all: [['sender', 'email address', 'e-mail address', 'address is', 'address looks', 'address does', 'address has', 'address that', 'strange address', 'odd address', 'weird address', 'fake address', 'wrong address', 'unusual address', 'from someone', "don't know the", "don't know who", "you don't know", "don't recogni", 'unknown', 'who sent', 'who it is from', 'domain']] },
      { label: 'It is urgent or threatening', all: [['urgen', 'threat', 'hurry', 'quickly', 'immediately', 'pressur', 'panic', 'scare', 'scary', 'deadline', 'within 24', 'will be closed', 'will be suspended', 'will be locked', 'act now', 'act fast', 'straight away', 'right away', 'rush']] },
      { label: 'It has spelling or grammar mistakes', all: [['spelling', 'grammar', 'typo', 'misspel', 'mis-spel', 'spelt', 'spelled', 'mistakes', 'bad english', 'poor english', 'badly written', 'poorly written']] },
      { label: 'It has a suspicious link or attachment', all: [['link', 'url', 'attachment', 'attached', 'button', 'click', 'download']] },
      { label: 'It asks for passwords, bank details or other personal data', all: [['password', 'personal', 'bank', 'pin', 'credit card', 'card number', 'card details', 'login', 'log in', 'your details', 'credential', 'money', 'private information']] },
      { label: 'It uses a general greeting and not your name', all: [['dear customer', 'dear user', 'dear sir', 'generic', 'greeting', 'not your name', "doesn't use your name", "doesn't say your name", "doesn't know your name", "doesn't have your name", 'not use your name', 'your real name', 'by name', 'impersonal']] },
    ],
    model: "The sender's address may not match the company it claims to be. The message may be urgent, for example saying that your account will be closed today. It may contain spelling mistakes, a suspicious link, or a request for your password. It may also begin with a general greeting such as Dear Customer." },

  { id: 'ex-5.3.1-a', code: '5.3.1', command: 'Describe', marks: 3,
    prompt: 'A user types a web address into a browser. Describe what happens before the page appears.',
    points: [
      { label: 'The domain name is sent to a DNS server', all: [['dns', 'domain name s', 'name server']] },
      { label: 'The matching IP address is returned', all: [['ip', 'internet protocol address', 'numerical address', 'numeric address']] },
      { label: 'The browser sends a request to the web server', all: [['request', 'asks the web server', 'asks the server', 'contacts the', 'connects to', 'http']] },
      { label: 'The web server sends back the page', all: [['html', 'files', 'page back', 'website back', 'site back', 'it back', 'sends back', 'sent back', 'sends the page', 'sends the web', 'sends the site', 'sends the website', 'returns the page', 'returns the web', 'returns the site', 'responds with', 'page is sent', 'page is returned', 'server responds', 'server replies']] },
      { label: 'The browser turns the code into the page on screen', all: [['render', 'displays', 'display it', 'display the', 'draws', 'shows the', 'shows it', 'show the', 'interpret', 'reads the html', 'puts the page together', 'builds the page']] },
    ],
    model: "The browser asks a DNS server to look up the domain name, and the DNS server returns the matching IP address. The browser then sends an HTTP or HTTPS request to the web server at that IP address. The server sends back the HTML and other files, and the browser displays the page." },

  // ---------- Topic 6 · The bigger picture ----------
  { id: 'ex-6.1.1-a', code: '6.1.1', command: 'Give', marks: 2,
    prompt: 'Millions of old phones are thrown away each year. Give two ways this harms the environment.',
    points: [
      { label: 'Toxic substances can leak into soil and water', all: [['toxic', 'toxin', 'poison', 'chemical', 'mercury', 'hazard', 'harmful sub', 'harmful mat', 'cadmium', 'pollut', 'batter', 'lithium', 'leak', 'acid', 'contaminat', 'into the soil', 'into the ground', 'into the water', 'into rivers']] },
      { label: 'Useful metals are wasted, so more must be mined', all: [['mining', 'mined', 'mines', 'raw material', 'rare', 'precious', 'valuable', 'resources', 'gold', 'copper', 'cobalt', 'finite', 'more materials', 'new materials', 'materials are wasted', 'waste of material', 'metals are wasted', 'waste of metal', "aren't recycled", 'not recycled', "can't be reused"]] },
      { label: 'The waste fills landfill sites', all: [['landfill', 'land fill', 'takes up land', 'takes up space', 'take up space', 'take up land', 'dumps', 'dumped', 'space', 'decompos', 'biodegrad', 'break down', 'rot']] },
      { label: 'Burning the waste gives off harmful fumes', all: [['burn', 'incinerat', 'fumes', 'smoke', 'gases']] },
    ],
    model: 'Phones contain toxic chemicals that can leak into the soil and rivers. The metals inside them are wasted, so more raw materials have to be mined to make new phones. The waste also fills up landfill sites, and burning it releases harmful fumes.' },

  { id: 'ex-6.1.1-b', code: '6.1.1', command: 'Explain', marks: 3,
    prompt: 'Explain three ways a company could reduce the environmental impact of its data centre.',
    points: [
      { label: 'Use renewable or other low-carbon energy', all: [['renewable', 'solar', 'wind', 'hydro', 'green energy', 'green electric', 'green power', 'clean energy', 'geothermal', 'nuclear']] },
      { label: 'Use natural or more efficient cooling, such as cold outside air', all: [['cold', 'cool', 'outside air', 'sea water', 'seawater', 'under water', 'underwater'], ['cold', 'cooler', 'outside', 'natural', 'free cooling', 'fresh air', 'air cool', 'air-cool', 'water', 'sea', 'efficient', 'less', 'reduc', 'climate', 'country', 'countries', 'place', 'location', 'region', 'area', 'north', 'arctic', 'iceland', 'underground', 'liquid', 'instead of', 'without', 'lower', 'cut', 'save', 'saving']] },
      { label: 'Switch off idle servers or share fewer machines', all: [['switch off', 'turn off', 'turned off', 'switched off', 'turning off', 'switching off', 'turn servers off', 'switch servers off', 'turn them off', 'switch them off', 'idle', 'unused', 'sleep', 'not in use', 'not being used', "aren't being used", "aren't used", "isn't being used", 'virtual', 'fewer servers', 'less servers', 'standby', 'shut down', 'power down']] },
      { label: 'Keep equipment longer, and repair or recycle it', all: [['recycl', 'repair', 'longer', 'reuse old', 'reuse the equipment', 'reuse equipment', 'reuse parts', 'refurb', 'donat', 'keep using', 'upgrad']] },
      { label: 'Reuse the waste heat, for example to warm buildings', all: [['heat'], ['home', 'house', 'building', 'reus', 'nearby', 'warm', 'swimming', 'office', 'captur']] },
      { label: 'Buy energy-efficient equipment', all: [['efficient server', 'efficient equipment', 'efficient hardware', 'efficient computer', 'efficient machine', 'efficient processor', 'efficient component', 'energy-efficient', 'energy efficient', 'low-power', 'low power', 'use less power', 'uses less power', 'use less energy', 'uses less energy', 'use less electric', 'uses less electric', 'energy-saving', 'energy saving'], ['server', 'equipment', 'hardware', 'computer', 'machine', 'processor', 'component', 'device', 'chip', 'cpu', 'light', 'bulb', 'buy', 'replac', 'newer', 'modern', 'upgrad', 'ones', 'models', 'parts', 'technology', 'drives', 'storage', 'fans']] },
    ],
    model: 'It could run on renewable energy such as wind power, which gives off less carbon dioxide. It could be built in a cold place, so less electricity is needed for cooling. It could switch off idle servers and buy energy-efficient ones. It could also repair and recycle equipment, and use the waste heat to warm nearby homes.' },

  { id: 'ex-6.1.2-a', code: '6.1.2', command: 'Explain', marks: 4,
    prompt: 'A bus company stops selling tickets on its buses. Tickets can now be bought only in an app, which also records where each passenger goes. Explain the ethical issues this raises.',
    points: [
      { label: 'People without a smartphone or internet access are excluded', all: [['smartphone', 'smart phone', 'no phone', "don't have a phone", "doesn't have a phone", "don't have phone", 'no internet', 'without a phone', 'without phones', 'without internet', "don't have internet", 'not everyone', 'not everybody', "don't own", "doesn't own", 'battery', 'no signal', 'exclu', 'left out']] },
      { label: 'Some older or disabled people may find the app hard to use', all: [['old', 'elder', 'disab', 'blind', 'vision', 'visual', 'eyesight', 'accessib', 'digital skills', 'not good with', 'not confident', 'screen reader', 'struggle', 'hard to use', 'difficult to use', "don't know how"]] },
      { label: 'People on low incomes may not be able to afford it', all: [['afford', 'poor', 'low income', 'low-income', 'expensive', 'cost of a phone', 'cost of a smartphone', 'cost of the phone', 'cost of data', 'cost of buying', 'cost too much', 'costs too much', 'cost a lot', 'costs a lot', 'phones cost', 'smartphones cost', 'data costs', 'less money', 'digital divide']] },
      { label: 'The app tracks people, which affects their privacy', all: [['track', 'privacy', 'private', 'location', 'personal data', 'personal information', 'spy', 'spied', 'surveill', 'being watched', 'follow']] },
      { label: 'Passengers should give consent and know how the data is used', all: [['consent', 'permission', 'agree', 'who can see', 'who sees', 'who has access', 'shared with', 'share it', 'share the data', 'share their', 'sold', 'sell it to', 'sell their', 'sell the data', 'sell this', 'used for', 'third part', 'advert', 'told', 'aware']] },
      { label: 'The data must be kept secure so that it is not stolen', all: [['hack', 'stolen', 'steal', 'secure', 'security', 'leak', 'breach', 'protect']] },
    ],
    model: 'Not everyone has a smartphone, so some people are excluded from using the bus. Older or disabled passengers may struggle with the app, and people on low incomes may not be able to afford a suitable phone. The app also tracks where people travel, which affects their privacy. Passengers should give consent and be told how the data is used. The company must keep the data secure so that it is not stolen.' },

  { id: 'ex-6.1.3-a', code: '6.1.3', command: 'Explain', marks: 2,
    prompt: 'A company finds a photo online and uses it in an advert without asking anyone. Explain why this may break the law.',
    points: [
      { label: 'The photo is protected by copyright', all: [['copyright', 'copy right', 'copywrit', 'intellectual property']] },
      { label: 'The rights belong to the person who made it', all: [['owner', 'owned', 'owns', 'creator', 'created', 'photographer', 'belong', 'artist', 'took it', 'took the', 'who made', 'someone else s', 'not theirs', 'not their']] },
      { label: 'Permission or a licence is needed to use it', all: [['permission', 'licen', 'consent', 'pay for', 'paid for', 'pay the', 'paid the', 'authoris', 'authoriz']] },
    ],
    model: "The photo is protected by copyright, which belongs to the photographer who took it. The company needs permission or a licence before it can use the photo. Being able to download it does not make it free to use." },

  { id: 'ex-6.1.3-b', code: '6.1.3', command: 'State', marks: 1,
    prompt: 'State what a patent is used to protect.',
    points: [
      { label: 'A new invention, or how it works', all: [['invent', 'new idea', 'new product', 'new process', 'new technology', 'new design', 'new machine', 'new device', 'how it works', 'how something works', 'how a product works', 'unique idea', 'unique product']] },
    ],
    model: 'A patent protects a new invention, so other people cannot make or sell it without permission.' },

  { id: 'ex-6.1.4-a', code: '6.1.4', command: 'Explain', marks: 3,
    prompt: 'A bank uses artificial intelligence to choose who gets a loan. Explain why some of its choices could be unfair.',
    points: [
      { label: 'The system learns from past data', all: [['train', 'learn', 'past data', 'old data', 'historical', 'history', 'previous', 'past decision', 'past loan', 'past customer', 'past choice', 'data it was given', 'data it is given', 'data it has been given']] },
      { label: 'That data may be biased or leave some groups out', all: [['bias', 'prejud', 'discriminat', 'racis', 'sexis', 'not represent', "doesn't represent", 'unrepresent', 'under-represent', 'underrepresent', 'certain groups', 'some groups', 'one group', 'stereotyp', 'unbalanced', 'not enough data', 'not enough examples', 'few examples', 'women', 'minorit', 'gender', 'race', 'ethnic']] },
      { label: 'It may be impossible to see how a decision was reached', all: [['explain how', 'explain the', 'explain its', 'explain a', 'explain it', 'explained', 'explanation', 'black box', 'know why', 'told why', 'say why', 'see why', 'understand why', 'why it decided', 'why it chose', 'why it made', 'why it said', 'why it rejected', 'why it refused', 'why they were', 'why the decision', 'why a decision', 'why the ai', 'why the system', 'why the loan', 'transparen', 'reason for', 'reasons for', 'reason why', 'reason behind', 'reasoning', 'no reason', 'give a reason', 'gives a reason', 'give reasons', 'told the reason', 'know the reason', 'see the reason', 'how a decision', 'how it decid', 'how it made', 'how it works', 'how the decision']] },
      { label: "There may be no human check, and a person's situation may be ignored", all: [['human', 'staff', 'a real person', 'an actual person', 'person to check', 'person check', 'person looks', 'person review', 'checked by a person', 'reviewed by a person', 'oversight', 'appeal', 'circumstance', 'situation', 'context', 'emotion', 'empath', 'manager']] },
      { label: 'It is unclear who is responsible for a mistake', all: [['responsib', 'blame', 'accountab']] },
    ],
    model: "The system is trained on past loan decisions. If that data is biased against certain groups, the system will repeat the bias. It can be hard to see how a decision was reached, so a customer may not be told the reason. If no human checks the result, a person's special circumstances may be ignored, and it is not clear who is responsible for a mistake." },
].map(expand);
