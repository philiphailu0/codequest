// Unit 2 · Programming, part b: chapters 9–11. Our own words; see WRITING_GUIDE.md.
export default {
  chapters: [
    {
      n: 9, title: 'Input/output', page: 70, lastPage: 81,
      goal: 'Ask for data clearly, check it before you use it, and keep it in a text file.',
      lessons: [
        {
          title: 'Asking and checking',
          ideas: [
            {
              code: '2.4.1', pages: '70', title: 'Responding to user input',
              teach: [
                'A good program tells people what to type, checks it, and then gives a clear reply.',
                'Show a **prompt** before each input: a short message that says what you want and in what form, such as `Enter your age in whole years`.',
                'Python reads everything as text. `int()` turns it into a whole number. In pseudocode you name the type: `RECEIVE age FROM (INTEGER) KEYBOARD`.',
                'Typing `ten` makes `int()` stop the program with an error. Test the text first: `text.isdigit()` is True when every character is a digit.',
                'To read many values, put the input inside a loop. A special value, such as 0, can mean "stop".',
                'Label your output. `Total: 24 tickets` makes sense on its own, but a lone `24` does not. If the input was wrong, say how to fix it.',
              ],
              example: {
                text: 'Rope costs 3 pounds a metre. The program asks, tests the text, and only then converts it. With 12 it works out 12 × 3 = 36. With `twelve` it would skip `int()` and show the help message, so it would not crash.',
                lang: 'python', inputs: ['12'],
                code: `print("How many metres of rope?")
text = input()
if text.isdigit():
    metres = int(text)
    print("Cost:", metres * 3, "pounds")
else:
    print("Please type a whole number, such as 5")`,
                output: 'How many metres of rope?\nCost: 36 pounds',
              },
              tip: 'Prompts and labels are easy marks. Give units too, such as pounds or metres.',
              questions: [
                {
                  type: 'mc', prompt: 'Why label an output value with its unit?',
                  options: ['To make the value clearer to the user', 'To change its data type', 'To encrypt the output', 'To make input unnecessary'],
                  answer: 0, why: 'Labels and units explain what a displayed value means.',
                },
                {
                  type: 'order', prompt: 'A program asks how many £8 tickets are wanted. It shows the cost if digits were typed, or a helpful message if not. Put the lines in order.',
                  lines: ['text = input("How many tickets? ")', 'if text.isdigit():', '    tickets = int(text)', '    print("Cost in pounds:", tickets * 8)', 'else:', '    print("Please enter a whole number")'],
                  why: 'The text is checked before int() is used, so typing letters cannot crash the program. Each branch gives the user a clear response.',
                },
                {
                  type: 'trace', lang: 'pseudo', prompt: 'The user enters 5, then 8, then 0. What is displayed?',
                  code: `SET count TO 0
REPEAT
    RECEIVE n FROM (INTEGER) KEYBOARD
    SET count TO count + 1
UNTIL n = 0
SEND count TO DISPLAY`,
                  inputs: ['5', '8', '0'], expect: '3',
                  why: 'REPEAT…UNTIL tests at the end of each pass, so the 0 that stops the loop has already been counted.',
                },
                {
                  type: 'mc', prompt: 'A program shows an empty screen and waits for the user to type a date. Which change helps the user most?',
                  options: ['Turn the date into an integer', 'Read the date a second time', 'Show the time after the date is typed', 'Ask for the date in the form DD/MM/YYYY'],
                  answer: 3, why: 'A prompt says what to type and in what form, so the user is less likely to make a mistake.',
                },
              ],
            },
            {
              code: '2.4.2', pages: '70', title: 'Why programs check input',
              teach: [
                '**Validation** is an automatic check that data is sensible and follows the rules before the program uses it.',
                'If bad data goes in, bad results come out, however good the code is. Programmers call this **garbage in, garbage out**.',
                'Unchecked input can give a wrong answer or crash the program. With validation, the program rejects bad data, explains the problem and asks again.',
                'Validation cannot prove that data is true. If you are 15 but type 16, a check for ages 5 to 18 accepts it, because 16 is possible.',
                'Each check asks one question. Choose the check that fits the data, and use two or more when you need them.',
              ],
              table: {
                head: ['Check', 'The question it asks'],
                rows: [['Range', 'Is it between the limits?'], ['Presence', 'Was anything typed at all?'], ['Length', 'Is the number of characters allowed?'], ['Look-up', 'Is it on the list of allowed values?']],
              },
              example: {
                text: 'A gym form asks for height in centimetres and accepts 100 to 230. One member types 1700 by mistake. 1700 is above 230, so it is rejected. Another member is 170 cm tall but types 107. This is between the limits, so it is accepted even though it is wrong. The check stops impossible data, not untrue data.',
              },
              tip: 'Never write that validation makes data "correct". Write that it makes data sensible or reasonable.',
              questions: [
                {
                  type: 'fill', prompt: 'What is the name for an automatic check that input is sensible and follows the rules?',
                  accept: ['validation', 'data validation', 'input validation', 'validating', 'a validation check', 'validation check'],
                  why: 'Validation tests data before the program uses it. It checks that the data is reasonable, not that it is true.',
                },
                {
                  type: 'mc', prompt: 'A form accepts birth years from 1950 to 2020. Omar was born in 2010 but types 2001. What happens?',
                  options: ['It is rejected, because it is not true', 'It is accepted, because it is in range', 'It is changed to 2010 by the check', 'It is rejected, because it is too low'],
                  answer: 1, why: '2001 is a possible year, so the check accepts it. Validation cannot know the real birth year.',
                },
                {
                  type: 'mc', prompt: 'A shop sells T-shirts in sizes S, M and L only. Which check fits the size box best?',
                  options: ['Range check', 'Presence check', 'Look-up check', 'Length check'],
                  answer: 2, why: 'There is a short list of allowed values, so the program should look for the input in that list. A length check would also let X through.',
                },
                {
                  type: 'order', prompt: 'A program calculates a price from a quantity. Put the steps in order so that only good data is used.',
                  lines: ['Ask the user for the quantity', 'Read what the user types', 'Test the quantity against the rule', 'If it breaks the rule, explain and ask again', 'Use the accepted quantity to calculate the price'],
                  why: 'The check comes after the input and before the calculation, so bad data never reaches the calculation.',
                },
              ],
            },
            {
              code: '2.4.2b', pages: '70–71', title: 'Range check',
              teach: [
                'A **range check** accepts a value only if it lies between a lowest and a highest limit.',
                'To test for good data, join two comparisons with AND: `age >= 5 AND age <= 17`. Both must be true.',
                'To test for bad data, use OR: `age < 5 OR age > 17`. One of them is enough to reject the value.',
                'Put the bad-data test in a WHILE loop. The program asks again until the value is inside the range.',
                'You can also use a **flag**: a Boolean variable, such as `valid`, that starts as False and becomes True when good data arrives.',
                'Take care with the limits. Use `>=` and `<=` when the limits themselves are allowed.',
              ],
              example: {
                text: 'A restaurant takes bookings for 2 to 8 people. The flag `valid` starts as False, so the loop begins. First input 12: 12 >= 2 is true but 12 <= 8 is false, so the message appears and the loop repeats. Second input 4: both parts are true, `valid` becomes True and the loop ends.',
                lang: 'pseudo', inputs: ['12', '4'],
                code: `SET valid TO FALSE
WHILE valid = FALSE DO
    RECEIVE seats FROM (INTEGER) KEYBOARD
    IF seats >= 2 AND seats <= 8 THEN
        SET valid TO TRUE
    ELSE
        SEND "Choose from 2 to 8" TO DISPLAY
    END IF
END WHILE
SEND "Table booked for " & seats TO DISPLAY`,
                output: 'Choose from 2 to 8\nTable booked for 4',
              },
              tip: 'AND to accept, OR to reject. Mixing them up is the most common range check mistake.',
              questions: [
                {
                  type: 'mc', prompt: 'A range check can establish that a mark is…',
                  options: ['Believable in every real-world situation', 'Within the specified minimum and maximum', 'Entered by the correct person', 'Encrypted'],
                  answer: 1, why: 'A range check tests numeric bounds, not truth or identity.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'Marks from 1 to 10 are valid. The user types 0, then 11, then 10. What does the program print?',
                  code: `mark = int(input())
tries = 1
while mark < 1 or mark > 10:
    mark = int(input())
    tries = tries + 1
print(tries)`,
                  inputs: ['0', '11', '10'], expect: '3',
                  why: '0 and 11 are both out of range, so the loop asks again each time. 10 is a valid boundary value, so it is the third and last try.',
                },
                {
                  type: 'mc', prompt: 'A menu accepts choices 1 to 5. Which condition makes a WHILE loop keep asking only when the choice is invalid?',
                  options: ['choice < 1 AND choice > 5', 'choice > 1 OR choice < 5', 'choice >= 1 AND choice <= 5', 'choice < 1 OR choice > 5'],
                  answer: 3, why: 'An invalid choice is too low or too high. With AND the loop would never repeat, because no number is below 1 and above 5 at once.',
                },
                {
                  type: 'fill', prompt: 'A bakery accepts an order if `cakes >= 3 AND cakes <= 20`. How many of these five orders are accepted: 2, 3, 12, 20, 21?',
                  accept: ['3', 'three', '3 orders', 'three orders'],
                  why: '3, 12 and 20 are accepted. The limits 3 and 20 count because the condition uses >= and <=.',
                },
              ],
            },
          ],
        },
        {
          title: 'Three more checks',
          ideas: [
            {
              code: '2.4.2c', pages: '71', title: 'Presence check',
              teach: [
                'A **presence check** makes sure that something has been entered. It rejects an empty answer.',
                'If you press Enter without typing, the program receives an **empty string**: a string with no characters, written `""`.',
                'The check compares the input with `""`. A WHILE loop asks again for as long as they are equal.',
                'Set the variable to `""` before the loop. The condition is then true at the start, so the question is asked at least once.',
                'This check only asks "is there anything?" It accepts `x` or `???` as a name, so important boxes often need a second check.',
              ],
              example: {
                text: 'A vet’s program must have a pet’s name. `pet` starts empty, so the loop begins. The first time, the user just presses Enter: `pet` is still `""` and the question comes back. Then the user types Milo, `pet` is no longer empty, and the loop ends.',
                lang: 'pseudo', inputs: ['', 'Milo'],
                code: `SET pet TO ""
WHILE pet = "" DO
    SEND "Enter the name of the pet" TO DISPLAY
    RECEIVE pet FROM (STRING) KEYBOARD
END WHILE
SEND "Saved: " & pet TO DISPLAY`,
                output: 'Enter the name of the pet\nEnter the name of the pet\nSaved: Milo',
              },
              tip: '`""` has nothing between the quotes. `" "` holds a space, which is a character, so it passes the check.',
              questions: [
                {
                  type: 'trace', lang: 'python', prompt: 'The user presses Enter twice without typing, then types Oslo. What does the program print?',
                  code: `city = ""
asks = 0
while city == "":
    city = input()
    asks = asks + 1
print(asks, city)`,
                  inputs: ['', '', 'Oslo'], expect: '3 Oslo',
                  why: 'The two empty answers leave city equal to "", so the loop repeats. The third answer ends it.',
                },
                {
                  type: 'mc', prompt: 'A sign-up form uses only a presence check on its email box. Which entry does it reject?',
                  options: ['An empty box', 'The word hello', 'A single full stop', 'An email with no @ sign'],
                  answer: 0, why: 'A presence check rejects only an empty answer. The other three contain characters, so they pass.',
                },
                {
                  type: 'order', prompt: 'Put the pseudocode in order so that it keeps asking for a town until something is typed, then says thank you.',
                  lines: ['SET town TO ""', 'WHILE town = "" DO', '    RECEIVE town FROM (STRING) KEYBOARD', 'END WHILE', 'SEND "Thank you" TO DISPLAY'],
                  why: 'town must be empty before the loop so that the condition is true at the start. The message waits until the loop has ended.',
                },
                {
                  type: 'fill', prompt: 'What do we call a string that has no characters in it, written ""?',
                  accept: ['empty string', 'an empty string', 'empty', 'the empty string', 'null string', 'a null string', 'blank string', 'a blank string'],
                  why: 'A presence check compares the input with the empty string. If they are equal, nothing was typed.',
                },
              ],
            },
            {
              code: '2.4.2d', pages: '72', title: 'Length check',
              teach: [
                'A **length check** counts the characters in an input and accepts it only if that number is allowed.',
                'Use `LENGTH(text)` in pseudocode or `len(text)` in Python. Both count every character, including spaces.',
                'The rule can be exact (a PIN has 4 digits), a minimum (a password has at least 8 characters) or a range (a username has 3 to 10).',
                'Read the value as a string. If the code 0771 becomes an integer, it turns into 771 and the first zero is lost.',
                'The right length does not make the data right. `aaaa` and `7294` both have four characters, so a check for four accepts both.',
              ],
              example: {
                text: 'Usernames must have 3 to 10 characters. The user types Jo. `len("Jo")` gives 2. Is 2 >= 3? No, so the program goes to `else` and tells the user what is wrong. Showing the size helps the user to fix it.',
                lang: 'python', inputs: ['Jo'],
                code: `name = input()
size = len(name)
if size >= 3 and size <= 10:
    print("Username accepted")
else:
    print("Use 3 to 10 characters, not", size)`,
                output: 'Use 3 to 10 characters, not 2',
              },
              tip: 'Compare the length, not the string: `len(pin) == 4`, never `pin == 4`.',
              questions: [
                {
                  type: 'trace', lang: 'pseudo', prompt: 'The user types AB 12, with a space in the middle. What is displayed?',
                  code: `RECEIVE code FROM (STRING) KEYBOARD
SET missing TO 6 - LENGTH(code)
IF missing = 0 THEN
    SEND "OK" TO DISPLAY
ELSE
    SEND missing TO DISPLAY
END IF`,
                  inputs: ['AB 12'], expect: '1',
                  why: 'The space counts as a character, so the length is 5 and 6 - 5 = 1.',
                },
                {
                  type: 'mc', prompt: 'A password must have at least 8 characters. Which Python condition accepts it correctly?',
                  options: ['len(password) > 8', 'password >= 8', 'len(password) >= 8', 'len(password) == 8'],
                  answer: 2, why: '"At least 8" means 8 or more, so 8 itself must pass. The length is compared, not the password.',
                },
                {
                  type: 'mc', prompt: 'Lockers have 5-digit codes. Why should the program read a code as a string, not as an integer?',
                  options: ['Strings are always shorter than integers', 'Strings can be used in calculations', 'An integer cannot have five digits', 'A code such as 04182 keeps its first zero'],
                  answer: 3, why: 'As an integer, 04182 becomes 4182. The length would then be wrong and the code would not match.',
                },
                {
                  type: 'fill', prompt: 'What number does `len("Red fox")` give?',
                  accept: ['7', 'seven'],
                  why: 'There are 3 letters, 1 space and 3 more letters: 7 characters.',
                },
              ],
            },
            {
              code: '2.4.2e', pages: '71–72', title: 'Look-up check',
              teach: [
                'A **look-up check** compares the input with a stored list of allowed values and accepts it only if there is a match.',
                'Keep the allowed values in an array. If the list changes, you edit the array and nothing else.',
                'Set `found` to False, then compare the input with each item. When one matches, set `found` to True.',
                'Stop at a match or at the end of the array. The condition `found = FALSE AND i < LENGTH(colours)` covers both.',
                'Python has a short form: `if size in sizes:` or `while size not in sizes:`.',
                'Capital letters matter: `"m"` is not equal to `"M"`. In Python, `size.upper()` gives you the text in capitals to compare.',
              ],
              example: {
                text: 'A print shop has three colours. The user types green. Pass 1: `i` is 0 and red does not match. Pass 2: `i` is 1 and green matches, so `found` becomes True. The loop stops, and blue is never checked.',
                lang: 'pseudo', inputs: ['green'],
                code: `SET colours TO ["red", "green", "blue"]
RECEIVE choice FROM (STRING) KEYBOARD
SET found TO FALSE
SET i TO 0
WHILE found = FALSE AND i < LENGTH(colours) DO
    IF choice = colours[i] THEN
        SET found TO TRUE
    END IF
    SET i TO i + 1
END WHILE
IF found = TRUE THEN
    SEND "Colour accepted" TO DISPLAY
ELSE
    SEND "We do not have that colour" TO DISPLAY
END IF`,
                output: 'Colour accepted',
              },
              questions: [
                {
                  type: 'mc', prompt: 'Which input is best checked with a look-up check?',
                  options: ['The day of the week, typed in full', 'The surname of a new customer', 'The height of a plant in centimetres', 'A new password chosen by the user'],
                  answer: 0, why: 'Only seven values are allowed, so they fit in an array. The others have far too many possible values to list.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'A bus app checks a stop code. What does the program print?',
                  code: `stops = ["AX", "BT", "CM", "DK"]
code = "CM"
found = False
i = 0
while not found and i < len(stops):
    if code == stops[i]:
        found = True
    i = i + 1
print(i)`,
                  expect: '3',
                  why: 'The loop compares CM with AX, BT and CM. i goes up once for each comparison, so it is 3 when the loop stops.',
                },
                {
                  type: 'order', prompt: 'A program shows the days a shop is open, asks for one, keeps asking until the day is on the list, then confirms it. Put the lines in order.',
                  lines: ['days = ["Fri", "Sat", "Sun"]', 'print("Open on", days)', 'day = input("Which day? ")', 'while day not in days:', '    day = input("Closed then. Try again: ")', 'print("Booked for", day)'],
                  why: 'The list must exist before it is shown or searched. The loop ends only when the day is on the list, so the last line always has a good value.',
                },
              ],
            },
          ],
        },
        {
          title: 'Working with text files',
          ideas: [
            {
              code: '2.4.3', pages: '73–74', title: 'Writing to a text file',
              teach: [
                'A **text file** stores lines of characters on a drive, so the data is still there after the program ends.',
                'Variables and arrays are lost when a program stops. Data in a file can be used again without typing it again.',
                'Open the file first. `log = open("log.txt", "w")` gives you a **file handle**, `log`: the name your code uses for the open file.',
                'Mode `"w"` makes a new file or **overwrites** an old one, so its contents are lost. Mode `"a"` will **append**: it adds to the end.',
                '`write()` takes strings only and adds no gaps. Use `str()` on numbers, and add `","` or `"\\n"` (a new line) to keep items apart.',
                'Finish with `close()`. This makes sure that all the data is saved.',
              ],
              table: {
                head: ['Mode', 'Use it to', 'If the file exists', 'If it does not'],
                rows: [['"w"', 'write', 'old data is wiped', 'it is created'], ['"a"', 'append', 'new data goes at the end', 'it is created'], ['"r"', 'read', 'nothing is changed', 'an error']],
              },
              example: {
                text: 'A weather club saves three temperatures. `str(t)` turns 19 into text and `"\\n"` ends the line, so the file has three lines: 19, 22 and 17. Without `"\\n"` the file would hold 192217. In Pearson pseudocode, one record is saved with `WRITE temps.txt t`.',
                lang: 'python', show: true,
                code: `log = open("temps.txt", "w")
for t in [19, 22, 17]:
    log.write(str(t) + "\\n")
log.close()`,
              },
              tip: 'Adding to a file? Choose "a". Opening it with "w" by mistake destroys the old data.',
              questions: [
                {
                  type: 'mc', prompt: 'Which operation adds a record without replacing existing file contents?',
                  options: ['Append', 'Overwrite', 'Delete', 'Validate'],
                  answer: 0, why: 'Append adds data to the end of the file.',
                },
                {
                  type: 'fill', prompt: 'scores.txt already holds 3 lines. A Python program opens it with mode "w", writes one line and closes it. How many lines does the file hold now?',
                  accept: ['1', 'one', '1 line', 'one line'],
                  why: 'Mode "w" empties an existing file as it opens, so only the new line is left. Append mode, "a", would have given 4 lines.',
                },
                {
                  type: 'order', prompt: 'A program saves three numbers in sizes.txt with a comma after each one. Put the lines in order.',
                  lines: ['file = open("sizes.txt", "w")', 'for n in [36, 38, 41]:', '    text = str(n)', '    file.write(text + ",")', 'file.close()'],
                  why: 'Each number becomes a string before it is written. close() is outside the loop because the file is needed on every pass.',
                },
                {
                  type: 'mc', prompt: 'A program opens a new file, runs `file.write("cat")` and `file.write("dog")`, then closes it. What does the file hold?',
                  options: ['cat dog', 'dog', 'cat,dog', 'catdog'],
                  answer: 3, why: 'write() adds nothing between items. To separate them, you must write a comma or a new line yourself.',
                },
              ],
            },
            {
              code: '2.4.3b', pages: '74', title: 'Reading from a text file',
              teach: [
                'To use saved data, open the file in read mode, `"r"`, and copy what you need into variables or an array.',
                '`file.read()` gives the whole file as one string. `for line in file:` gives one line at a time.',
                'Each line still ends with its line break. `line.strip()` removes it, and any spaces at both ends.',
                '`text.split(",")` cuts a string at every comma and gives you an array of the pieces.',
                'The pieces are strings. Use `int()` before you calculate, because `"5" + "8"` joins them to make `"58"`.',
                'In Pearson pseudocode, `READ steps.txt record` copies the next record from the file into the variable `record`.',
              ],
              example: {
                text: 'The file steps.txt holds 14,20,11. After `text = file.read()` the program has one string, so we start with that string here. `split(",")` gives three strings. In the loop, `int()` turns each one into a number, and the total grows: 14, 34, 45.',
                lang: 'python',
                code: `text = "14,20,11"         # this is what file.read() gave
parts = text.split(",")
print(parts)
total = 0
for p in parts:
    total = total + int(p)
print("Total:", total)`,
                output: "['14', '20', '11']\nTotal: 45",
              },
              tip: 'If the file ends with a comma, `split(",")` gives an extra empty string at the end. `int("")` would then crash.',
              questions: [
                {
                  type: 'order', prompt: 'A program reads names.txt and displays each name without its line break. Put the lines in order.',
                  lines: ['file = open("names.txt", "r")', 'for line in file:', '    name = line.strip()', '    print(name)', 'file.close()'],
                  why: 'Open the file, process it one line at a time, then close it. close() is outside the loop because later lines still need the file open.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'The text below was read from a file. What does the program print?',
                  code: `text = "6,4,9"
parts = text.split(",")
print(parts[0] + parts[2])`,
                  expect: '69',
                  why: 'split gives strings, and + joins strings. int() is needed on each piece to add them and get 15.',
                },
                {
                  type: 'mc', prompt: 'A program must show the names already stored in guests.txt. Which line opens the file correctly?',
                  options: ['file = open("guests.txt", "w")', 'file = open("guests.txt", "r")', 'file = open("guests.txt", "a")', 'file = read("guests.txt")'],
                  answer: 1, why: 'Mode "r" is for reading. Mode "w" would wipe the names before the program could show them.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'Look carefully at the end of the text. What does the program print?',
                  code: `text = "tea,milk,rice,"
items = text.split(",")
print(len(items))`,
                  expect: '4',
                  why: 'The text is cut at three commas, which makes four pieces. The last piece is an empty string.',
                },
              ],
            },
            {
              code: '2.4.3c', pages: '77–78', title: 'Saving records in a file',
              teach: [
                'A two-dimensional array can be saved as a **CSV** file: one line for each record, with commas between its fields.',
                'To write, loop through the rows. Join the fields with commas, use `str()` on numbers, and end each row with `"\\n"`.',
                'To read, start with an empty array. For each line, strip the line break, split at the commas and append the new row.',
                'Every field comes back as a string. Convert number fields before you add or compare them.',
                'If all the data is on one line, such as `Ana,12,Bo,9`, split it and take two items at a time: `range(0, len(data), 2)` gives the indexes 0, 2, 4 and so on.',
              ],
              example: {
                text: 'A fruit stall reads its stock back. `strip()` takes off `"\\n"`, and `split(",")` turns "Kiwi,30" into two pieces. The second piece becomes a number, and the pair is added as one row. In the end, row 1 holds Plum, and column 1 of that row holds 45.',
                lang: 'python',
                code: `lines = ["Kiwi,30\\n", "Plum,45\\n"]   # lines from the file
stock = []
for line in lines:
    parts = line.strip().split(",")
    stock.append([parts[0], int(parts[1])])
print(stock)
print(stock[1][0], stock[1][1])`,
                output: "[['Kiwi', 30], ['Plum', 45]]\nPlum 45",
              },
              questions: [
                {
                  type: 'order', prompt: '`stock` is a 2D array of names and numbers. Put the lines in order to save one record on each line of a file.',
                  lines: ['file = open("stock.txt", "w")', 'for row in stock:', '    line = row[0] + "," + str(row[1])', '    file.write(line + "\\n")', 'file.close()'],
                  why: 'Each row is joined into one string, then written with a line break. The file is closed after the last row.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'The list holds names and points in pairs. What does the program print?',
                  code: `data = ["Ana", "12", "Bo", "9", "Cy", "20"]
total = 0
for i in range(0, len(data), 2):
    total = total + int(data[i + 1])
print(total)`,
                  expect: '41',
                  why: 'i is 0, 2 and 4, so i + 1 picks the points: 12 + 9 + 20 = 41.',
                },
                {
                  type: 'mc', prompt: 'A program splits the line "Lena,14" and stores the second piece in age. The test `age > 12` then stops the program with an error. Why?',
                  options: ['The number 14 is not greater than 12', 'The file was closed too soon', 'age is a string, not a number', 'The comma is still part of age'],
                  answer: 2, why: 'Everything read from a text file is text. int(age) must be used before comparing it with a number.',
                },
                {
                  type: 'fill', prompt: 'A 2D array has 6 rows and 3 columns. It is saved with one record on each line. How many lines does the file have?',
                  accept: ['6', 'six', '6 lines', 'six lines'],
                  why: 'Each row is one record, so it makes one line. The 3 columns become fields separated by commas.',
                },
              ],
            },
          ],
        },
      ],
      words: [
        { term: 'prompt', def: 'A short message that tells the user what to type and in what form.', code: '2.4.1', also: ['prompts'] },
        { term: 'validation', def: 'An automatic check that input is sensible and follows the rules. It does not prove the data is true.', code: '2.4.2' },
        { term: 'garbage in, garbage out', def: 'The idea that bad data put into a program gives bad results, even if the code is right.', code: '2.4.2', also: ['GIGO'] },
        { term: 'range check', def: 'Validation that a value lies between a lowest and a highest limit.', code: '2.4.2b' },
        { term: 'flag', def: 'A Boolean variable that shows whether something has happened yet, such as valid data being entered.', code: '2.4.2b' },
        { term: 'presence check', def: 'Validation that something has been entered, so the input is not empty.', code: '2.4.2c' },
        { term: 'empty string', def: 'A string with no characters in it, written "".', code: '2.4.2c' },
        { term: 'length check', def: 'Validation that the number of characters in an input is allowed.', code: '2.4.2d' },
        { term: 'look-up check', def: 'Validation that an input matches one item in a stored list of allowed values.', code: '2.4.2e' },
        { term: 'text file', def: 'A file that stores lines of characters, so data is kept after a program ends.', code: '2.4.3', also: ['text files'] },
        { term: 'file handle', def: 'The name a program uses to work with a file that it has opened.', code: '2.4.3' },
        { term: 'overwrite', def: 'To replace the old contents of a file, so that they are lost.', code: '2.4.3', also: ['overwrites'] },
        { term: 'append', def: 'To add new data at the end without changing what is already there.', code: '2.4.3' },
        { term: 'CSV', def: 'Comma-separated values: a text file with one record on each line and commas between the fields.', code: '2.4.3c' },
      ],
    },
    {
      n: 10, title: 'Subprograms', page: 82, lastPage: 91,
      goal: 'Build programs from named blocks that you can test, reuse and pass data to.',
      lessons: [
        {
          title: 'Functions and procedures',
          ideas: [
            {
              code: '2.6.1', pages: '82–90', title: 'Why use subprograms?',
              teach: [
                'A **subprogram** is a named block of code that does one job. You write it once and **call** it by name whenever you need it.',
                'At a call, the program jumps to the subprogram, runs its code, then comes back and carries on from the same place.',
                'Less repetition: a job needed in five places is written once, so the program is shorter and quicker to write.',
                'Easier to fix: you change the code in one place, and every call uses the new version.',
                'Easier to read and test: a name such as `find_winner` tells you what the block does, and you can test each block alone.',
                'Easier to share: people in a team can write different subprograms at the same time and reuse them in other programs.',
              ],
              example: {
                text: 'A poster needs the same line above and below its title. `show_line` is defined once and called twice. The program jumps into the block at each call, then returns. To make both lines longer, you change 12 in one place.',
                lang: 'python',
                code: `def show_line():
    print("=" * 12)

show_line()
print("Science fair")
show_line()`,
                output: '============\nScience fair\n============',
              },
              tip: 'In a flowchart, the subprogram symbol is a rectangle with an extra vertical line near its left and right sides.',
              questions: [
                {
                  type: 'mc', prompt: 'What is a key benefit of a well-designed subprogram?',
                  options: ['It removes all testing', 'It can be reused and is easy to fix', 'It forces every variable to be global', 'It stops a program from using input'],
                  answer: 1, why: 'Named subprograms reduce duplication and isolate responsibilities.',
                },
                {
                  type: 'mc', prompt: 'A discount calculation is needed in five parts of a program, so it is written once as a function. A mistake is then found in it. Why is this easy to fix?',
                  options: ['The computer corrects the function by itself', 'Only the first call will need to be changed', 'One correction works for all five calls', 'The other four calls can now be deleted'],
                  answer: 2, why: 'Every call runs the same code, so correcting the function once corrects them all. Five copies would need five separate fixes.',
                },
                {
                  type: 'order', prompt: 'What happens when a program uses a subprogram? Put the events in order.',
                  lines: ['The main program reaches the call', 'The program jumps to the subprogram', 'The code in the subprogram runs', 'The program goes back to the place of the call', 'The next line of the main program runs'],
                  why: 'A call is a jump there and back. After the subprogram ends, the main program carries on where it stopped.',
                },
                {
                  type: 'fill', prompt: 'Complete the sentence with one word: to run a subprogram, you ___ it by using its name.',
                  accept: ['call', 'calls', 'called', 'invoke'],
                  why: 'Using the name of a subprogram to run it is known as calling it. The code does not run until it is called.',
                },
              ],
            },
            {
              code: '2.6.2', pages: '82–83', title: 'Functions send a value back',
              teach: [
                'A **function** is a subprogram that works something out and sends the result back to the code that called it.',
                'The word **return** (`RETURN` in pseudocode) sends the value back and ends the function at once.',
                'The value takes the place of the call. If `double(4)` returns 8, then `x = double(4) + 1` stores 9.',
                'Store the value, print it or use it in a calculation. If a call stands alone on a line, its result is lost.',
                'In Python, `def` starts a function. Changing `n` inside `double(n)` does not change the variable you passed in.',
                'Python can return two values: `return low, high`. The caller catches both: `a, b = limits(marks)`.',
              ],
              example: {
                text: 'A square field has sides of 7 m. The call `fenceLength(7)` gives 7 to `side`. The function works out 7 × 4 = 28 and returns it. The call is now worth 28, so `metres` holds 28, and 28 is displayed. In Python the first line is `def fence_length(side):`.',
                lang: 'pseudo', show: true,
                code: `FUNCTION fenceLength(side)
BEGIN FUNCTION
    SET answer TO side * 4
    RETURN answer
END FUNCTION

SET metres TO fenceLength(7)
SEND metres TO DISPLAY`,
              },
              tip: 'Printing is not returning. A printed value goes to the screen, and the program cannot use it later.',
              questions: [
                {
                  type: 'mc', prompt: 'What is returned by a function?',
                  options: ['A value for the code that called it', 'The name of one of its parameters', 'A comment about what it does', 'A file that holds its code'],
                  answer: 0, why: 'A function supplies a result to the code that called it.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'What does this program print? Type both values with a space between them.',
                  code: `def double(n):
    n = n * 2
    return n

x = 5
double(x)
y = double(x) + 1
print(x, y)`,
                  expect: '5 11',
                  why: 'Changing the parameter n does not change x, and the first call’s returned value is thrown away. Only the second result is used: 10 + 1 = 11.',
                },
                {
                  type: 'mc', prompt: 'get_tax is a function that returns a number. Which line of Python stores the returned value so that it can be used later?',
                  options: ['get_tax(50)', 'def get_tax(price):', 'get_tax = 50', 'tax = get_tax(50)'],
                  answer: 3, why: 'A returned value is lost unless the calling code uses it. Assigning the call to tax keeps the result for later lines.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'This function returns two values. What does the program print?',
                  code: `def share(sweets, people):
    each = sweets // people
    left = sweets % people
    return each, left

a, b = share(23, 4)
print(b)`,
                  expect: '3',
                  why: 'share returns 5 and 3 in that order, so a gets 5 and b gets 3: the sweets left over.',
                },
              ],
            },
            {
              code: '2.6.2b', pages: '83–84', title: 'Procedures do a job',
              teach: [
                'A **procedure** is a subprogram that carries out a task but does not return a value.',
                'Typical jobs are showing a menu, printing a ticket or saving data in a file.',
                'Call a procedure on a line of its own. There is no result to store, so do not write `x = show_rules()`.',
                'In Python both kinds start with `def`. If the block returns no value, it is a procedure.',
                'In Pearson pseudocode, write `PROCEDURE name(…)`, then `BEGIN PROCEDURE`, the commands, and `END PROCEDURE`.',
                'To choose, ask: do I need an answer to use later? If yes, write a function. If no, write a procedure.',
              ],
              table: {
                head: ['', 'Function', 'Procedure'],
                rows: [['Returns a value', 'Yes', 'No'], ['A typical call', 'cost = total(5)', 'show_menu()'], ['A typical job', 'Work out a total', 'Print a receipt']],
              },
              example: {
                text: 'A cinema prints tickets. Each call gives the procedure a name and a seat, and it displays two lines. Two calls display four lines. Nothing comes back, so each call stands on its own line.',
                lang: 'python',
                code: `def print_ticket(name, seat):
    print("Ticket for", name)
    print("Seat", seat)

print_ticket("Sami", 14)
print_ticket("Lea", 15)`,
                output: 'Ticket for Sami\nSeat 14\nTicket for Lea\nSeat 15',
              },
              tip: 'For "function or procedure?" questions, look for a returned value. That is the only difference that matters.',
              questions: [
                {
                  type: 'mc', prompt: 'Which job is best written as a procedure?',
                  options: ['Find the longest word for later use', 'Work out a mean that is then compared with 50', 'Display the rules of a game', 'Convert a price to dollars and pass it back'],
                  answer: 2, why: 'Displaying rules is an action with no result to send back. The other three produce a value that the program needs.',
                },
                {
                  type: 'order', prompt: 'Put the Pearson pseudocode in order to define a procedure that greets someone, then call it.',
                  lines: ['PROCEDURE greet(name)', 'BEGIN PROCEDURE', '    SET message TO "Welcome, " & name', '    SEND message TO DISPLAY', 'END PROCEDURE', 'greet("Noor")'],
                  why: 'The heading comes first, the commands sit between BEGIN and END PROCEDURE, and the call comes after the definition.',
                },
                {
                  type: 'fill', prompt: 'A subprogram called save_game stores a score in a file and returns nothing. Is it a function or a procedure?',
                  accept: ['procedure', 'a procedure', 'it is a procedure'],
                  why: 'It carries out a task and sends no value back, so it is a procedure.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'What does this program print?',
                  code: `def show_double(n):
    print(n * 2)

show_double(3 + 4)`,
                  expect: '14',
                  why: '3 + 4 is worked out first, so n is 7. The procedure prints 14 itself and returns nothing.',
                },
              ],
            },
          ],
        },
        {
          title: 'Passing data and scope',
          ideas: [
            {
              code: '2.6.3', pages: '85–86', title: 'Parameters and arguments',
              teach: [
                'A **parameter** is a variable in the brackets where a subprogram is defined. It receives a value at each call.',
                'An **argument** is the actual value that you send in the call. In `area(4, 3)` the arguments are 4 and 3.',
                'They are matched by position: the first argument goes to the first parameter, the second to the second. Send as many as the definition asks for.',
                'Parameters make code reusable. `is_even(number)` works for any number because no value is fixed inside it.',
                'An argument can be a value, a variable or a calculation. A calculation is worked out first, then its result is passed.',
                'You can pass whole arrays too, so one function can work on any list of marks.',
              ],
              example: {
                text: 'First call: `friends` holds 3, so `people` gets 3 and `price` gets 7. The function returns 21. Second call: 2 + 4 is worked out first, so `people` gets 6 and `price` gets 5. It returns 30. One function has answered two different questions.',
                lang: 'python',
                code: `def ticket_cost(people, price):
    cost = people * price
    return cost

friends = 3
print(ticket_cost(friends, 7))
print(ticket_cost(2 + 4, 5))`,
                output: '21\n30',
              },
              tip: 'Parameters are in the definition. Arguments are in the call.',
              questions: [
                {
                  type: 'mc', prompt: 'Why pass a number as a parameter to `is_even`?',
                  options: ['So the same function can test different values', 'So the function works for only one number', 'So the number becomes a global variable', 'So the function does not need to return a value'],
                  answer: 0, why: 'A parameter lets callers provide different values to reusable logic.',
                },
                {
                  type: 'order', prompt: 'Put the lines in order to create a function that returns how many marks are above a given limit.',
                  lines: ['def count_above(marks, limit):', '    count = 0', '    for mark in marks:', '        if mark > limit:', '            count = count + 1', '    return count'],
                  why: 'Both the list and the limit are parameters, so one function works for any class. The return sits outside the loop so every mark is checked first.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'What does this program print?',
                  code: `def power(base, times):
    result = 1
    for i in range(times):
        result = result * base
    return result

print(power(2, 3) + power(3, 2))`,
                  expect: '17',
                  why: 'Arguments are matched to parameters by position, so power(2, 3) is 2 × 2 × 2 = 8 and power(3, 2) is 3 × 3 = 9.',
                },
                {
                  type: 'fill', prompt: 'A program contains the call `pay = wage(38, 12)`. Are 38 and 12 parameters or arguments?',
                  accept: ['arguments', 'argument', 'they are arguments'],
                  why: 'They are the actual values sent in the call, so they are arguments. The names in the definition of wage are the parameters.',
                },
              ],
            },
            {
              code: '2.3.5', pages: '83–86', title: 'Local and global variables',
              teach: [
                'A **local variable** is created inside a subprogram. It exists only while the subprogram runs and cannot be used outside it.',
                'A **global variable** is created in the main program. It can be used anywhere, even inside subprograms.',
                'The part of a program where a variable can be used is its **scope**. Using a local variable outside its scope gives an error.',
                'A local and a global variable can share a name. They are still separate: the subprogram uses its own, and the global one stays the same.',
                'In Python, assigning to a name inside a function makes it local. Write `global count` first if you must change the global one.',
                'Prefer local variables. A global one can be changed from anywhere, so mistakes are harder to find.',
              ],
              example: {
                text: '`fee` is global, so the function can read it. `items` and `subtotal` are local. With 4 items, `subtotal` is 20 and the function returns 20 + 2 = 22. If you added `print(subtotal)` at the end, Python would report an error, because `subtotal` no longer exists.',
                lang: 'python',
                code: `fee = 2                     # global

def total_price(items):
    subtotal = items * 5    # local
    return subtotal + fee

print(total_price(4))
print(fee)`,
                output: '22\n2',
              },
              tip: 'Parameters are local too. They disappear when the subprogram ends.',
              questions: [
                {
                  type: 'mc', prompt: 'Why are local variables often safer?',
                  options: ['Their values can never be changed', 'Only one subprogram can change them', 'They are kept after the program ends', 'They can be read by every subprogram'],
                  answer: 1, why: 'The rest of the program cannot reach a local variable, so it cannot change the value by accident.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'The name score is used both inside and outside bonus. What does this program print?',
                  code: `score = 10

def bonus():
    score = 50
    score = score + 5

bonus()
print(score)`,
                  expect: '10',
                  why: 'The assignment inside bonus creates a separate local variable that also happens to be called score. The global score is never changed.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'The subprogram step is called twice. What does this program print?',
                  code: `count = 1

def step(n):
    global count
    count = count + n
    n = 100

step(2)
step(3)
print(count)`,
                  expect: '6',
                  why: 'The global keyword makes step change the shared count: 1 + 2 + 3 = 6. The parameter n is local, so setting it to 100 affects nothing outside.',
                },
                {
                  type: 'fill', prompt: 'What one word means the part of a program where a variable can be used?',
                  accept: ['scope', 'its scope', 'the scope'],
                  why: 'The scope of a local variable is its own subprogram. The scope of a global variable is the whole program.',
                },
              ],
            },
          ],
        },
        {
          title: 'Using subprograms well',
          ideas: [
            {
              code: '2.6.3b', pages: '88–90', title: 'Menus that call subprograms',
              teach: [
                'A menu shows some choices, reads one, and calls the subprogram that does that job.',
                'Use `if`, `elif` and `else`. Each branch makes one call, so the main program stays short and clear.',
                'Finish with `else`. It catches a choice that is not on the menu and shows a helpful message.',
                'Put the menu in a loop so that it comes back after each job. One choice, such as Exit, ends the loop.',
                'To add a new choice later, write one new subprogram and add one new branch. The rest of the code does not change.',
              ],
              example: {
                text: 'A travel app changes distances, using 8 km for every 5 miles. The user picks 2, then types 10. The first test is false. The second is true, so `to_km(10)` runs: 10 × 8 = 80, and 80 // 5 = 16. The main program only chooses. The functions do the work.',
                lang: 'python', inputs: ['2', '10'],
                code: `def to_miles(km):
    return km * 5 // 8

def to_km(miles):
    return miles * 8 // 5

choice = input()
distance = int(input())
if choice == "1":
    print(to_miles(distance), "miles")
elif choice == "2":
    print(to_km(distance), "km")
else:
    print("Choose 1 or 2")`,
                output: '16 km',
              },
              tip: 'If the choice is read as text, compare it with text: `choice == "1"`, not `choice == 1`.',
              questions: [
                {
                  type: 'order', prompt: 'A game shows a menu again and again. Choice 1 plays, choice 2 ends the loop, then the program says goodbye. Put the lines in order.',
                  lines: ['choice = ""', 'while choice != "2":', '    choice = input("1 Play, 2 Exit: ")', '    if choice == "1":', '        play_game()', 'print("Goodbye")'],
                  why: 'choice needs a starting value so the loop can test it. The menu is inside the loop, and the goodbye comes after it.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'The user types R, R, L and then X. What does the program print?',
                  code: `def left(p):
    return p - 1

def right(p):
    return p + 2

place = 5
move = input()
while move != "X":
    if move == "L":
        place = left(place)
    else:
        place = right(place)
    move = input()
print(place)`,
                  inputs: ['R', 'R', 'L', 'X'], expect: '8',
                  why: 'place goes 5, 7, 9, 8. Each letter chooses which function is called, and X ends the loop.',
                },
                {
                  type: 'mc', prompt: 'A menu has choices 1 to 4. The user types 7. Which part of the program should deal with this?',
                  options: ['The subprogram for choice 4', 'The first if branch', 'A new global variable', 'The else branch'],
                  answer: 3, why: 'else runs when none of the tests are true, so it is the right place for a message about a choice that is not on the menu.',
                },
              ],
            },
            {
              code: '2.6.1b', pages: '91', title: 'Built-in functions',
              teach: [
                '**Built-in functions** come with the programming language, ready to call. A subprogram that you write is called user-defined.',
                'You need only the name, what goes in the brackets and what comes back. How it works inside is hidden: this is abstraction.',
                'They save time, and they are already well tested, so you make fewer mistakes.',
                'Pearson pseudocode has two. `LENGTH(x)` counts characters or array items. `RANDOM(n)` gives a random whole number from 0 to n.',
                'Some functions are kept in a **library**, a collection of extra code. In Python, write `import random` first. Then `random.randint(1, 6)` gives a number from 1 to 6.',
              ],
              table: {
                head: ['Python call', 'Gives back'],
                rows: [['len("tree")', '4'], ['max([3, 9, 5])', '9'], ['min([3, 9, 5])', '3'], ['sum([3, 9, 5])', '17'], ['round(7.6)', '8'], ['int("52")', 'the number 52'], ['str(52)', 'the text "52"']],
              },
              example: {
                text: 'A runner has three times in seconds. `len` counts them: 3. `min` finds the fastest: 45. `sum` gives 145, and 145 / 3 is 48.333…, and `round` makes this 48.3. Four built-in functions replace several loops.',
                lang: 'python',
                code: `times = [48, 52, 45]
print("Races:", len(times))
print("Best:", min(times))
print("Mean:", round(sum(times) / len(times), 1))`,
                output: 'Races: 3\nBest: 45\nMean: 48.3',
              },
              tip: 'In Pearson pseudocode `RANDOM(6)` can give 0. For a dice throw, use `RANDOM(5) + 1`.',
              questions: [
                {
                  type: 'trace', lang: 'python', prompt: 'This program uses the built-in functions max, min and len. What does it print?',
                  code: `nums = [4, 9, 2, 7]
print(max(nums) - min(nums) + len(nums))`,
                  expect: '11',
                  why: 'max gives 9, min gives 2 and len gives 4, so the result is 9 - 2 + 4 = 11. Built-in subprograms save you writing these loops yourself.',
                },
                {
                  type: 'mc', prompt: 'In Pearson pseudocode, what are the smallest and largest numbers that RANDOM(4) + 3 can give?',
                  options: ['4 and 7', '3 and 7', '3 and 4', '0 and 7'],
                  answer: 1, why: 'RANDOM(4) gives 0 to 4, with both ends possible. Adding 3 moves this to 3 to 7.',
                },
                {
                  type: 'fill', prompt: 'Which built-in Python function tells you how many items are in a list?',
                  accept: ['len', 'len()', 'the len function', 'len function'],
                  why: 'len counts the items in a list or the characters in a string. In Pearson pseudocode it is LENGTH.',
                },
                {
                  type: 'mc', prompt: 'A program contains the line `def longest(words):`. Later it uses len, longest, max and print. Which of these is user-defined?',
                  options: ['longest', 'len', 'max', 'print'],
                  answer: 0, why: 'def shows that the programmer wrote longest. The other three come with Python.',
                },
              ],
            },
          ],
        },
      ],
      words: [
        { term: 'subprogram', def: 'A named block of code that does one job and can be used many times.', code: '2.6.1', also: ['subprograms'] },
        { term: 'call', def: 'To run a subprogram by using its name.', code: '2.6.1', also: ['calls', 'called'] },
        { term: 'function', def: 'A subprogram that sends a value back to the code that called it.', code: '2.6.2', also: ['functions'] },
        { term: 'return', def: 'To send a value back from a function and end the function.', code: '2.6.2', also: ['returns'] },
        { term: 'procedure', def: 'A subprogram that carries out a task and does not return a value.', code: '2.6.2b', also: ['procedures'] },
        { term: 'parameter', def: 'A variable, named where a subprogram is defined, that receives a value at each call.', code: '2.6.3', also: ['parameters'] },
        { term: 'argument', def: 'The actual value sent to a subprogram in a call.', code: '2.6.3', also: ['arguments'] },
        { term: 'local variable', def: 'A variable created inside a subprogram that can be used only there.', code: '2.3.5', also: ['local variables'] },
        { term: 'global variable', def: 'A variable created in the main program that can be used anywhere in it.', code: '2.3.5', also: ['global variables'] },
        { term: 'scope', def: 'The part of a program where a variable can be used.', code: '2.3.5' },
        { term: 'built-in function', def: 'A function that comes with the programming language, such as len in Python.', code: '2.6.1b', also: ['built-in functions'] },
        { term: 'library', def: 'A collection of ready-made code that a program can import and use.', code: '2.6.1b', also: ['libraries'] },
      ],
    },
    {
      n: 11, title: 'Testing and evaluation', page: 92, lastPage: 105,
      goal: 'Find and fix errors, plan good tests, and judge how well a program works.',
      lessons: [
        {
          title: 'Wrong answers and trace tables',
          ideas: [
            {
              code: '2.1.3', pages: '92–94', title: 'Logic errors',
              teach: [
                'A **logic error** is a mistake in the thinking. The program runs, but it does the wrong thing.',
                'There is no error message, because every instruction is allowed. You find the fault by comparing the output with an answer you worked out yourself.',
                'Common causes are `<` instead of `<=`, AND instead of OR, lines in the wrong order, and a calculation without the brackets it needs.',
                'Division comes before addition, so `a + b / 2` halves only `b`. The mean of two numbers is `(a + b) / 2`.',
                'An **infinite loop** never stops. The line that changes the counter may be missing, or it may move the counter the wrong way.',
                'The opposite can happen too. If a WHILE condition is false at the start, the loop does not run at all.',
              ],
              example: {
                text: 'This program should add three prices: 4 + 6 + 5 = 15. It displays 5. Why? `total` is set back to 0 on every pass, so 4 and 6 are forgotten and only the last price is left. Move `SET total TO 0` above the loop and the program displays 15.',
                lang: 'pseudo',
                code: `FOR EACH price FROM [4, 6, 5] DO
    SET total TO 0
    SET total TO total + price
END FOREACH
SEND total TO DISPLAY`,
                output: '5',
              },
              questions: [
                {
                  type: 'trace', lang: 'pseudo', prompt: 'This program should display the mean of 10 and 4, which is 7. It has a logic error. What does it really display?',
                  code: `SET a TO 10
SET b TO 4
SET mean TO a + b / 2
SEND mean TO DISPLAY`,
                  expect: '12',
                  why: 'Division comes first: 4 / 2 = 2, then 10 + 2 = 12. Brackets fix it: (a + b) / 2.',
                },
                {
                  type: 'mc', prompt: 'n starts at 1. A loop runs WHILE n <= 5. Inside the loop, the only change to n is SET n TO n - 1. What happens?',
                  options: ['The loop runs five times', 'The loop does not run at all', 'The loop never stops', 'The program will not start'],
                  answer: 2, why: 'n goes 1, 0, -1 and so on, so it is always 5 or less. The counter moves the wrong way.',
                },
                {
                  type: 'order', prompt: 'Put the pseudocode in order so that it displays 2, 4, 6, 8, 10 and then stops.',
                  lines: ['SET n TO 2', 'WHILE n < 11 DO', '    SEND n TO DISPLAY', '    SET n TO n + 2', 'END WHILE'],
                  why: 'n gets its starting value once, before the loop. It is displayed before it goes up, so 2 is the first number shown.',
                },
                {
                  type: 'fill', prompt: 'k is set to 10. The next line is WHILE k < 10 DO. How many times does the code inside the loop run?',
                  accept: ['0', 'zero', '0 times', 'zero times', 'none', 'never'],
                  why: '10 < 10 is false at the start, so the loop is skipped. This is a logic error if the loop was meant to run.',
                },
              ],
            },
            {
              code: '2.1.6', pages: '94–95', title: 'Making a trace table',
              teach: [
                'A **trace table** shows the value of each variable as you run a program by hand. Running it by hand is called a **dry run**.',
                'Draw one column for each variable and one for output. You can add columns for the line number or a condition.',
                'Follow the program one line at a time. When a variable changes, write its new value in a new row.',
                'Work out the right-hand side first, using the newest values. Then store the result.',
                'At the end, compare the table with what you expected. The first wrong value leads you to the line with the mistake.',
              ],
              table: {
                head: ['Line', 'a', 'b', 'Output'],
                rows: [['1', '3', '', ''], ['2', '', '6', ''], ['3', '9', '', ''], ['4', '', '', '9']],
              },
              example: {
                text: 'The table traces this program. Line 1 stores 3 in `a`. Line 2 works out 3 × 2 and stores 6 in `b`. Line 3 uses the old `a`: 3 + 6 = 9, and 9 replaces 3. Line 4 displays the newest value of `a`, which is 9.',
                lang: 'pseudo',
                code: `SET a TO 3
SET b TO a * 2
SET a TO a + b
SEND a TO DISPLAY`,
                output: '9',
              },
              tip: 'Do not do it in your head. Marks are given for the rows, not only for the final answer.',
              questions: [
                {
                  type: 'mc', prompt: 'What should a trace table show for a changing variable?',
                  options: ['Only its final value', 'Each new value it is given', 'The reason for its name', 'Only its data type'],
                  answer: 1, why: 'A trace table records every change in the order that it happens, so you can see where a value goes wrong.',
                },
                {
                  type: 'trace', lang: 'pseudo', prompt: 'Make a trace table with columns for x and y. What is displayed?',
                  code: `SET x TO 8
SET y TO 5
SET x TO x - y
SET y TO x + y
SET x TO y - x
SEND x TO DISPLAY`,
                  expect: '5',
                  why: 'x becomes 3, then y becomes 3 + 5 = 8, then x becomes 8 - 3 = 5. Each line uses the newest values.',
                },
                {
                  type: 'order', prompt: 'Put the steps of a dry run in order.',
                  lines: ['Draw a column for each variable and for output', 'Write in the starting values', 'Follow each next line and record every change', 'Read the final output from the table', 'Compare it with the result you expected'],
                  why: 'The columns must be ready before you start, and the comparison comes last because it needs the finished table.',
                },
                {
                  type: 'fill', prompt: 'A program runs three lines: `SET p TO 4`, `SET q TO p + 1`, `SET p TO q * 2`. What is the final value of p?',
                  accept: ['10', 'ten'],
                  why: 'q is 4 + 1 = 5, then p becomes 5 × 2 = 10. The old value 4 is replaced.',
                },
              ],
            },
            {
              code: '2.1.6b', pages: '95–98', title: 'Tracing loops and decisions',
              teach: [
                'In a loop, give each pass its own row. The row shows the values at the end of that pass.',
                'Know where the counter stops. `FOR i FROM 1 TO 4` includes 4, but `range(1, 4)` in Python stops at 3.',
                'For an array, add a column such as `nums[i]`. Look up the item before you test it. Indexes start at 0.',
                'If an IF condition is false, skip its lines. The variable keeps its old value.',
                'A WHILE loop tests its condition before every pass. Write down the values at the final test too, when it is false.',
                'If the program reads input, use the given values in order, one each time an input line runs.',
              ],
              table: {
                head: ['i', 'nums[i]', 'nums[i] > 5', 'big'],
                rows: [['', '', '', '0'], ['0', '6', 'True', '6'], ['1', '3', 'False', '6'], ['2', '8', 'True', '14']],
              },
              example: {
                text: 'The table traces this program, which adds the numbers above 5. `big` starts at 0. Pass 1: 6 > 5 is true, so `big` is 0 + 6 = 6. Pass 2: 3 > 5 is false, so `big` stays 6. Pass 3: 8 > 5 is true, so `big` is 6 + 8 = 14.',
                lang: 'pseudo',
                code: `SET nums TO [6, 3, 8]
SET big TO 0
FOR i FROM 0 TO 2 DO
    IF nums[i] > 5 THEN
        SET big TO big + nums[i]
    END IF
END FOR
SEND big TO DISPLAY`,
                output: '14',
              },
              questions: [
                {
                  type: 'trace', lang: 'pseudo', prompt: 'Make a trace table with columns for i, a and b. What is displayed?',
                  code: `SET a TO 5
SET b TO 2
FOR i FROM 1 TO 3 DO
    SET a TO a + b
    SET b TO a - b
END FOR
SEND b TO DISPLAY`,
                  expect: '12',
                  why: 'After each pass (a, b) is (7, 5), (12, 7), (19, 12). The second line uses the new value of a but the old value of b.',
                },
                {
                  type: 'order', prompt: 'n starts at 5. While n is not 1, the program halves n if it is even, or adds 1 if it is odd. Put the rows of the trace table in order, first to last.',
                  lines: ['n = 5', 'n = 6', 'n = 3', 'n = 4', 'n = 2', 'n = 1'],
                  why: '5 is odd so it becomes 6, which halves to 3. 3 is odd so it becomes 4, which halves to 2 and then 1, where the loop stops.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'The user types 7, 15, 9 and then -1. What does the program print?',
                  code: `best = 0
changes = 0
n = int(input())
while n != -1:
    if n > best:
        best = n
        changes = changes + 1
    n = int(input())
print(changes)`,
                  inputs: ['7', '15', '9', '-1'], expect: '2',
                  why: 'best becomes 7, then 15. 9 > 15 is false, so that pass changes nothing, and -1 ends the loop.',
                },
                {
                  type: 'mc', prompt: 't starts at 1. A loop runs FOR i FROM 1 TO 3 and each pass does SET t TO t * i. Which list shows t at the end of each pass?',
                  options: ['1, 2, 6', '1, 2, 3', '1, 3, 6', '2, 6, 24'],
                  answer: 0, why: 'Pass 1 gives 1 × 1 = 1, pass 2 gives 1 × 2 = 2 and pass 3 gives 2 × 3 = 6.',
                },
              ],
            },
          ],
        },
        {
          title: 'Errors the computer reports',
          ideas: [
            {
              code: '2.1.3b', pages: '99–100', title: 'Syntax and runtime errors',
              teach: [
                'A **syntax error** breaks the grammar of the language, such as a missing colon, bracket or quote mark. The code cannot be translated.',
                'A **runtime error** happens while the program is running. The grammar is fine, but the computer is told to do something impossible.',
                'Runtime errors include dividing by 0, `int("ten")`, using an index that does not exist, and opening a file that is missing.',
                'Runtime errors can hide. A program may pass many tests, then stop when one unusual value is typed. Validation prevents many of them.',
                'To name an error, ask: did it refuse to start? Syntax. Did it start, then stop with an error? Runtime. Did it give a wrong answer? Logic.',
              ],
              table: {
                head: ['Error', 'When you notice it', 'What you see'],
                rows: [['Syntax', 'Before it runs', 'A message, and it will not start'], ['Runtime', 'While it runs', 'A message, and it stops early'], ['Logic', 'When you check the output', 'No message, but a wrong result']],
              },
              example: {
                text: 'This line should share 60 sweets between n children: `print(60 / n)`. Leave out the last bracket and you have a syntax error: nothing runs. Keep the bracket but let n be 0 and you have a runtime error: the division is impossible. Write `n / 60` and you have a logic error: it runs, but the number is wrong.',
              },
              tip: 'Words in the question help. "Will not run" suggests syntax, "crashes when" suggests runtime, "incorrect output" suggests logic.',
              questions: [
                {
                  type: 'mc', prompt: 'A program runs but calculates rectangle area as length + width. What kind of error is this?',
                  options: ['Syntax', 'Runtime', 'Logic', 'Network'],
                  answer: 2, why: 'The code executes, but its calculation is wrong, so it is a logic error.',
                },
                {
                  type: 'fill', prompt: 'A Python program divides a bill by the number of people. It works for 4 people, but it stops with an error message when 0 is entered. Is this a syntax, runtime or logic error?',
                  accept: ['runtime', 'run-time', 'run time', 'runtime error', 'run-time error', 'run time error', 'a runtime error', 'a run-time error', 'a run time error'],
                  why: 'The code is valid and starts normally, so it is not a syntax error. It fails while running because dividing by zero is impossible.',
                },
                {
                  type: 'mc', prompt: 'Which line of Python contains a syntax error?',
                  options: ['print(10 / 0)', 'if age > 12', 'number = int("ten")', 'average = a + b / 2'],
                  answer: 1, why: 'The if line has no colon, so it breaks Python’s grammar. Two of the others fail only when run, and the average line just gives a wrong answer.',
                },
                {
                  type: 'fill', prompt: 'Line 9 of a program is `print("Finished)`. Python shows an error message and does not run even line 1. Which type of error is this?',
                  accept: ['syntax', 'syntax error', 'a syntax error', 'SyntaxError'],
                  why: 'A quote mark is missing, so the grammar is broken. Python checks the grammar of the whole program before it starts.',
                },
              ],
            },
            {
              code: '2.1.5', pages: '101', title: 'Reading error messages',
              teach: [
                'An error message gives three clues: the type of error, the line where it was noticed, and a short reason.',
                'In Python, read the last line first. It names the error and gives the reason. The line number is above it.',
                'The real mistake can be earlier. A value of the wrong type may come from an input line far above.',
                'Change one thing, then run your tests again. A repair can reveal or cause another problem.',
                'An **IDE** (integrated development environment) is software for writing programs. It colours code, completes names and marks syntax errors.',
                'Its **debugger** helps you to find faults. You can run one line at a time and watch the variables change.',
              ],
              table: {
                head: ['Python message', 'Usual meaning'],
                rows: [['SyntaxError', 'The grammar is broken'], ['IndentationError', 'Wrong spaces at the start of a line'], ['NameError', 'That name does not exist: check spelling'], ['TypeError', 'Types that do not mix, such as text + number'], ['ValueError', 'Unusable value, such as int("ten")'], ['IndexError', 'No item at that index'], ['ZeroDivisionError', 'Something was divided by 0']],
              },
              example: {
                text: 'Python stops and reports: line 3, NameError: name \'prise\' is not defined. Step 1: the type tells us that a name does not exist. Step 2: line 3 uses `prise`. Step 3: line 1 created `price`, so this is a spelling mistake. Correct line 3 and run it again: it prints 12.',
                lang: 'python', show: true,
                code: `price = 4
count = 3
cost = prise * count
print(cost)`,
              },
              questions: [
                {
                  type: 'mc', prompt: 'After correcting a reported fault, what should you do?',
                  options: ['Assume the whole program is correct', 'Run relevant tests again', 'Delete the test plan', 'Ignore the original requirement'],
                  answer: 1, why: 'Retesting checks that the repair works and preserves other behaviour.',
                },
                {
                  type: 'mc', prompt: 'nums holds [4, 7, 9]. A loop starts for i in range(4): and prints nums[i]. It prints 4, 7 and 9, then stops with “IndexError: list index out of range”. Which change makes it print all three numbers and end normally?',
                  options: ['Change range(4) to range(1, 4)', 'Change nums[i] to nums[i + 1]', 'Change range(4) to range(3)', 'Change nums[i] to nums[4]'],
                  answer: 2, why: 'Three items have indexes 0, 1 and 2, but range(4) also produces 3. range(3) produces exactly the indexes that exist.',
                },
                {
                  type: 'fill', prompt: 'A program runs age = input() and then print(age + 1). Python reports a TypeError because age is a string. Which Python function must be put around input() so that whole-number ages work?',
                  accept: ['int', 'int()', 'int function', 'the int function', 'int(input())'],
                  why: 'int() converts the typed text into an integer, so age + 1 becomes a sum. The message appears at the print line, but the fix belongs on the input line.',
                },
                {
                  type: 'order', prompt: 'A program stops with an error message. Put the steps for fixing it in order.',
                  lines: ['Read the type of error and the line number', 'Look at that line and the lines before it', 'Decide what caused the error', 'Change the line that is wrong', 'Run the tests again'],
                  why: 'The message tells you where to look, and you need the cause before you change anything. Testing again proves that the repair worked.',
                },
              ],
            },
          ],
        },
        {
          title: 'Testing and evaluating',
          ideas: [
            {
              code: '2.1.4', pages: '102–103', title: 'Choosing test data',
              teach: [
                '**Test data** is the set of values you use to try out a program. Choose values that are likely to reveal mistakes.',
                '**Normal data** is sensible and well inside the limits. The program should accept it.',
                '**Boundary data** is at the edge of what is allowed: the lowest and highest accepted values. The program should accept these too.',
                '**Erroneous data** should be rejected: values outside the limits, or the wrong type of data.',
                'Boundary tests matter because a mistake such as `<` in place of `<=` shows up only at the edge.',
                'If the rule changes at a certain value, that is an edge too. Test the last value on one side and the first value on the other.',
              ],
              table: {
                head: ['Test data', 'Values for a lift (1 to 8 people)', 'Expected'],
                rows: [['Normal', '4', 'Accepted'], ['Boundary', '1 and 8', 'Accepted'], ['Erroneous', '0, 9, "six"', 'Rejected']],
              },
              example: {
                text: 'A lift carries 1 to 8 people. The programmer wrote `people >= 1 AND people < 8` by mistake. Test 4: accepted, as expected, so nothing seems wrong. Test 8: rejected, but it should be accepted. Only the boundary test finds the mistake, which is `<` in place of `<=`.',
              },
              tip: 'Asked for test data? Give an actual value, its type and the expected result.',
              questions: [
                {
                  type: 'mc', prompt: 'A program accepts ages from 5 to 17. Which type of test checks the highest valid age of 17?',
                  options: ['Normal only', 'Boundary', 'Erroneous', 'Random without an expected result'],
                  answer: 1, why: 'A boundary test checks a limit of the accepted range.',
                },
                {
                  type: 'trace', lang: 'pseudo', prompt: 'This program should accept whole numbers from 1 to 10 inclusive. A tester enters 10. What is actually displayed?',
                  code: `RECEIVE n FROM (INTEGER) KEYBOARD
IF n >= 1 AND n < 10 THEN
    SEND "Accepted" TO DISPLAY
ELSE
    SEND "Rejected" TO DISPLAY
END IF`,
                  inputs: ['10'], expect: 'Rejected',
                  why: 'The condition should use n <= 10. Normal data such as 5 would not reveal this mistake, but boundary data does.',
                },
                {
                  type: 'mc', prompt: 'Cinema tickets are half price for anyone under 12. Which pair of ages best tests the edge of the half-price rule?',
                  options: ['11 and 12', '5 and 30', '12 and 13', '10 and 11'],
                  answer: 0, why: '11 is the oldest age that gets half price and 12 is the youngest that does not. Testing both sides shows whether < or <= was used.',
                },
                {
                  type: 'fill', prompt: 'A heater accepts temperatures from 15 to 30. A tester types 42. What type of test data is this?',
                  accept: ['erroneous', 'erroneous data', 'erroneous test data', 'invalid', 'invalid data'],
                  why: '42 is outside the limits, so the program should reject it. The boundary data would be 15 and 30.',
                },
              ],
            },
            {
              code: '2.1.4b', pages: '101–103', title: 'Writing a test plan',
              teach: [
                'A **test plan** is a table that lists every test you will do, so that testing is organised and nothing is forgotten.',
                'Write it during the design stage. Use the list of requirements: each one needs at least one test.',
                'Before coding, fill in the purpose, the test data and the **expected result**. Work out the expected result by hand.',
                'After each test, fill in the **actual result**. If it is different, note what you changed.',
                'After a fix, run all the tests again, because a change can break something that worked before.',
                'Test each subprogram alone first, then the whole program. You can add tests at any time.',
              ],
              table: {
                head: ['No.', 'Purpose', 'Data', 'Expected', 'Actual', 'Action'],
                rows: [['1', 'Normal order', '3', '12', '12', 'None'], ['2', 'Lowest limit', '1', '4', '4', 'None'], ['3', 'Highest limit', '10', '40', 'Error', 'Changed < to <='], ['4', 'Too many', '11', 'Error', 'Error', 'None']],
              },
              example: {
                text: 'A shop sells 1 to 10 boxes at 4 pounds each. For test 3 the programmer worked out 10 × 4 = 40 by hand. The program showed an error message, so expected and actual do not match. The code said `boxes < 10`. It was changed to `boxes <= 10`, and then all four tests were run again.',
              },
              tip: 'The expected result must be exact, such as "40", not "it works".',
              questions: [
                {
                  type: 'mc', prompt: 'Which parts of a test plan can be completed before any code is written?',
                  options: ['The actual results only', 'The actual results and the action needed', 'The action needed and the test data', 'The purpose, test data and expected results'],
                  answer: 3, why: 'These come from the requirements. The actual result and any action are known only after a test has been run.',
                },
                {
                  type: 'order', prompt: 'Put these stages of a project in order.',
                  lines: ['List the requirements', 'Plan the tests and their expected results', 'Write the code', 'Run each test and record what happened', 'Fix the faults that were found', 'Run all the tests again'],
                  why: 'The plan is written at the design stage, before the code. Retesting comes after the fixes in case they caused new faults.',
                },
                {
                  type: 'fill', prompt: 'Parking costs £3 for the first hour and £2 for each extra hour. A test uses 4 hours. What is the expected result, in pounds?',
                  accept: ['9', '£9', '£ 9', 'nine', '9 pounds', 'nine pounds', '£9.00', '9.00'],
                  why: 'Work it out by hand from the rule: 3 + 3 × 2 = 9. You can do this before the program exists.',
                },
                {
                  type: 'fill', prompt: 'Which result in a test plan is written down only after a test has been run: the expected result or the actual result?',
                  accept: ['actual', 'actual result', 'the actual result', 'the actual'],
                  why: 'The actual result is what the program really did. A difference from the expected result shows a fault.',
                },
              ],
            },
            {
              code: '2.1.7', pages: '104', title: 'Evaluating a program',
              teach: [
                'To **evaluate** a program, say what works well, what does not, and how to improve it. Give a reason each time.',
                'Requirements: does it do everything that was asked? Use test results as evidence.',
                'Ease of use: are the prompts and messages clear? Does it validate input?',
                'Efficiency: does it avoid repeated code and wasted work? Loops, arrays and subprograms help. So does stopping a search when the item is found.',
                'Readability: do clear names, comments, spacing and indentation help the next programmer?',
                'Be exact. "It is good" says nothing. "Blank input crashes it, so add a presence check" gives a weakness and a solution.',
              ],
              example: {
                text: 'A library program finds books by title. Strength: every title in the test plan was found, so the main requirement is met. Weakness: a user who types dune gets no result, because "dune" is not equal to "Dune". Improvement: change both to capitals before comparing, so that the search works however the title is typed.',
                lang: 'python',
                code: `title = "Dune"
typed = "dune"
print(typed == title)
print(typed.upper() == title.upper())`,
                output: 'False\nTrue',
              },
              tip: 'Use this pattern: weakness, improvement, reason.',
              questions: [
                {
                  type: 'mc', prompt: 'Which is a useful program evaluation?',
                  options: ['It looks good, so most users will enjoy using it', 'It accepts negative ages, so add a range check', 'It has many lines, so it must be a strong program', 'It was written quickly, so leave it as it is'],
                  answer: 1, why: 'This names one exact weakness and gives an improvement that would fix it. The others are opinions without evidence.',
                },
                {
                  type: 'mc', prompt: 'A program stores marks in 30 variables, mark1 to mark30, and adds them up in one very long line. Which improvement helps most if the class size changes?',
                  options: ['Give the 30 variables longer names', 'Put a comment beside each variable', 'Split the long line into three lines', 'Use an array and a loop for the marks'],
                  answer: 3, why: 'With an array and a loop, the same code works for any number of marks. The other changes still need rewriting whenever the class grows.',
                },
                {
                  type: 'trace', lang: 'python', prompt: 'This search finds Ben, but it has a weakness. What does it print?',
                  code: `names = ["Ada", "Ben", "Cal", "Dee", "Eve"]
checks = 0
found = False
for name in names:
    checks = checks + 1
    if name == "Ben":
        found = True
print(checks)`,
                  expect: '5',
                  why: 'The loop keeps going after Ben is found, so it makes 5 checks when 2 would do. Stopping once found is True would make it more efficient.',
                },
                {
                  type: 'fill', prompt: 'A program passes every test and runs fast. Its variables are called a1, a2 and q, and it has no comments. Which quality is weak: requirements, ease of use, efficiency or readability?',
                  accept: ['readability', 'code readability', 'the readability', 'its readability'],
                  why: 'Unclear names and missing comments make code hard for another programmer to understand. Better names are the first improvement.',
                },
              ],
            },
          ],
        },
      ],
      words: [
        { term: 'logic error', def: 'A mistake in the thinking: the program runs but does the wrong thing.', code: '2.1.3', also: ['logic errors'] },
        { term: 'infinite loop', def: 'A loop that never stops.', code: '2.1.3', also: ['infinite loops'] },
        { term: 'trace table', def: 'A table that shows the value of each variable as a program is followed by hand.', code: '2.1.6', also: ['trace tables'] },
        { term: 'dry run', def: 'Following a program on paper, one line at a time, without a computer.', code: '2.1.6' },
        { term: 'syntax error', def: 'A mistake that breaks the grammar of the language, so the code cannot be translated.', code: '2.1.3b', also: ['syntax errors'] },
        { term: 'runtime error', def: 'An error that stops a running program because it was told to do something impossible.', code: '2.1.3b', also: ['runtime errors'] },
        { term: 'IDE', def: 'Integrated development environment: software with tools for writing, running and fixing programs.', code: '2.1.5' },
        { term: 'debugger', def: 'A tool that helps you to find faults by running a program step by step.', code: '2.1.5' },
        { term: 'test data', def: 'The values chosen to try out a program.', code: '2.1.4' },
        { term: 'normal data', def: 'Test data that is sensible and well inside the limits.', code: '2.1.4' },
        { term: 'boundary data', def: 'Test data at the lowest or highest value that should be accepted.', code: '2.1.4' },
        { term: 'erroneous data', def: 'Test data that the program should reject.', code: '2.1.4' },
        { term: 'test plan', def: 'A table of tests with their purpose, data, expected results and actual results.', code: '2.1.4b' },
        { term: 'expected result', def: 'What a test should produce, worked out before the test is run.', code: '2.1.4b', also: ['expected results'] },
        { term: 'actual result', def: 'What the program really did when a test was run.', code: '2.1.4b', also: ['actual results'] },
        { term: 'evaluate', def: 'To judge what a program does well and badly, and say how to improve it.', code: '2.1.7' },
      ],
    },
  ],
  quiz: [
    {
      idea: '2.4.2d', type: 'trace', lang: 'python', prompt: 'A function validates membership codes. What does the program print?',
      code: `def valid(code):
    return len(code) == 4 and code[0] == "K"

count = 0
for c in ["K123", "J456", "K7", "K990", "K12345"]:
    if valid(c):
        count = count + 1
print(count)`,
      expect: '2',
      why: 'A code needs exactly 4 characters and must start with K. Only K123 and K990 pass both checks.',
    },
    {
      idea: '2.3.5', type: 'trace', lang: 'python', prompt: 'The name lives is used inside and outside the function. What does the program print?',
      code: `lives = 3

def lose(n):
    lives = n - 1
    return lives

lose(lives)
result = lose(lives)
print(lives + result)`,
      expect: '5',
      why: 'The global lives stays 3 because the function changes only its local variable. Each call returns 2, and the first result is lost, so 3 + 2 = 5.',
    },
    {
      idea: '2.4.3', type: 'fill', prompt: 'visits.txt is empty. Program A opens it with "a" and adds one line. Program B opens it with "w" and writes two lines. Both close the file. A runs three times, then B once, then A once. How many lines are in the file?',
      accept: ['3', 'three', '3 lines', 'three lines'],
      why: 'A makes 3 lines, B wipes them and writes 2, then A adds 1 more: 3 lines.',
    },
    {
      idea: '2.1.3b', type: 'mc', prompt: 'A function returns `sum(marks) / len(marks)`. It gives the right mean in every test until a class with no marks is used, and then the program stops. What is the error, and what is the best fix?',
      options: ['Syntax error: add a colon after the calculation', 'Logic error: change / to * in the calculation', 'Logic error: put brackets around sum(marks)', 'Runtime error: check that the list has items'],
      answer: 3, why: 'An empty list has length 0, so the program tries to divide by zero while it is running. A check before the division prevents this.',
    },
    {
      idea: '2.1.4', type: 'mc', prompt: 'A form accepts 1 to 6 tickets. Which set gives normal, boundary and erroneous test data, in that order?',
      options: ['6, 3, 7', '1, 6, 0', '4, 6, 7', '3, 5, 9'],
      answer: 2, why: '4 is well inside the limits, 6 is the highest accepted value and 7 must be rejected. 5 is not a boundary, because 6 is still allowed.',
    },
  ],
};
