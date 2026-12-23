import React from 'react';

/** Byte, the CodeQuest guide. The mood prop changes the face on the screen. */
export default function Byte({ mood = 'happy', className = '', ...rest }) {
  const face = mood === 'sleeping' ? <path d="M80 90q7 6 14 0M112 90q7 6 14 0M97 106h12"/>
    : mood === 'thinking' ? <><g className="byte-eyes"><circle cx="89" cy="85" r="4"/><circle cx="117" cy="85" r="4"/></g><path d="M97 106h13"/></>
    : <><g className="byte-eyes"><path d="M80 91q8-13 15 0M111 91q8-13 15 0"/></g><path d="M91 102q12 11 24 0"/></>;
  return <svg className={`byte ${className}`} viewBox="20 12 180 240" role="img" aria-label={`Byte, ${mood}`} xmlns="http://www.w3.org/2000/svg" {...rest}>
    <g stroke="#10111a" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
      <path fill="#fff" d="M62 219 99 216l9 20q3 10-7 11H53q-12-2-5-14zM125 216l35 3 13 17q5 11-6 12h-47q-9-2-5-13z"/>
      <path fill="#ffb61f" d="M61 135q9-20 26-23h43q20 4 28 24l13 59-23 13-8-28 1 29H74v-29l-8 28-22-12z"/>
      <path fill="#ffd454" d="M81 124q24 20 49 0l7 31q-30 20-60 0z"/>
      <path fill="none" d="m97 154-7 7 7 7m16-14 7 7-7 7"/>
      <rect x="55" y="43" width="100" height="91" rx="30" fill="#f4f5fb"/>
      <path fill="none" d="M65 72V60q0-36 40-36t40 36v12"/>
      <rect x="42" y="66" width="22" height="44" rx="11" fill="#ff5b47"/><rect x="146" y="66" width="22" height="44" rx="11" fill="#ff5b47"/>
      <rect x="69" y="58" width="72" height="62" rx="18" fill="#10111a"/>
      <g fill="none" stroke="#7df0d2" strokeWidth="5.5" transform="translate(2 0)">{face}</g>
      <path fill="#ffb61f" d="m59 145-17 27q-6 12 4 18 9 5 15-6l17-24zM157 145l19 25q8 11 0 19-9 7-16-4l-18-24z"/>
      <circle cx="43" cy="188" r="12" fill="#f4f5fb"/><circle cx="175" cy="189" r="12" fill="#f4f5fb"/>
    </g>
  </svg>;
}
