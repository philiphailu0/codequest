/** Short tones made in the browser. Off until the learner turns them on (many learn in a classroom). */
const KEY = 'codequest-sound';
let context;
export const soundOn = () => { try { return localStorage.getItem(KEY) === 'on'; } catch { return false; } };
export function setSound(on) { try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* storage blocked */ } if (on) play('right'); }
const TUNES = { right: [[660, 0], [880, .08]], wrong: [[220, 0], [175, .1]], done: [[523, 0], [659, .1], [784, .2], [1047, .32]] };
export function play(name) {
  if (!soundOn()) return;
  try {
    context ||= new (window.AudioContext || window.webkitAudioContext)();
    context.resume?.();
    for (const [pitch, wait] of TUNES[name] || []) {
      const at = context.currentTime + wait, tone = context.createOscillator(), gain = context.createGain();
      tone.type = 'triangle'; tone.frequency.value = pitch;
      gain.gain.setValueAtTime(0.0001, at); gain.gain.exponentialRampToValueAtTime(.12, at + .015); gain.gain.exponentialRampToValueAtTime(.0001, at + .2);
      tone.connect(gain).connect(context.destination); tone.start(at); tone.stop(at + .22);
    }
  } catch { /* no audio on this device */ }
}
