import test from 'node:test';
import assert from 'node:assert/strict';
import { runPseudocode } from '../src/lib/pseudocode.js';

test('runs Pearson-style SET, IF, SEND and string concatenation',()=>{
  const result=runPseudocode(`SET score TO 2
IF score >= 2 THEN
    SEND "Pass" TO DISPLAY
ELSE
    SEND "Try again" TO DISPLAY
END IF`);
  assert.equal(result.error,undefined);assert.equal(result.output,'Pass');assert.equal(result.variables.score,2);
});
test('runs inclusive FOR loops and arithmetic',()=>{
  const result=runPseudocode(`SET total TO 0
FOR number FROM 1 TO 5 DO
    SET total TO total + number
END FOR
SEND total TO DISPLAY`);
  assert.equal(result.output,'15');assert.equal(result.variables.total,15);assert.ok(result.trace.length>=7);
});
test('reads typed input, uses zero-based arrays, LENGTH, DIV and MOD',()=>{
  const result=runPseudocode(`RECEIVE quantity FROM (INTEGER) KEYBOARD
SET values TO [8, 9, 10]
SET values[0] TO quantity
SEND LENGTH(values) TO DISPLAY
SEND values[0] DIV 3 TO DISPLAY
SEND values[0] MOD 3 TO DISPLAY`,{inputs:['10']});
  assert.equal(result.error,undefined);assert.equal(result.output,'3\n3\n1');assert.deepEqual(result.variables.values,[10,9,10]);
});
test('executes REPEAT UNTIL and refuses an unbounded loop',()=>{
  const result=runPseudocode(`SET counter TO 0
REPEAT
    SET counter TO counter + 1
UNTIL counter = 3
SEND counter TO DISPLAY`);
  assert.equal(result.output,'3');
  const stopped=runPseudocode(`WHILE TRUE DO
    SET count TO 1
END WHILE`,{maxSteps:12});
  assert.match(stopped.error,/stopped after 12/);
});
test('supports zero-based two-dimensional arrays, FOR EACH and REPEAT TIMES',()=>{
  const result=runPseudocode(`SET grid TO [[1, 2], [3, 4]]
SET grid[1, 0] TO 9
FOR EACH value FROM grid[0] DO
    SEND value TO DISPLAY
END FOREACH
REPEAT 2 TIMES
    SEND "again" TO DISPLAY
END REPEAT`);
  assert.equal(result.error,undefined);assert.equal(result.output,'1\n2\nagain\nagain');assert.deepEqual(result.variables.grid,[[1,2],[9,4]]);
});
test('reports unsupported syntax with its source line and never evaluates JavaScript',()=>{
  const result=runPseudocode('RUN alert(1)');
  assert.match(result.error,/Line 1: unsupported or invalid Pearson pseudocode/);
});

// ---------- Limits (December 2026 review) ----------
test('trace can be switched off, and the result is the same', () => {
  const source = 'SET total TO 0\nFOR n FROM 1 TO 4 DO\n    SET total TO total + n\nEND FOR\nSEND total TO DISPLAY';
  const full = runPseudocode(source), bare = runPseudocode(source, { trace: false });
  assert.ok(full.trace.length > 0); assert.deepEqual(bare.trace, []);
  assert.equal(bare.output, full.output); assert.equal(bare.steps, full.steps); assert.deepEqual(bare.variables, full.variables);
});
test('refuses values and output that grow without limit', () => {
  const doubled = runPseudocode('SET s TO "x"\nREPEAT 30 TIMES\n    SET s TO s & s\nEND REPEAT\nSEND "done" TO DISPLAY', { trace: false });
  assert.match(doubled.error, /Line 3: the value is longer than 100000/); assert.equal(doubled.output, '');
  const nested = runPseudocode('SET a TO [1]\nREPEAT 40 TIMES\n    SET a TO [a, a]\nEND REPEAT\nSEND a TO DISPLAY', { trace: false });
  assert.match(nested.error, /too long to display/);
  const chatty = runPseudocode('SET s TO "x"\nREPEAT 16 TIMES\n    SET s TO s & s\nEND REPEAT\nREPEAT 100 TIMES\n    SEND s TO DISPLAY\nEND REPEAT', { trace: false });
  assert.match(chatty.error, /displayed more than 200000 characters/);
  const fine = runPseudocode('SET s TO ""\nREPEAT 500 TIMES\n    SET s TO s & "ab"\nEND REPEAT\nSEND LENGTH(s) TO DISPLAY');
  assert.equal(fine.error, undefined); assert.equal(fine.output, '1000');
});
test('loops with nothing inside them still count as work', () => {
  const started = Date.now();
  const spin = runPseudocode('REPEAT 20000 TIMES\n    REPEAT 20000 TIMES\n    END REPEAT\nEND REPEAT', { maxSteps: 20000, trace: false });
  assert.match(spin.error, /loops stopped after 20000 passes/);
  assert.ok(Date.now() - started < 1000);
  const each = runPseudocode('SET s TO "abcdefghij"\nREPEAT 5 TIMES\n    FOR EACH c FROM s DO\n    END FOREACH\nEND REPEAT', { maxSteps: 30 });
  assert.match(each.error, /loops stopped after 30 passes/);
});
