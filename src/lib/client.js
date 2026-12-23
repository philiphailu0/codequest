// Small browser helpers shared by the pages.

/** POST JSON to the CodeQuest API (GET when no body is given). Throws an Error with the server's message. */
export async function api(path, body) {
  const response = await fetch(path, body === undefined
    ? { credentials: 'same-origin' }
    : { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify(body) });
  let data = {};
  try { data = await response.json(); } catch { /* empty body */ }
  if (!response.ok) throw Object.assign(new Error(data.error || 'The server could not complete that request.'), { status: response.status, data });
  return data;
}

// The server's clock decides when hearts and reviews are due, so a wrong device clock cannot break the countdown.
let skew = 0;
export const syncClock = now => { if (Number.isFinite(now)) skew = now - Date.now(); };
export const clock = () => Date.now() + skew;

/** "4:05" until the next heart. */
export function heartCountdown(nextHeartAt, now = clock()) {
  const seconds = Math.max(0, Math.ceil((nextHeartAt - now) / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
