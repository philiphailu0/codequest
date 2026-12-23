import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Moon, Sun, UserRound } from 'lucide-react';
import Byte from './Byte.jsx';

export default function AuthScreen({ onAuthenticated, theme = 'light', onToggleTheme = () => {} }) {
  const [mode, setMode] = useState('signup');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [googleClientId, setGoogleClientId] = useState('');
  const [googleReady, setGoogleReady] = useState(false);
  const googleButton = useRef(null);
  const googleCallback = useRef(null);
  googleCallback.current = async credential => {
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/auth/google', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'same-origin', body:JSON.stringify({credential}) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Google sign-in could not be completed.');
      onAuthenticated(data.user);
    } catch (cause) { setError(cause.message === 'Failed to fetch' ? 'The CodeQuest server is unavailable. Try again in a moment.' : cause.message); }
    finally { setBusy(false); }
  };
  useEffect(() => {
    let active = true;
    fetch('/api/auth/google/config', { credentials:'same-origin' }).then(response => response.json()).then(config => {
      if (active && config.enabled && config.clientId) setGoogleClientId(config.clientId);
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!googleClientId || !googleButton.current) return undefined;
    let active = true;
    const renderGoogleButton = () => {
      if (!active || !window.google?.accounts?.id || !googleButton.current) return;
      window.google.accounts.id.initialize({ client_id:googleClientId, callback:result => googleCallback.current?.(result.credential), auto_select:false });
      googleButton.current.replaceChildren();
      window.google.accounts.id.renderButton(googleButton.current, { type:'standard', theme:theme === 'dark' ? 'filled_black' : 'outline', size:'large', text:'continue_with', shape:'rectangular', width:Math.floor(googleButton.current.getBoundingClientRect().width), logo_alignment:'left' });
      setGoogleReady(true);
    };
    if (window.google?.accounts?.id) renderGoogleButton();
    else {
      let script = document.querySelector('script[data-codequest-google]');
      if (!script) { script = document.createElement('script'); script.src='https://accounts.google.com/gsi/client'; script.async=true; script.defer=true; script.dataset.codequestGoogle='true'; document.head.appendChild(script); }
      script.addEventListener('load', renderGoogleButton, { once:true });
      script.addEventListener('error', () => setError('Google sign-in could not load. Check your connection and try again.'), { once:true });
      if (window.google?.accounts?.id) renderGoogleButton();
    }
    return () => { active = false; };
  }, [googleClientId, theme]);
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const response = await fetch(`/api/auth/${mode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not sign in. Try again.');
      onAuthenticated(data.user);
    } catch (cause) { setError(cause.message === 'Failed to fetch' ? 'The CodeQuest server is unavailable. Start the development server and try again.' : cause.message); }
    finally { setBusy(false); }
  }
  const signup = mode === 'signup';
  return <main className="auth">
    <section className="auth-story"><span className="brand"><span className="brand-chip">&lt;/&gt;</span><span className="brand-name">CodeQuest</span></span>
      <h1>Computer science you prove, one chip at a time.</h1>
      <p>The full Edexcel IGCSE course. Learn an idea, answer a question, light up the board.</p>
      <div className="auth-board" aria-hidden="true">{Array.from({ length: 48 }, (_, index) => <i key={index} style={{ '--n': (index * 7) % 48 }} className={`u${Math.floor(index / 8) + 1}`}/>)}</div><Byte mood="happy" className="auth-byte"/></section>
    <section className="auth-side"><button className="round auth-theme" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? <Moon size={20}/> : <Sun size={20}/>}</button>
      <div className="auth-card"><div className="switch" role="group" aria-label="Sign in or create an account">{[['signup', 'Create account'], ['login', 'Sign in']].map(([id, label]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => { setMode(id); setError(''); }}>{label}</button>)}</div>
        <h2>{signup ? 'Start your quest' : 'Welcome back'}</h2>
        <form onSubmit={submit}>
          {signup && <label>Your name<span className="field"><UserRound size={19}/><input autoComplete="name" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} placeholder="What should Byte call you?" required minLength={2}/></span></label>}
          <label>Email address<span className="field"><Mail size={19}/><input type="email" autoComplete="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" required/></span></label>
          <label>Password<span className="field"><LockKeyhole size={19}/><input type={showPassword ? 'text' : 'password'} autoComplete={signup ? 'new-password' : 'current-password'} value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} placeholder={signup ? 'At least 10 characters' : 'Your password'} required minLength={signup ? 10 : 1}/><button type="button" className="round" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></span></label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-main btn-wide" disabled={busy}>{busy ? 'Connecting…' : signup ? 'Create my account' : 'Sign in'} <ArrowRight size={18}/></button>
        </form>
        {googleClientId && <><p className="auth-or">or</p><div className={`google ${googleReady ? 'ready' : ''}`} ref={googleButton} aria-label="Continue with Google"/></>}
        <p className="hint">Your password is stored scrambled, and your progress stays on this CodeQuest server.</p></div></section>
  </main>;
}
