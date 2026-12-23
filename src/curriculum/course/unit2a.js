// Unit 2 · Programming, chapters 5–8. Our own words; see WRITING_GUIDE.md.
export default {
  chapters: [
    {
      n: 5, title: 'Develop code', page: 34, lastPage: 50,
      goal: 'Turn an algorithm into working code with variables, operators, decisions and loops.',
      lessons: [
        {
          title: 'Variables and data types',
          ideas: [
            {
              code: '2.1.1', pages: '34', title: 'From algorithm to program',
              teach: [
                'An algorithm is the plan. A program is the same plan written in a language that a computer can run.',
                'Running the instructions is called **execution**.',
                'Python, Java and C# are **high-level languages**. They use words and maths signs that people can read, such as `print` and `+`.',
                'The processor cannot follow those words directly. A translator changes the code into machine code first.',
                'Pearson pseudocode is for planning and for written exam questions. It is not a real programming language, so you still have to rewrite it as code before a computer can run it.',
              ],
              table: { head: ['Job', 'Pseudocode', 'Python'], rows: [
                ['Store', 'SET n TO 4', 'n = 4'],
                ['Ask', 'RECEIVE n FROM (INTEGER) KEYBOARD', 'n = int(input())'],
                ['Show', 'SEND n TO DISPLAY', 'print(n)'],
              ] },
              example: {
                text: 'Plan: read the number of laps, multiply by 400, show the distance in metres. That is three steps, and here each step becomes one line of Python. With 3 laps the program shows 3 × 400 = 1200.',
                lang: 'python', code: 'laps = int(input())\nmetres = laps * 400\nprint("Metres run:", metres)', inputs: ['3'], output: 'Metres run: 1200',
              },
              tip: 'If a question asks for pseudocode, do not mix in Python words such as `print`. Choose one language and stay with it.',
              questions: [
                { type: 'mc', prompt: 'What is the purpose of a high-level language?', options: ['To let people write programs in readable words and symbols', 'To let the processor run code without a translator', 'To draw an algorithm as a set of linked shapes', 'To store a program after the power is turned off'], answer: 0, why: 'High-level languages are designed for people to read and write. A translator then turns the code into something the processor can run.' },
                { type: 'fill', prompt: 'High-level code must be changed into machine code before the processor can run it. What general name is given to the software that does this?', accept: ['translator', 'a translator', 'the translator', 'translators', 'translator software', 'compiler', 'interpreter', 'a compiler', 'an interpreter', 'compiler or interpreter', 'interpreter or compiler'], why: 'A translator converts high-level code into machine code. Compilers and interpreters are two kinds of translator.' },
                { type: 'order', prompt: 'A program asks for a width in centimetres and shows it in millimetres. Put the pseudocode in order.', lines: ['RECEIVE cm FROM (INTEGER) KEYBOARD', 'SET mm TO cm * 10', 'SEND mm TO DISPLAY'], why: 'The input is needed for the calculation, and the calculation is needed for the output.' },
                { type: 'trace', lang: 'python', prompt: 'The user enters 6. What does the program print?', code: 'boxes = int(input())\neggs = boxes * 12\nprint(eggs)', inputs: ['6'], expect: '72', why: 'The input 6 is stored in boxes, then 6 × 12 = 72 is stored in eggs and printed.' },
              ],
            },
            {
              code: '2.3.4', pages: '35–36', title: 'Variables and constants',
              teach: [
                'A **variable** is a named place in memory. Its value can change while the program runs.',
                'A **constant** also has a name, but its value is set once and never changes during the run. Examples are a tax rate or the highest number of lives a player may have.',
                'In Pearson pseudocode you announce a constant with `CONST` and then give it one value. Trying to set it again is an error.',
                'Python has no true constants. Programmers use CAPITAL LETTERS, as in `MAX_LIVES = 3`, to say “do not change this”.',
                'Constants help in two ways: the name explains the number, and if the rule changes you edit one line instead of hunting through the program.',
                'In pseudocode a name uses letters, digits and underscores, and starts with a letter. `team2` is allowed. `2team` and `my team` are not.',
              ],
              example: {
                text: 'Changing miles to kilometres. KM_PER_MILE is the same every time, so it is a constant. miles depends on the user, so it is a variable. For 5 miles: 5 × 1.6 = 8.',
                lang: 'pseudo', code: 'CONST REAL KM_PER_MILE\nSET KM_PER_MILE TO 1.6\nRECEIVE miles FROM (REAL) KEYBOARD\nSET km TO miles * KM_PER_MILE\nSEND km TO DISPLAY', inputs: ['5'], output: '8',
              },
              tip: 'When you are asked why a constant is used, say what it saves: one edit, and no mistyped values.',
              questions: [
                { type: 'mc', prompt: 'Which is best represented as a constant?', options: ['The score that a player has now', 'The last word that the user typed', 'The number of attempts allowed', 'The number of attempts used so far'], answer: 2, why: 'A fixed rule such as a maximum attempt count should not change during execution.' },
                { type: 'mc', prompt: 'A program uses a tax rate in 14 different calculations. What is the main benefit of storing the rate as a named constant?', options: ['The rate can be changed while the program runs', 'The rate is updated by editing just one line', 'The rate no longer needs to have a data type', 'The rate is hidden from other programmers'], answer: 1, why: 'All 14 calculations use the name, so changing the constant’s definition updates them all. It also avoids missing one or mistyping the value.' },
                { type: 'fill', prompt: 'A quiz program uses three names. PASS_MARK is set to 12 once, score goes up after each correct answer, and player changes for each game. Which name is the constant?', accept: ['PASS_MARK', 'pass mark', 'passmark'], why: 'PASS_MARK is given one value and keeps it. The other two change while the program runs, so they are variables.' },
                { type: 'mc', prompt: 'Which of these is allowed as a variable name?', options: ['4th_player', 'fourth player', 'fourth-player', 'player_4'], answer: 3, why: 'A name must start with a letter and may contain only letters, digits and underscores, so no spaces and no minus signs.' },
              ],
            },
            {
              code: '2.3.4b', pages: '35–36', title: 'Setting and updating a variable',
              teach: [
                '**Assignment** puts a value into a variable: `SET total TO 5` in pseudocode, `total = 5` in Python. The right side is worked out first, then stored in the name on the left.',
                '`SET total TO total + 3` is not an equation. It means: take the old value, add 3, store the answer in the same place.',
                'A new value replaces the old one. The old value is lost unless you copied it first.',
                '**Initialisation** means giving a variable its first value. Do it before the variable is used. Totals and counters normally start at 0.',
                'Without it, `total + 3` has no old value to add to, and Python stops with an error.',
                'A **declaration** states a variable’s name and type, such as `INTEGER total`. Java and C# insist on it. Python does not.',
              ],
              example: {
                text: 'Follow the values line by line. points becomes 10, then 10 + 5 = 15. bonus becomes 15 × 2 = 30. Then points goes back to 0. bonus keeps 30, because its sum was finished before points changed.',
                lang: 'pseudo', code: 'SET points TO 10\nSET points TO points + 5\nSET bonus TO points * 2\nSET points TO 0\nSEND bonus TO DISPLAY', output: '30',
              },
              questions: [
                { type: 'trace', lang: 'pseudo', prompt: 'What is displayed?', code: 'SET price TO 8\nSET total TO price * 3\nSET price TO 10\nSEND total TO DISPLAY', expect: '24', why: 'The multiplication is done once, when the second line runs, and only the result is stored. Changing price later does not change total.' },
                { type: 'mc', prompt: 'A program adds each sale to a variable called takings. Why should takings be set to 0 before the first sale?', options: ['So that takings can never go above 0', 'So that takings becomes a constant', 'So that each sale is stored separately', 'So that the total starts from a known value'], answer: 3, why: 'Adding needs an old value to add to. Starting at 0 means the total is made only of the sales.' },
                { type: 'order', prompt: 'Variables a and b each hold a value. Put the lines in order so that the two values are swapped without losing either one.', lines: ['temp = a', 'a = b', 'b = temp'], why: 'a is about to be overwritten, so its old value must be copied to temp first. That copy is then given to b.' },
                { type: 'fill', prompt: 'SET stock TO 20 is followed by SET stock TO stock - 6, and then by SET stock TO stock + 1. What value does stock hold at the end?', accept: ['15', 'fifteen'], why: 'Each line uses the newest value: 20 − 6 = 14, then 14 + 1 = 15.' },
              ],
            },
            {
              code: '2.3.1', pages: '35', title: 'Choosing a data type',
              teach: [
                'A **data type** says what kind of value is stored, and that decides what the program can do with it.',
                'Use integer for counting whole things, and real for measurements or averages that may have a fractional part. Python calls a real a float.',
                'Use Boolean when there are only two answers, True or False.',
                'A character is one symbol. A string is text of any length. Python uses a string for both.',
                'Digits are not always numbers. A phone number may start with a 0 that must be kept, and nobody adds phone numbers together, so store it as a string.',
              ],
              table: { head: ['Type', 'Holds', 'Example'], rows: [
                ['Integer', 'Whole number', '-3 or 84'],
                ['Real', 'Number with a fractional part', '7.25'],
                ['Boolean', 'True or False', 'True'],
                ['Character', 'One symbol', '"F" or "?"'],
                ['String', 'Text', '"Row F"'],
              ] },
              example: {
                text: 'The same operator gives different results for different types. n is an integer, so * multiplies: 24 × 2 = 48. text is a string, so Python’s * repeats it: 24 then 24 again.',
                lang: 'python', code: 'n = 24\ntext = "24"\nprint(n * 2)\nprint(text * 2)', output: '48\n2424',
              },
              tip: 'To choose a type, ask two things: can it have a fraction, and will I ever do arithmetic with it?',
              questions: [
                { type: 'mc', prompt: 'Which type is most suitable for a true/false flag?', options: ['Integer', 'Real', 'Boolean', 'String'], answer: 2, why: 'A Boolean represents one of two logical values.' },
                { type: 'mc', prompt: 'Which data type should store a phone number such as 07700900123, and why?', options: ['String, because the first 0 must be kept', 'Integer, because it contains only digits', 'Real, because the number is very long', 'Character, because each digit is a symbol'], answer: 0, why: 'As an integer the leading 0 would be lost. You never do arithmetic with a phone number, so it is best treated as text.' },
                { type: 'fill', prompt: 'A weather program stores the average temperature for a week, for example 18.4. Which data type should it use?', accept: ['real', 'float', 'a real', 'real number', 'a float', 'floating point', 'floating-point', 'floating point number', 'real/float', 'real or float', 'real (float)', 'float (real)'], why: 'An average often has a fractional part, and an integer cannot hold one. Python’s name for a real is float.' },
                { type: 'fill', prompt: 'In pseudocode, a multiple-choice test stores one answer letter, such as B, in a variable. Which data type fits it most exactly?', accept: ['character', 'char', 'a character'], why: 'A character holds exactly one symbol. A string would also work, but it allows any amount of text.' },
              ],
            },
            {
              code: '2.3.1b', pages: '37', title: 'Changing one type into another',
              teach: [
                'Changing a value from one data type to another is called **type coercion**.',
                'It can be automatic. When an integer and a real are added, the result is a real: `4 + 0.5` gives 4.5.',
                'It can also be done on purpose. Python has `int()`, `float()` and `str()`. Java and C# programmers often call this casting.',
                'In Python, `input()` always gives a string, even when the user types digits. Write `age = int(input())` before doing any arithmetic.',
                'In pseudocode the type is part of the command: `RECEIVE age FROM (INTEGER) KEYBOARD`.',
                '`int()` cuts off the fraction. It does not round, so `int(4.8)` gives 4.',
              ],
              example: {
                text: 'The user types 20 and then 3. As strings, + joins them end to end, giving 203. After int() they are numbers, so + adds them, giving 23.',
                lang: 'python', code: 'first = input()\nsecond = input()\nprint(first + second)\nprint(int(first) + int(second))', inputs: ['20', '3'], output: '203\n23',
              },
              tip: 'If a Python program gives a strange answer after input, check for a missing `int()` or `float()` first.',
              questions: [
                { type: 'trace', lang: 'python', prompt: 'The user enters 12 and then 5. What does the program print?', code: 'a = input()\nb = input()\nprint(a + b)', inputs: ['12', '5'], expect: '125', why: 'input() always gives a string, and + joins strings. To get 17, each input must first be converted with int().' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'a = int(7.9)\nb = int("3")\nprint(a + b)', expect: '10', why: 'int() cuts off the fractional part of a real number instead of rounding, so 7.9 becomes 7. It also turns the string "3" into the number 3.' },
                { type: 'mc', prompt: 'An integer variable holds 3 and a real variable holds 1.5. What is the data type of the result when they are added?', options: ['Integer', 'String', 'Boolean', 'Real'], answer: 3, why: 'Mixing an integer with a real gives a real. The answer 4.5 has a fraction that an integer could not hold.' },
                { type: 'fill', prompt: 'A Python user will type a price such as 2.75. Which function should be put around input() so that the fraction is kept?', accept: ['float', 'float()', 'float(input())'], why: 'float() turns the typed string into a real number. int() cannot be used here, because the string "2.75" is not a whole number.' },
              ],
            },
          ],
        },
        {
          title: 'Operators and decisions',
          ideas: [
            {
              code: '2.5.1', pages: '38', title: 'Arithmetic operators',
              teach: [
                'Arithmetic operators do calculations. As well as add, subtract, multiply and divide, there are two for whole numbers: DIV and MOD.',
                '`/` gives the full answer with any fraction: `9 / 2` is 4.5.',
                'DIV gives how many whole times one number fits into another. `23 DIV 6` is 3.',
                'MOD gives what is left over. `23 MOD 6` is 5, because 3 × 6 = 18 and 23 − 18 = 5. If MOD gives 0, the number divides exactly.',
                'Order: brackets first, then powers, then `*` `/` DIV MOD, then `+` and `-`. Work left to right within the same level.',
              ],
              table: { head: ['Job', 'Pseudocode', 'Python'], rows: [
                ['Divide', '/', '/'],
                ['Whole-number division', 'DIV', '//'],
                ['Remainder', 'MOD', '%'],
                ['Power', '^', '**'],
              ] },
              example: {
                text: 'A bakery packs 47 rolls into boxes of 8. 5 full boxes use 5 × 8 = 40 rolls, so 47 DIV 8 = 5. That leaves 47 − 40 = 7 rolls, so 47 MOD 8 = 7. In Python: `47 // 8` and `47 % 8`.',
                lang: 'pseudo', code: 'SET rolls TO 47\nSEND rolls DIV 8 TO DISPLAY\nSEND rolls MOD 8 TO DISPLAY', output: '5\n7',
              },
              tip: '`n MOD 2` is 0 for an even number and 1 for an odd number. Learn this test, because it is useful in many programs.',
              questions: [
                { type: 'mc', prompt: 'What is 17 MOD 5?', options: ['2', '3', '3.4', '12'], answer: 0, why: '5 fits into 17 three whole times, which uses 15. MOD gives the remainder, 2.' },
                { type: 'trace', lang: 'pseudo', prompt: 'What is displayed? (& joins the values into one line of text.)', code: 'SET seconds TO 500\nSET m TO seconds DIV 60\nSET s TO seconds MOD 60\nSEND m & ":" & s TO DISPLAY', expect: '8:20', why: 'DIV gives the whole minutes (8 × 60 = 480) and MOD gives the seconds left over (500 − 480 = 20).' },
                { type: 'trace', lang: 'python', prompt: 'In Python, // means integer division (DIV). What does this print?', code: 'print(20 - 14 // 4 * 2)', expect: '14', why: '// and * come before the subtraction and are worked left to right: 14 // 4 is 3, then 3 * 2 is 6, and 20 - 6 is 14.' },
                { type: 'fill', prompt: 'What is the value of 2 ^ 5 + 1 in pseudocode?', accept: ['33', 'thirty-three', 'thirty three'], why: 'The power is worked out first: 2 × 2 × 2 × 2 × 2 = 32. Then 1 is added.' },
              ],
            },
            {
              code: '2.5.2', pages: '41', title: 'Comparing values',
              teach: [
                'A **relational operator** compares two values. The answer is always True or False.',
                'In Python a single `=` stores a value. The double `==` asks “are these equal?”',
                'Take care at the boundary: `>=` includes the number itself, and `>` does not.',
                'Strings are compared one character at a time from the left, so `"ant" < "bee"` is True.',
                'Strings of digits follow the same rule: `"25" < "3"` is True, because the character 2 comes before 3. Convert to integers to compare them as numbers.',
              ],
              table: { head: ['Meaning', 'Pseudocode', 'Python'], rows: [
                ['Equal to', '=', '=='],
                ['Not equal to', '<>', '!='],
                ['Greater than', '>', '>'],
                ['Greater than or equal to', '>=', '>='],
                ['Less than', '<', '<'],
                ['Less than or equal to', '<=', '<='],
              ] },
              example: {
                text: 'A child is exactly 120 cm tall. 120 is not greater than 120, so the first line is False. 120 is greater than or equal to 120, so the second is True. 120 is not different from 120, so the third is False.',
                lang: 'python', code: 'height = 120\nprint(height > 120)\nprint(height >= 120)\nprint(height != 120)', output: 'False\nTrue\nFalse',
              },
              tip: '“At least 10” means `>= 10`. “More than 10” and “over 10” mean `> 10`.',
              questions: [
                { type: 'mc', prompt: 'What is the result of `8 < 5`?', options: ['True', 'False', '8', '5'], answer: 1, why: 'Eight is not less than five, so the comparison is false.' },
                { type: 'trace', lang: 'python', prompt: 'Both values are strings. What does this program print?', code: 'a = "9"\nb = "10"\nprint(a > b)', expect: 'True', why: 'Strings are compared one character at a time, and "9" comes after "1". Convert to integers first if you want to compare them as numbers.' },
                { type: 'fill', prompt: 'Which operator means “not equal to” in Pearson pseudocode? Type the two symbols.', accept: ['<>', '< >'], why: '<> is the Pearson symbol: less than or greater than, so not the same. Python writes the same test as !=.' },
                { type: 'mc', prompt: 'A lift can carry 8 people or fewer. Which Python condition is true when the number of people is safe?', options: ['people < 8', 'people == 8', 'people >= 8', 'people <= 8'], answer: 3, why: 'Eight people are allowed, so the boundary must be included. That needs <= and not <.' },
              ],
            },
            {
              code: '2.2.2', pages: '38', title: 'Choosing with IF and ELSE',
              teach: [
                'Selection lets a program choose which lines to run. Each possible path is called a branch.',
                'The choice depends on a condition, which is something that is either true or false, such as `score >= 50`.',
                '`IF … THEN` runs its lines when the condition is true. `ELSE` runs its lines when it is false. Only one of the two is run.',
                '`ELSE` is optional. Without it, a false condition simply means the program carries on after `END IF`.',
                'Python puts a colon after the condition and uses indentation in place of `END IF`.',
                'Two separate IFs are both tested, one after the other. If the first changes a variable, the second sees the new value.',
              ],
              example: {
                text: 'Bus fares: under 16 pays 2, everyone else pays 5. A 16-year-old is on the boundary. Is 16 < 16? No, so the ELSE branch runs and the fare is 5. The Python version starts `if age < 16:` and uses `else:`.',
                lang: 'pseudo', code: 'RECEIVE age FROM (INTEGER) KEYBOARD\nIF age < 16 THEN\n    SET fare TO 2\nELSE\n    SET fare TO 5\nEND IF\nSEND fare TO DISPLAY', inputs: ['16'], output: '5',
              },
              tip: 'Test your own IF statements with the boundary value, and with one value on each side of it.',
              questions: [
                { type: 'mc', prompt: 'Which structure chooses between two actions based on a condition?', options: ['Sequence', 'Selection', 'Iteration', 'Record'], answer: 1, why: 'Selection chooses a branch according to a condition.' },
                { type: 'order', prompt: 'A program reads a price, adds 20% tax, then takes £10 off if the new price is over £100. Finally it displays the price. Put the lines in order.', lines: ['text = input("Price: ")', 'price = float(text)', 'price = price * 1.2', 'if price > 100:', '    price = price - 10', 'print("To pay:", price)'], why: 'The text must become a number before any arithmetic, and the tax must be added before the test because the rule uses the new price.' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'price = 60\nif price > 50:\n    price = price - 20\nif price > 30:\n    price = price - 10\nelse:\n    price = price + 5\nprint(price)', expect: '30', why: 'The two if statements are separate, so both are tested. 60 becomes 40, and 40 is over 30, so 10 more is taken off.' },
              ],
            },
            {
              code: '2.2.2b', pages: '38–41', title: 'More than two choices',
              teach: [
                'One IF gives two routes. For three or more routes, put another IF inside it. This is a **nested IF**.',
                'Pearson pseudocode has no “else if” command, so the second IF goes inside the `ELSE`. Every IF needs its own `END IF`.',
                'Python has a shortcut: `elif`. Its tests are tried from the top, and the first true one runs. All the others are skipped.',
                'A final `else` catches everything that is left.',
                'The order of the tests matters. When you use `>=`, test the largest number first. Otherwise a high value stops at an easier test and never reaches its own.',
              ],
              example: {
                text: 'A parcel weighs 8 kg. Is 8 > 20? No, so go into the ELSE. Is 8 > 5? Yes, so show Box and skip the rest. In Python the three routes are `if kg > 20:`, `elif kg > 5:` and `else:`.',
                lang: 'pseudo', code: 'RECEIVE kg FROM (INTEGER) KEYBOARD\nIF kg > 20 THEN\n    SEND "Van" TO DISPLAY\nELSE\n    IF kg > 5 THEN\n        SEND "Box" TO DISPLAY\n    ELSE\n        SEND "Envelope" TO DISPLAY\n    END IF\nEND IF', inputs: ['8'], output: 'Box',
              },
              tip: 'In pseudocode answers, count your IFs and your END IFs. The two numbers must match.',
              questions: [
                { type: 'trace', lang: 'python', prompt: 'The tests in this program are in a poor order. What does it print?', code: 'mark = 72\nif mark >= 40:\n    print("Pass")\nelif mark >= 70:\n    print("Merit")\nelse:\n    print("Retake")', expect: 'Pass', why: '72 >= 40 is true, so the first block runs and the elif is skipped. The test for 70 should have come first.' },
                { type: 'fill', prompt: 'Which Python keyword means “otherwise, if this other condition is true”?', accept: ['elif'], why: 'elif is short for else if. It is tested only when every condition above it was false.' },
                { type: 'mc', prompt: 'An if … elif … else chain gives Gold for 90 or more, Silver for 60 to 89 and Bronze for the rest. Which test should come first?', options: ['score >= 60', 'score >= 0', 'score <= 100', 'score >= 90'], answer: 3, why: 'The highest boundary goes first. If score >= 60 came first, a score of 95 would be given Silver.' },
              ],
            },
            {
              code: '2.5.3', pages: '42', title: 'AND, OR and NOT',
              teach: [
                'A **logical operator** joins conditions together or reverses one.',
                'AND is true only when both sides are true. OR is true when at least one side is true. NOT swaps true and false.',
                'NOT is worked out first, then AND, then OR. Brackets go before all of them, so use brackets to make your meaning clear.',
                'NOT in front of a bracket reverses the whole bracket. `NOT (x < 1 OR x > 6)` means that neither part is true, so x is from 1 to 6.',
                'Both sides must be complete conditions. Write `x > 1 AND x < 6`. Never write `x > 1 AND < 6`.',
                'Python uses the same words in small letters: `and`, `or`, `not`.',
              ],
              table: { head: ['A', 'B', 'A AND B', 'A OR B'], rows: [
                ['False', 'False', 'False', 'False'],
                ['False', 'True', 'False', 'True'],
                ['True', 'False', 'False', 'True'],
                ['True', 'True', 'True', 'True'],
              ] },
              example: {
                text: 'A ride needs a height of 140 or more, and also a ticket or a membership. Height 150 is fine: True. The bracket is False or True: True. True and True is True. The last line reverses member, so it shows False.',
                lang: 'python', code: 'height = 150\nticket = False\nmember = True\nprint(height >= 140 and (ticket or member))\nprint(not member)', output: 'True\nFalse',
              },
              tip: '“Between 1 and 10” needs AND. With OR, every number would pass, because each number is above 1 or below 10.',
              questions: [
                { type: 'mc', prompt: 'When is `A AND B` true?', options: ['When both A and B are true', 'When either is true', 'Only when both are false', 'When A is reversed'], answer: 0, why: 'AND requires both operands to be true.' },
                { type: 'trace', lang: 'pseudo', prompt: 'What is displayed: True or False?', code: 'SET temp TO 10\nSET raining TO FALSE\nSET weekend TO TRUE\nSET cold TO temp < 10\nSEND NOT (raining OR cold) AND weekend TO DISPLAY', expect: 'True', why: '10 < 10 is false, so cold is false. The bracket is then false, NOT makes it true, and true AND true is true.' },
                { type: 'mc', prompt: 'Which condition means exactly the same as NOT (age < 13 OR age > 19)?', options: ['age >= 13 OR age <= 19', 'age > 13 AND age < 19', 'age < 13 AND age > 19', 'age >= 13 AND age <= 19'], answer: 3, why: 'If it is not true that age is under 13 or over 19, then age must be 13 to 19 inclusive. NOT turns < into >= and turns OR into AND.' },
                { type: 'fill', prompt: 'open is True and full is True. What is the value of: open AND NOT full?', accept: ['False', 'it is false'], why: 'NOT is worked out first and makes full False. True AND False is False.' },
              ],
            },
          ],
        },
        {
          title: 'Loops',
          ideas: [
            {
              code: '2.2.2c', pages: '42–43', title: 'Definite loops',
              teach: [
                'A loop repeats a block of code. In a **definite loop** the number of repeats is known before the loop starts.',
                '`FOR day FROM 1 TO 7 DO` gives day the values 1, 2, 3 and so on up to 7. In pseudocode both end values are used. The lines down to `END FOR` are repeated.',
                'Add a step to jump: `FOR n FROM 0 TO 20 STEP 5 DO` uses 0, 5, 10, 15 and 20.',
                'If you do not need a counter, write `REPEAT 3 TIMES` and finish with `END REPEAT`.',
                '`FOR EACH name FROM names DO` takes the items of a list one at a time and ends with `END FOREACH`.',
              ],
              figure: 'flow-loop',
              example: {
                text: 'The step is 4, so n takes the values 1, 5 and 9. The total goes 0, 1, 6, 15. The SEND line is after END FOR, so it runs once.',
                lang: 'pseudo', code: 'SET total TO 0\nFOR n FROM 1 TO 9 STEP 4 DO\n    SET total TO total + n\nEND FOR\nSEND total TO DISPLAY', output: '15',
              },
              tip: 'From a to b in steps of 1 is b − a + 1 repeats. FROM 5 TO 9 runs 5 times, not 4.',
              questions: [
                { type: 'trace', lang: 'pseudo', prompt: 'What is displayed?', code: 'SET count TO 0\nFOR EACH v FROM [5, 8, 4, 5, 9] DO\n    IF v >= 5 THEN\n        IF v <> 8 THEN\n            SET count TO count + 1\n        END IF\n    END IF\nEND FOREACH\nSEND count TO DISPLAY', expect: '3', why: '>= includes 5 itself, so 5, 8, 5 and 9 pass the first test. The second test, “not equal to 8”, then removes the 8.' },
                { type: 'fill', prompt: 'How many times does the body of this loop run? FOR week FROM 3 TO 8 DO', accept: ['6', 'six', '6 times', 'six times'], why: 'week takes the values 3, 4, 5, 6, 7 and 8. Both ends are included, so that is six.' },
                { type: 'mc', prompt: 'Which values does t take in FOR t FROM 10 TO 40 STEP 15 DO?', options: ['10, 15, 40', '10, 11, 12 and so on to 40', '10, 25, 40', '15, 30'], answer: 2, why: 'The loop starts at 10 and adds 15 each time. 40 is exactly reached, and the end value is included.' },
                { type: 'order', prompt: 'Put the lines in order so that the program displays the sum 1 + 2 + 3 + 4 + 5 once.', lines: ['SET total TO 0', 'FOR n FROM 1 TO 5 DO', '    SET total TO total + n', 'END FOR', 'SEND total TO DISPLAY'], why: 'The total starts at 0 before the loop, grows inside it, and is displayed once after it.' },
              ],
            },
            {
              code: '2.2.2d', pages: '43–45', title: 'Counting with range in Python',
              teach: [
                'A Python `for` loop usually counts with `range`, and `range` always stops before its end number.',
                '`range(4)` gives 0, 1, 2, 3. That is four passes, starting from 0.',
                '`range(3, 7)` starts at 3 and stops before 7, so it gives 3, 4, 5, 6.',
                'A third number is the step: `range(10, 0, -4)` gives 10, 6, 2.',
                'Pseudocode includes the end value and `range` does not. So `FOR i FROM 1 TO 9 DO` becomes `for i in range(1, 10):`.',
                'A `for` loop can also go straight through a list: `for name in names:`. The command `continue` skips the rest of one pass and moves on to the next.',
              ],
              example: {
                text: 'Start at 2 and add 4 each time: 2, 6, 10. The next value would be 14, which is past the stop number 12, so the loop ends.',
                lang: 'python', code: 'for i in range(2, 12, 4):\n    print(i)', output: '2\n6\n10',
              },
              tip: 'When you turn a pseudocode loop that counts up in ones into Python, add 1 to its end value.',
              questions: [
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)', expect: '10', why: 'range(1, 5) stops before 5, so the loop adds 1 + 2 + 3 + 4 = 10.' },
                { type: 'mc', prompt: 'Which Python line gives month exactly the same values as FOR month FROM 1 TO 12 DO?', options: ['for month in range(12):', 'for month in range(1, 12):', 'for month in range(0, 12):', 'for month in range(1, 13):'], answer: 3, why: 'range stops before its end number, so 13 is needed for 12 to be included.' },
                { type: 'fill', prompt: 'What is the last value of x in the loop: for x in range(8):', accept: ['7', 'seven'], why: 'range(8) starts at 0 and gives eight values, so it ends at 7.' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'total = 0\nfor n in [4, 7, 2, 9]:\n    if n == 7:\n        continue\n    total = total + n\nprint(total)', expect: '15', why: 'When n is 7, continue jumps to the next item before the adding line. The total is 4 + 2 + 9 = 15.' },
              ],
            },
            {
              code: '2.2.2e', pages: '46', title: 'Nested loops',
              teach: [
                'A **nested loop** is a loop inside another loop. The inner loop runs completely for every single pass of the outer loop.',
                'Think of a clock. For each hour, the minutes go through all 60 values and then start again.',
                'If the outer loop runs 3 times and the inner loop runs 5 times, the inner body runs 3 × 5 = 15 times.',
                'Anything that must start again for each group, such as a total for each player, is reset inside the outer loop but before the inner loop.',
                'The inner loop may use the outer counter in its limits. Then its number of passes changes each time.',
              ],
              example: {
                text: 'The outer loop picks the row. line is emptied for each row. The inner loop runs row times and joins one star each time, so row 1 has 1 star, row 2 has 2 and row 3 has 3.',
                lang: 'pseudo', code: 'FOR row FROM 1 TO 3 DO\n    SET line TO ""\n    FOR star FROM 1 TO row DO\n        SET line TO line & "*"\n    END FOR\n    SEND line TO DISPLAY\nEND FOR', output: '*\n**\n***',
              },
              tip: 'When you trace nested loops, finish every inner value before you change the outer one.',
              questions: [
                { type: 'trace', lang: 'pseudo', prompt: 'What is displayed?', code: 'SET count TO 0\nFOR i FROM 1 TO 4 DO\n    FOR j FROM i TO 4 DO\n        SET count TO count + 1\n    END FOR\nEND FOR\nSEND count TO DISPLAY', expect: '10', why: 'The inner loop starts at i, so it runs 4, then 3, then 2, then 1 times. That makes 10 passes, not 16.' },
                { type: 'fill', prompt: 'An outer loop runs 6 times. The loop inside it always runs 4 times. How many times does the inner body run altogether?', accept: ['24', 'twenty-four', 'twenty four', '24 times'], why: 'The inner loop does its 4 passes for each of the 6 outer passes: 6 × 4 = 24.' },
                { type: 'mc', prompt: 'An outer loop goes through the players. An inner loop adds up each player’s 5 rounds. Where should total be set to 0?', options: ['Once, before the outer loop', 'Inside the outer loop, before the inner loop', 'Inside the inner loop', 'After the inner loop, before the score is shown'], answer: 1, why: 'Each player needs a fresh total, so it is reset once per player. Before the outer loop is too early, and inside the inner loop would wipe it every round.' },
                { type: 'order', prompt: 'Put the lines in order to print 3 rows with 5 # symbols in each row.', lines: ['for row in range(3):', '    line = ""', '    for col in range(5):', '        line = line + "#"', '    print(line)'], why: 'Each row starts with an empty line, the inner loop adds five symbols, and then the finished line is printed.' },
              ],
            },
            {
              code: '2.2.2f', pages: '47–48', title: 'Indefinite loops',
              teach: [
                'An **indefinite loop** repeats when you cannot know the number of passes in advance. A condition decides when it stops.',
                '`WHILE … DO` tests before each pass and repeats while the condition is true. It may run zero times. It ends with `END WHILE`.',
                '`REPEAT … UNTIL` tests after each pass and stops when the condition becomes true. It always runs at least once.',
                'Python has `while` but no repeat-until, so give the variable a starting value before the test.',
                'Something inside the loop must be able to change the condition. If nothing does, you have an **infinite loop**, which never stops.',
              ],
              example: {
                text: '40 > 5, so show 40 and halve it to 20. Show 20, halve to 10. Show 10, halve to 5. Now 5 > 5 is false, so the loop stops. In Python the first line of the loop is `while n > 5:`.',
                lang: 'pseudo', code: 'SET n TO 40\nWHILE n > 5 DO\n    SEND n TO DISPLAY\n    SET n TO n DIV 2\nEND WHILE', output: '40\n20\n10',
              },
              tip: 'WHILE says when to keep going. UNTIL says when to stop. Changing one into the other reverses the condition.',
              questions: [
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'savings = 10\nweeks = 0\nwhile savings < 50:\n    savings = savings * 2\n    weeks = weeks + 1\nprint(weeks)', expect: '3', why: 'savings goes 20, 40, 80. After the third pass 80 < 50 is false, so the loop stops with weeks at 3.' },
                { type: 'fill', prompt: 'x holds 4 when the program reaches WHILE x > 10 DO. How many times does the body of the loop run?', accept: ['0', 'zero', 'none', '0 times', 'zero times'], why: 'WHILE tests before the first pass. 4 > 10 is false, so the body is skipped completely.' },
                { type: 'mc', prompt: 'A menu must always be shown at least once, and then again until the user chooses Quit. Which pseudocode loop fits best?', options: ['REPEAT … UNTIL', 'WHILE … DO', 'FOR … TO … DO', 'FOR EACH … FROM … DO'], answer: 0, why: 'REPEAT … UNTIL tests at the end, so its body always runs once before the condition is checked.' },
                { type: 'order', prompt: 'Put the lines in order. The program adds up numbers until the total reaches 100 or more, then shows the total.', lines: ['SET total TO 0', 'REPEAT', '    RECEIVE n FROM (INTEGER) KEYBOARD', '    SET total TO total + n', 'UNTIL total >= 100', 'SEND total TO DISPLAY'], why: 'The total starts at 0 before the loop. Each pass reads a number, adds it, and then tests whether to stop.' },
              ],
            },
          ],
        },
        {
          title: 'Random numbers and program parts',
          ideas: [
            {
              code: '2.1.1b', pages: '49', title: 'Random numbers',
              teach: [
                'A random number is one you cannot predict. Games use them for dice and cards, and simulations use them for events that happen by chance.',
                'In Pearson pseudocode `RANDOM(n)` gives a whole number from 0 to n, with both ends possible. `RANDOM(3)` can be 0, 1, 2 or 3.',
                'To start from 1, add 1. A six-sided dice is `RANDOM(5) + 1`: the 0 to 5 becomes 1 to 6.',
                'In Python, put `import random` at the top. Then `random.randint(1, 6)` gives 1 to 6. Both ends are possible here, unlike `range`.',
                'Every call makes a new number. Store the result in a variable if you need it again.',
              ],
              example: {
                text: 'A coin has two results, so ask for 0 or 1 and choose a name for each. The number is stored in coin and then tested. Run it several times and the output will change. In pseudocode the first step is `SET coin TO RANDOM(1)`.',
                lang: 'python', show: true, code: 'import random\n\ncoin = random.randint(0, 1)\nif coin == 0:\n    print("Heads")\nelse:\n    print("Tails")',
              },
              tip: 'Check both ends of the range. Put the smallest and the largest random value into your formula.',
              questions: [
                { type: 'mc', prompt: 'A pseudocode game needs a whole number from 1 to 10. Which expression is correct?', options: ['RANDOM(10)', 'RANDOM(9) + 1', 'RANDOM(10) + 1', 'RANDOM(1) + 10'], answer: 1, why: 'RANDOM(9) gives 0 to 9. Adding 1 moves both ends up, giving 1 to 10.' },
                { type: 'fill', prompt: 'What is the largest number that RANDOM(8) can give in Pearson pseudocode?', accept: ['8', 'eight'], why: 'RANDOM(n) goes from 0 to n and includes n itself, so 8 is possible.' },
                { type: 'mc', prompt: 'Which numbers can random.randint(5, 9) give in Python?', options: ['6, 7 or 8', '5, 6, 7 or 8', '5, 6, 7, 8 or 9', '0 to 9'], answer: 2, why: 'randint includes both of its ends. range is the one that leaves out its end number.' },
                { type: 'order', prompt: 'Put the Python lines in order. The program rolls a dice and gives an extra turn for a 6.', lines: ['import random', 'roll = random.randint(1, 6)', 'if roll == 6:', '    print("Extra turn")'], why: 'The module must be imported before it is used, and the roll must be stored before it can be tested.' },
              ],
            },
            {
              code: '2.2.1', pages: '50', title: 'Spotting the parts of a program',
              teach: [
                'Every program is built from a few kinds of part. The exam may give you a program and ask which line shows each one.',
                'A command sequence is a set of lines that run one after another. Selection branches, and iteration repeats.',
                'A data structure keeps several values under one name. You will meet arrays and records in chapter 8.',
                'A subprogram is a named block of code that does one job. Writing it does not run it. It runs when it is called, by using its name with brackets: `save_score()`.',
              ],
              table: { head: ['Part', 'What to look for'], rows: [
                ['Declaration', 'INTEGER count'],
                ['Initialisation', 'SET count TO 0'],
                ['Selection', 'IF, or if and elif'],
                ['Iteration', 'FOR, WHILE or REPEAT'],
                ['Data structure', 'Values in square brackets: [4, 9, 2]'],
                ['Subprogram', 'PROCEDURE or FUNCTION, or def in Python'],
              ] },
              example: {
                text: 'Find the parts. def begins a subprogram. prices is a data structure. `total = 0` is an initialisation. for is iteration: 4 + 9 + 2 = 15. if is selection. The last line calls the subprogram, so its print finally runs.',
                lang: 'python', code: 'def show_total(amount):\n    print("Total:", amount)\n\nprices = [4, 9, 2]\ntotal = 0\nfor price in prices:\n    total = total + price\nif total > 10:\n    show_total(total)', output: 'Total: 15',
              },
              tip: 'Give only as many line numbers as the question asks for. A list of guesses does not show that you can spot the part.',
              questions: [
                { type: 'mc', prompt: 'Which construct repeats a block of commands?', options: ['Declaration', 'Selection', 'Iteration', 'Constant'], answer: 2, why: 'Iteration is repetition controlled by a count or condition.' },
                { type: 'mc', prompt: 'A programmer has written a subprogram named show_menu. Which line of Python calls it, so that its code runs?', options: ['def show_menu():', 'show_menu()', 'menu = "show_menu"', '# show_menu()'], answer: 1, why: 'The def line only defines the subprogram. Its body runs when the name is used with brackets as a command of its own.' },
                { type: 'fill', prompt: 'Look at this line: FOR EACH mark FROM results DO. Which identifier in it names the data structure being looped through?', accept: ['results', 'the results', 'results array', 'the results array'], why: 'results is the array holding all the values. mark is an ordinary variable that holds one item from it on each pass.' },
              ],
            },
          ],
        },
      ],
      words: [
        { term: 'high-level language', also: ['high-level languages'], def: 'A programming language with readable words and symbols, such as Python, Java or C#.', code: '2.1.1' },
        { term: 'execution', also: ['execute'], def: 'The computer running the instructions of a program.', code: '2.1.1' },
        { term: 'variable', also: ['variables'], def: 'A named place in memory whose value can change while the program runs.', code: '2.3.4' },
        { term: 'constant', also: ['constants'], def: 'A named value that is set once and does not change while the program runs.', code: '2.3.4' },
        { term: 'assignment', def: 'Storing a value in a variable, for example SET total TO 5.', code: '2.3.4b' },
        { term: 'initialisation', also: ['initialise'], def: 'Giving a variable its first value, before it is used.', code: '2.3.4b' },
        { term: 'declaration', also: ['declarations'], def: 'A line that states the name and data type of a variable.', code: '2.3.4b' },
        { term: 'data type', also: ['data types'], def: 'The kind of value stored: integer, real, Boolean, character or string.', code: '2.3.1' },
        { term: 'type coercion', def: 'Changing a value from one data type to another, automatically or on purpose.', code: '2.3.1b' },
        { term: 'relational operator', also: ['relational operators'], def: 'A symbol such as = or >= that compares two values and gives True or False.', code: '2.5.2' },
        { term: 'logical operator', also: ['logical operators'], def: 'AND, OR or NOT: joins conditions together or reverses one.', code: '2.5.3' },
        { term: 'nested IF', also: ['nested IFs'], def: 'An IF placed inside another IF, giving three or more routes.', code: '2.2.2b' },
        { term: 'definite loop', also: ['definite loops'], def: 'A loop whose number of repeats is known before it starts, such as FOR.', code: '2.2.2c' },
        { term: 'nested loop', also: ['nested loops'], def: 'A loop inside another loop. The inner one runs fully for each outer pass.', code: '2.2.2e' },
        { term: 'indefinite loop', also: ['indefinite loops'], def: 'A loop that a condition stops, such as WHILE or REPEAT … UNTIL.', code: '2.2.2f' },
        { term: 'infinite loop', also: ['infinite loops'], def: 'A loop that never ends, because its stopping condition is never met.', code: '2.2.2f' },
      ],
    },
    {
      n: 6, title: 'Making programs easy to read', page: 51, lastPage: 53,
      goal: 'Write code that you and other people can understand quickly.',
      lessons: [
        {
          title: 'Code that people can read',
          ideas: [
            {
              code: '2.1.2', pages: '51–52', title: 'Names that explain themselves',
              teach: [
                '**Readability** is how easily a person can follow your code. The computer does not mind messy code, but people do.',
                'It matters because programmers share work in teams, errors are quicker to find in clear code, and you forget your own code within weeks.',
                'An **identifier** is the name of a variable, constant or subprogram. Choose one that says what it holds: `ticket_price`, not `tp` or `x`.',
                'A name cannot contain a space. Use an underscore, as in `top_score`, or capitals, as in `topScore`. Pick one style and keep to it.',
                'Give a Boolean a name that sounds like a yes or no question, such as `is_open`.',
              ],
              example: {
                text: 'With `a = 6`, `b = 12` and `c = a * b`, the computer would get the same answer, 72. But only the version below tells a reader that the 72 is somebody’s pay.',
                lang: 'python', code: 'hours_worked = 6\nhourly_rate = 12\npay = hours_worked * hourly_rate\nprint(pay)', output: '72',
              },
              tip: 'If an exam question asks how to improve readability, name the technique and give a better name from the actual program.',
              questions: [
                { type: 'mc', prompt: 'Which change most directly improves readability?', options: ['Rename `n` to `number_of_attempts`', 'Remove all of the blank lines', 'Put several commands on one line', 'Use one-letter names everywhere'], answer: 0, why: 'Descriptive identifiers communicate purpose without changing what the program does.' },
                { type: 'mc', prompt: 'A programmer changes every variable name in a working program to a clearer one, and changes each name everywhere it is used. What happens to the output?', options: ['It appears more quickly', 'It shows the new names', 'It stays the same', 'It disappears'], answer: 2, why: 'Names are there for people. As long as each name is changed everywhere, the program does exactly the same work.' },
                { type: 'fill', prompt: 'A program contains: s = distance / time. The programmer wants to replace s with a full word that says what it holds. Which word fits?', accept: ['speed', 'average speed', 'average_speed', 'averageSpeed', 'velocity'], why: 'Distance divided by time is speed, so that name tells the reader what the value means.' },
              ],
            },
            {
              code: '2.1.2b', pages: '52', title: 'Indentation and white space',
              teach: [
                'Layout shows how a program is built, before you read a single word of it.',
                'A **block of code** is a group of lines that belong together, such as the body of a loop.',
                '**Indentation** means starting a line further to the right. It shows which lines are inside a loop, an IF or a subprogram. Use 4 spaces for each level.',
                'In pseudocode, `END IF` and `END FOR` mark the end of a block, and indentation only helps the reader.',
                'In Python, indentation is part of the language. Get it wrong and the program stops with an error, or does something different.',
                '**White space** means blank lines and gaps. Put a blank line between blocks. It does not change how the code runs.',
              ],
              example: {
                text: 'print(n) is indented, so it is in the loop and runs 3 times. print("Done") is not, so it runs once at the end. If you moved it 4 spaces to the right, Done would appear after every number.',
                lang: 'python', code: 'for n in [1, 2, 3]:\n    print(n)\n\nprint("Done")', output: '1\n2\n3\nDone',
              },
              questions: [
                { type: 'trace', lang: 'python', prompt: 'Look carefully at which lines are inside the loop. What does this program print?', code: 'count = 0\nfor n in [1, 2, 3]:\n    count = count + 1\ncount = count + 10\nprint(count)', expect: '13', why: 'Only the indented line is repeated, so count reaches 3. The next line is outside the loop and adds 10 once.' },
                { type: 'mc', prompt: 'In Python, the line under an if statement has not been indented. What happens?', options: ['Python guesses which lines belong to the if', 'The program stops with an error', 'The if statement is ignored', 'The line runs twice'], answer: 1, why: 'Python uses indentation to know what belongs to the if. With nothing indented there is no block, so it reports an error.' },
                { type: 'fill', prompt: 'A programmer adds blank lines between the input, calculation and output sections of a program. What is the name of this readability technique?', accept: ['white space', 'whitespace', 'white-space', 'using white space', 'use of white space', 'use of whitespace', 'adding white space'], why: 'White space separates the blocks so that each part stands out. It has no effect on how the program runs.' },
              ],
            },
            {
              code: '2.1.2c', pages: '52', title: 'Comments that help',
              teach: [
                'A **comment** is a note for people. The computer ignores it completely.',
                'In pseudocode and in Python a comment starts with `#`. It can fill a line or follow a command. Java and C# use `//`.',
                'Good comments say why something is done, or what a whole block is for. A comment that only repeats the line in words is no help.',
                'Put one at the top of a program to say what it does, and one above each main block.',
                'Change the comment when you change the code. A wrong comment is worse than no comment.',
                'Putting `#` in front of a line also switches that line off, which is useful when you are testing.',
              ],
              example: {
                text: 'Three comments explain a taxi price: what the program does, where the 3 comes from, and why the first 2 km are skipped. For 9 km: 3 + (9 − 2) × 2 = 17. Without the comments, a reader would have to guess the rule.',
                lang: 'pseudo', code: '# Works out the cost of a taxi ride\nSET km TO 9\nSET cost TO 3   # fixed starting charge\n\n# The first 2 km are free\nIF km > 2 THEN\n    SET cost TO cost + (km - 2) * 2\nEND IF\nSEND cost TO DISPLAY', output: '17',
              },
              tip: 'Four readability techniques to remember: comments, descriptive names, indentation and white space.',
              questions: [
                { type: 'mc', prompt: 'A café program contains the line “if visits % 3 == 0:”. Which comment would help another programmer most?', options: ['# Check if visits MOD 3 is equal to 0', '# This line is an if statement', '# visits is a variable that we use', '# Every third visit earns a free drink'], answer: 3, why: 'A good comment explains why the code is there. The other comments only repeat what a programmer can already see in the line.' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'points = 0\nfor score in [2, 3, 4]:\n    points = points + score\n    # points = points * 2\nprint(points)', expect: '9', why: 'A line that starts with # is a comment, so Python ignores it and nothing is doubled. The unindented print runs once, after the loop.' },
                { type: 'fill', prompt: 'Which single symbol starts a comment in both Python and Pearson pseudocode?', accept: ['#', 'hash', 'the # symbol', '# symbol', 'hash symbol', 'the hash symbol', 'hash sign', 'hashtag', 'a hash'], why: 'Everything after # on that line is ignored when the program runs.' },
              ],
            },
          ],
        },
      ],
      words: [
        { term: 'readability', def: 'How easily a person can follow and understand code.', code: '2.1.2' },
        { term: 'identifier', also: ['identifiers'], def: 'The name given to a variable, constant or subprogram.', code: '2.1.2' },
        { term: 'block of code', also: ['blocks of code'], def: 'A group of lines that belong together, such as the body of a loop.', code: '2.1.2b' },
        { term: 'indentation', also: ['indent'], def: 'Starting a line further to the right to show which block it is in.', code: '2.1.2b' },
        { term: 'white space', def: 'Blank lines and gaps that separate parts of the code for the reader.', code: '2.1.2b' },
        { term: 'comment', also: ['comments'], def: 'A note in the code for people. The computer ignores it.', code: '2.1.2c' },
      ],
    },
    {
      n: 7, title: 'Strings', page: 54, lastPage: 61,
      goal: 'Read, search, cut up and join pieces of text.',
      lessons: [
        {
          title: 'Reading a string',
          ideas: [
            {
              code: '2.3.3', pages: '54–55', title: 'Characters, indexes and length',
              teach: [
                'A **string** is a row of characters: letters, digits, spaces and punctuation, all treated as text.',
                'Put quotation marks around it, single or double, but the same at both ends. Without them, the computer thinks the word is a variable name.',
                'Every character has an **index**, its position number. Counting starts at 0, so the first character is `word[0]`.',
                '`LENGTH(word)` in pseudocode, or `len(word)` in Python, counts all the characters. Spaces count too.',
                'The last index is always the length minus 1. Asking for an index beyond that is an error.',
              ],
              table: { head: ['Index', '0', '1', '2', '3', '4', '5'], rows: [['Character', 'm', 'a', 'r', 'k', 'e', 't']] },
              example: {
                text: 'The word is market. Index 0 is m. There are 6 characters, so LENGTH gives 6. The last index is 6 − 1 = 5, which is t. In Python the last line would be `print(word[len(word) - 1])`.',
                lang: 'pseudo', code: 'SET word TO "market"\nSEND word[0] TO DISPLAY\nSEND LENGTH(word) TO DISPLAY\nSEND word[LENGTH(word) - 1] TO DISPLAY', output: 'm\n6\nt',
              },
              tip: 'Write the index numbers above the letters, starting from 0, before you answer a string question.',
              questions: [
                { type: 'mc', prompt: 'What is the length of the string "Byte"?', options: ['3', '4', '5', '0'], answer: 1, why: 'The string has four characters: B, y, t and e. The last index is 3, but the length is 4.' },
                { type: 'fill', prompt: 'What does LENGTH("Hi Sam") give?', accept: ['6', 'six'], why: 'The space is a character too: H, i, space, S, a, m makes 6.' },
                { type: 'trace', lang: 'python', prompt: 'In Python, + joins strings. What does this program print?', code: 'place = "Madrid"\nprint(place[2] + place[0])', expect: 'dM', why: 'Counting from 0, index 2 is d and index 0 is M. They are joined in the order written.' },
                { type: 'fill', prompt: 'A string has 30 characters. What is the index of its last character?', accept: ['29', 'twenty-nine', 'twenty nine'], why: 'Indexes start at 0, so 30 characters use the indexes 0 to 29.' },
              ],
            },
            {
              code: '2.3.3b', pages: '55–56', title: 'Visiting every character',
              teach: [
                '**String traversal** means using a loop to visit each character in turn.',
                'With an index: `FOR i FROM 0 TO LENGTH(word) - 1 DO`, then use `word[i]`. The `- 1` is needed because the last index is one less than the length.',
                'In Python write `for i in range(len(word)):`. Do not subtract 1 here, because `range` already stops before its end number.',
                'Without an index: `FOR EACH letter FROM word DO`, or `for letter in word:` in Python. This is simpler when you do not need to know the position.',
                'Inside the loop you can test, count or copy each character.',
              ],
              example: {
                text: 'Count the letter e in cheese. The indexes run from 0 to 5. The letters are c, h, e, e, s, e. count goes up at indexes 2, 3 and 5, so the answer is 3.',
                lang: 'pseudo', code: 'SET word TO "cheese"\nSET count TO 0\nFOR i FROM 0 TO LENGTH(word) - 1 DO\n    IF word[i] = "e" THEN\n        SET count TO count + 1\n    END IF\nEND FOR\nSEND count TO DISPLAY', output: '3',
              },
              questions: [
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'word = "mississippi"\ncount = 0\nfor letter in word:\n    if letter == "s":\n        count = count + 1\nprint(count)', expect: '4', why: 'The loop visits all 11 letters and adds 1 for each s. There are two pairs of s, so count ends at 4.' },
                { type: 'mc', prompt: 'A pseudocode loop is written FOR i FROM 0 TO LENGTH(word) DO, and uses word[i] inside. What goes wrong?', options: ['The first character of the word is missed', 'The last character of the word is missed', 'The loop goes round and never ends', 'The last pass uses an index that is too big'], answer: 3, why: 'For a word of 5 letters the loop would reach index 5, but the last letter is at index 4. The end value should be LENGTH(word) - 1.' },
                { type: 'order', prompt: 'Put the lines in order. The program reads a sentence first, then sets up a counter, and counts the spaces.', lines: ['text = input()', 'spaces = 0', 'for letter in text:', '    if letter == " ":', '        spaces = spaces + 1', 'print(spaces)'], why: 'The text comes first and the counter starts at 0. Each letter is tested inside the loop, and the result is printed once at the end.' },
              ],
            },
          ],
        },
        {
          title: 'Cutting, changing and joining',
          ideas: [
            {
              code: '2.3.3c', pages: '56–58', title: 'Taking part of a string',
              teach: [
                '**Slicing** copies part of a string. The piece you get is called a **substring**.',
                'In Python, `word[2:5]` starts at index 2 and stops before index 5. So it takes indexes 2, 3 and 4.',
                'The length of the slice is stop minus start: 5 − 2 = 3 characters.',
                'Leave out the start to begin at the front: `word[:3]`. Leave out the stop to go to the end: `word[3:]`.',
                'The original string does not change, so store the slice in a variable.',
                '`split()` cuts a string into a list of pieces: `"red,blue".split(",")` gives `["red", "blue"]`. With empty brackets it cuts at the spaces.',
              ],
              example: {
                text: 'A booking code holds a city, a month and a day. The city is indexes 0, 1, 2, so use [:3]. The month is indexes 3 and 4, so use [3:5]. The day is everything from index 5.',
                lang: 'python', code: 'code = "PAR0724"\nprint(code[:3])\nprint(code[3:5])\nprint(code[5:])', output: 'PAR\n07\n24',
              },
              tip: 'Pearson pseudocode has no slice command. Loop over the indexes you want and join the characters with &.',
              questions: [
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'word = "COMPUTER"\nlast = len(word) - 1\nprint(word[1] + word[last] + word[3:5])', expect: 'ORPU', why: 'Indexing starts at 0, so word[1] is O and the last letter is at index 7. The slice [3:5] takes indexes 3 and 4 but stops before 5.' },
                { type: 'mc', prompt: 'word holds "notebook". Which slice gives "note"?', options: ['word[0:3]', 'word[1:4]', 'word[0:4]', 'word[4:]'], answer: 2, why: 'note is at indexes 0, 1, 2 and 3. The stop number must be one past the last index you want, so it is 4.' },
                { type: 'fill', prompt: 'word holds "football". What does word[4:] give?', accept: ['ball'], why: 'f, o, o, t are indexes 0 to 3, so index 4 is b. With no stop number the slice runs to the end.' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'line = "bring your own lunch"\nparts = line.split()\nprint(parts[1])', expect: 'your', why: 'split() cuts at the spaces to give four words. Index 0 is bring, so index 1 is your.' },
              ],
            },
            {
              code: '2.3.3d', pages: '57–60', title: 'Changing case, searching and comparing',
              teach: [
                'A computer treats `"A"` and `"a"` as different characters, so `"Yes" == "yes"` is False.',
                'In Python, `text.lower()` gives a copy in small letters and `text.upper()` gives a copy in capitals.',
                'These do not change the original. To keep the result, store it: `text = text.lower()`.',
                'If capitals should not matter, change the case first and then compare: `if answer.lower() == "yes":`.',
                '`in` tests whether one string appears inside another: `"art" in "party"` is True. Case matters here too.',
                'You can also use `<` and `>` with strings. For words in the same case, that means dictionary order.',
              ],
              example: {
                text: 'The user typed YES. A direct comparison with "yes" is False. After lower() both sides match, so it is True. Capital E then capital S does appear inside YES, so the last line is True.',
                lang: 'python', code: 'reply = "YES"\nprint(reply == "yes")\nprint(reply.lower() == "yes")\nprint("ES" in reply)', output: 'False\nTrue\nTrue',
              },
              tip: 'You may be asked why input is changed to upper case. The reason: it then matches the stored data however the user types it.',
              questions: [
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'title = "Good Morning"\nprint("morning" in title)', expect: 'False', why: 'The string contains Morning with a capital M. A small m is a different character, so there is no match.' },
                { type: 'trace', lang: 'python', prompt: 'Be careful: is the result of upper() stored? What does this program print?', code: 'name = "ada"\nname.upper()\nprint(name == "ADA")', expect: 'False', why: 'upper() makes a new string but nothing keeps it, so name still holds ada. The line should be name = name.upper() to change the variable.' },
                { type: 'mc', prompt: 'City names are stored in capitals. Why does a program change the user’s input to upper case before searching?', options: ['Capital letters use less memory than small ones', 'The match then works for any mix of capitals', 'It corrects any spelling mistakes in the name', 'Strings can only be compared in capitals'], answer: 1, why: 'paris, Paris and PARIS all become PARIS, so each one matches the stored name. Spelling mistakes would still fail.' },
                { type: 'fill', prompt: 'Which Python string method gives a copy with every letter in small letters? Give the name of the method.', accept: ['lower', 'lower()', '.lower()', '.lower', 'str.lower', 'str.lower()', 'text.lower()'], why: 'text.lower() returns the text in small (lower case) letters. upper() does the opposite.' },
              ],
            },
            {
              code: '2.3.3e', pages: '59–60', title: 'Joining strings together',
              teach: [
                '**Concatenation** means joining strings end to end. Pseudocode uses `&` and Python uses `+`.',
                'No space is added for you: `"Sun" & "day"` gives Sunday. If you want a space, put it inside the quotes.',
                'Order matters. `text & c` adds c at the end. `c & text` puts it at the front.',
                'Pseudocode turns a number into text when you use `&`. Python does not: write `"Age: " + str(12)`, because `"Age: " + 12` is an error.',
                'To build a string in a loop, start with an empty string `""` and join one piece on each pass.',
                'Formatting controls how a value looks: `"{:.2f}".format(4.5)` gives 4.50.',
              ],
              example: {
                text: 'Join a name, some words and a number. The spaces are inside the quotes, before and after the words. Pseudocode converts 7 for you. In Python: `print(name + " is on level " + str(level))`.',
                lang: 'pseudo', code: 'SET name TO "Lena"\nSET level TO 7\nSEND name & " is on level " & level TO DISPLAY', output: 'Lena is on level 7',
              },
              tip: 'Watch for missing spaces. Read your joined message aloud, exactly as it is written.',
              questions: [
                { type: 'trace', lang: 'pseudo', prompt: 'What is displayed?', code: 'SET word TO "planet"\nSET out TO ""\nFOR EACH c FROM word DO\n    IF c <> "a" THEN\n        SET out TO c & out\n    END IF\nEND FOREACH\nSEND out TO DISPLAY', expect: 'tenlp', why: 'Each letter is joined to the front of out, which reverses the word, and the letter a is skipped. Writing out & c would keep the original order.' },
                { type: 'mc', prompt: 'The Python line print("Score: " + 8) stops with an error. Which change fixes it?', options: ['print("Score: " & 8)', 'print(Score: + 8)', 'print("Score: " + int(8))', 'print("Score: " + str(8))'], answer: 3, why: 'Python’s + can only join a string to another string, so the number 8 must become text with str().' },
                { type: 'fill', prompt: 'Which symbol joins two strings in Pearson pseudocode?', accept: ['&', 'ampersand', 'the & symbol', '& symbol'], why: 'Pearson pseudocode uses & for joining. The + symbol is kept for adding numbers.' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'a = "10"\nb = 5\nprint(a + str(b))', expect: '105', why: 'str(b) is the text "5". Joining "10" and "5" gives 105. Nothing is added up.' },
              ],
            },
          ],
        },
      ],
      words: [
        { term: 'string', also: ['strings'], def: 'A row of characters treated as text and written inside quotation marks.', code: '2.3.3' },
        { term: 'index', also: ['indexes', 'indices'], def: 'The position number of an item. The first item has index 0.', code: '2.3.3' },
        { term: 'string traversal', def: 'Using a loop to visit every character of a string in turn.', code: '2.3.3b' },
        { term: 'slicing', also: ['slice'], def: 'Copying part of a string by giving a start index and a stop index.', code: '2.3.3c' },
        { term: 'substring', also: ['substrings'], def: 'A piece of a longer string.', code: '2.3.3c' },
        { term: 'concatenation', also: ['concatenate'], def: 'Joining strings end to end, with & in pseudocode or + in Python.', code: '2.3.3e' },
      ],
    },
    {
      n: 8, title: 'Data structures', page: 62, lastPage: 69,
      goal: 'Keep related values together in arrays and records, and search through them.',
      lessons: [
        {
          title: 'One-dimensional arrays',
          ideas: [
            {
              code: '2.3.2', pages: '62–64', title: 'One name for many values',
              teach: [
                'A **data structure** stores related values together under one name. An **array** is a numbered row of values.',
                'Each value is an **element**. Its index gives its position, counting from 0. All elements of an array have the same data type.',
                '`SET temps TO [12, 15, 9]` makes an array. `temps[1]` is 15. `SET temps[1] TO 16` changes only that element.',
                '`LENGTH(temps)` or `len(temps)` counts the elements. The last index is one less.',
                'In many languages an array is **static**: its size is fixed. Python uses a list, which is **dynamic**: it can grow, for example with `temps.append(20)`.',
                'A Python list may also mix data types, which an array may not.',
              ],
              example: {
                text: 'scores starts as 5, 8, 6. The second line replaces the element at index 0, so scores becomes 9, 8, 6. No element was added, so the length is still 3.',
                lang: 'pseudo', code: 'SET scores TO [5, 8, 6]\nSET scores[0] TO 9\nSEND scores[0] TO DISPLAY\nSEND LENGTH(scores) TO DISPLAY', output: '9\n3',
              },
              tip: 'Do not mix up the index and the value. In [12, 15, 9] the value 9 is at index 2.',
              questions: [
                { type: 'mc', prompt: 'What does it mean to say that an array is static?', options: ['Its size is fixed when it is created', 'Its values can never be changed', 'It can hold only whole numbers', 'It can be used only once'], answer: 0, why: 'Static describes the size. You can still replace the value of any element.' },
                { type: 'fill', prompt: 'An array holds 12 elements. What is the highest index you can use?', accept: ['11', 'eleven'], why: 'Indexes start at 0, so 12 elements have the indexes 0 to 11.' },
                { type: 'trace', lang: 'pseudo', prompt: 'What is displayed?', code: 'SET a TO [4, 7, 1]\nSET a[1] TO a[0] + a[2]\nSEND a[1] TO DISPLAY', expect: '5', why: 'a[0] is 4 and a[2] is 1. Their sum, 5, replaces the 7 at index 1.' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'queue = ["Ali", "Bea"]\nqueue.append("Cy")\nprint(queue[2], len(queue))', expect: 'Cy 3', why: 'append puts Cy at the end. That is index 2, and the list now has 3 elements.' },
              ],
            },
            {
              code: '2.3.2b', pages: '62–64', title: 'Looping through an array',
              teach: [
                'A loop can visit every element, so the same few lines work for 5 values or 5000.',
                'Use an index when you need the position or want to change elements: `FOR i FROM 0 TO LENGTH(marks) - 1 DO`.',
                'Use `FOR EACH mark FROM marks DO` when you only need the values. In Python: `for mark in marks:`.',
                'For a total, start at 0 and add each element. For an average, divide the total by the length after the loop.',
                'For the largest value, start with the first element. Replace it each time you meet a bigger one.',
                'Do not start the largest at 0. If every value were negative, 0 would win, and 0 is not in the array.',
              ],
              example: {
                text: 'Find the warmest night: −4, −9, −2, −7. best starts at −4. −9 is not bigger. −2 is bigger, so best becomes −2. −7 is not bigger. The answer is −2.',
                lang: 'pseudo', code: 'SET nights TO [-4, -9, -2, -7]\nSET best TO nights[0]\nFOR EACH t FROM nights DO\n    IF t > best THEN\n        SET best TO t\n    END IF\nEND FOREACH\nSEND best TO DISPLAY', output: '-2',
              },
              questions: [
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'times = [31, 28, 35, 26, 30]\nx = times[0]\nfor t in times:\n    if t < x:\n        x = t\nprint(x)', expect: '26', why: 'x is replaced each time a smaller value appears: 31, then 28, then 26. The program finds the smallest.' },
                { type: 'mc', prompt: 'A program must add 5 to every element of an array. Why is a loop with an index a better choice than FOR EACH?', options: ['FOR EACH visits only the first element', 'FOR EACH cannot be used with numbers', 'The index says where to store each new value', 'An index loop does not need to know the length'], answer: 2, why: 'FOR EACH gives you a copy of each value. To change the array you need its position, as in SET marks[i] TO marks[i] + 5.' },
                { type: 'order', prompt: 'Put the lines in order. The program sets up the array first, then finds the average and displays it once.', lines: ['SET marks TO [6, 9, 3]', 'SET total TO 0', 'FOR EACH mark FROM marks DO', '    SET total TO total + mark', 'END FOREACH', 'SEND total / LENGTH(marks) TO DISPLAY'], why: 'The total must be complete before it is divided, so the division comes after the loop.' },
                { type: 'trace', lang: 'pseudo', prompt: 'What is displayed?', code: 'SET stock TO [3, 0, 8, 0, 0]\nSET n TO 0\nFOR i FROM 0 TO LENGTH(stock) - 1 DO\n    IF stock[i] = 0 THEN\n        SET n TO n + 1\n    END IF\nEND FOR\nSEND n TO DISPLAY', expect: '3', why: 'n counts the elements that are equal to 0. They are at indexes 1, 3 and 4.' },
              ],
            },
            {
              code: '2.3.2c', pages: '65', title: 'Searching an array',
              teach: [
                'A **linear search** starts at the first element and checks each one until it finds the target or reaches the end.',
                'Keep a Boolean flag, such as `found`, that starts as False. Set it to True when the target matches.',
                'The loop needs two conditions joined with AND: the item is not found yet, and there are still elements left.',
                'Move the index on only when the item does not match. Then, after the loop, the index still points at the item.',
                'It works on data in any order, but it can be slow. If the item is missing, every element has been checked.',
                'Python has a shortcut for a yes or no answer: `if name in names:`.',
              ],
              example: {
                text: 'Look for Kai. Index 0 is Rosa: no, so i becomes 1. Index 1 is Femi: no, so i becomes 2. Index 2 is Kai: found becomes True and i stays at 2. The loop stops without checking Ines.',
                lang: 'pseudo', code: 'SET names TO ["Rosa", "Femi", "Kai", "Ines"]\nSET found TO FALSE\nSET i TO 0\nWHILE found = FALSE AND i < LENGTH(names) DO\n    IF names[i] = "Kai" THEN\n        SET found TO TRUE\n    ELSE\n        SET i TO i + 1\n    END IF\nEND WHILE\nIF found = TRUE THEN\n    SEND "Found at index " & i TO DISPLAY\nELSE\n    SEND "Not in the list" TO DISPLAY\nEND IF', output: 'Found at index 2',
              },
              tip: 'Always write both endings: a message for found and a message for not found. A search with only one of them is not finished.',
              questions: [
                { type: 'mc', prompt: 'A search loop begins WHILE found = FALSE AND i < LENGTH(names) DO. What is the second condition for?', options: ['It stops the loop when the item is found', 'It puts the names in order before searching', 'It stops the loop when the item is missing', 'It counts how many of the names match'], answer: 2, why: 'If the item is missing, found never becomes true. The second condition ends the loop when no elements are left.' },
                { type: 'fill', prompt: 'An array has 80 elements. The item is not in it. How many elements does a linear search check before it can say so?', accept: ['80', 'eighty', 'all 80', '80 elements'], why: 'The item could be anywhere, so every one of the 80 elements must be checked.' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'codes = [14, 52, 37, 90]\ni = 0\nwhile i < len(codes) and codes[i] != 37:\n    i = i + 1\nprint(i)', expect: '2', why: 'i moves on while the element is not 37. codes[2] is 37, so the loop stops with i at 2.' },
                { type: 'order', prompt: 'Put the Python lines in order. The program says whether 7 is in the list. The first line is already in the right place.', lines: ['numbers = [3, 7, 5]', 'found = False', 'for n in numbers:', '    if n == 7:', '        found = True', 'print(found)'], why: 'The flag starts as False before the loop. It changes to True on a match, and is printed only after every element has been visited.' },
              ],
            },
          ],
        },
        {
          title: 'Tables and records',
          ideas: [
            {
              code: '2.3.2d', pages: '65–68', title: 'Two-dimensional arrays',
              teach: [
                'A **two-dimensional array** is a table with rows and columns. It is an array in which every element is another array.',
                'You need two indexes, the row first and then the column. Both start at 0.',
                'Pseudocode writes `rain[1, 2]`. Python writes `rain[1][2]`. Both mean the second row, third column.',
                '`LENGTH(rain)` is the number of rows. `LENGTH(rain[0])` is the number of columns.',
                'To visit every value, use nested loops: the outer loop picks the row and the inner loop goes along the columns.',
              ],
              table: { head: ['rain', 'Column 0', 'Column 1', 'Column 2'], rows: [['Row 0', '3', '0', '5'], ['Row 1', '2', '7', '1']] },
              example: {
                text: 'rain[1, 1] means row 1, column 1, which is 7. Then the nested loops add row 0 (3 + 0 + 5 = 8) and row 1 (2 + 7 + 1 = 10), giving 18.',
                lang: 'pseudo', code: 'SET rain TO [[3, 0, 5], [2, 7, 1]]\nSEND rain[1, 1] TO DISPLAY\nSET total TO 0\nFOR row FROM 0 TO 1 DO\n    FOR col FROM 0 TO 2 DO\n        SET total TO total + rain[row, col]\n    END FOR\nEND FOR\nSEND total TO DISPLAY', output: '7\n18',
              },
              tip: 'Say “row, then column” each time. Swapping the two indexes is the most common mistake here.',
              questions: [
                { type: 'mc', prompt: 'Which structure naturally represents a grid of seats?', options: ['Single Boolean', 'One-dimensional array', 'Two-dimensional array', 'Single character'], answer: 2, why: 'A two-dimensional array uses two indexes, such as row and column.' },
                { type: 'trace', lang: 'pseudo', prompt: 'Indexes start at 0 and are given as [row, column]. What is displayed?', code: 'SET grid TO [[3, 8, 1], [6, 2, 9], [4, 7, 5]]\nSET total TO 0\nFOR i FROM 0 TO 2 DO\n    SET total TO total + grid[i, 2 - i]\nEND FOR\nSEND total TO DISPLAY', expect: '7', why: 'The loop visits [0, 2], [1, 1] and [2, 0]. That is the diagonal from top right to bottom left: 1 + 2 + 4 = 7.' },
                { type: 'mc', prompt: 'In Python, `sales` has one row for each shop and one column for each day. Which expression gives the first shop’s sales on the fourth day?', options: ['sales[0][3]', 'sales[3][0]', 'sales[1][4]', 'sales[4][1]'], answer: 0, why: 'The row comes first and both indexes start at 0, so the first shop is row 0 and the fourth day is column 3.' },
                { type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'games = [["Zed", 4], ["Ola", 9], ["Kit", 6]]\nfor row in range(len(games)):\n    if games[row][1] > 8:\n        print(games[row][0])', expect: 'Ola', why: 'Column 1 holds the scores and only 9 is over 8. The program then prints column 0 of that same row.' },
              ],
            },
            {
              code: '2.3.2e', pages: '68–69', title: 'Records',
              teach: [
                'A **record** keeps different facts about one thing together, such as everything a shop knows about one bike.',
                'Each fact is a **field**. A field has a name and its own data type, so one record can mix strings, numbers and Booleans.',
                'An array is different: all its elements have the same type and are found by index.',
                'In a table of data, each row is one record and each column is one field.',
                'To store many bikes, use an array of records and loop through it.',
                'Basic Python has no record type. A dictionary works well: `bike["brand"]`. A list with the fields in a fixed order is another way.',
              ],
              table: { head: ['Field', 'Data type', 'Example'], rows: [['brand', 'String', 'Trekko'], ['gears', 'Integer', '21'], ['price', 'Real', '249.50'], ['in_stock', 'Boolean', 'True']] },
              example: {
                text: 'One pet is one record with three fields: a string, an integer and a Boolean. The program finds a field by its name, adds 1 to the age, and prints two fields.',
                lang: 'python', code: 'pet = {"name": "Milo", "age": 4, "vaccinated": True}\npet["age"] = pet["age"] + 1\nprint(pet["name"], pet["age"])', output: 'Milo 5',
              },
              tip: 'When you design a record, list every field with its data type. Choose a string for codes and phone numbers.',
              questions: [
                { type: 'mc', prompt: 'A club stores a name, an age and whether the fee is paid for each of its 60 members. Which data structure fits best?', options: ['A two-dimensional array of integers', 'An array of 60 member records', 'One string holding every member', 'One record with 60 age fields'], answer: 1, why: 'A record can group fields of different types for one member, and an array lets a loop go through all 60 of those records.' },
                { type: 'fill', prompt: 'A film record holds a title, a length in minutes and an age rating. What is the general name for each of these three items in the record?', accept: ['field', 'fields', 'a field'], why: 'A field is one named piece of data inside a record. Each field has its own data type.' },
                { type: 'mc', prompt: 'What can a record do that an array cannot?', options: ['Hold more than one value at a time', 'Be used inside a loop', 'Keep all its values in memory', 'Hold values of different types'], answer: 3, why: 'All elements of an array share one data type. Each field of a record has its own.' },
                { type: 'trace', lang: 'python', prompt: 'This program loops through a list of records. What does it print?', code: 'plants = [{"name": "fern", "cm": 30}, {"name": "ivy", "cm": 85}]\nfor plant in plants:\n    if plant["cm"] > 50:\n        print(plant["name"])', expect: 'ivy', why: 'Each pass takes one record. Only ivy has a cm field above 50, so only its name field is printed.' },
              ],
            },
          ],
        },
      ],
      words: [
        { term: 'data structure', also: ['data structures'], def: 'A way of storing related values together under one name.', code: '2.3.2' },
        { term: 'array', also: ['arrays'], def: 'A numbered set of values with one name and one data type.', code: '2.3.2' },
        { term: 'element', also: ['elements'], def: 'One value in an array, found by its index.', code: '2.3.2' },
        { term: 'static', def: 'Fixed in size. A static array cannot grow or shrink.', code: '2.3.2' },
        { term: 'dynamic', def: 'Able to grow or shrink while the program runs, like a Python list.', code: '2.3.2' },
        { term: 'linear search', def: 'Checking each element in turn from the start until the item is found or the data ends.', code: '2.3.2c' },
        { term: 'two-dimensional array', also: ['two-dimensional arrays', '2D array'], def: 'A table of values, found with a row index and then a column index.', code: '2.3.2d' },
        { term: 'record', also: ['records'], def: 'A set of named fields about one thing. The fields can have different data types.', code: '2.3.2e' },
        { term: 'field', also: ['fields'], def: 'One named piece of data in a record.', code: '2.3.2e' },
      ],
    },
  ],
  quiz: [
    { idea: '2.5.1', type: 'trace', lang: 'python', prompt: 'In Python, % is MOD and // is DIV. What does this program print?', code: 'n = 472\nresult = 0\nwhile n > 0:\n    result = result * 10 + n % 10\n    n = n // 10\nprint(result)', expect: '274', why: 'n % 10 takes the last digit and n // 10 removes it. Building the result from 2, then 7, then 4 reverses the number.' },
    { idea: '2.3.1b', type: 'trace', lang: 'python', prompt: 'What does this program print?', code: 'code = "B4-K7-2"\ntotal = 0\nfor ch in code:\n    if ch >= "0" and ch <= "9":\n        total = total + int(ch)\nprint(total)', expect: '13', why: 'Only the digit characters pass the test. Each one is turned into an integer before it is added: 4 + 7 + 2 = 13.' },
    { idea: '2.3.2b', type: 'order', prompt: 'The array times holds race times. Put the lines in order so that best ends up holding the fastest (smallest) time.', lines: ['SET best TO times[0]', 'FOR EACH t FROM times DO', '    IF t < best THEN', '        SET best TO t', '    END IF', 'END FOREACH'], why: 'best starts as a real value from the array. Each time is compared with it, and a smaller time replaces it.' },
    { idea: '2.5.3', type: 'mc', prompt: 'A loop must keep asking until the user enters Y or N. Which condition belongs after WHILE?', options: ['choice = "Y" OR choice = "N"', 'choice <> "Y" OR choice <> "N"', 'NOT (choice = "Y" AND choice = "N")', 'choice <> "Y" AND choice <> "N"'], answer: 3, why: 'Keep asking while the choice is not Y and also not N. With OR the condition would always be true, because no answer can be both letters.' },
    { idea: '2.3.2d', type: 'fill', prompt: 'In Pearson pseudocode, the array marks has one row for each student and one column for each test. Write the expression for the third student’s first test.', accept: ['marks[2, 0]', 'marks[2,0]', 'marks [2, 0]', 'marks [2,0]', 'marks[2][0]', 'marks[2 , 0]', 'marks[ 2, 0 ]', 'marks[2 ,0]'], why: 'The row comes first and both indexes start at 0, so the third student is row 2 and the first test is column 0.' },
    { idea: '2.2.2f', type: 'mc', prompt: 'SET n TO 1 is followed by WHILE n <> 10 DO, and the only line in the loop is SET n TO n + 2. What is wrong?', options: ['n goes from 9 to 11, so the loop never ends', 'The loop body never runs', 'The loop stops one pass too early', 'n is never changed inside the loop'], answer: 0, why: 'n takes only odd values, so it is never equal to 10. The condition n < 10 would stop the loop safely.' },
    { idea: '2.3.3c', type: 'trace', lang: 'python', prompt: 'A school builds usernames with this program. What does it print?', code: 'surname = "Okafor"\nyear = 2011\nuser = surname[:3].lower() + str(year)[2:]\nprint(user)', expect: 'oka11', matchCase: true, why: 'The slice [:3] takes Oka and lower() makes it oka. The year becomes text, and [2:] keeps the characters from index 2, which are 11.' },
  ],
};
