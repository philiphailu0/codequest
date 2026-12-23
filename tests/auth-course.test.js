import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { courseModuleById } from '../src/curriculum/courseLessons.js';

test('accounts use server sessions and only server-verified lesson passes save mastery', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'codequest-test-'));
  process.env.CODEQUEST_DATA_DIR = directory;
  t.after(async () => { await rm(directory, { recursive: true, force: true }); delete process.env.CODEQUEST_DATA_DIR; });
  const { handleApi } = await import('../server/api.js');
  async function call(url,{method='GET',data,cookie}={}){
    const req=Readable.from(data===undefined?[]:[JSON.stringify(data)]);req.url=url;req.method=method;req.headers={host:'localhost:5173',...(cookie?{cookie}:{})};req.socket={remoteAddress:'test'};
    const res={headers:{},setHeader(key,value){this.headers[key]=value;},writeHead(status,headers){this.status=status;Object.assign(this.headers,headers);},end(value=''){this.text=value;}};
    await handleApi(req,res);return {status:res.status,headers:res.headers,json:()=>JSON.parse(res.text)};
  }
  const signup = await call('/api/auth/signup',{method:'POST',data:{name:'Ada Learner',email:'ada@example.test',password:'correct horse battery staple'}});
  assert.equal(signup.status, 201, JSON.stringify(signup.json()));
  assert.match(signup.headers['Set-Cookie'], /HttpOnly/);
  const userFile = await readFile(path.join(directory,'users.json'),'utf8');
  assert.equal(userFile.includes('correct horse battery staple'),false);
  const cookie = signup.headers['Set-Cookie'].split(';')[0];
  const unauthenticated = await call('/api/progress');
  assert.equal(unauthenticated.status, 401);
  const firstModule=courseModuleById['ch1-1'];
  const right=question=>question.type==='mc'?question.answer:question.type==='order'?question.lines.map((_,index)=>index):question.type==='fill'?question.accept[0]:question.expect;
  const wrong=question=>question.type==='mc'?(question.answer===0?1:0):question.type==='order'?question.lines.map((_,index)=>index).reverse():'not this';
  // One wrong answer and the rest left out: refused, and the wrong answer costs a heart.
  const incorrect=firstModule.topics.slice(0,1).map(topic=>({id:`${topic.code}#0`,response:wrong(topic.pool[0])}));
  const blocked = await call('/api/progress/complete',{method:'POST',cookie,data:{lessonId:firstModule.id,answers:incorrect}});
  assert.equal(blocked.status, 403);
  assert.equal(blocked.json().missingCount, firstModule.topics.length);
  const stillEmpty = await call('/api/progress',{cookie});
  assert.deepEqual(stillEmpty.json().progress.completedLessons, []);
  assert.equal(stillEmpty.json().progress.hearts, 4);
  const passed = await call('/api/progress/complete',{method:'POST',cookie,data:{lessonId:firstModule.id,answers:firstModule.topics.map(topic=>({id:`${topic.code}#0`,response:right(topic.pool[0])}))}});
  assert.equal(passed.status, 200);
  const progress = passed.json();
  assert.deepEqual(progress.progress.completedLessons, firstModule.outcomeIds);
  assert.equal(progress.progress.quizResults[firstModule.id].score, firstModule.topics.length);
  const login = await call('/api/auth/login',{method:'POST',data:{email:'ada@example.test',password:'correct horse battery staple'}});
  assert.equal(login.status,200);
  const loginCookie=login.headers['Set-Cookie'].split(';')[0];
  const logout=await call('/api/auth/logout',{method:'POST',cookie:loginCookie});
  assert.equal(logout.status,200);
  assert.equal((await call('/api/progress',{cookie:loginCookie})).status,401);
});
