const tokenPattern = /\s+|(?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(?:<=|>=|<>|[+\-*/^%&=<>()[\],])|(?:\d+(?:\.\d+)?)|(?:[A-Za-z_]\w*)/gy;

function tokenize(text, line) {
  const input = text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
  const tokens = []; let index = 0;
  while (index < input.length) {
    tokenPattern.lastIndex = index;
    const match = tokenPattern.exec(input);
    if (!match) throw new Error(`Line ${line}: unexpected character “${input[index]}”.`);
    index = tokenPattern.lastIndex;
    if (!/^\s+$/.test(match[0])) tokens.push(match[0]);
  }
  return tokens;
}

class ExpressionParser {
  constructor(text, line) { this.tokens = tokenize(text, line); this.position = 0; this.line = line; }
  peek() { return this.tokens[this.position]; }
  take() { return this.tokens[this.position++]; }
  expect(value) { const actual=this.take(); if(actual?.toUpperCase()!==value.toUpperCase()) throw new Error(`Line ${this.line}: expected “${value}”.`); }
  parse() { const result=this.expression(0); if(this.position<this.tokens.length) throw new Error(`Line ${this.line}: unexpected “${this.peek()}” in expression.`); return result; }
  expression(minimum) {
    let left=this.prefix();
    while(this.peek()) {
      const op=this.peek().toUpperCase(); const precedence={OR:1,AND:2,'=':3,'<>':3,'<':3,'<=':3,'>':3,'>=':3,'+':4,'-':4,'&':4,'*':5,'/':5,DIV:5,MOD:5,'^':6}[op];
      if(precedence===undefined||precedence<minimum) break;
      this.take(); const right=this.expression(precedence+(op==='^'?0:1)); left={type:'binary',op,left,right,line:this.line};
    }
    return left;
  }
  prefix() {
    const token=this.take(); if(!token) throw new Error(`Line ${this.line}: expected a value.`);
    const upper=token.toUpperCase();
    if(upper==='NOT'||token==='-') return {type:'unary',op:upper==='NOT'?'NOT':'-',value:this.expression(7),line:this.line};
    if(token==='(') {const value=this.expression(0);this.expect(')');return value;}
    if(token==='[') {const values=[];if(this.peek()!==']'){do{values.push(this.expression(0));if(this.peek()!==',')break;this.take();}while(true);}this.expect(']');return {type:'array',values,line:this.line};}
    if(/^\d/.test(token)) return {type:'literal',value:Number(token),line:this.line};
    if(token.startsWith("'")||token.startsWith('"')) return {type:'literal',value:token.slice(1,-1).replace(/\\([\\'"nrt])/g,(_,c)=>({n:'\n',r:'\r',t:'\t'}[c]||c)),line:this.line};
    if(/^[A-Za-z_]\w*$/.test(token)) {
      if(upper==='TRUE'||upper==='FALSE') return {type:'literal',value:upper==='TRUE',line:this.line};
      let node={type:'name',name:token,line:this.line};
      while(this.peek()==='('||this.peek()==='[') {
        const opening=this.take(); const closing=opening==='('?')':']'; const args=[];
        if(this.peek()!==closing){do{args.push(this.expression(0));if(this.peek()!==',')break;this.take();}while(true);}
        this.expect(closing);
        node=opening==='('?{type:'call',callee:node,args,line:this.line}:{type:'index',target:node,args,line:this.line};
      }
      return node;
    }
    throw new Error(`Line ${this.line}: unexpected “${token}” in expression.`);
  }
}

function stripComment(line) {
  let quote=null;
  for(let i=0;i<line.length;i++){const char=line[i];if(quote){if(char==='\\')i++;else if(char===quote)quote=null;}else if(char==='\''||char==='"')quote=char;else if(char==='#')return line.slice(0,i);}
  return line;
}
function expression(text,line){return new ExpressionParser(text,line).parse();}
function firstKeyword(line, word) { return new RegExp(`^${word}\\b`,'i').test(line); }

class Parser {
  constructor(source){this.lines=source.split(/\r?\n/).map((raw,index)=>({text:stripComment(raw).trim(),line:index+1})).filter(item=>item.text);this.position=0;}
  current(){return this.lines[this.position];}
  parse(){const statements=this.block([]);if(this.position<this.lines.length){const item=this.current();throw new Error(`Line ${item.line}: unexpected “${item.text}”.`);}return statements;}
  block(stops){const nodes=[];while(this.position<this.lines.length){const item=this.current();if(stops.some(stop=>stop.test(item.text)))break;this.position++;nodes.push(this.statement(item));}return nodes;}
  requireTerminator(pattern, line, label){if(this.position>=this.lines.length||!pattern.test(this.current().text))throw new Error(`Line ${line}: missing ${label}.`);this.position++;}
  statement({text,line}) {
    let match;
    if((match=text.match(/^SET\s+([A-Za-z_]\w*)(?:\s*\[\s*(.+)\s*\])?\s+TO\s+(.+)$/i))) {
      const indexes=match[2]?splitComma(match[2]).map(value=>expression(value,line)):null;
      return {type:'set',name:match[1],indexes,value:expression(match[3],line),line};
    }
    if((match=text.match(/^CONST\s+(?:(?:INTEGER|REAL|BOOLEAN|CHARACTER|STRING)\s+)?([A-Za-z_]\w*)$/i)))return {type:'const',name:match[1],line};
    if((match=text.match(/^IF\s+(.+)\s+THEN$/i))){const yes=this.block([/^ELSE$/i,/^END\s*IF$/i,/^ENDIF$/i]);let no=[];if(/^ELSE$/i.test(this.current()?.text)){this.position++;no=this.block([/^END\s*IF$/i,/^ENDIF$/i]);}this.requireTerminator(/^END\s*IF$/i.test(this.current()?.text||'')?/^END\s*IF$/i:/^ENDIF$/i,line,'END IF');return {type:'if',condition:expression(match[1],line),yes,no,line};}
    if((match=text.match(/^WHILE\s+(.+)\s+DO$/i))){const body=this.block([/^END\s*WHILE$/i,/^ENDWHILE$/i]);this.requireTerminator(/^END\s*WHILE$/i.test(this.current()?.text||'')?/^END\s*WHILE$/i:/^ENDWHILE$/i,line,'END WHILE');return {type:'while',condition:expression(match[1],line),body,line};}
    if((match=text.match(/^FOR\s+EACH\s+([A-Za-z_]\w*)\s+FROM\s+(.+)\s+DO$/i))){const body=this.block([/^END\s*FOREACH$/i,/^END\s*FOR\s*EACH$/i]);this.requireTerminator(/^END\s*FOR\s*EACH$/i.test(this.current()?.text||'')?/^END\s*FOR\s*EACH$/i:/^END\s*FOREACH$/i,line,'END FOREACH');return {type:'foreach',name:match[1],collection:expression(match[2],line),body,line};}
    if((match=text.match(/^FOR\s+([A-Za-z_]\w*)\s+FROM\s+(.+)\s+TO\s+(.+?)(?:\s+STEP\s+(.+))?\s+DO$/i))){const body=this.block([/^END\s*FOR$/i,/^ENDFOR$/i]);this.requireTerminator(/^END\s*FOR$/i.test(this.current()?.text||'')?/^END\s*FOR$/i:/^ENDFOR$/i,line,'END FOR');return {type:'for',name:match[1],start:expression(match[2],line),end:expression(match[3],line),step:match[4]?expression(match[4],line):null,body,line};}
    if(/^REPEAT$/i.test(text)){const body=this.block([/^UNTIL\s+/i]);const end=this.current();if(!end)throw new Error(`Line ${line}: missing UNTIL condition.`);this.position++;return {type:'repeat',body,condition:expression(end.text.replace(/^UNTIL\s+/i,''),end.line),line};}
    if((match=text.match(/^REPEAT\s+(.+)\s+TIMES$/i))){const body=this.block([/^END\s*REPEAT$/i,/^ENDREPEAT$/i]);this.requireTerminator(/^END\s*REPEAT$/i.test(this.current()?.text||'')?/^END\s*REPEAT$/i:/^ENDREPEAT$/i,line,'END REPEAT');return {type:'repeatTimes',count:expression(match[1],line),body,line};}
    if((match=text.match(/^SEND\s+(.+)\s+TO\s+DISPLAY$/i)))return {type:'send',value:expression(match[1],line),line};
    if((match=text.match(/^RECEIVE\s+([A-Za-z_]\w*)\s+FROM\s*\(\s*(INTEGER|REAL|BOOLEAN|CHARACTER|STRING)\s*\)\s+([A-Za-z_]\w*)$/i)))return {type:'receive',name:match[1],kind:match[2].toUpperCase(),device:match[3].toUpperCase(),line};
    if(/^RETURN\b/i.test(text))throw new Error(`Line ${line}: RETURN needs a user-defined function, which is not implemented in this simulator yet.`);
    if((match=text.match(/^([A-Za-z_]\w*)\s*\((.*)\)$/)))return {type:'callStatement',name:match[1],args:match[2].trim()?splitComma(match[2]).map(value=>expression(value,line)):[],line};
    throw new Error(`Line ${line}: unsupported or invalid Pearson pseudocode command “${text}”.`);
  }
}
function splitComma(text){const values=[];let depth=0,quote=null,start=0;for(let i=0;i<text.length;i++){const c=text[i];if(quote){if(c==='\\')i++;else if(c===quote)quote=null;}else if(c==='\''||c==='"')quote=c;else if('(['.includes(c))depth++;else if(')]'.includes(c))depth--;else if(c===','&&depth===0){values.push(text.slice(start,i).trim());start=i+1;}}values.push(text.slice(start).trim());return values;}

function evaluate(node,context){
  if(node.type==='literal')return node.value;
  if(node.type==='array')return node.values.map(value=>evaluate(value,context));
  if(node.type==='name'){if(!(node.name in context.variables))throw new Error(`Line ${node.line}: “${node.name}” has not been assigned a value.`);return context.variables[node.name];}
  if(node.type==='index'){const target=evaluate(node.target,context);const indexes=node.args.map(arg=>evaluate(arg,context));let value=target;for(const index of indexes){if(!Array.isArray(value)&&typeof value!=='string')throw new Error(`Line ${node.line}: only arrays and strings can be indexed.`);if(!Number.isInteger(index)||index<0||index>=value.length)throw new Error(`Line ${node.line}: index ${index} is outside the data structure.`);value=value[index];}return value;}
  if(node.type==='call'){const name=node.callee.type==='name'?node.callee.name.toUpperCase():'';const args=node.args.map(arg=>evaluate(arg,context));if(name==='LENGTH'&&args.length===1&&(Array.isArray(args[0])||typeof args[0]==='string'))return args[0].length;if(name==='RANDOM'&&args.length===1&&Number.isInteger(args[0])&&args[0]>=0)return Math.floor(context.random()*(args[0]+1));throw new Error(`Line ${node.line}: unsupported function “${name||'expression'}”.`);}
  if(node.type==='unary'){const value=evaluate(node.value,context);return node.op==='NOT'?!truth(value):-Number(value);}
  if(node.type==='binary'){
    const left=evaluate(node.left,context);if(node.op==='AND'&&!truth(left))return false;if(node.op==='OR'&&truth(left))return true;const right=evaluate(node.right,context);
    switch(node.op){case '+':return Number(left)+Number(right);case '-':return Number(left)-Number(right);case '*':return Number(left)*Number(right);case '/':if(Number(right)===0)throw new Error(`Line ${node.line}: division by zero.`);return Number(left)/Number(right);case '^':return Number(left)**Number(right);case 'DIV':if(Number(right)===0)throw new Error(`Line ${node.line}: division by zero.`);return Math.trunc(Number(left)/Number(right));case 'MOD':if(Number(right)===0)throw new Error(`Line ${node.line}: modulo by zero.`);return Number(left)%Number(right);case '&':{const joined=Array.isArray(left)?[...left,right]:String(left)+String(right);if(joined.length>MAX_VALUE_LENGTH)throw new Error(`Line ${node.line}: the value is longer than ${MAX_VALUE_LENGTH} items, which is more than this simulator allows.`);return joined;}case '=':return left===right;case '<>':return left!==right;case '<':return left<right;case '<=':return left<=right;case '>':return left>right;case '>=':return left>=right;case 'AND':return truth(left)&&truth(right);case 'OR':return truth(left)||truth(right);default:throw new Error(`Line ${node.line}: unsupported operator “${node.op}”.`);}
  }
  throw new Error(`Line ${node.line||'?'}: unsupported expression.`);
}
function truth(value){return Boolean(value);}
// Limits that stop a short program from using up the memory of the browser or the server.
const MAX_VALUE_LENGTH=100000;   // characters in one string, or items in one array
const MAX_OUTPUT_LENGTH=200000;  // characters a program may display in one run
function display(value){
  if(!Array.isArray(value))return typeof value==='boolean'?(value?'True':'False'):String(value);
  const text=`[${value.map(display).join(', ')}]`;
  if(text.length>MAX_VALUE_LENGTH)throw new Error('The value is too long to display.');
  return text;
}

/**
 * Runs a program. `trace:false` skips the step-by-step record of every variable (graders only need the output).
 */
export function runPseudocode(source,{inputs=[],random=Math.random,maxSteps=10000,trace=true}={}){
  if(source.length>50000)return {output:'',variables:{},trace:[],steps:0,error:'Program is over the 50,000 character limit.'};
  let ast;
  try{ast=new Parser(source).parse();}catch(error){return {output:'',variables:{},trace:[],steps:0,error:error.message};}
  const context={variables:Object.create(null),constants:new Set(),inputs:[...inputs],inputPosition:0,output:[],outputLength:0,trace:[],steps:0,turns:0,random};
  const lines=trace?source.split(/\r?\n/):[];
  // Every pass of every loop counts, so nested loops with nothing inside them cannot spin for minutes.
  const turn=(node)=>{if(++context.turns>maxSteps)throw new Error(`Line ${node.line}: loops stopped after ${maxSteps} passes to prevent an infinite loop.`);};
  const step=(node)=>{context.steps++;if(context.steps>maxSteps)throw new Error(`Execution stopped after ${maxSteps} steps to prevent an infinite loop.`);if(trace&&context.trace.length<2000)context.trace.push({line:node.line,command:lines[node.line-1]?.trim()||'',variables:JSON.parse(JSON.stringify(context.variables))});};
  function run(nodes){for(const node of nodes){step(node);switch(node.type){
    case 'const':context.constants.add(node.name);break;
    case 'set':{const value=evaluate(node.value,context);if(node.indexes){if(!(node.name in context.variables))throw new Error(`Line ${node.line}: array “${node.name}” has not been assigned.`);let target=context.variables[node.name];const indexes=node.indexes.map(index=>evaluate(index,context));for(let i=0;i<indexes.length-1;i++)target=target[indexes[i]];const idx=indexes.at(-1);if(!Array.isArray(target)||!Number.isInteger(idx)||idx<0||idx>=target.length)throw new Error(`Line ${node.line}: invalid array assignment index.`);target[idx]=value;}else{if(context.constants.has(node.name)&&node.name in context.variables)throw new Error(`Line ${node.line}: constant “${node.name}” can only be assigned once.`);context.variables[node.name]=value;}break;}
    case 'send':{const text=display(evaluate(node.value,context));context.outputLength+=text.length+1;if(context.outputLength>MAX_OUTPUT_LENGTH)throw new Error(`Line ${node.line}: the program displayed more than ${MAX_OUTPUT_LENGTH} characters.`);context.output.push(text);break;}
    case 'receive':{if(node.device!=='KEYBOARD')throw new Error(`Line ${node.line}: input device “${node.device}” is not available in the simulator.`);if(context.inputPosition>=context.inputs.length)throw new Error(`Line ${node.line}: input needed. Add a line in the program input box.`);const raw=String(context.inputs[context.inputPosition++]);let value=raw;if(node.kind==='INTEGER'){value=Number(raw);if(!Number.isInteger(value))throw new Error(`Line ${node.line}: “${raw}” is not a valid INTEGER.`);}else if(node.kind==='REAL'){value=Number(raw);if(!Number.isFinite(value))throw new Error(`Line ${node.line}: “${raw}” is not a valid REAL.`);}else if(node.kind==='BOOLEAN'){if(!/^(true|false)$/i.test(raw))throw new Error(`Line ${node.line}: enter TRUE or FALSE for a BOOLEAN.`);value=/^true$/i.test(raw);}else if(node.kind==='CHARACTER'&&[...raw].length!==1)throw new Error(`Line ${node.line}: enter one character.`);context.variables[node.name]=value;break;}
    case 'if':run(truth(evaluate(node.condition,context))?node.yes:node.no);break;
    case 'while':{let guard=0;while(truth(evaluate(node.condition,context))){if(++guard>maxSteps)throw new Error(`Line ${node.line}: loop stopped after ${maxSteps} iterations.`);turn(node);run(node.body);}break;}
    case 'repeat':{let guard=0;do{if(++guard>maxSteps)throw new Error(`Line ${node.line}: loop stopped after ${maxSteps} iterations.`);turn(node);run(node.body);}while(!truth(evaluate(node.condition,context)));break;}
    case 'repeatTimes':{const count=evaluate(node.count,context);if(!Number.isInteger(count)||count<0||count>maxSteps)throw new Error(`Line ${node.line}: repeat count must be from 0 to ${maxSteps}.`);for(let i=0;i<count;i++){turn(node);run(node.body);}break;}
    case 'for':{const start=evaluate(node.start,context),end=evaluate(node.end,context),increment=node.step?evaluate(node.step,context):1;if(!Number.isFinite(start)||!Number.isFinite(end)||!Number.isFinite(increment)||increment===0)throw new Error(`Line ${node.line}: FOR bounds and STEP must be numbers, and STEP cannot be zero.`);let guard=0;for(let i=start;increment>0?i<=end:i>=end;i+=increment){if(++guard>maxSteps)throw new Error(`Line ${node.line}: loop stopped after ${maxSteps} iterations.`);turn(node);context.variables[node.name]=i;run(node.body);}break;}
    case 'foreach':{const values=evaluate(node.collection,context);if(!Array.isArray(values)&&typeof values!=='string')throw new Error(`Line ${node.line}: FOR EACH needs an array or string.`);for(const value of values){turn(node);context.variables[node.name]=value;run(node.body);}break;}
    case 'callStatement':throw new Error(`Line ${node.line}: subprograms are not supported in this first coding-area release.`);
    default:throw new Error(`Line ${node.line}: unsupported command.`);
  }}}
  try{run(ast);return {output:context.output.join('\n'),variables:{...context.variables},trace:context.trace,steps:context.steps};}
  catch(error){return {output:context.output.join('\n'),variables:{...context.variables},trace:context.trace,steps:context.steps,error:error.message};}
}
