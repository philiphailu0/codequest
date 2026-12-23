import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';

/** A fresh copy of the API with its own data folder. Every call names the address it comes from. */
async function freshApi(t, label) {
  const directory = await mkdtemp(path.join(tmpdir(), `codequest-${label}-`));
  process.env.CODEQUEST_DATA_DIR = directory;
  t.after(async () => { await rm(directory, { recursive: true, force: true }); delete process.env.CODEQUEST_DATA_DIR; });
  const { handleApi } = await import(`../server/api.js?${label}=${Date.now()}`);
  async function call(url, { method = 'GET', data, cookie, address = 'school' } = {}) {
    const req = Readable.from(data === undefined ? [] : [JSON.stringify(data)]); req.url = url; req.method = method; req.headers = { host: 'localhost:5173', ...(cookie ? { cookie } : {}) }; req.socket = { remoteAddress: address };
    const res = { headers: {}, setHeader(key, value) { this.headers[key] = value; }, writeHead(status, headers) { this.status = status; Object.assign(this.headers, headers); }, end(value = '') { this.text = value; } };
    await handleApi(req, res); return { status: res.status, headers: res.headers, json: () => JSON.parse(res.text) };
  }
  const users = async () => JSON.parse(await readFile(path.join(directory, 'users.json'), 'utf8'));
  return { call, users, directory };
}
const password = 'a long test password';
const signup = (call, name, extra = {}) => call('/api/auth/signup', { method: 'POST', data: { name: `Pupil ${name}`, email: `${name}@example.test`, password }, ...extra });

test('sign-ups at the same moment all keep their account, and one email can only be taken once', async t => {
  const { call, users, directory } = await freshApi(t, 'signup');
  const names = ['ada', 'grace', 'alan', 'linus', 'margaret', 'tim'];
  const results = await Promise.all(names.map(name => signup(call, name)));
  assert.deepEqual(results.map(result => result.status), Array(6).fill(201));
  assert.deepEqual((await users()).map(user => user.email).sort(), names.map(name => `${name}@example.test`).sort(), 'all six accounts are in users.json');
  for (const name of names) assert.equal((await call('/api/auth/login', { method: 'POST', data: { email: `${name}@example.test`, password } })).status, 200, name);

  const twins = await Promise.all([signup(call, 'twin'), signup(call, 'twin')]);
  assert.deepEqual(twins.map(result => result.status).sort(), [201, 409]);
  assert.equal((await users()).filter(user => user.email === 'twin@example.test').length, 1);
  assert.deepEqual((await readdir(directory)).filter(name => name.endsWith('.tmp')), [], 'no temporary file is left behind');
});

test('the sign-in limit counts failures only, so a class behind one address can all sign up', async t => {
  const { call, users } = await freshApi(t, 'limit');
  const classroom = await Promise.all(Array.from({ length: 30 }, (_, index) => signup(call, `pupil${index}`)));
  assert.deepEqual([...new Set(classroom.map(result => result.status))], [201], '30 sign-ups from one address');
  assert.equal((await users()).length, 30);
  for (let index = 0; index < 30; index++) assert.equal((await call('/api/auth/login', { method: 'POST', data: { email: `pupil${index}@example.test`, password } })).status, 200);

  // Twenty wrong passwords from one address, and that address is paused, even for a right password.
  const wrong = { method: 'POST', data: { email: 'pupil0@example.test', password: 'not the password' }, address: 'guesser' };
  for (let attempt = 0; attempt < 20; attempt++) assert.equal((await call('/api/auth/login', wrong)).status, 401);
  assert.equal((await call('/api/auth/login', wrong)).status, 429);
  assert.equal((await call('/api/auth/login', { method: 'POST', data: { email: 'pupil0@example.test', password }, address: 'guesser' })).status, 429);
  assert.equal((await signup(call, 'late', { address: 'guesser' })).status, 429);
  // Everyone else is unaffected.
  assert.equal((await call('/api/auth/login', { method: 'POST', data: { email: 'pupil0@example.test', password } })).status, 200);
  // Trying emails that are already taken counts as failing too.
  for (let attempt = 0; attempt < 20; attempt++) assert.equal((await signup(call, 'pupil1', { address: 'prober' })).status, 409);
  assert.equal((await signup(call, 'pupil1', { address: 'prober' })).status, 429);
});

test('deleting an account removes it for good, even with one of its own requests still on the way', async t => {
  const { call, users, directory } = await freshApi(t, 'delete');
  const cookieOf = result => result.headers['Set-Cookie'].split(';')[0];
  const stays = cookieOf(await signup(call, 'stays')), leaves = cookieOf(await signup(call, 'leaves'));
  const leaverId = (await users()).find(user => user.email === 'leaves@example.test').id;
  const miss = { method: 'POST', cookie: leaves, data: { id: '1.1.1#0', response: -1 } };
  assert.equal((await call('/api/progress/miss', miss)).status, 200);
  const [removed, late, other] = await Promise.all([
    call('/api/auth/account', { method: 'DELETE', cookie: leaves }),
    call('/api/progress/miss', miss),
    call('/api/progress/miss', { ...miss, cookie: stays }),
  ]);
  assert.equal(removed.status, 200); assert.ok([200, 401].includes(late.status)); assert.equal(other.status, 200);
  const progress = JSON.parse(await readFile(path.join(directory, 'progress.json'), 'utf8'));
  assert.equal(Object.hasOwn(progress, leaverId), false, 'the deleted learner has no progress record');
  assert.deepEqual((await users()).map(user => user.email), ['stays@example.test']);
  assert.equal((await call('/api/progress', { cookie: leaves })).status, 401);
  assert.equal((await call('/api/progress', { cookie: stays })).json().progress.hearts, 4);
  assert.equal((await call('/api/auth/account', { method: 'DELETE', cookie: leaves })).status, 401);
});
