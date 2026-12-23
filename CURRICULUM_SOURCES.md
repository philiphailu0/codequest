# CodeQuest curriculum source register

Research snapshot: 3 November 2026. Pearson's specification is the authority for assessed 4CP0 scope. Textbooks support teaching sequence and explanation; they do not override the specification.

| Source | Type and intended use | Date accessed | Limits / handling |
|---|---|---|---|
| [Pearson Edexcel International GCSE Computer Science (2017) qualification page](https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-computer-science-2017.html) | Official qualification landing page and current specification download entry point. | 3 Nov 2026 | Check for updates before releasing new curriculum content. |
| [International GCSE Computer Science specification (4CP0)](https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/computer-science/2017/specification-and-sample-assessments/international-gcse-in-Computer-Science-Specification.pdf) | Primary authority for the six topics, numbered outcomes, assessment objectives, paper structure and pseudocode conventions (Appendix 5). | 3 Nov 2026 | Outcome text in the app is paraphrased. Validate exact wording and any future revisions against the PDF. |
| [Pearson 4CP0 news and updates](https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-computer-science-2017.news.html) | Operational updates, training and assessment notices. | 3 Nov 2026 | News is not a replacement for the specification. Re-check notices when scheduling exam preparation. |
| [Pearson sample assessment materials booklet](https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/computer-science/2017/specification-and-sample-assessments/computer-science-sams-booklet.pdf) | Official assessment format and style reference. | 3 Nov 2026 | Use to understand format; write original practice questions rather than reproducing protected exam items. |
| [Pearson 4CP0/02 pseudocode command set resource booklet](https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Computer-science/2017/Exam-materials/4cp0-2a-que-20230608.pdf) | Official command syntax and examples used to scope and test the pseudocode interpreter. | 3 Nov 2026 | Supports the implemented subset; the interpreter does not yet implement all Appendix 5 commands. |
| Pearson Edexcel International GCSE (9–1) Computer Science Student Book (scanned copy supplied by the project owner) | Chapter order, chapter names, scope, page numbers and key terms. All 29 chapters were read in December 2026 to plan the course. | 23 Dec 2026 | Copyright Pearson. No text, picture, table, activity or question from it is in CodeQuest, and the scan is not in this package. Where the book was wrong or out of date, the course teaches the correct fact. The specification stays the authority on scope. |
| [Python documentation](https://docs.python.org/3/) | Reference for Python language behavior and beginner programming examples. | 3 Nov 2026 | Pin and test the runtime/version used by CodeQuest; documentation version may move. |
| [Pyodide documentation](https://pyodide.org/en/stable/) and [web worker guide](https://pyodide.org/en/stable/usage/webworker.html) | Browser Python runtime feasibility, package limits and worker-based execution architecture. CodeQuest's Coding Arena currently pins the version shown by the stable docs consulted in this pass: 314.0.7. | 3 Nov 2026 | The first run needs a browser network connection to fetch the runtime from jsDelivr. Recheck and test the pin when upgrading. Worker isolation keeps the UI responsive but is not a security sandbox for arbitrary hostile code. |

## Research notes

- The official specification organizes 4CP0 into six topics and assesses them through two externally assessed papers: Principles (4CP0/01) and Application of Computational Thinking (4CP0/02), each worth 80 marks and 50% of the qualification.
- Pearson's specification includes its own pseudocode conventions in Appendix 5. CodeQuest must implement and teach those conventions explicitly; Python syntax must not silently substitute for pseudocode syntax.
- The linked Pearson sample student-book PDF was not reliably retrievable in this research pass because of its large size. The scanned student book was read later, in December 2026 (see the note at the end).
- Question banks should be original, tagged to one or more exact specification points, marked with mark schemes and explanations, and reviewed against the authoritative sources before they are published.

## How the course follows the book (December 2026)

- The course has the student book's 29 chapters, in its order, with its printed page numbers. A chapter is cut into short lessons of two to five ideas, and each unit ends with a quiz.
- Each idea belongs to one numbered specification outcome. `SPECIFICATION_COVERAGE.md` lists all 89 outcomes with the chapters that teach them. It is written by `npm run audit`.
- Every explanation, example, definition, diagram and question is our own. Before release, all course text was compared with the book's text by a program that looks for eight words in a row in common.
- The content was written and cross-checked by AI. A subject teacher should read it before real students rely on it.
