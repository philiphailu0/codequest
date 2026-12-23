# Coding Arena

The Coding Arena is available from the left navigation after signing in.

## Python

- Executes real Python through the pinned Pyodide `314.0.7` runtime in a module Web Worker.
- The first run downloads Pyodide from jsDelivr; the browser needs internet access for that initial runtime load.
- `input()` reads values from the program input box, one line at a time.
- Programs are stopped after eight seconds. Reset terminates and clears the current worker.
- Student code runs in the browser and is not posted to the CodeQuest API. A Web Worker keeps a long-running program from freezing the UI, but it is not a security boundary for hostile code.

## Pearson pseudocode interpreter

The interpreter uses a tokenizer, parser and AST evaluator. It does not use JavaScript `eval` or `Function`.

Implemented subset: `SET`, `CONST`, `SEND`, typed `RECEIVE` from `KEYBOARD`, `IF / ELSE / END IF`, `WHILE`, `FOR`, `FOR EACH`, `REPEAT / UNTIL`, `REPEAT n TIMES`, one- and nested-dimensional array access, zero-based indexing, arithmetic and relational operators, `AND / OR / NOT`, `&`, `LENGTH`, `RANDOM`, variable inspection and a source-line trace. Execution is capped to help stop runaway loops.

Not yet implemented: procedures/functions, file commands, records, non-keyboard devices, editor syntax highlighting, and full Pearson type coercion. Unsupported syntax returns an explicit error; the interface labels this as a learning subset, not a Pearson certification tool.

## Source rules

Command names and conventions follow Pearson’s Appendix 5. The specification and a Pearson-provided 4CP0/02 resource booklet are listed in [CURRICULUM_SOURCES.md](./CURRICULUM_SOURCES.md). Python worker design follows Pyodide’s official [web-worker guide](https://pyodide.org/en/stable/usage/webworker.html).
