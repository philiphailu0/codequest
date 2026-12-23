// Unit 6 · The bigger picture. Our own words; see WRITING_GUIDE.md.
export default {
  chapters: [
    // ───────────────────────── Chapter 24 ─────────────────────────
    {
      n: 24, title: 'Computing and the environmental impact of technology', page: 244, lastPage: 249,
      goal: 'Explain how computing harms the planet and people, and how it can help.',
      lessons: [
        { title: 'The life of a device', ideas: [
          {
            code: '6.1.1', pages: '244–246', title: 'What goes into making a device',
            teach: [
              'Making a device uses materials, energy and water long before anyone switches it on.',
              'Phones and laptops contain metals such as gold and copper, and plastic made from oil. These are **non-renewable**: once we use them up, nature cannot replace them in time.',
              'The metals have to be mined. Mines can clear forests, destroy habitats and pollute rivers.',
              'Chip factories need a lot of electricity and very pure water. If the electricity comes from coal or gas, carbon dioxide is released, which adds to climate change.',
              'Some parts use poisonous materials such as lead, mercury and cadmium. Laws such as the EU’s **RoHS** rules limit them, so makers have to use safer ones.',
            ],
            example: { text: 'Explain one way that making a tablet harms the environment. Weak: “It is bad for the planet.” Strong: “The metals have to be mined (cause), which clears land and can pollute rivers (effect), so animals lose their habitat (result).” The strong answer is a chain, and each link says something new.' },
            tip: 'For “explain”, use a chain: cause, effect, result. The word “because” or “so” helps you to add the next link.',
            questions: [
              { type: 'order', prompt: 'Every stage in the life of a phone affects the environment. Put the stages in order.', lines: ['Metals are mined from the ground', 'Parts are made and put together in factories', 'The finished phone is shipped to a shop', 'The owner uses and charges the phone', 'The old phone is recycled or becomes e-waste'], why: 'Energy and resources are used long before you switch the phone on, so keeping it for longer spreads that cost.' },
              { type: 'mc', prompt: 'Why is the copper in a phone called a non-renewable resource?', options: ['It cannot be used in another device', 'Nature cannot replace it once it is used up', 'It is poisonous to people who touch it', 'It loses its value when it is recycled'], answer: 1, why: 'There is a limited amount of copper in the ground. Recycling it means that less has to be mined.' },
              { type: 'fill', prompt: 'A chip factory runs on electricity from a coal power station. Which gas, released by burning the coal, adds to climate change?', accept: ['carbon dioxide', 'co2', 'co₂', 'carbon dioxide (co2)'], why: 'Burning coal, oil or gas releases carbon dioxide, which traps heat in the atmosphere.' },
              { type: 'mc', prompt: 'What is the purpose of rules such as RoHS?', options: ['To make phones cheaper to buy', 'To set the price of precious metals', 'To limit dangerous materials in electronics', 'To stop people from owning two devices'], answer: 2, why: 'RoHS stands for Restriction of Hazardous Substances. It protects workers, users and the places where devices are thrown away.' },
            ],
          },
          {
            code: '6.1.1b', pages: '246', title: 'The energy that computing uses',
            teach: [
              'Devices use energy while they are on, and the servers and networks behind them never switch off.',
              'A **data centre** is a building full of servers. It needs electricity twice: once to run the servers and again to keep them cool.',
              'Your **carbon footprint** is the total amount of carbon dioxide and other greenhouse gases caused by what you do, including the electricity you use.',
              'A data centre can cut its footprint by using wind, solar or water power, by choosing a cold place, and by using efficient servers that are kept busy.',
              'You can help too: use sleep mode, switch things off and keep devices for longer. For a phone, making it usually uses more energy than charging it.',
            ],
            example: { text: 'A school leaves 30 PCs on for 14 hours overnight. Each uses 50 watts. 30 × 50 = 1,500 W, which is 1.5 kW. Then 1.5 kW × 14 hours = 21 kWh wasted every night. In sleep mode, each uses about 2 W: 30 × 2 = 60 W = 0.06 kW, and 0.06 × 14 = 0.84 kWh. One setting saves about 20 kWh a night.' },
            tip: 'Avoid “use less electricity” on its own. Say how: sleep mode, efficient servers or cooling with cold outside air.',
            questions: [
              { type: 'mc', prompt: 'A company moves its data centre to a cold country and runs it on hydroelectric power. Which impacts does this reduce most?', options: ['E-waste and the mining of precious metals', 'Eye strain and back pain for staff', 'The number of servers that are needed', 'Energy for cooling and carbon emissions'], answer: 3, why: 'Cold air does some of the cooling for free, and hydroelectric power produces far less carbon dioxide than burning fuel.' },
              { type: 'fill', prompt: 'Complete the term. The total amount of carbon dioxide and other greenhouse gases caused by a person or a company is their carbon ____', accept: ['footprint', 'carbon footprint', 'foot print', 'footprints'], why: 'A smaller carbon footprint means less harm to the climate. Energy that comes from wind, sun or water helps to shrink it.' },
              { type: 'fill', prompt: '20 screens are left on for 10 hours. Each uses 30 watts. How many kWh is that? (1,000 W = 1 kW, and kWh = kW × hours.)', accept: ['6', 'six', '6 kwh', '6kwh', '6.0'], why: '20 × 30 = 600 W, which is 0.6 kW. 0.6 kW × 10 hours = 6 kWh.' },
              { type: 'mc', prompt: 'Why does a data centre need more electricity than its servers use for their work?', options: ['The heat from the servers has to be removed', 'The servers are switched off at night', 'The data has to be printed on paper', 'The building has to be moved every year'], answer: 0, why: 'Servers turn electricity into heat. Without cooling they would fail, so fans and air conditioning run day and night.' },
            ],
          },
          {
            code: '6.1.1c', pages: '247', title: 'Throwing devices away: e-waste',
            teach: [
              '**E-waste** is any electrical or electronic equipment that people have thrown away.',
              'The world produced about 62 million tonnes of it in 2022. Less than a quarter was recorded as properly recycled.',
              'In **landfill**, where rubbish is buried, poisons such as lead and mercury can leak into the soil and water, and then into food.',
              'Some e-waste is sent to poorer countries. People there may burn cables or break up devices by hand to get the metals, and they breathe in toxic smoke.',
              'The best choice is to keep a device longer. Next best is to repair it or pass it on. Recycle it last: this recovers gold, copper and plastic, so less has to be mined.',
            ],
            example: { text: 'Amara’s laptop is slow. Her choices, from best to worst: 1. Add memory and a new battery. 2. Give it to a cousin who only needs a web browser. 3. Take it to a recycling centre. 4. Put it in the bin. The first two are best because the laptop stays in use, so nobody needs a new one yet.' },
            tip: 'Before you sell, give away or recycle a device, erase your personal data from it.',
            questions: [
              { type: 'mc', prompt: 'Which action reduces the harm that computing devices do to the environment?', options: ['Repair devices and keep them for longer', 'Replace every device once a year', 'Put old devices in the household bin', 'Leave devices switched on all night'], answer: 0, why: 'If a device lasts longer, fewer new ones have to be made and fewer old ones are thrown away.' },
              { type: 'fill', prompt: 'What is the short term for old phones, computers and other electronics that people have thrown away?', accept: ['e-waste', 'ewaste', 'e waste', 'electronic waste', 'electrical waste', 'weee', 'e-wastes', 'e-waste (electronic waste)'], why: 'E-waste is short for electronic waste. It holds both valuable metals and dangerous materials.' },
              { type: 'order', prompt: 'An old phone is put in the household bin. Put the steps that lead to harm in order.', lines: ['The phone is buried in landfill', 'Its case breaks open and lead leaks into the soil', 'Rainwater carries the lead into a river', 'Fish in the river take in the lead', 'People eat the fish'], why: 'Poison from one device can travel through soil, water and food. This is why e-waste needs proper recycling.' },
              { type: 'mc', prompt: 'Why is it harmful to burn old cables to get the copper out?', options: ['The copper turns into plastic', 'The copper can never be used again', 'The smoke can poison people nearby', 'The fire uses up all of the data'], answer: 2, why: 'The plastic around the copper gives off toxic smoke. Proper recycling plants strip it safely.' },
            ],
          },
        ] },
        { title: 'People and the planet', ideas: [
          {
            code: '6.1.1d', pages: '244–249', title: 'Effects on people’s health',
            teach: [
              'Computing can affect health at every stage: at the mine, in the factory, at the desk and at the dump.',
              'Miners may breathe dust that damages their lungs. Factory and dump workers may touch or breathe poisons such as lead, which harms the brain.',
              'Users can get eye strain, headaches, back pain and **repetitive strain injury** (RSI). RSI is pain in the hands and arms from making the same small movements again and again.',
              'Late-night screen use can also spoil sleep.',
              'Phones and watches give off weak radio waves. Research has not shown that normal use is harmful, but scientists still study it.',
            ],
            table: { head: ['Who', 'Risk', 'What helps'], rows: [['Miners', 'Lung disease, injury', 'Masks, safe mines'], ['Factory and dump workers', 'Poisoning', 'Safer materials, gloves, training'], ['Computer users', 'RSI, eye strain, back pain', 'Breaks, a good chair, screen at eye level']] },
            example: { text: 'Joel edits videos for eight hours a day and his wrists hurt. Find the cause: thousands of small mouse movements. Name the risk: repetitive strain injury. Match the fix to the cause: short breaks every hour, a mouse that supports his hand, and keyboard shortcuts to cut down the movements.' },
            tip: 'Name the health problem exactly. “It hurts you” earns nothing, but “eye strain from hours at a screen” does.',
            questions: [
              { type: 'fill', prompt: 'An office worker types all day and gets pain in her hands and wrists from the same small movements. What is this injury called?', accept: ['repetitive strain injury', 'rsi', 'repetitive strain injury (rsi)', 'repetitive strain', 'a repetitive strain injury'], why: 'The clue is in the name: repetitive means again and again. Regular breaks lower the risk.' },
              { type: 'mc', prompt: 'Which change is most likely to reduce back pain for someone who works at a computer?', options: ['A faster processor', 'A brighter screen', 'A louder keyboard', 'An adjustable chair'], answer: 3, why: 'Back pain comes from sitting badly for a long time. A chair that fits the person supports the back.' },
              { type: 'mc', prompt: 'Which statement about radio waves from phones is most accurate?', options: ['They are proven to cause serious illness', 'Normal use has not been shown to be harmful', 'They are stronger than X-rays', 'Phones do not give off any radio waves'], answer: 1, why: 'Phones do give off weak radio waves. Studies have not found clear harm from normal use, and research goes on.' },
            ],
          },
          {
            code: '6.1.1e', pages: '248', title: 'How computing helps the environment',
            teach: [
              'Computing also helps us to measure, predict and reduce damage to the environment.',
              'Climate: satellites and **sensors** measure ice, sea level and temperature. Computer models use the data to predict what comes next.',
              'Warnings: when sensors detect a flood or a big wave, messages can reach people in time for them to leave.',
              'Wildlife: GPS tags show where animals travel, so the right places can be protected.',
              'Energy: smart systems switch off heating and lights in empty rooms, and turn solar panels to face the sun. Video calls can replace some journeys.',
            ],
            example: {
              text: 'A smart heater checks a sensor once an hour and heats the room only if people are in it. The list holds the number of people at each check. The heater runs for 2 hours instead of 4, so half of the energy is saved.',
              lang: 'pseudo', code: 'SET people TO [12, 0, 0, 5]\nSET hoursOn TO 0\nFOR EACH p FROM people DO\n    IF p > 0 THEN\n        SET hoursOn TO hoursOn + 1\n    END IF\nEND FOREACH\nSEND hoursOn TO DISPLAY', output: '2',
            },
            tip: 'If the question says “discuss”, give both sides: one harm, one benefit, and then your conclusion.',
            questions: [
              { type: 'trace', lang: 'pseudo', prompt: 'A sensor reads the river level in centimetres every hour. What does this flood warning program display?', code: 'SET levels TO [140, 155, 210, 230]\nSET warnings TO 0\nFOR EACH level FROM levels DO\n    IF level >= 200 THEN\n        SET warnings TO warnings + 1\n    END IF\nEND FOREACH\nSEND warnings TO DISPLAY', expect: '2', why: 'Only 210 and 230 have reached the limit of 200, so the program counts two warnings.' },
              { type: 'order', prompt: 'Put the steps of a flood warning system in order.', lines: ['Sensors measure the river level', 'The readings are sent to a computer', 'The computer predicts that the level will pass the limit', 'A warning message is sent to phones', 'People move to a safe place'], why: 'Data is collected first, then processed, and then the output gives people time to act.' },
              { type: 'mc', prompt: 'Scientists put GPS tags on turtles. How does this help to protect them?', options: ['It shows which beaches and routes need protection', 'It stops the turtles from swimming too far', 'It makes the sea water cleaner', 'It keeps the turtles warm in winter'], answer: 0, why: 'The tag only collects location data. People then use the data to decide which places to protect.' },
              { type: 'mc', prompt: 'Which answer gives the most balanced view of computing and the environment?', options: ['Computers are bad because they use electricity', 'Computers are good because they are modern', 'They create e-waste but can also help to save energy', 'They have no effect once they have been made'], answer: 2, why: 'It gives one real harm and one real benefit. A full answer would then say which matters more and why.' },
            ],
          },
        ] },
      ],
      words: [
        { term: 'non-renewable', def: 'Cannot be replaced by nature once it is used up, such as oil or copper.', code: '6.1.1' },
        { term: 'RoHS', def: 'Rules that limit dangerous materials, such as lead and mercury, in electronic products.', code: '6.1.1' },
        { term: 'data centre', def: 'A building full of servers that store and process data for many users.', code: '6.1.1b', also: ['data centres'] },
        { term: 'carbon footprint', def: 'The total carbon dioxide and other greenhouse gases caused by a person, an organisation or an activity.', code: '6.1.1b' },
        { term: 'e-waste', def: 'Electrical or electronic equipment that has been thrown away.', code: '6.1.1c' },
        { term: 'landfill', def: 'A place where rubbish is buried in the ground.', code: '6.1.1c' },
        { term: 'repetitive strain injury', def: 'Pain in the hands or arms from making the same small movements again and again (RSI).', code: '6.1.1d' },
        { term: 'sensor', def: 'A device that measures something real, such as temperature, and sends the reading to a computer.', code: '6.1.1e', also: ['sensors'] },
      ],
    },

    // ───────────────────────── Chapter 25 ─────────────────────────
    {
      n: 25, title: 'Privacy', page: 250, lastPage: 254,
      goal: 'Weigh up what we gain and what we risk when we give away personal data.',
      lessons: [
        { title: 'Your data and your rights', ideas: [
          {
            code: '6.1.2', pages: '250–251', title: 'Ethics and personal data',
            teach: [
              '**Ethics** is about what is right and wrong. Something can be legal and still be unethical.',
              '**Privacy** is your right to decide who knows things about you and who may watch what you do.',
              '**Personal data** is information about a person who can be identified, such as a name, address, photo, location or health record.',
              'You give it away when you sign up, search, shop and post. It is then stored on servers owned by other people, so you lose some control over it.',
              'Many people accept this because they get something back, such as a free service or faster shopping. The ethical question is whether the exchange is fair, and whether people really understood it.',
            ],
            example: { text: 'A torch app wants to read your contacts. Ask three questions. What does it collect? Names and phone numbers. Does it need them? No, a torch only needs the light. Did the user understand? No, it was hidden in long terms. In some countries the app may be legal because the user agreed to the terms, but it is hard to call it ethical.' },
            tip: '“Ethical” and “legal” are different. If the question asks about ethics, write about fairness and harm, not only about the law.',
            questions: [
              { type: 'mc', prompt: 'Which question is most directly about privacy?', options: ['How many cores does the processor have?', 'Who can see the data we store about you?', 'How fast is the internet connection?', 'How many pixels are on the screen?'], answer: 1, why: 'Privacy is about who knows things about you. The other questions are only about equipment.' },
              { type: 'fill', prompt: 'What is the name for your right to decide who knows things about you and who may watch what you do?', accept: ['privacy', 'the right to privacy', 'right to privacy', 'data privacy'], why: 'Privacy is about control. You may choose to share something, but the choice should be yours.' },
              { type: 'mc', prompt: 'Which of these is personal data?', options: ['The boiling point of water', 'The number of days in a leap year', 'The top speed of a train', 'A named patient’s blood test result'], answer: 3, why: 'It is about one person who can be identified. Health data is also very sensitive, so it needs strong protection.' },
              { type: 'mc', prompt: 'In one country, the law lets a free game collect children’s locations if its terms say so. The game hides this on page 40. Why might this be called unethical?', options: ['Users were not fairly told what they were giving away', 'Free games are not allowed to have terms', 'The location of a phone cannot be stored', 'It is always wrong for a company to offer a free game'], answer: 0, why: 'The company may be within the law, but hiding the fact means that people could not make a real choice.' },
            ],
          },
          {
            code: '6.1.2d', pages: '251', title: 'Rules for handling personal data',
            teach: [
              '**Data protection** laws say how organisations may collect, keep and use personal data. The details differ from country to country, but the main ideas are similar.',
              'The table shows six of these ideas.',
              'If data is stolen, a criminal can pretend to be you, to borrow money or buy things. This is **identity theft**. Stolen details also make scam messages more convincing.',
              'Wrong data does harm too. A mistake in a record could cost someone a loan or a job, so people should be able to see their data and have it corrected.',
            ],
            table: { head: ['Rule', 'What it means'], rows: [['Fair and lawful', 'Tell people, and have a legal reason'], ['Clear purpose', 'Use it only for the reason it was collected'], ['Not too much', 'Collect only what you need'], ['Accurate', 'Keep it correct and up to date'], ['Time limit', 'Delete it when it is no longer needed'], ['Secure', 'Protect it from loss and theft']] },
            example: { text: 'A swimming club collects dates of birth to make age groups. That is fine: there is a clear purpose. It then sells the list to a shoe shop. This breaks the clear purpose rule, because members did not give their data for adverts. It also keeps the records of people who left ten years ago. This breaks the time limit rule.' },
            questions: [
              { type: 'fill', prompt: 'A criminal uses stolen details to pretend to be someone else and takes out a loan in that person’s name. What is this crime called?', accept: ['identity theft', 'identity fraud', 'id theft', 'id fraud', 'stealing an identity'], why: 'The victim’s identity is used without permission, and the victim may be asked to pay the debt.' },
              { type: 'mc', prompt: 'A dentist’s form asks patients for their religion and their salary, which are not needed for dental care. Which rule does this break?', options: ['Accurate', 'Secure', 'Not too much', 'Time limit'], answer: 2, why: 'Organisations should collect only what they need for the job. Extra data brings extra risk and no benefit to the patient.' },
              { type: 'order', prompt: 'Show how poor security can lead to identity theft. Put the events in order.', lines: ['A shop stores customer details without protection', 'A hacker copies the customer list', 'A criminal applies for a loan with one customer’s details', 'The bank asks that customer to pay the money back'], why: 'The customer did nothing wrong. This is why the law makes organisations responsible for keeping data secure.' },
              { type: 'mc', prompt: 'A phone company keeps sending bills to an address that a customer left two years ago, although she told them she had moved. Which rule is broken?', options: ['Clear purpose', 'Accurate', 'Not too much', 'Fair and lawful'], answer: 1, why: 'The data is out of date. Someone else could now open her bills and read her personal details.' },
            ],
          },
          {
            code: '6.1.2e', pages: '251–253', title: 'Big data, cameras and location',
            teach: [
              '**Big data** means huge sets of data from many sources, searched by computer for patterns. It can show where a disease is spreading or which bus routes are too full.',
              'The risk is that small, harmless facts join up. Together they make a detailed **profile** of one person.',
              '**Surveillance** means watching people, for example with CCTV, face recognition or automatic number plate recognition (ANPR). It helps to solve crimes, but it also records people who have done nothing wrong.',
              '**Location-based services** use the position of your phone. They give you maps and nearby friends, but they can also show where you live and when you are out.',
            ],
            example: { text: 'One company knows that Lena buys baby food. Another knows that she visits a clinic on Tuesdays. A third knows that her phone is away from home from 9 until 11. Each fact is small. Joined together, they suggest that she has a new baby, which clinic she uses and when her home is empty. That is far more than she chose to tell anyone.' },
            tip: 'In a “discuss” question on cameras, weigh safety for everyone against privacy for each person, then decide.',
            questions: [
              { type: 'mc', prompt: 'Why can big data be a threat to privacy even when each fact seems harmless?', options: ['Computers cannot store small facts', 'Harmless facts are always wrong', 'People have to pay to see each fact', 'Together they can reveal a lot about you'], answer: 3, why: 'Shopping, travel and search data can be combined into a profile that shows habits, health and daily routine.' },
              { type: 'fill', prompt: 'Complete the name. Police cameras that read the registrations of passing cars use automatic number ____ recognition.', accept: ['plate', 'plates', 'number plate'], why: 'ANPR reads the plate and can check it against a list, for example of stolen cars.' },
              { type: 'mc', prompt: 'Omar’s app shows his live location to everyone. Which risk does this create most directly?', options: ['Strangers can see when he is not at home', 'His messages will arrive more slowly', 'His photos will lose their quality', 'His password will become shorter'], answer: 0, why: 'If the map shows him in another town, it also shows that his home may be empty. Sharing only with close friends lowers the risk.' },
              { type: 'order', prompt: 'Show how a profile of you is made. Put the steps in order.', lines: ['You use several shops and apps', 'Each one records a few small facts', 'A company buys the facts and joins them together', 'Patterns show your habits and interests', 'You are shown adverts chosen for you'], why: 'No single record says much. The detail comes from joining the records and looking for patterns.' },
            ],
          },
          {
            code: '6.1.2f', pages: '251–253', title: 'Tools that protect your privacy',
            teach: [
              'No tool gives you perfect privacy, but each one closes a gap.',
              'A **cookie** is a small text file that a website saves on your device so that it can recognise you. Some only keep you logged in. Tracking cookies follow you from site to site.',
              '**Spyware** is a harmful program that collects your data without telling you.',
              'Good habits matter as much as tools: refuse cookies you do not need, turn off location when you are not using it, and check what each app is allowed to see.',
            ],
            table: { head: ['Tool', 'What it does'], rows: [['Encryption', 'Scrambles data so that only someone with the key can read it'], ['Password manager', 'Keeps all your passwords, locked by one master password'], ['Cookie cleaner', 'Finds and deletes cookies'], ['Anti-spyware', 'Finds and removes spyware'], ['Ad blocker', 'Hides adverts and stops many trackers'], ['Identity service', 'Confirms who you are, so a site does not need your details']] },
            example: { text: 'Sam uses café Wi-Fi to check his bank, has the same password everywhere and sees adverts that follow him. Match each problem to a tool. Other people on the Wi-Fi might read his data: encryption (look for https). One stolen password opens everything: a password manager with a different password for each site. Adverts follow him: delete and refuse tracking cookies.' },
            questions: [
              { type: 'fill', prompt: 'What is the name of the small text file that a website saves on your device so that it can recognise you?', accept: ['cookie', 'a cookie', 'cookies', 'tracking cookie', 'web cookie', 'internet cookie', 'http cookie'], why: 'Cookies are useful for staying logged in, but tracking cookies can record what you do on many sites.' },
              { type: 'mc', prompt: 'A laptop holding patient records is stolen. Which tool stops the thief from reading the files?', options: ['An ad blocker', 'A cookie cleaner', 'Encryption', 'Anti-spyware'], answer: 2, why: 'Encrypted files are meaningless without the key, so losing the laptop does not mean losing the secrets.' },
              { type: 'fill', prompt: 'Priya keeps 45 different passwords in a password manager. How many passwords does she have to remember?', accept: ['1', 'one', 'only one', 'just one', '1 password', 'one password'], why: 'She remembers only the master password. The manager can then use long, different passwords for every site.' },
              { type: 'mc', prompt: 'What is the main difference between a cookie and spyware?', options: ['A cookie is a small file; spyware is a program', 'A cookie is illegal; spyware is allowed', 'A cookie is encrypted; spyware is not', 'A cookie needs a camera; spyware does not'], answer: 0, why: 'A cookie only stores text for a website. Spyware runs on your computer and sends your data to somebody else.' },
            ],
          },
        ] },
      ],
      words: [
        { term: 'ethics', def: 'Ideas about what is right and wrong that guide how people behave.', code: '6.1.2' },
        { term: 'privacy', def: 'The right to decide who knows things about you and who may watch what you do.', code: '6.1.2' },
        { term: 'personal data', def: 'Information about a person who can be identified, such as a name, photo or health record.', code: '6.1.2' },
        { term: 'data protection', def: 'Laws and rules about how organisations may collect, keep and use personal data.', code: '6.1.2d' },
        { term: 'identity theft', def: 'Using someone else’s personal details to pretend to be that person, usually to get money.', code: '6.1.2d' },
        { term: 'big data', def: 'Huge sets of data from many sources that computers search for patterns.', code: '6.1.2e' },
        { term: 'profile', def: 'A detailed picture of one person, built by joining many small facts.', code: '6.1.2e', also: ['profiles'] },
        { term: 'surveillance', def: 'Watching people and recording what they do, for example with CCTV.', code: '6.1.2e' },
        { term: 'location-based service', def: 'An app or website that uses the position of your device, such as a map.', code: '6.1.2e', also: ['location-based services'] },
        { term: 'cookie', def: 'A small text file that a website saves on your device so that it can recognise you.', code: '6.1.2f', also: ['cookies'] },
        { term: 'spyware', def: 'A harmful program that secretly collects your data and sends it to someone else.', code: '6.1.2f' },
      ],
    },

    // ───────────────────────── Chapter 26 ─────────────────────────
    {
      n: 26, title: 'Digital inclusion', page: 255, lastPage: 257,
      goal: 'Explain why some people are left out of the digital world and how to include them.',
      lessons: [
        { title: 'Everyone online', ideas: [
          {
            code: '6.1.2b', pages: '255–256', title: 'The digital divide',
            teach: [
              'The **digital divide** is the gap between people who can use computing technology and people who cannot.',
              '**Digital inclusion** is the aim of closing it: everyone can afford the technology, get online and use it well.',
              'The gap has several causes: low income, no fast connection or reliable electricity, few digital skills, and a disability or language that websites do not allow for.',
              'It exists between richer and poorer countries, and also between people in the same town.',
              'People on the wrong side miss jobs that are advertised online, public services, cheaper prices, learning, contact with family and a chance to be heard.',
            ],
            example: { text: 'Two students get the same homework: watch a video and answer online. Rafi has a laptop and fast broadband. Leila shares one phone with her family and has little data left. Cause: money, not ability. Effect: Leila cannot finish on time. Result: her marks fall, although she is just as able. A fair school would offer another way to do the task.' },
            tip: 'When you give a reason for the digital divide, name the cause and the group: “older people who were never taught to use a computer”.',
            questions: [
              { type: 'fill', prompt: 'Some people have fast internet and modern devices, and others have neither. Complete the name for this gap: the digital ____', accept: ['divide', 'digital divide', 'the digital divide'], why: 'The digital divide matters because schools, jobs and services increasingly expect everyone to be online.' },
              { type: 'mc', prompt: 'A council closes its office, so parking permits can now be bought only on its website. Who is most likely to be left out?', options: ['Office workers who use a computer every day', 'Residents who have never learned to use the internet', 'Students who own a phone and a laptop', 'Drivers who bought a permit online last year'], answer: 1, why: 'A service that exists only online is out of reach for people without the skills, the device or the connection.' },
              { type: 'fill', prompt: 'Complete the term. Making sure that everyone can afford, reach and use technology is called digital ____', accept: ['inclusion', 'digital inclusion', 'inclusivity'], why: 'Inclusion means leaving nobody out. It is the opposite of digital exclusion.' },
              { type: 'mc', prompt: 'Which pair gives two causes of the digital divide?', options: ['Fast broadband and cheap phones', 'Free training and public computers', 'Low income and poor mobile signal', 'New jobs and online shopping'], answer: 2, why: 'If you cannot pay for a device, or there is no signal where you live, you cannot get online. The other pairs help to close the gap or are benefits of being online.' },
            ],
          },
          {
            code: '6.1.2g', pages: '256–257', title: 'Closing the gap',
            teach: [
              'Closing the digital divide takes four things: a connection, a fair price, skills, and designs that everyone can use.',
              'Connection: phone masts and satellites can reach places where it would cost too much to lay cables.',
              'Price and skills: governments and charities can give grants, repaired computers and free courses. Libraries can offer computers to share.',
              '**Accessibility** means designing technology so that people with disabilities can use it. A **screen reader** speaks the text on the screen. Captions help people who cannot hear a video.',
              'Good services also keep another way in, such as a phone line or an office.',
            ],
            table: { head: ['Barrier', 'One solution'], rows: [['No cables in the area', 'Mobile or satellite internet'], ['Too expensive', 'Grants, repaired devices'], ['Few skills', 'Free courses in libraries'], ['Cannot see the screen well', 'Screen reader, large text'], ['Cannot use a mouse', 'Keyboard or voice control']] },
            example: { text: 'A mountain village has no cables, and many residents have never used the internet. First find the barriers: connection and skills. Then match a solution to each one. A satellite link to the school gives a connection without digging. Evening classes in the same building teach the skills. Giving everyone a laptop would not help until both of these are in place.' },
            questions: [
              { type: 'mc', prompt: 'A remote island has no telephone lines. Which is the most practical way to bring the internet to its homes?', options: ['Send software updates by post', 'Give every home a faster laptop', 'Teach residents to type faster', 'Use a satellite or mobile connection'], answer: 3, why: 'The barrier is the connection. Satellites and masts send data by radio waves, so no cables are needed to each home.' },
              { type: 'fill', prompt: 'Complete the name of this tool. A person who is blind can listen to a web page by using a screen ____', accept: ['reader', 'screen reader', 'readers', 'screen-reader'], why: 'It turns text into speech. It works best when pictures on the page have a written description too.' },
              { type: 'mc', prompt: 'A school adds captions to its lesson videos. Which group does this help most directly?', options: ['Students who are deaf', 'Students with no electricity', 'Students who are colour blind', 'Students with a slow keyboard'], answer: 0, why: 'Captions show speech as text. They also help people who are still learning the language.' },
              { type: 'order', prompt: 'A charity wants to help a village to get online. It buys no computers until the internet connection works. Put its plan in order.', lines: ['Ask people what stops them from getting online', 'Install a connection that reaches the village', 'Provide shared computers in the school', 'Run classes that use those computers', 'Check who is still left out'], why: 'You must know the barriers before you spend money, and classes need working computers and a connection.' },
            ],
          },
        ] },
      ],
      words: [
        { term: 'digital divide', def: 'The gap between people who can use computing technology and people who cannot.', code: '6.1.2b' },
        { term: 'digital inclusion', def: 'Making sure that everyone can afford, reach and use technology.', code: '6.1.2b' },
        { term: 'accessibility', def: 'Designing technology so that people with disabilities can use it.', code: '6.1.2g' },
        { term: 'screen reader', def: 'Software that speaks the text on a screen aloud.', code: '6.1.2g', also: ['screen readers'] },
      ],
    },

    // ───────────────────────── Chapter 27 ─────────────────────────
    {
      n: 27, title: 'Professionalism', page: 258, lastPage: 259,
      goal: 'Say how a professional computer scientist should behave, and why it matters.',
      lessons: [
        { title: 'Doing the job properly', ideas: [
          {
            code: '6.1.2c', pages: '258', title: 'What professionalism means',
            teach: [
              '**Professionalism** means doing your job with skill, care and honesty.',
              'It matters because people depend on software. A fault could injure someone, lose their money or leak their private data.',
              'Many computer scientists join a **professional body**. In the UK, one is BCS, The Chartered Institute for IT.',
              'Members agree to follow its **code of conduct**: rules about how they must behave at work. The table shows the four main ideas in the BCS code.',
              'Obeying the law is the least you must do. A professional also thinks about what is fair and who could be harmed.',
            ],
            table: { head: ['Duty', 'In simple words'], rows: [['To the public', 'Protect people’s safety, privacy and the environment'], ['To be competent and honest', 'Only take on work you can do well, and keep learning'], ['To your employer or client', 'Work with care and keep their secrets'], ['To the profession', 'Behave so that people can trust computer scientists']] },
            example: { text: 'Nadia builds websites. A clinic asks her to design the security for its patient records by Friday. She has never done this. Her duty to be competent says that she should not pretend. Her duty to the public says that a mistake could leak health data. So she tells the clinic the truth and suggests a security expert to work with her.' },
            questions: [
              { type: 'fill', prompt: 'Members of a professional body agree to follow its rules. Complete the name of these rules with a word that means “behaviour”: a code of ____', accept: ['conduct', 'code of conduct', 'a code of conduct'], why: 'Conduct means behaviour. A code of conduct tells members how to behave, even when no law covers the situation.' },
              { type: 'mc', prompt: 'A programmer is offered well-paid work on a type of system he has never used. What does professionalism ask him to do?', options: ['Accept it and hope that nobody notices', 'Accept it and copy someone else’s code', 'Be honest about what he can and cannot do', 'Refuse all work that he has not done before'], answer: 2, why: 'Professionals work within their skills. He could offer to learn or to bring in an expert, as long as the client knows the truth.' },
              { type: 'mc', prompt: 'Why is professionalism so important for people who write software for hospital machines?', options: ['A fault could harm a patient', 'Hospitals pay more than other clients', 'Medical software never needs updates', 'Patients check the code themselves'], answer: 0, why: 'Patients and nurses cannot see mistakes in the code. They rely on the programmer to work with care and to test it properly.' },
              { type: 'mc', prompt: 'A programmer tells a friend about her client’s secret new product. Which duty has she broken?', options: ['Her duty to keep learning', 'Her duty to protect the environment', 'Her duty to write short programs', 'Her duty to her client'], answer: 3, why: 'Information from a client is confidential. Sharing it could help a rival and damages trust in the programmer.' },
            ],
          },
          {
            code: '6.1.2h', pages: '258–259', title: 'Making the right decision at work',
            teach: [
              'The hard cases are those in which doing the right thing costs time or money, or your manager disagrees.',
              'Begin with one question: who could be harmed, and how badly? Then check the law and the code of conduct.',
              'Report the problem to the person in charge in writing, with evidence, and suggest a way to fix it.',
              'If a serious danger is ignored, take it to someone more senior or to an outside authority. A person who reports serious wrongdoing is a **whistle-blower**. Many countries have laws to protect them.',
              'Never sell your employer’s secrets, and never support a claim about a product that you know is false.',
            ],
            example: { text: 'A drone will lose its GPS signal in heavy rain, and it goes on sale on Friday. The tester finds the fault on Wednesday. Harm: it could fall on someone. Code of conduct: public safety comes first. Action: she sends her manager the test results, explains the danger, and suggests delaying the sale or blocking flights in rain. She does not stay silent to meet the date.' },
            tip: 'In a scenario question, write what that person should do and why. Use details from the scenario.',
            questions: [
              { type: 'mc', prompt: 'The day before launch, a programmer finds that an app leaks users’ addresses. Her manager says to keep quiet. What is the most professional action?', options: ['Post the leaked addresses online as proof', 'Tell someone senior and ask to fix it before the launch', 'Launch on time and fix it if anyone complains', 'Delete the app without telling anyone'], answer: 1, why: 'Professional behaviour means being honest about faults and protecting the people who use your work, even under pressure.' },
              { type: 'order', prompt: 'A tester finds a dangerous fault. Put a professional response in order. Begin with the people at risk.', lines: ['Work out who could be harmed by the fault', 'Collect evidence that shows the fault', 'Report it in writing to the manager with a suggested fix', 'If it is ignored, take it to someone more senior'], why: 'Evidence makes the report hard to ignore. Going higher is right when a serious danger has not been dealt with.' },
              { type: 'fill', prompt: 'What do we call a person who reports serious wrongdoing by the organisation they work for?', accept: ['whistle-blower', 'whistleblower', 'whistle blower', 'a whistle-blower', 'a whistleblower', 'a whistle blower'], why: 'It is like a referee who blows a whistle to stop play. Many countries protect whistle-blowers from losing their jobs.' },
              { type: 'mc', prompt: 'A rival company offers a programmer money for a copy of the code he writes at work. What should he do?', options: ['Take the money and share only half of the code', 'Share the code, because he wrote it', 'Refuse, and tell his employer about the offer', 'Refuse, but say nothing to anyone'], answer: 2, why: 'The code normally belongs to his employer. Selling it would be dishonest and probably illegal, and his employer needs to know that someone wants to steal it.' },
            ],
          },
        ] },
      ],
      words: [
        { term: 'professionalism', def: 'Doing your job with skill, care and honesty.', code: '6.1.2c' },
        { term: 'professional body', def: 'An organisation for people in one type of job. It sets standards for its members.', code: '6.1.2c', also: ['professional bodies'] },
        { term: 'code of conduct', def: 'Rules about how members of an organisation must behave.', code: '6.1.2c' },
        { term: 'whistle-blower', def: 'A person who reports serious wrongdoing by an organisation.', code: '6.1.2h', also: ['whistle-blowers'] },
      ],
    },

    // ───────────────────────── Chapter 28 ─────────────────────────
    {
      n: 28, title: 'Computing and the legal impact of technology', page: 260, lastPage: 263,
      goal: 'Know how the law protects ideas, software and computer systems.',
      lessons: [
        { title: 'Who owns an idea?', ideas: [
          {
            code: '6.1.3', pages: '260', title: 'Intellectual property and copyright',
            teach: [
              '**Intellectual property** (IP) is something valuable that a person has created with their mind, such as a program, a song, a game or a design.',
              '**Copyright** stops others from copying, changing or sharing your work without permission.',
              'In most countries it is automatic. It begins when you write or record the work, and you do not have to apply. The © sign is only a reminder.',
              'It covers the way you express an idea, not the idea. Anyone may write their own to-do list app, but nobody may copy your code.',
              'Sharing paid films, music or software without permission is illegal. It is also unfair, because the people who made them are not paid.',
            ],
            example: { text: 'Zoe writes a quiz game about flags. Max likes the idea and writes his own flag quiz from nothing: this is allowed, because ideas are free to use. Ivo copies Zoe’s code and changes only the colours: this breaks her copyright, because the code is her work. Zoe never applied for protection. She had it from the moment she wrote the code.' },
            tip: 'File sharing is not illegal in itself. Sharing copyrighted files without permission is.',
            questions: [
              { type: 'fill', prompt: 'Which legal protection do you get automatically when you write an original program, song or story?', accept: ['copyright', 'copyright protection', 'copyright law', '©', 'a copyright'], why: 'You do not have to apply or pay for it. It protects the work from the moment it is written or recorded.' },
              { type: 'mc', prompt: 'Which action breaks copyright?', options: ['Writing your own chess program', 'Watching a film that you paid for', 'Using an idea from a lesson in your essay', 'Giving friends copies of a game you bought'], answer: 3, why: 'Buying a game lets you play it. It does not give you the right to make copies for other people.' },
              { type: 'mc', prompt: 'Ella makes a drawing app. A year later, Theo writes a drawing app with completely new code. Has he broken her copyright?', options: ['No, because copyright does not cover ideas', 'No, because copyright ends after a year', 'Yes, because her app was first', 'Yes, because both apps can draw'], answer: 0, why: 'Copyright covers her code and artwork, not the idea of a drawing app. Theo wrote his own.' },
              { type: 'mc', prompt: 'A student uploads a paid music album to a file-sharing site so that others can have it free. Which statement is right?', options: ['Legal, because no money was made', 'Illegal, because the owner did not give permission', 'Legal, because file sharing is allowed', 'Illegal, because music files are too large'], answer: 1, why: 'The album is copyrighted. Sharing it without permission is illegal even if the student earns nothing, and the artists lose income.' },
            ],
          },
          {
            code: '6.1.3b', pages: '260–261', title: 'Patents protect inventions',
            teach: [
              'A **patent** gives an inventor the only right to make, use and sell a new invention for a limited time, usually up to 20 years from the date of the application.',
              'It is not automatic. You must apply, pay, and show that the invention is new and not obvious. A patent normally counts only in the country or region that grants it.',
              'It protects how the invention works. A rival cannot use it even if they worked it out alone.',
              'For: inventors can earn back the cost of their research, and the details are published for others to learn from.',
              'Against: patents are expensive, court cases cost a lot of money, and small companies may be unable to build on an idea.',
            ],
            table: { head: ['Feature', 'Copyright', 'Patent'], rows: [['Protects', 'Code, music, writing, art', 'How an invention works'], ['How you get it', 'Automatic', 'Apply and pay'], ['How long', 'Usually life of the creator plus 50 to 70 years', 'Usually up to 20 years from applying']] },
            example: { text: 'Hana invents a phone screen that charges itself from sunlight, and she writes a manual for it. The screen is an invention, so she applies for a patent. The manual is a piece of writing, so copyright covers it at once. Another firm later finds the same method without seeing her work. It still cannot sell the screen while her patent lasts.' },
            tip: 'Remember: copyright for what you write or draw, a patent for what you invent.',
            questions: [
              { type: 'fill', prompt: 'An engineer invents a new type of battery. Which legal protection can stop other firms from making or selling the invention without permission?', accept: ['patent', 'a patent', 'patents', 'patenting', 'patent protection', 'patent law', 'patent it'], why: 'A patent protects an invention for a limited time, while copyright protects works such as writing, music and code.' },
              { type: 'fill', prompt: 'An inventor applies for a patent in 2030. It is granted and kept for the usual maximum time. In which year does it end?', accept: ['2050', 'in 2050', 'year 2050'], why: 'Patents usually last for up to 20 years from the application, and 2030 + 20 = 2050. After that, anyone may make and sell the invention.' },
              { type: 'mc', prompt: 'Which statement is an argument against patents?', options: ['Inventors can earn back their research costs', 'The details of inventions are published', 'Small companies may not be able to build on an idea', 'The invention has to be new and not obvious'], answer: 2, why: 'A patent can stop others from improving an idea unless they pay. Earning back costs and publishing the details are arguments in favour.' },
              { type: 'mc', prompt: 'How is getting a patent different from getting copyright?', options: ['A patent is only for music and books', 'A patent lasts for ever', 'A patent is free and automatic', 'You have to apply for a patent'], answer: 3, why: 'Copyright begins by itself. A patent is given only after an office has checked that the invention is new.' },
            ],
          },
          {
            code: '6.1.3c', pages: '261–262', title: 'Software licences',
            teach: [
              'A **software licence** is an agreement that says how you may use a program. You pay for the right to use it. You do not own the program itself.',
              'It can say how many computers or people may use it, for how long, and whether it may be copied, changed or shared.',
              'Some licences last for ever. A **subscription** ends when you stop paying.',
              'Free software has a licence too, with its own conditions.',
              '**Creative Commons** licences let creators share photos, music and writing with simple conditions, such as “name the creator” or “do not use this to make money”. Software normally uses other licences.',
            ],
            example: { text: 'A school buys a one-year licence for a drawing program on 30 computers. In March, it installs the program on all 34 computers. This breaks the licence, because 4 copies are not covered. The next year it does not renew, but teachers go on using the program. This also breaks the licence, because the right to use it has ended.' },
            questions: [
              { type: 'mc', prompt: 'What is the main thing that a software licence tells you?', options: ['How you are allowed to use the program', 'How the program was planned and tested', 'How fast your processor has to be', 'How to choose a strong password'], answer: 0, why: 'A licence gives you permission to use the program and lists the conditions, such as how many computers it covers.' },
              { type: 'fill', prompt: 'A firm has a licence for 25 computers. It installs the program on 40. How many copies break the licence?', accept: ['15', 'fifteen', '15 copies'], why: '40 - 25 = 15 copies are not covered. The firm must buy more licences or remove them.' },
              { type: 'mc', prompt: 'A photo has a Creative Commons licence that says “name the creator, no commercial use”. Which use is allowed?', options: ['Selling it on a T-shirt with the creator’s name', 'Printing it in a free magazine with the creator’s name', 'Using it in a paid advert without a name', 'Putting it in a school magazine with no name'], answer: 1, why: 'Both conditions must be met: the creator is named, and nobody makes money from the photo.' },
              { type: 'mc', prompt: 'You buy and download a photo editor. What do you normally own?', options: ['The program and its source code', 'The company’s copyright', 'The right to use it under the licence', 'The right to sell copies of it'], answer: 2, why: 'The company still owns the program. The licence gives you permission to use it, with limits.' },
            ],
          },
        ] },
        { title: 'Software types and computer crime', ideas: [
          {
            code: '6.1.3d', pages: '262', title: 'Open-source and proprietary software',
            teach: [
              '**Source code** is the program as the programmer wrote it. What may you do with it? That is the difference between the two types.',
              'With **open-source software**, anyone may read the source code, change it and share it, as long as they follow the licence.',
              '**Proprietary software** belongs to a person or company. The source code is kept secret, and users may run the program but not change it.',
              'Open source does not have to mean free of charge. People may sell copies or support, although most of it costs nothing to download.',
            ],
            table: { head: ['Type', 'Good points', 'Bad points'], rows: [['Open source', 'Usually free. You can change it. Many people can check the code.', 'May have little support. May be harder to use. Attackers can read the code too.'], ['Proprietary', 'Support and updates from the company. Usually tested and easy to use.', 'Costs money. You cannot change it. You depend on one company.']] },
            example: { text: 'A charity has no money but has a volunteer who can program. It needs a booking system with one unusual feature. Open source fits: it is usually free, and the volunteer can add the feature. A busy dentist has no programmer and needs help within minutes if something fails. Proprietary software with paid support fits better. The best choice depends on the user.' },
            tip: 'Link the good point to the user in the question. “It is free” scores less than “it is free, and the charity has little money”.',
            questions: [
              { type: 'fill', prompt: 'What do we call software whose source code is kept secret by its owner, so that users may run it but not change it?', accept: ['proprietary', 'proprietary software', 'closed source', 'closed-source', 'closed source software', 'closed-source software', 'closed'], why: 'Proprietary means that it belongs to an owner. The licence says what users may and may not do.' },
              { type: 'mc', prompt: 'What makes software open source?', options: ['It never costs any money to download', 'It can be used only when you are online', 'It was written by a large company', 'Anyone may read, change and share its code'], answer: 3, why: 'The licence gives these freedoms. Most open-source software is free of charge, but that is not what defines it.' },
              { type: 'mc', prompt: 'A small company with no programmers needs a payroll system and quick expert help if it fails. Which is the best reason to choose proprietary software?', options: ['The company that sells it provides support', 'The source code can be changed by anyone', 'It is always free of charge', 'It can be copied for other companies'], answer: 0, why: 'Paid software normally comes with a support team. With no programmers, the company could not fix the code itself.' },
              { type: 'mc', prompt: 'Why can publishing the source code be both good and bad for security?', options: ['The code runs faster but uses more memory', 'It is free to use but costs money to delete', 'Helpers can find weaknesses, but so can attackers', 'It can be read but never improved'], answer: 2, why: 'Many people can find and fix a weakness, but a criminal may see it first and use it.' },
            ],
          },
          {
            code: '6.1.3e', pages: '262', title: 'Laws against computer misuse',
            teach: [
              '**Computer misuse** laws make it a crime to get into a computer or its data without permission. The UK has the Computer Misuse Act 1990, and many other countries have similar laws.',
              'Under most of these laws, getting in is a crime by itself. It does not matter that the password was easy or that nothing was changed. This is called **unauthorised access**.',
              'Punishments are greater if someone gets in to commit another crime, such as fraud, or if they change or delete data or spread malware.',
              'Security testers use the same methods legally, because the owner has given them written permission.',
              'Permission is the key word: with it, testing; without it, a crime.',
            ],
            example: { text: 'Three people log in to a shop’s server. Ana guesses a password, looks around and leaves: a crime, because she had no permission. Ben gets in and copies card numbers to steal money: a more serious crime. Cara is paid by the shop, has a signed agreement and reports the weak password: not a crime. The method is the same, but the permission and the purpose are different.' },
            questions: [
              { type: 'mc', prompt: 'A student guesses a teacher’s password and looks at some files. He changes nothing. How would computer misuse laws usually see this?', options: ['Legal, because the password was weak', 'Illegal, because he had no permission', 'Legal, because no files were changed', 'Illegal, but only if he copied a file'], answer: 1, why: 'Laws against computer misuse normally cover unauthorised access itself, even when no damage is done.' },
              { type: 'fill', prompt: 'Complete the name of the UK law that makes hacking a crime: the Computer ____ Act.', accept: ['misuse', 'computer misuse', 'computer misuse act', 'misuse act'], why: 'The Computer Misuse Act dates from 1990. It covers unauthorised access and damage to data.' },
              { type: 'mc', prompt: 'A bank hires a tester to break into its own website and gives her written permission. Why is this legal?', options: ['Banks are not covered by the law', 'She did not use a computer of her own', 'She found no weaknesses', 'The owner has authorised her to do it'], answer: 3, why: 'The law is about access without permission. Here the owner has agreed, so that weaknesses can be fixed.' },
              { type: 'mc', prompt: 'Which act would normally bring the greatest punishment?', options: ['Forgetting your own password', 'Logging in as a friend to read one message', 'Breaking into a system and deleting its records', 'Testing your own website for weak points'], answer: 2, why: 'Damaging data is treated more seriously than only looking. Logging in as a friend without permission can still be a crime, but a smaller one.' },
            ],
          },
        ] },
      ],
      words: [
        { term: 'intellectual property', def: 'Something valuable created with the mind, such as code, music or a design (IP).', code: '6.1.3' },
        { term: 'copyright', def: 'Automatic legal protection that stops others from copying your work without permission.', code: '6.1.3' },
        { term: 'patent', def: 'A legal right, for up to 20 years, that stops others from making, using or selling your invention.', code: '6.1.3b', also: ['patents'] },
        { term: 'software licence', def: 'An agreement that says how a program may be used, copied and shared.', code: '6.1.3c', also: ['software licences'] },
        { term: 'subscription', def: 'A licence that lasts only while you keep paying.', code: '6.1.3c' },
        { term: 'Creative Commons', def: 'Ready-made licences that let creators share photos, music and writing with simple conditions.', code: '6.1.3c' },
        { term: 'source code', def: 'A program as the programmer wrote it, before it is translated.', code: '6.1.3d' },
        { term: 'open-source software', def: 'Software that anyone may read, change and share, under the terms of its licence.', code: '6.1.3d' },
        { term: 'proprietary software', def: 'Software that belongs to a person or company, with source code that is kept secret.', code: '6.1.3d' },
        { term: 'computer misuse', def: 'Getting into, changing or damaging computer systems or data without permission.', code: '6.1.3e' },
        { term: 'unauthorised access', def: 'Getting into a computer system or its data without permission.', code: '6.1.3e' },
      ],
    },

    // ───────────────────────── Chapter 29 ─────────────────────────
    {
      n: 29, title: 'Current and emerging trends', page: 264, lastPage: 270,
      goal: 'Describe AI, DNA computing, nanotechnology and quantum computing in simple words.',
      lessons: [
        { title: 'Machines that learn, and DNA', ideas: [
          {
            code: '6.1.4', pages: '264–265', title: 'What artificial intelligence is',
            teach: [
              '**Artificial intelligence** (AI) means computer systems that do tasks which normally need human thinking, such as understanding speech or recognising a face.',
              'An ordinary program follows rules that a person wrote. A robot arm that repeats one movement all day is not intelligent.',
              'In **machine learning**, the program is given many examples, called **training data**. It finds patterns in them and uses these on new cases.',
              'So an AI is only as good as its data. If the examples leave out a group or repeat old unfairness, the results are unfair too. This is called **bias**.',
              'An AI gives the answer that fits its patterns best. It can sound sure and still be wrong.',
            ],
            example: { text: 'A farm wants to sort ripe apples from unripe ones. It trains an AI with 10,000 labelled photos of red apples. The AI learns “red means ripe”. Then the farm grows a green type, and the AI throws away every ripe one. Nobody wrote a wrong rule. The training data left out green apples. The fix is to add photos of ripe green apples and train it again.' },
            questions: [
              { type: 'mc', prompt: 'A face-recognition AI works well on adults but often fails on children. What is the most likely cause?', options: ['It was trained on too few photos of children', 'Children’s faces cannot be stored in binary', 'Its cameras only work on tall people', 'The AI has decided to ignore children'], answer: 0, why: 'An AI learns patterns from its training data, so it performs badly on groups that the data leaves out.' },
              { type: 'order', prompt: 'A programmer uses machine learning to recognise birds. Put the steps in order.', lines: ['Collect thousands of photos of birds', 'Label each photo with the name of the bird', 'Let the program find patterns in the labelled photos', 'Test it with photos it has never seen', 'Use it in an app'], why: 'The program learns from labelled examples. It must be tested on new photos to show that it did not only memorise the old ones.' },
              { type: 'mc', prompt: 'Which of these is the best example of machine learning?', options: ['A lift that goes to the floor you choose', 'A spam filter that improves as users mark messages', 'A calculator that adds two numbers', 'A robot arm that repeats one movement all day'], answer: 1, why: 'The filter changes what it does by using examples. The others follow fixed rules that never change.' },
              { type: 'fill', prompt: 'An AI that chooses job applicants learned from old decisions that favoured men. Its choices are now unfair to women. Which one-word AI term means unfair results that come from the training data?', accept: ['bias', 'biased', 'a bias', 'ai bias', 'data bias', 'biases'], why: 'The AI copied the pattern in its training data. Checking the data and the results helps to find bias.' },
            ],
          },
          {
            code: '6.1.4b', pages: '265', title: 'AI today: benefits and worries',
            teach: [
              'AI is already part of daily life. The table shows some of its uses.',
              '**Generative AI** makes new text, pictures or code. It can invent facts that are not true, so check what it tells you.',
              'Benefits: AI works fast, never gets tired and finds patterns in more data than a person could read.',
              'Worries: some jobs will change or disappear, private data may be used for training, and it can be hard to explain why an AI made a decision.',
              'Another question is who is responsible when it is wrong. For important decisions, a person should check the result.',
            ],
            table: { head: ['Where', 'What AI does'], rows: [['Hospitals', 'Points out possible disease in scans'], ['Shops and streaming', 'Suggests things you may like'], ['Banks', 'Spots unusual payments'], ['Transport', 'Helps to steer some cars and to plan routes'], ['Assistants', 'Understand speech and answer questions']] },
            example: {
              text: 'A bank wants to spot stolen cards. This program checks for payments of more than five times the usual amount and flags the 240. A person wrote that rule. A bank’s AI would learn from millions of past payments what is normal for each customer, so it could also notice an unusual time or place.',
              lang: 'pseudo', code: 'SET usual TO 20\nSET payments TO [18, 25, 240, 12]\nFOR EACH p FROM payments DO\n    IF p > usual * 5 THEN\n        SEND "Check " & p TO DISPLAY\n    END IF\nEND FOREACH', output: 'Check 240',
            },
            questions: [
              { type: 'fill', prompt: 'Complete the term. AI that makes new pictures, text or code from a request is called ____ AI.', accept: ['generative', 'generative ai', 'gen', 'gen ai', 'generating'], why: 'To generate means to make. It builds new content from patterns in its training data.' },
              { type: 'mc', prompt: 'A hospital uses AI to look for cancer in scans. Which is the safest way to use it?', options: ['Let the AI decide without a doctor', 'Ignore the AI if it disagrees with the patient', 'Use the AI only on healthy people', 'Let the AI mark scans for a doctor to check'], answer: 3, why: 'The AI is fast and does not get tired, and the doctor can catch its mistakes and is responsible for the decision.' },
              { type: 'mc', prompt: 'Why might a customer object when a bank’s AI refuses a loan?', options: ['The AI took too long to decide', 'The AI cannot read numbers', 'The bank may be unable to explain the decision', 'The AI is not allowed to use electricity'], answer: 2, why: 'Many AI systems find patterns that people cannot easily follow, so a wrong or unfair refusal is hard to challenge.' },
              { type: 'trace', lang: 'pseudo', prompt: 'A bank program counts payments of more than five times the usual amount. What is displayed?', code: 'SET usual TO 30\nSET payments TO [140, 150, 160, 400]\nSET flagged TO 0\nFOR EACH p FROM payments DO\n    IF p > usual * 5 THEN\n        SET flagged TO flagged + 1\n    END IF\nEND FOREACH\nSEND flagged TO DISPLAY', expect: '2', why: 'The limit is 30 × 5 = 150. Only 160 and 400 are above it, because 150 is not greater than 150.' },
            ],
          },
          {
            code: '6.1.4c', pages: '266', title: 'DNA computing',
            teach: [
              'DNA is the molecule in living cells that stores the instructions for life. **DNA computing** uses it to store data or to solve problems.',
              'DNA is a code with four chemical letters, called **bases**: A, C, G and T. One base can stand for two bits. Three bases can make 4 × 4 × 4 = 64 different codes.',
              'Storage: DNA holds a huge amount of data in a tiny space, and it can last for thousands of years if it is kept cool and dry.',
              'Calculation: billions of strands react at the same time, so many possible answers are tried together.',
              'Problems: it is slow and expensive to write and read, and finding the right answer among the strands can take days. It is still research.',
            ],
            table: { head: ['Bits', '00', '01', '10', '11'], rows: [['Base', 'A', 'C', 'G', 'T']] },
            example: { text: 'Store the byte 01101100 as DNA, using the code in the table. Split it into pairs: 01 10 11 00. Change each pair into a base: 01 is C, 10 is G, 11 is T and 00 is A. The byte becomes CGTA. A machine would build this strand, and another would read it back into bits later. Four bases hold one byte.' },
            questions: [
              { type: 'fill', prompt: 'Use this code: 00 = A, 01 = C, 10 = G, 11 = T. Write the bits 110010 as DNA letters.', accept: ['tag', 't a g', 't, a, g', 't-a-g'], why: 'Split the bits into pairs: 11 is T, 00 is A and 10 is G.' },
              { type: 'fill', prompt: 'Each base in DNA can be A, C, G or T. How many different codes can two bases make?', accept: ['16', 'sixteen', '16 codes', '4 x 4 = 16'], why: 'There are four choices for each base, so 4 × 4 = 16.' },
              { type: 'mc', prompt: 'Why are scientists interested in DNA for storing data?', options: ['It can be read faster than an SSD', 'It holds a lot of data in a tiny space', 'It works only while a cell is alive', 'It stores data using 0s and 1s'], answer: 1, why: 'DNA is extremely small and lasts a very long time. Its weakness is speed: writing and reading are slow.' },
              { type: 'mc', prompt: 'What is a main drawback of using DNA to do calculations?', options: ['Only one answer can be tried at a time', 'DNA cannot be made outside the body', 'The strands are too large for a laboratory', 'It can take days to find the right answer'], answer: 3, why: 'Many possible answers form quickly in the liquid, but then the correct strand has to be found among all the others.' },
            ],
          },
        ] },
        { title: 'Very small and very strange', ideas: [
          {
            code: '6.1.4d', pages: '267', title: 'Nanotechnology',
            teach: [
              '**Nanotechnology** means making and using things between about 1 and 100 **nanometres** in size.',
              'One nanometre (nm) is a billionth of a metre, or a millionth of a millimetre. A human hair is about 80,000 nm wide.',
              'Chips: the smaller the transistors, the more fit on a chip. It can do more work and use less energy for each task.',
              'Silicon parts are now so small that it is hard to shrink them further. So scientists test new materials, such as **carbon nanotubes**: tiny tubes of carbon atoms.',
              'Other uses are scratch-proof coatings, sun cream and medicines carried straight to a tumour. One worry is that tiny particles may harm the body or nature.',
            ],
            example: { text: 'How many particles of 50 nm fit side by side across a human hair of 80,000 nm? 80,000 ÷ 50 = 1,600. How wide is one particle in millimetres? There are 1,000,000 nm in a millimetre, so 50 ÷ 1,000,000 = 0.00005 mm. That is why you need a special microscope to see it.' },
            tip: 'Nano means one billionth. Do not write one millionth of a metre: that is a micrometre, which is 1,000 times bigger.',
            questions: [
              { type: 'fill', prompt: 'How many nanometres are there in one millimetre?', accept: ['1000000', '1,000,000', '1 000 000', '1 million', 'one million', 'a million', 'million', '10^6', '1000000 nm', '1,000,000 nm'], why: 'A nanometre is a millionth of a millimetre, so one million of them fit into a millimetre.' },
              { type: 'order', prompt: 'Put these in order of size, from the smallest to the largest.', lines: ['A particle in sun cream, 40 nm', 'A bacterium, 2,000 nm', 'The width of a human hair, 80,000 nm', 'A grain of sand, 1 mm'], why: '1 mm is 1,000,000 nm, so the grain of sand is the largest. Only the sun cream particle is in the nano range.' },
              { type: 'mc', prompt: 'Why do chip makers want smaller transistors?', options: ['More of them fit on a chip', 'They are easier to see and repair', 'They make the chip heavier', 'They can store DNA'], answer: 0, why: 'More transistors in the same space can do more work, and small ones need less energy each time they switch.' },
              { type: 'mc', prompt: 'Which of these is an example of nanotechnology?', options: ['A phone that is only 7 mm thick', 'A robot the size of a coin', 'A glass coating made of 20 nm particles', 'A lens that makes insects look bigger'], answer: 2, why: '20 nm lies between 1 and 100 nm. The others are small to us, but they are far bigger than nano scale.' },
            ],
          },
          {
            code: '6.1.4e', pages: '268–269', title: 'Quantum computing: qubits',
            teach: [
              'A **quantum computer** works with **qubits**, which follow the strange rules of very small particles.',
              'An ordinary bit is 0 or 1. A qubit can be in a mix of 0 and 1 at the same time. This is called **superposition**. When you measure it, you get just one of them.',
              'So a group of qubits can hold a mix of many patterns at once. Each extra qubit doubles the number: 2, 4, 8, 16 and so on.',
              '**Entanglement** links qubits. What you measure on one is connected to what you measure on the other, even when they are far apart.',
              'You cannot simply read out every answer. Special algorithms make wrong answers cancel out, so that the right one is likely to appear.',
            ],
            table: { head: ['Qubits', 'Patterns in the mix'], rows: [['1', '2'], ['2', '4'], ['3', '8'], ['10', '1,024']] },
            example: { text: 'Think of a spinning coin. While it spins, it is not simply heads or tails: it is a bit like superposition. When you stop it with your hand, you see one side only: this is like measuring. Three ordinary bits hold one of eight patterns, such as 101. Three qubits can hold a mix of all eight (2 × 2 × 2) until they are measured.' },
            questions: [
              { type: 'fill', prompt: 'A normal bit is either 0 or 1. What is the name of the unit in a quantum computer that can be in a mix of both states at once?', accept: ['qubit', 'a qubit', 'qubits', 'quantum bit', 'a quantum bit', 'quantum bits', 'qbit', 'q-bit'], why: 'Qubits let a quantum computer tackle certain problems, such as simulating molecules, in a very different way from normal bits.' },
              { type: 'fill', prompt: 'One qubit can hold a mix of 2 patterns and three qubits a mix of 8. How many patterns can be in the mix for five qubits?', accept: ['32', 'thirty-two', 'thirty two', '2^5', '32 patterns'], why: 'Each extra qubit doubles the number: 2, 4, 8, 16, 32.' },
              { type: 'mc', prompt: 'What does superposition mean?', options: ['A qubit is always 1 until it is switched off', 'A qubit is in a mix of 0 and 1 until it is measured', 'Two chips are placed on top of each other', 'A computer runs two programs in turn'], answer: 1, why: 'Before it is measured, the qubit is in a mix of both states. Measuring it gives a plain 0 or 1.' },
              { type: 'mc', prompt: 'Two qubits are entangled. What does this mean?', options: ['They are stored in the same file', 'They have both been measured already', 'They are twice as fast as normal bits', 'Their measured results are connected'], answer: 3, why: 'The results match up in a way that ordinary bits cannot, and quantum algorithms make use of this link.' },
            ],
          },
          {
            code: '6.1.4f', pages: '269–270', title: 'Quantum computing: uses and limits',
            teach: [
              'A quantum computer is not just a faster computer. It could be far better at some problems, but it gives no advantage for most everyday tasks.',
              'Good candidates are simulating molecules for new medicines and batteries, and finding the best route or plan among very many.',
              'Today’s machines make many errors. Heat or a small vibration can disturb the qubits. This is called **noise**.',
              'To protect the qubits, many machines are kept colder than outer space, which makes them large and expensive.',
              'There is a security risk. A large one could break some of the encryption used on the internet, so new kinds of encryption are being introduced.',
            ],
            table: { head: ['Field', 'Main idea', 'Promise', 'Problem'], rows: [['AI', 'Learns from data', 'Fast decisions', 'Bias, errors'], ['DNA', 'Data in molecules', 'Tiny storage', 'Slow, costly'], ['Nano', 'Parts of 1–100 nm', 'Smaller chips', 'Unknown health effects'], ['Quantum', 'Qubits', 'Hard problems', 'Noise, cost']] },
            example: { text: 'Should these users wait for a quantum computer? A school that writes reports: no, an ordinary laptop is cheaper and just as good. A drug company that wants to know how two large molecules will react: perhaps, because the number of possible states is too big for ordinary computers. Look at the type of problem, not only at the word “quantum”.' },
            tip: 'To compare these fields, use the table: give the main idea, one promise and one problem for each.',
            questions: [
              { type: 'mc', prompt: 'Which statement about quantum computing is most accurate?', options: ['It will soon replace every other computer', 'It stores all of its data as DNA', 'It may help with some problems, but not all', 'It is another name for nanotechnology'], answer: 2, why: 'It could be far better at certain problems, such as simulating molecules. For everyday tasks it gives no advantage.' },
              { type: 'fill', prompt: 'What is the one-word name for the disturbance, caused by heat or vibration, that makes qubits give errors?', accept: ['noise', 'quantum noise', 'the noise', 'decoherence'], why: 'It is not a sound. Noise here means any unwanted disturbance that changes the state of the qubits.' },
              { type: 'mc', prompt: 'Which job is the best match for a quantum computer?', options: ['Simulating a new drug molecule', 'Typing and printing a letter', 'Playing a music file', 'Storing a list of phone numbers'], answer: 0, why: 'Molecules follow quantum rules and have a huge number of possible states. The other jobs are easy for an ordinary computer.' },
              { type: 'mc', prompt: 'Why are new kinds of encryption being introduced before large quantum computers exist?', options: ['Quantum computers cannot connect to the internet', 'Quantum computers may one day break the older kinds', 'Current encryption has already stopped working', 'Ordinary computers can no longer run it'], answer: 1, why: 'Data stolen today could be stored and broken later, so it makes sense to change the encryption early.' },
            ],
          },
        ] },
      ],
      words: [
        { term: 'artificial intelligence', def: 'Computer systems that do tasks which normally need human thinking (AI).', code: '6.1.4' },
        { term: 'machine learning', def: 'A type of AI that finds patterns in examples and uses them on new cases.', code: '6.1.4' },
        { term: 'training data', def: 'The examples that a machine learning system learns from.', code: '6.1.4' },
        { term: 'bias', def: 'Unfair results, often because the training data was unfair or left people out.', code: '6.1.4' },
        { term: 'generative AI', def: 'AI that makes new text, pictures, sound or code.', code: '6.1.4b' },
        { term: 'DNA computing', def: 'Using DNA molecules to store data or to solve problems.', code: '6.1.4c' },
        { term: 'base', def: 'One of the four chemical letters of DNA: A, C, G or T.', code: '6.1.4c', also: ['bases'] },
        { term: 'nanotechnology', def: 'Making and using things between about 1 and 100 nanometres in size.', code: '6.1.4d' },
        { term: 'nanometre', def: 'One billionth of a metre, or one millionth of a millimetre (nm).', code: '6.1.4d', also: ['nanometres'] },
        { term: 'carbon nanotube', def: 'A tiny tube of carbon atoms that could be used to build smaller transistors.', code: '6.1.4d', also: ['carbon nanotubes'] },
        { term: 'quantum computer', def: 'A computer that uses qubits and the rules of very small particles.', code: '6.1.4e', also: ['quantum computers'] },
        { term: 'qubit', def: 'The basic unit of a quantum computer. It can be in a mix of 0 and 1.', code: '6.1.4e', also: ['qubits'] },
        { term: 'superposition', def: 'Being in a mix of several states at once until a measurement is made.', code: '6.1.4e' },
        { term: 'entanglement', def: 'A link between qubits that connects the results you get when you measure them.', code: '6.1.4e' },
        { term: 'noise', def: 'Disturbance from heat or vibration that causes errors in qubits.', code: '6.1.4f' },
      ],
    },
  ],

  quiz: [
    { idea: '6.1.1c', type: 'fill', prompt: 'A city throws away 400 tonnes of e-waste in a year and recycles 100 tonnes of it properly. What percentage is not properly recycled?', accept: ['75', '75%', '75 %', '75 percent', '75 per cent', 'seventy-five'], why: '300 of the 400 tonnes are not recycled, and 300 ÷ 400 = 75%. The figure for the whole world is similar.' },
    { idea: '6.1.1b', type: 'mc', prompt: 'A company wants to cut the carbon footprint of its data centre without doing less work. Which plan is most effective?', options: ['Paint the building green and plant flowers outside', 'Replace every working server each year', 'Run many half-empty servers in a hot country', 'Use wind power and cool the servers with cold outside air'], answer: 3, why: 'It deals with both uses of energy: the electricity for the servers comes from a clean source, and less is needed for cooling. Replacing working servers creates e-waste.' },
    { idea: '6.1.2d', type: 'mc', prompt: 'A cinema collects email addresses to send tickets. It later gives the list to a political party. Which data protection idea does this break most clearly?', options: ['Use data only for its original purpose', 'Keep data correct and up to date', 'Delete data when it is no longer needed', 'Collect only as much data as you need'], answer: 0, why: 'Customers gave their addresses to receive tickets, not political messages, so this is a new purpose that they did not agree to.' },
    { idea: '6.1.1e', type: 'trace', lang: 'python', prompt: 'A program turns lights on only when a room is dark and someone is in it. It checks four times. At how many checks are the lights on? Type what is printed.', code: 'light = [80, 20, 15, 30]\npeople = [2, 0, 3, 1]\non = 0\nfor i in range(4):\n    if light[i] < 40 and people[i] > 0:\n        on = on + 1\nprint(on)', expect: '2', why: 'Reading 1 is bright and reading 2 has nobody in the room. Only the last two are both dark and in use.' },
    { idea: '6.1.3b', type: 'order', prompt: 'Put the stages in the life of a patent in order.', lines: ['An engineer invents a new type of lock', 'She applies for a patent and pays the fee', 'The patent office checks that the lock is new and not obvious', 'Only she may make and sell the lock', 'After up to 20 years, anyone may make and sell it'], why: 'A patent has to be applied for and checked before it is granted, and it protects the invention only for a limited time.' },
    { idea: '6.1.3e', type: 'mc', prompt: 'A worker who has left a company finds that her old login still works. She uses it to read files but changes nothing. How would computer misuse laws usually see this?', options: ['Legal, because the company forgot to remove her login', 'Illegal, but only if she sells what she has read', 'Illegal, because she no longer has permission', 'Legal, because she used her own password'], answer: 2, why: 'Her permission ended when she left. A login that still works is poor security by the company, but it is not permission.' },
    { idea: '6.1.4c', type: 'fill', prompt: 'In a DNA storage system, each base stands for two bits. How many bases are needed to store 3 bytes?', accept: ['12', 'twelve', '12 bases'], why: '3 bytes are 24 bits, and 24 ÷ 2 = 12 bases.' },
    { idea: '6.1.4e', type: 'fill', prompt: 'A group of qubits can hold a mix of 64 patterns. How many qubits are in the group?', accept: ['6', 'six', '6 qubits', 'six qubits'], why: 'Each qubit doubles the number of patterns: 2, 4, 8, 16, 32, 64. That is six doublings, so there are 6 qubits.' },
    { idea: '6.1.4', type: 'order', prompt: 'A school’s AI marks essays unfairly low for students who learned English later. Put the steps for solving this in order.', lines: ['Notice that one group is getting lower marks than teachers would give', 'Check which essays were used as training data', 'Add well-marked essays from the missing group', 'Train the AI again with the new data', 'Compare its new marks with those of teachers'], why: 'The unfairness comes from the training data. After it is corrected, the results must be checked again before the AI is used.' },
    { idea: '6.1.2g', type: 'mc', prompt: 'A bank closes its branches and moves everything to an app. Which step best protects customers who are at risk of being left out?', options: ['Make the app available on more types of phone', 'Keep a phone line and offer free lessons on the app', 'Send every customer an email about the change', 'Add more colours and animations to the app'], answer: 1, why: 'The phone line gives people another way in, and lessons deal with missing skills. An email would not reach people who are not online.' },
    { idea: '6.1.3d', type: 'fill', prompt: 'A company says that its program is open source. What must it make available, besides the program that users run?', accept: ['source code', 'the source code', 'its source code', 'code', 'the code'], why: 'Open source means that anyone may read, change and share the source code under the terms of the licence.' },
    { idea: '6.1.2h', type: 'mc', prompt: 'A company says that its medical app is “tested on thousands of patients”. A programmer there knows that it was tested on 12. What should she do first?', options: ['Say nothing, because adverts are not her job', 'Change the number in the app to 12 in secret', 'Sell the story to a rival company', 'Tell her manager in writing that the claim is false'], answer: 3, why: 'Patients could be harmed by trusting a false claim. She should report it with evidence, and go higher if nothing is done.' },
  ],
};
