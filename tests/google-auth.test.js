import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';

test('Google credential callback verifies a signed token and creates a persistent CodeQuest session', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'codequest-google-test-'));
  const previousDataDir = process.env.CODEQUEST_DATA_DIR;
  const previousClientId = process.env.GOOGLE_CLIENT_ID;
  const previousFetch = globalThis.fetch;
  process.env.CODEQUEST_DATA_DIR = directory;
  process.env.GOOGLE_CLIENT_ID = 'test-web-client.apps.googleusercontent.com';
  t.after(async () => {
    globalThis.fetch = previousFetch;
    if (previousDataDir === undefined) delete process.env.CODEQUEST_DATA_DIR; else process.env.CODEQUEST_DATA_DIR = previousDataDir;
    if (previousClientId === undefined) delete process.env.GOOGLE_CLIENT_ID; else process.env.GOOGLE_CLIENT_ID = previousClientId;
    await rm(directory, { recursive:true, force:true });
  });

  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength:2048 });
  const jwk = { ...publicKey.export({ format:'jwk' }), kid:'test-google-key', alg:'RS256', use:'sig' };
  globalThis.fetch = async () => new Response(JSON.stringify({ keys:[jwk] }), { status:200, headers:{ 'Cache-Control':'public, max-age=3600', 'Content-Type':'application/json' } });
  const { handleApi } = await import('../server/api.js');
  async function call(url, { method='GET', data, cookie }={}) {
    const req=Readable.from(data===undefined?[]:[JSON.stringify(data)]);req.url=url;req.method=method;req.headers={host:'localhost:5173',...(cookie?{cookie}:{})};req.socket={remoteAddress:'google-auth-test'};
    const res={headers:{},setHeader(key,value){this.headers[key]=value;},writeHead(status,headers){this.status=status;Object.assign(this.headers,headers);},end(value=''){this.text=value;}};
    await handleApi(req,res);return {status:res.status,headers:res.headers,json:()=>JSON.parse(res.text)};
  }
  const now = Math.floor(Date.now()/1000);
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${encode({alg:'RS256',kid:'test-google-key',typ:'JWT'})}.${encode({iss:'https://accounts.google.com',aud:process.env.GOOGLE_CLIENT_ID,sub:'google-sub-test-123',email:'learner@gmail.com',email_verified:true,name:'Google Learner',iat:now,exp:now+300})}`;
  const credential = `${unsigned}.${sign('RSA-SHA256',Buffer.from(unsigned),privateKey).toString('base64url')}`;

  const login = await call('/api/auth/google',{method:'POST',data:{credential}});
  assert.equal(login.status,200,JSON.stringify(login.json()));
  assert.match(login.headers['Set-Cookie'],/HttpOnly/);
  const cookie=login.headers['Set-Cookie'].split(';')[0];
  const me=await call('/api/auth/me',{cookie});
  assert.equal(me.status,200);
  assert.equal(me.json().user.email,'learner@gmail.com');
  assert.equal(me.json().user.name,'Google Learner');
  const progress=await call('/api/progress',{cookie});
  assert.equal(progress.status,200);
  assert.deepEqual(progress.json().progress.completedLessons,[]);
  const users=JSON.parse(await readFile(path.join(directory,'users.json'),'utf8'));
  assert.equal(users.length,1);
  assert.equal(users[0].googleSub,'google-sub-test-123');

  const altered = `${unsigned}.${Buffer.alloc(256).toString('base64url')}`;
  const rejected=await call('/api/auth/google',{method:'POST',data:{credential:altered}});
  assert.equal(rejected.status,401);
});
