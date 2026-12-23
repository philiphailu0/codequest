// Auto-graded coding challenges, easiest first: 8 Starter, 10 Core, 6 Stretch.
// Schema: WRITING_GUIDE.md. Checked by tests/challenges.test.js and tools/check-content.mjs.
// Every test compares the exact printed output, so each brief says precisely what to print.

const PY_READ_LIST = `count = int(input())
numbers = []
for i in range(count):
    numbers.append(int(input()))
`;
const PSEUDO_READ_LIST = `RECEIVE count FROM (INTEGER) KEYBOARD
SET numbers TO []
REPEAT count TIMES
    RECEIVE value FROM (INTEGER) KEYBOARD
    SET numbers TO numbers & value
END REPEAT
`;
const PY_GRID = `grid = [[4, 7, 1],
        [3, 9, 5],
        [8, 2, 6],
        [0, 10, 12]]
row = int(input())
column = int(input())
`;
const PSEUDO_GRID = `SET grid TO [[4, 7, 1], [3, 9, 5], [8, 2, 6], [0, 10, 12]]
RECEIVE row FROM (INTEGER) KEYBOARD
RECEIVE column FROM (INTEGER) KEYBOARD
`;

export const challenges = [
  // ---------- Starter ----------
  {
    id: 'greeting', title: 'Say hello', tier: 'Starter', codes: ['2.4.1', '2.3.3'],
    brief: 'Read a name. Print Hello, then a space, the name and an exclamation mark. For the name Ada, print: Hello, Ada!',
    hint: 'Join three pieces of text: "Hello, ", the name and "!". Python joins text with +, pseudocode with &.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'name = input()\n# print the greeting\n',
      pseudocode: 'RECEIVE name FROM (STRING) KEYBOARD\n# display the greeting\n',
    },
    tests: [
      { name: 'Ada', inputs: ['Ada'], expect: 'Hello, Ada!' },
      { name: 'Philip', inputs: ['Philip'], expect: 'Hello, Philip!' },
      { name: 'one letter', inputs: ['J'], expect: 'Hello, J!', hidden: true },
      { name: 'name with a space', inputs: ['Mary Ann'], expect: 'Hello, Mary Ann!', hidden: true },
    ],
    solution: {
      python: 'name = input()\nprint("Hello, " + name + "!")\n',
      pseudocode: 'RECEIVE name FROM (STRING) KEYBOARD\nSEND "Hello, " & name & "!" TO DISPLAY\n',
    },
  },
  {
    id: 'rectangle', title: 'Measure a rectangle', tier: 'Starter', codes: ['2.5.1', '2.4.1'],
    brief: 'Read the width and then the height of a rectangle, both whole numbers. Print the area on one line and the perimeter on the next line. Print only the two numbers.',
    hint: 'Area is width × height. The perimeter is the distance all the way round: two widths and two heights.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'width = int(input())\nheight = int(input())\n# print the area, then the perimeter\n',
      pseudocode: 'RECEIVE width FROM (INTEGER) KEYBOARD\nRECEIVE height FROM (INTEGER) KEYBOARD\n# display the area, then the perimeter\n',
    },
    tests: [
      { name: '5 by 3', inputs: ['5', '3'], expect: '15\n16' },
      { name: 'a square, 4 by 4', inputs: ['4', '4'], expect: '16\n16' },
      { name: '1 by 1', inputs: ['1', '1'], expect: '1\n4', hidden: true },
      { name: 'large sides', inputs: ['120', '75'], expect: '9000\n390', hidden: true },
    ],
    solution: {
      python: 'width = int(input())\nheight = int(input())\nprint(width * height)\nprint(2 * (width + height))\n',
      pseudocode: 'RECEIVE width FROM (INTEGER) KEYBOARD\nRECEIVE height FROM (INTEGER) KEYBOARD\nSEND width * height TO DISPLAY\nSEND 2 * (width + height) TO DISPLAY\n',
    },
  },
  {
    id: 'minutes-to-hours', title: 'Minutes to hours', tier: 'Starter', codes: ['2.5.1'],
    brief: 'Read a number of minutes (0 or more). Print the number of whole hours on one line and the minutes left over on the next line. For 135, print 2 and then 15.',
    hint: 'Integer division tells you how many whole 60s fit. The remainder is what is left. Python: // and %. Pseudocode: DIV and MOD.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'minutes = int(input())\n# print the whole hours, then the minutes left over\n',
      pseudocode: 'RECEIVE minutes FROM (INTEGER) KEYBOARD\n# display the whole hours, then the minutes left over\n',
    },
    tests: [
      { name: '135 minutes', inputs: ['135'], expect: '2\n15' },
      { name: 'exactly one hour', inputs: ['60'], expect: '1\n0' },
      { name: 'just under an hour', inputs: ['59'], expect: '0\n59', hidden: true },
      { name: 'no minutes', inputs: ['0'], expect: '0\n0', hidden: true },
      { name: 'a full day and a bit', inputs: ['1445'], expect: '24\n5', hidden: true },
    ],
    solution: {
      python: 'minutes = int(input())\nprint(minutes // 60)\nprint(minutes % 60)\n',
      pseudocode: 'RECEIVE minutes FROM (INTEGER) KEYBOARD\nSEND minutes DIV 60 TO DISPLAY\nSEND minutes MOD 60 TO DISPLAY\n',
    },
  },
  {
    id: 'even-or-odd', title: 'Even or odd?', tier: 'Starter', codes: ['2.2.2', '2.5.1', '2.5.2'],
    brief: 'Read a whole number (0 or more). Print Even if it divides exactly by 2. Otherwise print Odd.',
    hint: 'Look at the remainder after dividing by 2. What is it for every even number?',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'number = int(input())\n# decide: Even or Odd?\n',
      pseudocode: 'RECEIVE number FROM (INTEGER) KEYBOARD\n# decide: Even or Odd?\n',
    },
    tests: [
      { name: 'number 18', inputs: ['18'], expect: 'Even' },
      { name: 'number 7', inputs: ['7'], expect: 'Odd' },
      { name: 'zero', inputs: ['0'], expect: 'Even', hidden: true },
      { name: 'one', inputs: ['1'], expect: 'Odd', hidden: true },
      { name: 'a large number', inputs: ['1000001'], expect: 'Odd', hidden: true },
    ],
    solution: {
      python: 'number = int(input())\nif number % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")\n',
      pseudocode: 'RECEIVE number FROM (INTEGER) KEYBOARD\nIF number MOD 2 = 0 THEN\n    SEND "Even" TO DISPLAY\nELSE\n    SEND "Odd" TO DISPLAY\nEND IF\n',
    },
  },
  {
    id: 'ticket-price', title: 'Ticket price', tier: 'Starter', codes: ['2.2.2', '2.5.2'],
    brief: 'A cinema charges by age. Under 5: 0. From 5 to 15: 6. From 16 upwards: 10. Read an age and print only the price, as a number.',
    hint: 'Test the youngest group first. If that is false, make a second decision inside the ELSE part (Python can use elif).',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'age = int(input())\n# choose the price and print it\n',
      pseudocode: 'RECEIVE age FROM (INTEGER) KEYBOARD\n# choose the price and display it\n',
    },
    tests: [
      { name: 'age 10', inputs: ['10'], expect: '6' },
      { name: 'age 30', inputs: ['30'], expect: '10' },
      { name: 'age 4', inputs: ['4'], expect: '0' },
      { name: 'age 5', inputs: ['5'], expect: '6', hidden: true },
      { name: 'age 15', inputs: ['15'], expect: '6', hidden: true },
      { name: 'age 16', inputs: ['16'], expect: '10', hidden: true },
    ],
    solution: {
      python: 'age = int(input())\nif age < 5:\n    print(0)\nelif age <= 15:\n    print(6)\nelse:\n    print(10)\n',
      pseudocode: 'RECEIVE age FROM (INTEGER) KEYBOARD\nIF age < 5 THEN\n    SEND 0 TO DISPLAY\nELSE\n    IF age <= 15 THEN\n        SEND 6 TO DISPLAY\n    ELSE\n        SEND 10 TO DISPLAY\n    END IF\nEND IF\n',
    },
  },
  {
    id: 'countdown', title: 'Countdown', tier: 'Starter', codes: ['2.2.2'],
    brief: 'Read a whole number n (1 or more). Count down from n to 1, printing one number per line. Then print Lift off! on the last line.',
    hint: 'A loop can go backwards. Python: a third value of -1 in range(). Pseudocode: STEP -1. "Lift off!" comes after the loop, not inside it.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'n = int(input())\n# count down, then print Lift off!\n',
      pseudocode: 'RECEIVE n FROM (INTEGER) KEYBOARD\n# count down, then display Lift off!\n',
    },
    tests: [
      { name: 'n = 3', inputs: ['3'], expect: '3\n2\n1\nLift off!' },
      { name: 'n = 5', inputs: ['5'], expect: '5\n4\n3\n2\n1\nLift off!' },
      { name: 'n = 1', inputs: ['1'], expect: '1\nLift off!', hidden: true },
      { name: 'n = 10', inputs: ['10'], expect: '10\n9\n8\n7\n6\n5\n4\n3\n2\n1\nLift off!', hidden: true },
    ],
    solution: {
      python: 'n = int(input())\nfor number in range(n, 0, -1):\n    print(number)\nprint("Lift off!")\n',
      pseudocode: 'RECEIVE n FROM (INTEGER) KEYBOARD\nFOR number FROM n TO 1 STEP -1 DO\n    SEND number TO DISPLAY\nEND FOR\nSEND "Lift off!" TO DISPLAY\n',
    },
  },
  {
    id: 'sum-to-n', title: 'Sum to n', tier: 'Starter', codes: ['2.2.2', '2.3.4'],
    brief: 'Read a whole number n (1 or more). Add up 1 + 2 + 3 and so on, up to and including n. Print only the total.',
    hint: 'Start a total at 0 before the loop. Add one number each time round. Check that n itself is included.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'n = int(input())\n# add up the numbers from 1 to n\n',
      pseudocode: 'RECEIVE n FROM (INTEGER) KEYBOARD\n# add up the numbers from 1 to n\n',
    },
    tests: [
      { name: 'n = 5', inputs: ['5'], expect: '15' },
      { name: 'n = 2', inputs: ['2'], expect: '3' },
      { name: 'n = 1', inputs: ['1'], expect: '1', hidden: true },
      { name: 'n = 100', inputs: ['100'], expect: '5050', hidden: true },
    ],
    solution: {
      python: 'n = int(input())\ntotal = 0\nfor number in range(1, n + 1):\n    total = total + number\nprint(total)\n',
      pseudocode: 'RECEIVE n FROM (INTEGER) KEYBOARD\nSET total TO 0\nFOR number FROM 1 TO n DO\n    SET total TO total + number\nEND FOR\nSEND total TO DISPLAY\n',
    },
  },
  {
    id: 'cube-function', title: 'Your first function', tier: 'Starter', codes: ['2.6.1', '2.6.3'],
    brief: 'Finish the function cube so that it returns side × side × side. The last two lines already read a number, call your function and print the result, so leave them as they are.',
    hint: 'A function hands its answer back with return. Do not use print inside cube.',
    languages: ['python'],
    starter: { python: 'def cube(side):\n    # work out the answer and return it\n    pass\n\nnumber = int(input())\nprint(cube(number))\n' },
    tests: [
      { name: 'side 3', inputs: ['3'], expect: '27' },
      { name: 'side 10', inputs: ['10'], expect: '1000' },
      { name: 'side 0', inputs: ['0'], expect: '0', hidden: true },
      { name: 'side 1', inputs: ['1'], expect: '1', hidden: true },
      { name: 'negative number', inputs: ['-2'], expect: '-8', hidden: true },
    ],
    solution: { python: 'def cube(side):\n    return side * side * side\n\nnumber = int(input())\nprint(cube(number))\n' },
  },

  // ---------- Core ----------
  {
    id: 'word-ends', title: 'First and last letters', tier: 'Core', codes: ['2.3.3'],
    brief: 'Read a word (at least one letter). Print three lines: the length of the word, its first letter, then its last letter.',
    hint: 'Positions start at 0, so the last letter is at position length − 1. Python: len(word). Pseudocode: LENGTH(word).',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'word = input()\n# print the length, the first letter and the last letter\n',
      pseudocode: 'RECEIVE word FROM (STRING) KEYBOARD\n# display the length, the first letter and the last letter\n',
    },
    tests: [
      { name: 'router', inputs: ['router'], expect: '6\nr\nr' },
      { name: 'binary', inputs: ['binary'], expect: '6\nb\ny' },
      { name: 'one letter', inputs: ['x'], expect: '1\nx\nx', hidden: true },
      { name: 'two letters', inputs: ['OK'], expect: '2\nO\nK', hidden: true },
    ],
    solution: {
      python: 'word = input()\nprint(len(word))\nprint(word[0])\nprint(word[len(word) - 1])\n',
      pseudocode: 'RECEIVE word FROM (STRING) KEYBOARD\nSEND LENGTH(word) TO DISPLAY\nSEND word[0] TO DISPLAY\nSEND word[LENGTH(word) - 1] TO DISPLAY\n',
    },
  },
  {
    id: 'mark-validator', title: 'Keep asking', tier: 'Core', codes: ['2.4.2', '2.5.3', '2.2.2'],
    brief: 'Read a mark. A valid mark is from 0 to 100, and both 0 and 100 are allowed. Each time the mark is not valid, print Invalid and read another one. When a valid mark arrives, print Accepted and stop.',
    hint: 'Use a loop that runs while the mark is too low OR too high. Read the next mark inside the loop.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'mark = int(input())\n# repeat until the mark is valid\n',
      pseudocode: 'RECEIVE mark FROM (INTEGER) KEYBOARD\n# repeat until the mark is valid\n',
    },
    tests: [
      { name: 'one bad mark first', inputs: ['120', '76'], expect: 'Invalid\nAccepted' },
      { name: 'valid straight away', inputs: ['50'], expect: 'Accepted' },
      { name: 'both limits crossed', inputs: ['-1', '101', '100'], expect: 'Invalid\nInvalid\nAccepted', hidden: true },
      { name: 'lowest valid mark', inputs: ['0'], expect: 'Accepted', hidden: true },
      { name: 'many bad marks', inputs: ['-5', '-4', '300', '101', '1'], expect: 'Invalid\nInvalid\nInvalid\nInvalid\nAccepted', hidden: true },
    ],
    solution: {
      python: 'mark = int(input())\nwhile mark < 0 or mark > 100:\n    print("Invalid")\n    mark = int(input())\nprint("Accepted")\n',
      pseudocode: 'RECEIVE mark FROM (INTEGER) KEYBOARD\nWHILE mark < 0 OR mark > 100 DO\n    SEND "Invalid" TO DISPLAY\n    RECEIVE mark FROM (INTEGER) KEYBOARD\nEND WHILE\nSEND "Accepted" TO DISPLAY\n',
    },
  },
  {
    id: 'total-until-zero', title: 'Stop at zero', tier: 'Core', codes: ['2.2.2', '2.4.1'],
    brief: 'Read whole numbers one at a time until the number 0 is entered. Print the total of the numbers on one line, then how many numbers came before the 0 on the next line.',
    hint: 'You do not know how many numbers there are, so use a WHILE loop. Keep two variables: a total and a count.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'number = int(input())\n# keep going until number is 0\n',
      pseudocode: 'RECEIVE number FROM (INTEGER) KEYBOARD\n# keep going until number is 0\n',
    },
    tests: [
      { name: '4, 6, 5 then 0', inputs: ['4', '6', '5', '0'], expect: '15\n3' },
      { name: '9 then 0', inputs: ['9', '0'], expect: '9\n1' },
      { name: '0 straight away', inputs: ['0'], expect: '0\n0', hidden: true },
      { name: 'negative numbers', inputs: ['10', '-3', '-7', '0'], expect: '0\n3', hidden: true },
    ],
    solution: {
      python: 'number = int(input())\ntotal = 0\ncount = 0\nwhile number != 0:\n    total = total + number\n    count = count + 1\n    number = int(input())\nprint(total)\nprint(count)\n',
      pseudocode: 'RECEIVE number FROM (INTEGER) KEYBOARD\nSET total TO 0\nSET count TO 0\nWHILE number <> 0 DO\n    SET total TO total + number\n    SET count TO count + 1\n    RECEIVE number FROM (INTEGER) KEYBOARD\nEND WHILE\nSEND total TO DISPLAY\nSEND count TO DISPLAY\n',
    },
  },
  {
    id: 'count-vowels', title: 'Count the vowels', tier: 'Core', codes: ['2.3.3', '2.2.2', '2.5.3'],
    brief: 'Read a line of lower-case text. Count how many of its characters are vowels: a, e, i, o or u. Print only the count.',
    hint: 'Visit every character with a loop. Add 1 to a counter when the character is one of the five vowels.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'text = input()\n# count the vowels\n',
      pseudocode: 'RECEIVE text FROM (STRING) KEYBOARD\n# count the vowels\n',
    },
    tests: [
      { name: 'computer', inputs: ['computer'], expect: '3' },
      { name: 'two words', inputs: ['data types'], expect: '3' },
      { name: 'no vowels', inputs: ['rhythm'], expect: '0', hidden: true },
      { name: 'only vowels', inputs: ['aeiou'], expect: '5', hidden: true },
      { name: 'repeated vowels', inputs: ['queue'], expect: '4', hidden: true },
    ],
    solution: {
      python: 'text = input()\ncount = 0\nfor letter in text:\n    if letter in "aeiou":\n        count = count + 1\nprint(count)\n',
      pseudocode: 'RECEIVE text FROM (STRING) KEYBOARD\nSET count TO 0\nFOR EACH letter FROM text DO\n    IF letter = "a" OR letter = "e" OR letter = "i" OR letter = "o" OR letter = "u" THEN\n        SET count TO count + 1\n    END IF\nEND FOREACH\nSEND count TO DISPLAY\n',
    },
  },
  {
    id: 'highest-lowest', title: 'Highest and lowest', tier: 'Core', codes: ['2.3.2', '2.5.2'],
    brief: 'The first input says how many numbers follow (at least 1). The starter code reads them into an array called numbers. Print the highest number on one line and the lowest on the next line.',
    hint: 'Start both answers with the first item in the array, not with 0. Then compare every item with them.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: `${PY_READ_LIST}# find the highest and the lowest\n`,
      pseudocode: `${PSEUDO_READ_LIST}# find the highest and the lowest\n`,
    },
    tests: [
      { name: 'four numbers', inputs: ['4', '12', '45', '7', '30'], expect: '45\n7' },
      { name: 'one number', inputs: ['1', '8'], expect: '8\n8' },
      { name: 'all negative', inputs: ['3', '-5', '-2', '-9'], expect: '-2\n-9', hidden: true },
      { name: 'highest first', inputs: ['3', '99', '50', '1'], expect: '99\n1', hidden: true },
      { name: 'all the same', inputs: ['3', '4', '4', '4'], expect: '4\n4', hidden: true },
    ],
    solution: {
      python: `${PY_READ_LIST}highest = numbers[0]
lowest = numbers[0]
for number in numbers:
    if number > highest:
        highest = number
    if number < lowest:
        lowest = number
print(highest)
print(lowest)
`,
      pseudocode: `${PSEUDO_READ_LIST}SET highest TO numbers[0]
SET lowest TO numbers[0]
FOR EACH number FROM numbers DO
    IF number > highest THEN
        SET highest TO number
    END IF
    IF number < lowest THEN
        SET lowest TO number
    END IF
END FOREACH
SEND highest TO DISPLAY
SEND lowest TO DISPLAY
`,
    },
  },
  {
    id: 'build-username', title: 'Username maker', tier: 'Core', codes: ['2.3.3'],
    brief: 'Read a first name, a surname (3 letters or more) and a four-digit year. Print a username made of the first 3 letters of the surname, the first letter of the first name and the last 2 digits of the year. Ada, Smith, 2011 gives SmiA11.',
    hint: 'Keep the year as text. Python can slice: text[:3] is the first three characters. In pseudocode, join single characters with &.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'first_name = input()\nsurname = input()\nyear = input()\n# build the username and print it\n',
      pseudocode: 'RECEIVE firstName FROM (STRING) KEYBOARD\nRECEIVE surname FROM (STRING) KEYBOARD\nRECEIVE year FROM (STRING) KEYBOARD\n# build the username and display it\n',
    },
    tests: [
      { name: 'Ada Smith, 2011', inputs: ['Ada', 'Smith', '2011'], expect: 'SmiA11' },
      { name: 'Omar Hassan, 2009', inputs: ['Omar', 'Hassan', '2009'], expect: 'HasO09' },
      { name: 'three-letter surname', inputs: ['Bo', 'Lee', '2010'], expect: 'LeeB10', hidden: true },
      { name: 'year ending in 00', inputs: ['Zoe', 'Okafor', '2000'], expect: 'OkaZ00', hidden: true },
    ],
    solution: {
      python: 'first_name = input()\nsurname = input()\nyear = input()\nprint(surname[:3] + first_name[0] + year[2:])\n',
      pseudocode: 'RECEIVE firstName FROM (STRING) KEYBOARD\nRECEIVE surname FROM (STRING) KEYBOARD\nRECEIVE year FROM (STRING) KEYBOARD\nSEND surname[0] & surname[1] & surname[2] & firstName[0] & year[2] & year[3] TO DISPLAY\n',
    },
  },
  {
    id: 'above-average', title: 'Above average', tier: 'Core', codes: ['2.3.2', '2.5.1', '2.2.2'],
    brief: 'The first input says how many marks follow (at least 1, none negative). The starter code reads them into numbers. Print the average using integer division, so ignore any remainder. On the next line, print how many marks are higher than the average.',
    hint: 'Go through the array twice: once to find the total, and again to count the marks above the average.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: `${PY_READ_LIST}# work out the average, then count the marks above it\n`,
      pseudocode: `${PSEUDO_READ_LIST}# work out the average, then count the marks above it\n`,
    },
    tests: [
      { name: 'four marks', inputs: ['4', '10', '20', '30', '40'], expect: '25\n2' },
      { name: 'average with a remainder', inputs: ['3', '5', '6', '9'], expect: '6\n1' },
      { name: 'all the same', inputs: ['3', '7', '7', '7'], expect: '7\n0', hidden: true },
      { name: 'one mark', inputs: ['1', '64'], expect: '64\n0', hidden: true },
      { name: 'one very low mark', inputs: ['5', '0', '80', '80', '80', '80'], expect: '64\n4', hidden: true },
    ],
    solution: {
      python: `${PY_READ_LIST}total = 0
for number in numbers:
    total = total + number
average = total // count
above = 0
for number in numbers:
    if number > average:
        above = above + 1
print(average)
print(above)
`,
      pseudocode: `${PSEUDO_READ_LIST}SET total TO 0
FOR EACH number FROM numbers DO
    SET total TO total + number
END FOREACH
SET average TO total DIV count
SET above TO 0
FOR EACH number FROM numbers DO
    IF number > average THEN
        SET above TO above + 1
    END IF
END FOREACH
SEND average TO DISPLAY
SEND above TO DISPLAY
`,
    },
  },
  {
    id: 'linear-search', title: 'Linear search', tier: 'Core', codes: ['1.1.8', '2.3.2'],
    brief: 'The starter code reads an array called numbers and then a target. Search from the start. Print the position of the first item equal to the target, counting positions from 0. If the target is not there, print Not found.',
    hint: 'Remember whether you have found it in a variable. Stop at the first match, and only print Not found after every item has been checked.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: `${PY_READ_LIST}target = int(input())\n# search for the target\n`,
      pseudocode: `${PSEUDO_READ_LIST}RECEIVE target FROM (INTEGER) KEYBOARD\n# search for the target\n`,
    },
    tests: [
      { name: 'target in the middle', inputs: ['5', '8', '3', '9', '1', '6', '9'], expect: '2' },
      { name: 'target missing', inputs: ['3', '4', '5', '6', '7'], expect: 'Not found' },
      { name: 'target is first', inputs: ['3', '4', '5', '6', '4'], expect: '0', hidden: true },
      { name: 'target is last', inputs: ['4', '2', '4', '6', '8', '8'], expect: '3', hidden: true },
      { name: 'target appears twice', inputs: ['4', '1', '7', '7', '2', '7'], expect: '1', hidden: true },
    ],
    solution: {
      python: `${PY_READ_LIST}target = int(input())
position = 0
found = False
while position < count and not found:
    if numbers[position] == target:
        found = True
    else:
        position = position + 1
if found:
    print(position)
else:
    print("Not found")
`,
      pseudocode: `${PSEUDO_READ_LIST}RECEIVE target FROM (INTEGER) KEYBOARD
SET position TO 0
SET found TO FALSE
WHILE position < count AND NOT found DO
    IF numbers[position] = target THEN
        SET found TO TRUE
    ELSE
        SET position TO position + 1
    END IF
END WHILE
IF found THEN
    SEND position TO DISPLAY
ELSE
    SEND "Not found" TO DISPLAY
END IF
`,
    },
  },
  {
    id: 'largest-of-three', title: 'Largest of three', tier: 'Core', codes: ['2.6.2', '2.6.3', '2.5.2'],
    brief: 'Write a function called largest that takes three numbers as parameters and returns the biggest one. The lines at the bottom read three numbers and print largest(a, b, c), so leave them as they are.',
    hint: 'Inside the function, start with the first number as the biggest so far. Compare it with the other two, then return it.',
    languages: ['python'],
    starter: { python: '# write the function largest here\n\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(largest(a, b, c))\n' },
    tests: [
      { name: 'biggest in the middle', inputs: ['4', '9', '2'], expect: '9' },
      { name: 'biggest first', inputs: ['12', '5', '7'], expect: '12' },
      { name: 'biggest last', inputs: ['1', '2', '3'], expect: '3', hidden: true },
      { name: 'two equal biggest', inputs: ['6', '1', '6'], expect: '6', hidden: true },
      { name: 'all negative', inputs: ['-8', '-3', '-5'], expect: '-3', hidden: true },
    ],
    solution: { python: 'def largest(first, second, third):\n    biggest = first\n    if second > biggest:\n        biggest = second\n    if third > biggest:\n        biggest = third\n    return biggest\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(largest(a, b, c))\n' },
  },
  {
    id: 'grid-totals', title: 'Row and column totals', tier: 'Core', codes: ['2.3.2'],
    brief: 'The starter code holds a two-dimensional array called grid with 4 rows and 3 columns. Read a row number and a column number, both counted from 0. Print the total of that row on one line, then the total of that column on the next.',
    hint: 'For the row total, keep the row fixed and loop over the 3 columns. For the column total, keep the column fixed and loop over the 4 rows.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: `${PY_GRID}# total the row, then the column\n`,
      pseudocode: `${PSEUDO_GRID}# total the row, then the column\n`,
    },
    tests: [
      { name: 'row 0, column 0', inputs: ['0', '0'], expect: '12\n15' },
      { name: 'row 1, column 2', inputs: ['1', '2'], expect: '17\n24' },
      { name: 'last row and column', inputs: ['3', '2'], expect: '22\n24', hidden: true },
      { name: 'row 2, column 1', inputs: ['2', '1'], expect: '16\n28', hidden: true },
    ],
    solution: {
      python: `${PY_GRID}row_total = 0
for c in range(3):
    row_total = row_total + grid[row][c]
column_total = 0
for r in range(4):
    column_total = column_total + grid[r][column]
print(row_total)
print(column_total)
`,
      pseudocode: `${PSEUDO_GRID}SET rowTotal TO 0
FOR c FROM 0 TO 2 DO
    SET rowTotal TO rowTotal + grid[row, c]
END FOR
SET columnTotal TO 0
FOR r FROM 0 TO 3 DO
    SET columnTotal TO columnTotal + grid[r, column]
END FOR
SEND rowTotal TO DISPLAY
SEND columnTotal TO DISPLAY
`,
    },
  },

  // ---------- Stretch ----------
  {
    id: 'binary-to-denary', title: 'Binary to denary', tier: 'Stretch', codes: ['3.1.3', '2.3.3'],
    brief: 'Read a binary number of 1 to 8 bits as text, such as 1011. Print its denary value. Work it out with a loop; do not use a built-in converter.',
    hint: 'Go through the bits from left to right. Each time, double the total so far and then add the new bit.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'bits = input()\n# work out the denary value\n',
      pseudocode: 'RECEIVE bits FROM (STRING) KEYBOARD\n# work out the denary value\n',
    },
    tests: [
      { name: '1011', inputs: ['1011'], expect: '11' },
      { name: '10000000', inputs: ['10000000'], expect: '128' },
      { name: 'largest 8-bit value', inputs: ['11111111'], expect: '255', hidden: true },
      { name: 'single zero', inputs: ['0'], expect: '0', hidden: true },
      { name: 'leading zeros', inputs: ['00000101'], expect: '5', hidden: true },
    ],
    solution: {
      python: 'bits = input()\ntotal = 0\nfor bit in bits:\n    total = total * 2\n    if bit == "1":\n        total = total + 1\nprint(total)\n',
      pseudocode: 'RECEIVE bits FROM (STRING) KEYBOARD\nSET total TO 0\nFOR EACH bit FROM bits DO\n    SET total TO total * 2\n    IF bit = "1" THEN\n        SET total TO total + 1\n    END IF\nEND FOREACH\nSEND total TO DISPLAY\n',
    },
  },
  {
    id: 'denary-to-binary', title: 'Denary to binary', tier: 'Stretch', codes: ['3.1.3', '2.5.1'],
    brief: 'Read a whole number from 0 to 255. Print it as an 8-bit binary number, including any zeros at the front. For 5, print 00000101. Use a loop, not a built-in converter.',
    hint: 'Repeat 8 times: the remainder after dividing by 2 is the next bit, and it goes on the left of the answer. Then halve the number, ignoring any remainder.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'number = int(input())\n# build the 8 bits as text\n',
      pseudocode: 'RECEIVE number FROM (INTEGER) KEYBOARD\n# build the 8 bits as text\n',
    },
    tests: [
      { name: 'number 5', inputs: ['5'], expect: '00000101' },
      { name: 'number 200', inputs: ['200'], expect: '11001000' },
      { name: 'number 0', inputs: ['0'], expect: '00000000', hidden: true },
      { name: 'number 255', inputs: ['255'], expect: '11111111', hidden: true },
      { name: 'number 128', inputs: ['128'], expect: '10000000', hidden: true },
    ],
    solution: {
      python: 'number = int(input())\nbits = ""\nfor i in range(8):\n    bits = str(number % 2) + bits\n    number = number // 2\nprint(bits)\n',
      pseudocode: 'RECEIVE number FROM (INTEGER) KEYBOARD\nSET bits TO ""\nREPEAT 8 TIMES\n    SET bits TO number MOD 2 & bits\n    SET number TO number DIV 2\nEND REPEAT\nSEND bits TO DISPLAY\n',
    },
  },
  {
    id: 'caesar-shift', title: 'Caesar shift', tier: 'Stretch', codes: ['3.4.2', '2.3.3', '2.5.1'],
    brief: 'Read a message of lower-case letters and spaces, then a shift from 1 to 25. Move each letter that many places along the alphabet, going back to a after z. Leave spaces as they are. Print the encrypted message.',
    hint: 'Find the letter’s position in the alphabet (a is 0), add the shift, then use the remainder after dividing by 26 to wrap round.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'message = input()\nshift = int(input())\nalphabet = "abcdefghijklmnopqrstuvwxyz"\n# encrypt the message\n',
      pseudocode: 'RECEIVE message FROM (STRING) KEYBOARD\nRECEIVE shift FROM (INTEGER) KEYBOARD\nSET alphabet TO "abcdefghijklmnopqrstuvwxyz"\n# encrypt the message\n',
    },
    tests: [
      { name: 'hello, shift 3', inputs: ['hello', '3'], expect: 'khoor' },
      { name: 'wrapping past z', inputs: ['xyz', '2'], expect: 'zab' },
      { name: 'message with a space', inputs: ['meet me', '1'], expect: 'nffu nf', hidden: true },
      { name: 'shift of 25', inputs: ['abc', '25'], expect: 'zab', hidden: true },
      { name: 'shift of 13', inputs: ['data', '13'], expect: 'qngn', hidden: true },
    ],
    solution: {
      python: `message = input()
shift = int(input())
alphabet = "abcdefghijklmnopqrstuvwxyz"
encrypted = ""
for letter in message:
    if letter == " ":
        encrypted = encrypted + " "
    else:
        position = alphabet.index(letter)
        encrypted = encrypted + alphabet[(position + shift) % 26]
print(encrypted)
`,
      pseudocode: `RECEIVE message FROM (STRING) KEYBOARD
RECEIVE shift FROM (INTEGER) KEYBOARD
SET alphabet TO "abcdefghijklmnopqrstuvwxyz"
SET encrypted TO ""
FOR EACH letter FROM message DO
    IF letter = " " THEN
        SET encrypted TO encrypted & " "
    ELSE
        SET position TO 0
        WHILE alphabet[position] <> letter DO
            SET position TO position + 1
        END WHILE
        SET encrypted TO encrypted & alphabet[(position + shift) MOD 26]
    END IF
END FOREACH
SEND encrypted TO DISPLAY
`,
    },
  },
  {
    id: 'bubble-sort', title: 'Bubble sort', tier: 'Stretch', codes: ['1.1.8', '2.3.2'],
    brief: 'The starter code reads an array called numbers. Sort it from smallest to largest with a bubble sort, swapping two neighbours only when the left one is bigger. Print the sorted numbers, one per line, then the number of swaps you made.',
    hint: 'Compare each item with the one after it. Go through the array again and again until a whole pass makes no swaps. Count every swap.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: `${PY_READ_LIST}# bubble sort the array and count the swaps\n`,
      pseudocode: `${PSEUDO_READ_LIST}# bubble sort the array and count the swaps\n`,
    },
    tests: [
      { name: 'four numbers', inputs: ['4', '5', '1', '4', '2'], expect: '1\n2\n4\n5\n4' },
      { name: 'already sorted', inputs: ['3', '1', '2', '3'], expect: '1\n2\n3\n0' },
      { name: 'reverse order', inputs: ['5', '5', '4', '3', '2', '1'], expect: '1\n2\n3\n4\n5\n10', hidden: true },
      { name: 'equal items', inputs: ['4', '2', '1', '2', '1'], expect: '1\n1\n2\n2\n3', hidden: true },
      { name: 'one number', inputs: ['1', '7'], expect: '7\n0', hidden: true },
    ],
    solution: {
      python: `${PY_READ_LIST}swaps = 0
swapped = True
while swapped:
    swapped = False
    for i in range(count - 1):
        if numbers[i] > numbers[i + 1]:
            temp = numbers[i]
            numbers[i] = numbers[i + 1]
            numbers[i + 1] = temp
            swaps = swaps + 1
            swapped = True
for number in numbers:
    print(number)
print(swaps)
`,
      pseudocode: `${PSEUDO_READ_LIST}SET swaps TO 0
REPEAT
    SET swapped TO FALSE
    FOR i FROM 0 TO count - 2 DO
        IF numbers[i] > numbers[i + 1] THEN
            SET temp TO numbers[i]
            SET numbers[i] TO numbers[i + 1]
            SET numbers[i + 1] TO temp
            SET swaps TO swaps + 1
            SET swapped TO TRUE
        END IF
    END FOR
UNTIL NOT swapped
FOR EACH number FROM numbers DO
    SEND number TO DISPLAY
END FOREACH
SEND swaps TO DISPLAY
`,
    },
  },
  {
    id: 'binary-search', title: 'Binary search', tier: 'Stretch', codes: ['1.1.8', '1.1.7', '2.3.2'],
    brief: 'The starter code reads a sorted array called numbers, then a target. Do a binary search. Start with low = 0 and high = the last position; the middle is (low + high) divided by 2, ignoring any remainder. Print each middle item you check, one per line. Then print Found or Not found.',
    hint: 'If the middle item is too small, move low to middle + 1. If it is too big, move high to middle − 1. Stop when you find the target or when low passes high.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: `${PY_READ_LIST}target = int(input())\n# binary search, printing each middle item you check\n`,
      pseudocode: `${PSEUDO_READ_LIST}RECEIVE target FROM (INTEGER) KEYBOARD\n# binary search, displaying each middle item you check\n`,
    },
    tests: [
      { name: 'found after three checks', inputs: ['7', '3', '8', '12', '20', '31', '44', '50', '31'], expect: '20\n44\n31\nFound' },
      { name: 'found at once', inputs: ['5', '1', '2', '3', '4', '5', '3'], expect: '3\nFound' },
      { name: 'target missing', inputs: ['6', '2', '4', '6', '8', '10', '12', '7'], expect: '6\n10\n8\nNot found', hidden: true },
      { name: 'target is last', inputs: ['4', '10', '20', '30', '40', '40'], expect: '20\n30\n40\nFound', hidden: true },
      { name: 'one item, not the target', inputs: ['1', '9', '3'], expect: '9\nNot found', hidden: true },
    ],
    solution: {
      python: `${PY_READ_LIST}target = int(input())
low = 0
high = count - 1
found = False
while low <= high and not found:
    middle = (low + high) // 2
    print(numbers[middle])
    if numbers[middle] == target:
        found = True
    elif numbers[middle] < target:
        low = middle + 1
    else:
        high = middle - 1
if found:
    print("Found")
else:
    print("Not found")
`,
      pseudocode: `${PSEUDO_READ_LIST}RECEIVE target FROM (INTEGER) KEYBOARD
SET low TO 0
SET high TO count - 1
SET found TO FALSE
WHILE low <= high AND NOT found DO
    SET middle TO (low + high) DIV 2
    SEND numbers[middle] TO DISPLAY
    IF numbers[middle] = target THEN
        SET found TO TRUE
    ELSE
        IF numbers[middle] < target THEN
            SET low TO middle + 1
        ELSE
            SET high TO middle - 1
        END IF
    END IF
END WHILE
IF found THEN
    SEND "Found" TO DISPLAY
ELSE
    SEND "Not found" TO DISPLAY
END IF
`,
    },
  },
  {
    id: 'run-length-encoding', title: 'Run-length encoding', tier: 'Stretch', codes: ['3.3.3', '2.3.3'],
    brief: 'Read a line of letters (at least one). Compress it with run-length encoding: for each run of the same letter, write the letter and then how many there are. For aaabbc, print a3b2c1. Print the result on one line.',
    hint: 'Keep the current letter and a count. When the next letter is different, add the letter and count to the answer and start again. Remember the last run.',
    languages: ['python', 'pseudocode'],
    starter: {
      python: 'text = input()\n# compress the text\n',
      pseudocode: 'RECEIVE text FROM (STRING) KEYBOARD\n# compress the text\n',
    },
    tests: [
      { name: 'aaabbc', inputs: ['aaabbc'], expect: 'a3b2c1' },
      { name: 'no repeats', inputs: ['cat'], expect: 'c1a1t1' },
      { name: 'one letter', inputs: ['z'], expect: 'z1', hidden: true },
      { name: 'same letter in two runs', inputs: ['wwbww'], expect: 'w2b1w2', hidden: true },
      { name: 'a run of twelve', inputs: ['bbbbbbbbbbbb'], expect: 'b12', hidden: true },
    ],
    solution: {
      python: `text = input()
result = ""
current = text[0]
count = 0
for letter in text:
    if letter == current:
        count = count + 1
    else:
        result = result + current + str(count)
        current = letter
        count = 1
result = result + current + str(count)
print(result)
`,
      pseudocode: `RECEIVE text FROM (STRING) KEYBOARD
SET result TO ""
SET current TO text[0]
SET count TO 0
FOR EACH letter FROM text DO
    IF letter = current THEN
        SET count TO count + 1
    ELSE
        SET result TO result & current & count
        SET current TO letter
        SET count TO 1
    END IF
END FOREACH
SET result TO result & current & count
SEND result TO DISPLAY
`,
    },
  },
];
