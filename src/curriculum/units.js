/**
 * The official exam list: six topics and 89 numbered outcomes from the Pearson Edexcel
 * International GCSE Computer Science (4CP0) specification, paraphrased.
 * What is taught, and in which order, lives in ./course (it follows the student book's chapters).
 */
export const units = [
  {
    id: 'problem-solving', number: '01', specTopic: 'Topic 1', title: 'Problem solving', subtitle: 'Think it through. Break it down. Build a solution.', icon: 'brain', accent: 'mint', bookRange: '2–29',
    sections: [
      { title: 'Algorithms', range: '1.1.1–1.1.9', points: [
        ['1.1.1', 'Understand what an algorithm is, what it is used for, and interpret flowcharts, pseudocode, written descriptions and code.'],
        ['1.1.2', 'Create algorithms using sequence, selection and iteration, with suitable representations.'],
        ['1.1.3', 'Explain the purpose and operation of a given algorithm.'],
        ['1.1.4', 'Determine an algorithm’s output for given data.'],
        ['1.1.5', 'Find and correct algorithm errors, including with trace tables.'],
        ['1.1.6', 'Translate an algorithm into a high-level language.'],
        ['1.1.7', 'Relate algorithm choice to the data structures and values being processed.'],
        ['1.1.8', 'Explain bubble sort, merge sort, linear search and binary search.'],
        ['1.1.9', 'Evaluate whether an algorithm meets requirements efficiently using reasoning and test data.'],
      ]},
      { title: 'Decomposition and abstraction', range: '1.2.1–1.2.4', points: [
        ['1.2.1', 'Analyse a problem and investigate inputs, outputs, processing and initialisation before designing a solution.'],
        ['1.2.2', 'Decompose a problem into smaller sub-problems.'],
        ['1.2.3', 'Use abstraction to model relevant aspects of the real world.'],
        ['1.2.4', 'Program abstractions of real-world examples.'],
      ]},
    ],
  },
  {
    id: 'programming', number: '02', specTopic: 'Topic 2', title: 'Programming', subtitle: 'Turn a plan into a program that works.', icon: 'code', accent: 'sky', bookRange: '32–106',
    sections: [
      { title: 'Develop code', range: '2.1.1–2.1.7', points: [
        ['2.1.1', 'Write programs in a high-level language.'],
        ['2.1.2', 'Improve readability with comments, descriptive names and indentation.'],
        ['2.1.3', 'Distinguish logic, syntax and runtime errors.'],
        ['2.1.4', 'Design test plans and normal, boundary and erroneous test data.'],
        ['2.1.5', 'Interpret error messages, locate faults and fix code.'],
        ['2.1.6', 'Trace variable values at a point in a program using a trace table.'],
        ['2.1.7', 'Identify program strengths and weaknesses and suggest improvements.'],
      ]},
      { title: 'Constructs', range: '2.2.1–2.2.2', points: [
        ['2.2.1', 'Recognise declarations, command sequences, selection, iteration, data structures and subprograms.'],
        ['2.2.2', 'Use sequencing, selection and iteration in programs.'],
      ]},
      { title: 'Data types and structures', range: '2.3.1–2.3.5', points: [
        ['2.3.1', 'Use integer, real, Boolean, character and string data types.'],
        ['2.3.2', 'Use records and one-dimensional and two-dimensional arrays.'],
        ['2.3.3', 'Manipulate strings.'],
        ['2.3.4', 'Use variables and constants appropriately.'],
        ['2.3.5', 'Understand global and local variables in subprograms.'],
      ]},
      { title: 'Input and output', range: '2.4.1–2.4.3', points: [
        ['2.4.1', 'Write code that takes in, and reacts correctly to, user input.'],
        ['2.4.2', 'Explain and implement validation.'],
        ['2.4.3', 'Read from and write to a text file.'],
      ]},
      { title: 'Operators', range: '2.5.1–2.5.3', points: [
        ['2.5.1', 'Use arithmetic operators, including modulus and integer division.'],
        ['2.5.2', 'Use relational operators to compare values.'],
        ['2.5.3', 'Use AND, OR and NOT logic operators.'],
      ]},
      { title: 'Subprograms', range: '2.6.1–2.6.3', points: [
        ['2.6.1', 'Explain the benefits of subprograms and use built-in and programmer-written subprograms.'],
        ['2.6.2', 'Understand data passing into and out of procedures and functions.'],
        ['2.6.3', 'Create subprograms that use parameters.'],
      ]},
    ],
  },
  {
    id: 'data', number: '03', specTopic: 'Topic 3', title: 'Data', subtitle: 'Discover how computers represent, store and protect information.', icon: 'binary', accent: 'yellow', bookRange: '108–155',
    sections: [
      { title: 'Binary', range: '3.1.1–3.1.5', points: [
        ['3.1.1', 'Explain how binary represents numbers, text, sound, graphics and instructions.'],
        ['3.1.2', 'Understand unsigned and signed integers, including sign and magnitude and two’s complement.'],
        ['3.1.3', 'Convert whole numbers between binary and denary in the range 0–255.'],
        ['3.1.4', 'Perform binary addition and logical and arithmetic shifts; explain overflow.'],
        ['3.1.5', 'Explain the use of hexadecimal and convert between hexadecimal and binary.'],
      ]},
      { title: 'Data representation', range: '3.2.1–3.2.4', points: [
        ['3.2.1', 'Explain how ASCII and Unicode encode characters.'],
        ['3.2.2', 'Explain bitmap representation using pixels, resolution and colour depth.'],
        ['3.2.3', 'Explain how sound is represented in binary.'],
        ['3.2.4', 'Explain representation limits associated with sampling frequency and resolution.'],
      ]},
      { title: 'Data storage and compression', range: '3.3.1–3.3.4', points: [
        ['3.3.1', 'Use and convert between binary and denary storage units from bits through tebibytes, and decimal kilobytes through terabytes.'],
        ['3.3.2', 'Explain why compression is used and distinguish lossy and lossless methods; JPEG and MP3 are lossy examples.'],
        ['3.3.3', 'Explain how run-length encoding works.'],
        ['3.3.4', 'Calculate file sizes measured in bytes.'],
      ]},
      { title: 'Encryption', range: '3.4.1–3.4.2', points: [
        ['3.4.1', 'Explain why data encryption is needed.'],
        ['3.4.2', 'Explain Pigpen, Caesar, Vigenère and Rail Fence cipher algorithms.'],
      ]},
    ],
  },
  {
    id: 'computers', number: '04', specTopic: 'Topic 4', title: 'Computers', subtitle: 'Meet the hardware, software and logic behind a computer.', icon: 'cpu', accent: 'lilac', bookRange: '158–198',
    sections: [
      { title: 'Machines and computational modelling', range: '4.1.1–4.1.2', points: [
        ['4.1.1', 'Understand the input–process–output model.'],
        ['4.1.2', 'Compare sequential, parallel and multi-agent computational models.'],
      ]},
      { title: 'Hardware', range: '4.2.1–4.2.7', points: [
        ['4.2.1', 'Explain how the CPU, main memory, secondary storage and input/output devices work together.'],
        ['4.2.2', 'Explain RAM, ROM, cache and virtual memory.'],
        ['4.2.3', 'Explain the stored-program concept and CPU components in the fetch–decode–execute cycle.'],
        ['4.2.4', 'Explain how clock speed, processor cores and cache affect CPU performance.'],
        ['4.2.5', 'Explain how magnetic, optical and solid-state devices store data.'],
        ['4.2.6', 'Understand cloud storage and other contemporary secondary storage.'],
        ['4.2.7', 'Explain what embedded systems do and why we need them.'],
      ]},
      { title: 'Logic', range: '4.3.1–4.3.2', points: [
        ['4.3.1', 'Construct and interpret truth tables for AND, OR and NOT statements.'],
        ['4.3.2', 'Produce logic statements for a given problem.'],
      ]},
      { title: 'Software', range: '4.4.1–4.4.4', points: [
        ['4.4.1', 'Explain how an operating system looks after files, running programs, hardware and what the user sees.'],
        ['4.4.2', 'Explain utility software for file management, repair, conversion, compression, defragmentation, backup and anti-malware.'],
        ['4.4.3', 'Explain how software simulates and models real-world aspects.'],
        ['4.4.4', 'Distinguish system software from application software.'],
      ]},
      { title: 'Programming languages', range: '4.5.1–4.5.2', points: [
        ['4.5.1', 'Compare high-level and low-level languages and their suitability for tasks.'],
        ['4.5.2', 'Compare assemblers, compilers and interpreters, including their advantages and disadvantages.'],
      ]},
    ],
  },
  {
    id: 'communication', number: '05', specTopic: 'Topic 5', title: 'Communication and the internet', subtitle: 'Follow data across networks, the internet and the web.', icon: 'network', accent: 'coral', bookRange: '200–240',
    sections: [
      { title: 'Networks', range: '5.1.1–5.1.8', points: [
        ['5.1.1', 'Explain why computers are connected in networks.'],
        ['5.1.2', 'Compare LAN, WAN and PAN networks and client–server and peer-to-peer models.'],
        ['5.1.3', 'Compare wired and wireless connectivity.'],
        ['5.1.4', 'Interpret network speeds measured in bits per second, including Mbps and Gbps.'],
        ['5.1.5', 'Explain the need for protocols, including Ethernet, Wi-Fi, TCP/IP, web, file-transfer and email protocols.'],
        ['5.1.6', 'Explain packet transmission, layered protocol stacks and the four-layer TCP/IP model.'],
        ['5.1.7', 'Compare bus, ring, star and mesh topologies.'],
        ['5.1.8', 'Understand mobile communication standards from 3G and 4G onwards.'],
      ]},
      { title: 'Network security', range: '5.2.1–5.2.5', points: [
        ['5.2.1', 'Explain network security and appropriate validation, authentication, access control, physical security and firewall techniques.'],
        ['5.2.2', 'Explain security issues associated with cloud and contemporary storage.'],
        ['5.2.3', 'Recognise cyber attacks including phishing, shoulder surfing, pharming, unpatched software, malicious devices and eavesdropping.'],
        ['5.2.4', 'Explain vulnerability identification through penetration testing, ethical hacking, analysis tools and policy review.'],
        ['5.2.5', 'Explain protections including secure design, audit trails, OS security, secure coding, code review, modular testing and network security.'],
      ]},
      { title: 'The internet and the World Wide Web', range: '5.3.1–5.3.4', points: [
        ['5.3.1', 'Explain the internet’s structure, including IP addressing and DNS.'],
        ['5.3.2', 'Distinguish the internet from the web and explain web servers, URLs, ISPs, HTTP, HTTPS and HTML.'],
        ['5.3.3', 'Explain why IP standards are needed and recognise IPv4 and IPv6 formats.'],
        ['5.3.4', 'Explain how modems, routers, switches and wireless access points connect devices to the internet.'],
      ]},
    ],
  },
  {
    id: 'bigger-picture', number: '06', specTopic: 'Topic 6', title: 'The bigger picture', subtitle: 'Explore computing’s impact and the technologies shaping tomorrow.', icon: 'globe', accent: 'mint', bookRange: '242–271',
    sections: [
      { title: 'Emerging trends, issues and impact', range: '6.1.1–6.1.4', points: [
        ['6.1.1', 'Explain technology’s environmental impact on health, energy use and resources.'],
        ['6.1.2', 'Explain ethical impacts including privacy, inclusion and professionalism.'],
        ['6.1.3', 'Explain legal impacts including intellectual property, patents, licensing and cyber-security.'],
        ['6.1.4', 'Recognise current and emerging trends: quantum computing, DNA computing, artificial intelligence and nanotechnology.'],
      ]},
    ],
  },
];

export const specificationPointCount = units.reduce((total, unit) => total + unit.sections.reduce((sum, section) => sum + section.points.length, 0), 0);
