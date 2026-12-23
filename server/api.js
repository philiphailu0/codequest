import { createHash, createPublicKey, randomBytes, scrypt as scryptCb, timingSafeEqual, verify as verifySignature } from 'node:crypto';
import { promisify } from 'node:util';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { courseModuleById } from '../src/curriculum/courseLessons.js';
import { hydrate, own, publicProgress, recordMiss, completeModule, reviewAnswer, finishQuiz, completeChallenge, markExam, leaderboard } from './game.js';

const scrypt = promisify(scryptCb);
const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.CODEQUEST_DATA_DIR || path.join(root, 'data');
const usersFile = path.join(dataDir, 'users.json');
const progressFile = path.join(dataDir, 'progress.json');
const sessions = new Map();
const attempts = new Map();
let writeQueue = Promise.resolve();
let progressLock = Promise.resolve();
let usersLock = Promise.resolve();
const deletedUsers = new Set();   // accounts removed while this process runs; a request still in flight for one must not write its progress back
const SESSION_MS = 1000 * 60 * 60 * 24 * 14;
let googleSigningKeys = { keys: [], expiresAt: 0 };

async function loadJson(file, fallback) {
  try { return JSON.parse(await readFile(file, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return fallback; throw error; }
}
/** Write the whole file to a temporary name, then swap it in. A reader never sees a half-written file, and a crash mid-write leaves the old file intact. */
async function saveJson(file, value) {
  await mkdir(dataDir, { recursive: true });
  const next = writeQueue.then(async () => {
    const temporary = `${file}.tmp`;
    await writeFile(temporary, JSON.stringify(value, null, 2), { mode: 0o600 });
    await rename(temporary, file);
  });
  writeQueue = next.catch(() => {});
  await next;
}
const digest = value => createHash('sha256').update(value).digest('hex');
function cookies(req) {
  return Object.fromEntries((req.headers.cookie || '').split(';').map(x => x.trim()).filter(Boolean).map(pair => {
    const index = pair.indexOf('='); return [pair.slice(0, index), decodeURIComponent(pair.slice(index + 1))];
  }));
}
function setCookie(res, value, maxAge) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `cq_session=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`);
}
function json(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(value));
}
async function body(req) {
  let raw = '';
  for await (const chunk of req) { raw += chunk; if (raw.length > 16000) throw Object.assign(new Error('Request too large'), { status: 413 }); }
  let value;
  try { value = JSON.parse(raw || '{}'); } catch { throw Object.assign(new Error('Invalid request'), { status: 400 }); }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Object.assign(new Error('Invalid request'), { status: 400 });
  return value;
}
// Sign-in limit: 20 FAILED attempts per address in 15 minutes. Successful sign-ups and sign-ins are not counted,
// so a whole class behind one school address can create accounts in the same lesson.
const FAILURE_LIMIT = 20, FAILURE_WINDOW_MS = 15 * 60_000;
const addressOf = req => req.socket.remoteAddress || 'unknown';
function recentFailures(req) {
  const now = Date.now();
  const recent = (attempts.get(addressOf(req)) || []).filter(time => now - time < FAILURE_WINDOW_MS);
  if (recent.length) attempts.set(addressOf(req), recent); else attempts.delete(addressOf(req));
  return recent;
}
function rateLimited(req) { return recentFailures(req).length >= FAILURE_LIMIT; }
function noteFailure(req) { attempts.set(addressOf(req), [...recentFailures(req), Date.now()]); }
function publicUser(user) { return { id: user.id, name: user.name, email: user.email }; }
async function currentUser(req) {
  const token = cookies(req).cq_session;
  if (!token) return null;
  const session = sessions.get(digest(token));
  if (!session || session.expires < Date.now()) { sessions.delete(digest(token)); return null; }
  const users = await loadJson(usersFile, []);
  return users.find(user => user.id === session.userId) || null;
}
const expectedOrigin = req => `${req.headers['x-forwarded-proto'] || (req.socket.encrypted ? 'https' : 'http')}://${req.headers.host}`;
function originAllowed(req) { return !req.headers.origin || req.headers.origin === expectedOrigin(req); }
async function createSession(res, user) {
  const token = randomBytes(32).toString('base64url');
  sessions.set(digest(token), { userId: user.id, expires: Date.now() + SESSION_MS });
  setCookie(res, token, SESSION_MS / 1000);
}

/** Everything that reads users.json and then writes it (sign-up, first Google sign-in, account deletion) runs through here, one at a time. */
function lockedUsers(task) {
  const run = usersLock.then(task);
  usersLock = run.catch(() => {});
  return run;
}

/** Everything that reads progress.json and then writes it runs through here, one at a time, so no change can overwrite another. */
function locked(task) {
  const run = progressLock.then(task);
  progressLock = run.catch(() => {});
  return run;
}

/**
 * Load one learner's record, apply a rule, save, and answer.
 * A rule that refuses (status other than 200) is not saved, unless it says `save: true`
 * because it already charged something (for example hearts for wrong answers). The reply then carries the new progress too.
 */
function change(res, user, rule) {
  return locked(async () => {
    if (deletedUsers.has(user.id)) return json(res, 401, { error: 'Sign in to access your course.' });
    const all = await loadJson(progressFile, {});
    const now = Date.now();
    const progress = hydrate(own(all, user.id), now);
    const { status, error, save, ...extra } = rule(progress, now);
    if (status === 200 || save) { all[user.id] = progress; await saveJson(progressFile, all); }
    if (status !== 200) return json(res, status, { error, ...extra, ...(save ? { progress: publicProgress(progress, now) } : {}) });
    return json(res, 200, { ...extra, progress: publicProgress(progress, now) });
  }).then(() => true);
}

async function sendWelcomeEmail(user) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.WELCOME_EMAIL_FROM;
  if (!apiKey || !from) return { sent:false, reason:'not_configured' };
  const safeName = String(user.name || 'coder').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method:'POST',
      headers:{ Authorization:`Bearer ${apiKey}`, 'Content-Type':'application/json', 'Idempotency-Key':`codequest-welcome-${user.id}` },
      body:JSON.stringify({
        from,
        to:[user.email],
        subject:'Welcome to CodeQuest — your learning quest starts here',
        text:`Hi ${user.name || 'coder'},\n\nWelcome to CodeQuest! You’re ready to learn computer science one idea at a time. Start with your first lesson, practise what you learn, and build your skills step by step.\n\nLearn. Play. Level up.\nThe CodeQuest team`,
        html:`<!doctype html><html><body style="margin:0;background:#f6f7f2;font-family:Arial,sans-serif;color:#17231e"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:36px 14px"><tr><td align="center"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#fff;border:1px solid #e2e7de;border-radius:14px"><tr><td style="padding:30px"><p style="margin:0 0 28px;font-size:17px;font-weight:700;letter-spacing:-.4px">code<span style="color:#718f28">quest</span></p><p style="margin:0 0 10px;color:#737d76;font-size:12px;font-weight:700;letter-spacing:1px">LEARN. PLAY. LEVEL UP.</p><h1 style="margin:0 0 16px;font-size:27px;line-height:1.2">Welcome, ${safeName}.</h1><p style="margin:0 0 12px;font-size:15px;line-height:1.7">Your CodeQuest account is ready. Learn computer science one idea at a time, practise what you learn, and build your skills step by step.</p><p style="margin:24px 0 0;padding-top:18px;border-top:1px solid #e2e7de;color:#737d76;font-size:12px;line-height:1.6">Start with your first lesson whenever you’re ready.<br/>The CodeQuest team</p></td></tr></table></td></tr></table></body></html>`,
      }),
      signal:AbortSignal.timeout(10000),
    });
    if (response.ok) return { sent:true };
    let detail = '';
    try { detail = String((await response.json()).message || '').toLowerCase(); } catch {}
    return { sent:false, reason:response.status === 403 || /domain|recipient|testing emails/.test(detail) ? 'sender_restricted' : response.status === 401 ? 'invalid_key' : 'provider_error' };
  } catch { return { sent:false, reason:'provider_unavailable' }; }
}

async function getGoogleSigningKeys(forceRefresh = false) {
  if (!forceRefresh && googleSigningKeys.expiresAt > Date.now() && googleSigningKeys.keys.length) return googleSigningKeys.keys;
  const response = await fetch('https://www.googleapis.com/oauth2/v3/certs', { signal:AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('Could not retrieve Google signing keys.');
  const data = await response.json();
  const maxAge = Number(response.headers.get('cache-control')?.match(/max-age=(\d+)/i)?.[1] || 3600);
  googleSigningKeys = { keys:data.keys || [], expiresAt:Date.now() + Math.min(maxAge, 86400) * 1000 };
  return googleSigningKeys.keys;
}

async function verifyGoogleCredential(token, clientId) {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  let header, claims;
  try { header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8')); claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')); }
  catch { return null; }
  if (header.alg !== 'RS256' || typeof header.kid !== 'string') return null;
  let keys = await getGoogleSigningKeys();
  let jwk = keys.find(key => key.kid === header.kid && key.alg === 'RS256' && key.use === 'sig');
  if (!jwk) {
    keys = await getGoogleSigningKeys(true);
    jwk = keys.find(key => key.kid === header.kid && key.alg === 'RS256' && key.use === 'sig');
  }
  if (!jwk) return null;
  let signatureValid = false;
  try { signatureValid = verifySignature('RSA-SHA256', Buffer.from(`${parts[0]}.${parts[1]}`), createPublicKey({ key:jwk, format:'jwk' }), Buffer.from(parts[2], 'base64url')); }
  catch { return null; }
  if (!signatureValid) return null;
  const issuerValid = ['accounts.google.com', 'https://accounts.google.com'].includes(claims.iss);
  const audience = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  const audienceValid = audience.includes(clientId) && (!claims.azp || claims.azp === clientId) && (audience.length === 1 || claims.azp === clientId);
  const timeValid = Number.isFinite(Number(claims.exp)) && Number(claims.exp) * 1000 > Date.now() && Number(claims.iat) * 1000 <= Date.now() + 60_000;
  const emailVerified = claims.email_verified === true || claims.email_verified === 'true';
  if (!issuerValid || !audienceValid || !timeValid || !claims.sub || !emailVerified || !claims.email) return null;
  return claims;
}

export async function handleApi(req, res) {
  if (!req.url?.startsWith('/api/')) return false;
  try {
    if (!originAllowed(req)) return json(res, 403, { error: 'Request origin rejected.' }), true;
    const url = new URL(req.url, 'http://codequest.local');
    if (req.method === 'GET' && url.pathname === '/api/auth/google/config') {
      const clientId = process.env.GOOGLE_CLIENT_ID || '';
      return json(res, 200, { enabled: Boolean(clientId), clientId: clientId || null }), true;
    }
    if (req.method === 'POST' && url.pathname === '/api/auth/google') {
      if (rateLimited(req)) return json(res, 429, { error: 'Too many attempts. Wait a little and try again.' }), true;
      const clientId = process.env.GOOGLE_CLIENT_ID;
      if (!clientId) return json(res, 503, { error: 'Google sign-in is not configured for this CodeQuest server yet.' }), true;
      const { credential } = await body(req);
      if (typeof credential !== 'string' || credential.length > 12000) return json(res, 400, { error: 'Google did not provide a valid sign-in credential.' }), true;
      let claims;
      try { claims = await verifyGoogleCredential(credential, clientId); }
      catch { return json(res, 502, { error: 'Google sign-in verification is temporarily unavailable. Try again shortly.' }), true; }
      if (!claims) { noteFailure(req); return json(res, 401, { error: 'Google could not verify this sign-in. Please try again.' }), true; }
      const email = String(claims.email || '').trim().toLowerCase();
      // Find or create the account under the users lock, so two first sign-ins at once cannot overwrite each other.
      const { user, existingGoogleUser, taken } = await lockedUsers(async () => {
        const users = await loadJson(usersFile, []);
        const known = users.find(item => item.googleSub === claims.sub);
        if (known) return { user: known, existingGoogleUser: true };
        // Do not silently merge local credentials with a federated identity based on email alone.
        if (users.some(item => item.email === email)) return { taken: true };
        const created = { id: randomBytes(16).toString('hex'), name: String(claims.name || email.split('@')[0]).trim().slice(0, 40), email, googleSub: claims.sub, googleName: String(claims.name || '').slice(0, 80), salt: null, passwordHash: null, createdAt: new Date().toISOString() };
        users.push(created);
        await saveJson(usersFile, users);
        return { user: created, existingGoogleUser: false };
      });
      if (taken) return json(res, 409, { error:'An account already uses this email. Sign in with your password first.' }), true;
      await createSession(res, user);
      const welcomeEmail = existingGoogleUser ? null : await sendWelcomeEmail(user);
      return json(res, 200, { user: publicUser(user), welcomeEmailSent:welcomeEmail?.sent, welcomeEmailAttempted:Boolean(welcomeEmail), welcomeEmailReason:welcomeEmail?.reason }), true;
    }
    if (req.method === 'GET' && url.pathname === '/api/auth/me') {
      const user = await currentUser(req);
      return json(res, user ? 200 : 401, user ? { user: publicUser(user) } : { user: null }), true;
    }
    if (req.method === 'POST' && ['/api/auth/signup', '/api/auth/login'].includes(url.pathname)) {
      if (rateLimited(req)) return json(res, 429, { error: 'Too many attempts. Wait a little and try again.' }), true;
      const input = await body(req);
      const email = String(input.email || '').trim().toLowerCase();
      const password = String(input.password || '');
      if (url.pathname.endsWith('/signup')) {
        const name = String(input.name || '').trim().slice(0, 40);
        if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 10 || password.length > 200) {
          return json(res, 400, { error: 'Enter your name, a valid email, and a password with at least 10 characters.' }), true;
        }
        const emailTaken = async () => (await loadJson(usersFile, [])).some(user => user.email === email);
        const duplicate = () => { noteFailure(req); return json(res, 409, { error: 'An account with that email already exists. Try signing in.' }), true; };
        if (await emailTaken()) return duplicate();          // quick answer before the slow hash
        const salt = randomBytes(16).toString('hex');
        const hash = await scrypt(password, salt, 64);         // slow on purpose, so it stays outside the lock
        const user = { id: randomBytes(16).toString('hex'), name, email, salt, passwordHash: hash.toString('hex'), createdAt: new Date().toISOString() };
        // Read, check again and write as one step: parallel sign-ups each add to the latest list.
        const added = await lockedUsers(async () => {
          const users = await loadJson(usersFile, []);
          if (users.some(item => item.email === email)) return false;
          users.push(user);
          await saveJson(usersFile, users);
          return true;
        });
        if (!added) return duplicate();
        await createSession(res, user);
        const welcomeEmail = await sendWelcomeEmail(user);
        return json(res, 201, { user: publicUser(user), welcomeEmailSent:welcomeEmail.sent, welcomeEmailAttempted:true, welcomeEmailReason:welcomeEmail.reason }), true;
      }
      const users = await loadJson(usersFile, []);
      const user = users.find(item => item.email === email);
      const salt = user?.salt || 'codequest-dummy-salt';
      const stored = user?.passwordHash || '0'.repeat(128);
      const candidate = await scrypt(password, salt, 64);
      const valid = Buffer.from(stored, 'hex');
      if (!user || valid.length !== candidate.length || !timingSafeEqual(valid, candidate)) { noteFailure(req); return json(res, 401, { error: 'Email or password is incorrect.' }), true; }
      await createSession(res, user);
      return json(res, 200, { user: publicUser(user) }), true;
    }
    if (req.method === 'POST' && url.pathname === '/api/auth/logout') {
      const token = cookies(req).cq_session;
      if (token) sessions.delete(digest(token));
      setCookie(res, '', 0);
      return json(res, 200, { ok: true }), true;
    }
    const user = await currentUser(req);
    if (!user) return json(res, 401, { error: 'Sign in to access your course.' }), true;
    if (req.method === 'DELETE' && url.pathname === '/api/auth/account') {
      const removed = await lockedUsers(async () => {
        const users = await loadJson(usersFile, []);
        const remainingUsers = users.filter(item => item.id !== user.id);
        if (remainingUsers.length === users.length) return false;
        await saveJson(usersFile, remainingUsers);
        return true;
      });
      if (!removed) return json(res, 404, { error:'This account could not be found.' }), true;
      deletedUsers.add(user.id);
      for (const [key, session] of sessions) if (session.userId === user.id) sessions.delete(key);
      await locked(async () => {
        const progress = await loadJson(progressFile, {});
        delete progress[user.id];
        await saveJson(progressFile, progress);
      });
      setCookie(res, '', 0);
      return json(res, 200, { ok:true }), true;
    }
    if (req.method === 'GET' && url.pathname === '/api/progress') {
      const all = await loadJson(progressFile, {});
      const now = Date.now();
      return json(res, 200, { progress: publicProgress(hydrate(own(all, user.id), now), now) }), true;
    }
    if (req.method === 'GET' && url.pathname === '/api/leaderboard') {
      const [users, all] = await Promise.all([loadJson(usersFile, []), loadJson(progressFile, {})]);
      return json(res, 200, leaderboard(users, all, user.id)), true;
    }
    if (req.method === 'POST' && url.pathname === '/api/progress/skip') {
      const input = await body(req);
      const module = own(courseModuleById, input.lessonId);
      if (!module) return json(res, 400, { error: 'That course module could not be found.' }), true;
      return await change(res, user, progress => {
        if (module.outcomeIds.every(id => progress.completedLessons.includes(id))) return { status: 409, error: 'This module is already mastered.' };
        progress.completedModules = [...new Set([...progress.completedModules, module.id])];
        progress.skippedModules = [...new Set([...progress.skippedModules, module.id])];
        return { status: 200 };
      });
    }
    // Every game action is one rule in game.js, applied to the learner's record under a lock.
    const actions = {
      '/api/progress/miss': recordMiss,
      '/api/progress/complete': completeModule,
      '/api/progress/review': reviewAnswer,
      '/api/progress/quiz': finishQuiz,
      '/api/challenges/complete': completeChallenge,
      '/api/exam/mark': markExam,
    };
    if (req.method === 'POST' && Object.hasOwn(actions, url.pathname)) {
      const input = await body(req);
      return await change(res, user, (progress, now) => actions[url.pathname](progress, input, now));
    }
    return json(res, 404, { error: 'API route not found.' }), true;
  } catch (error) {
    json(res, error.status || 500, { error: error.status ? error.message : 'The server could not complete that request.' });
    return true;
  }
}
