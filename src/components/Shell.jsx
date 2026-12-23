import React, { useEffect, useState } from 'react';
import { ChartNoAxesColumnIncreasing, Dumbbell, Flame, Heart, Home, Route, Search, Settings, Trophy } from 'lucide-react';
import { heartCountdown } from '../lib/client.js';
import { levelFor } from '../lib/level.js';

export const PAGES = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'path', label: 'Course', icon: Route },
  { id: 'practice', label: 'Practice', icon: Dumbbell },
  { id: 'achievements', label: 'Awards', icon: Trophy },
  { id: 'progress', label: 'Progress', icon: ChartNoAxesColumnIncreasing },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Ring({ percent, size = 44, width = 5, children }) {
  const r = (size - width) / 2, round = 2 * Math.PI * r;
  return <span className="ring" style={{ width: size, height: size }}><svg width={size} height={size} aria-hidden="true"><circle cx={size / 2} cy={size / 2} r={r} strokeWidth={width}/><circle className="ring-on" cx={size / 2} cy={size / 2} r={r} strokeWidth={width} strokeDasharray={round} strokeDashoffset={round * (1 - Math.min(100, percent) / 100)} strokeLinecap={percent ? 'round' : 'butt'}/></svg><b>{children}</b></span>;
}

export function Nav({ active, onSelect, name }) {
  return <nav className="nav" aria-label="Main">
    <a className="brand" href="#home" aria-label="CodeQuest home"><span className="brand-chip">&lt;/&gt;</span><span className="brand-name">CodeQuest</span></a>
    <div className="nav-items">{PAGES.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-item nav-${id}`} aria-current={active === id ? 'page' : undefined} onClick={() => onSelect(id)}><Icon size={22}/><span>{label}</span></button>)}</div>
    <p className="nav-foot">{name}<small>Edexcel IGCSE 4CP0</small></p>
  </nav>;
}

function Hearts({ stats }) {
  const [, tick] = useState(0);
  useEffect(() => { if (!stats.nextHeartAt) return undefined; const timer = setInterval(() => tick(value => value + 1), 1000); return () => clearInterval(timer); }, [stats.nextHeartAt]);
  return <button className="stat stat-heart" onClick={() => { location.hash = 'review'; }} aria-label={`${stats.hearts} of ${stats.maxHearts} hearts. Open Review.`} title="Win hearts back in Review"><Heart size={19} fill="currentColor"/><b>{stats.hearts}</b>{stats.nextHeartAt && <small>{heartCountdown(stats.nextHeartAt)}</small>}</button>;
}

export function TopBar({ stats, onSelect, onSearch }) {
  const level = levelFor(stats.xp);
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  return <header className="bar">
    <button className="bar-level" onClick={() => onSelect('progress')} aria-label={`Level ${level.level}, ${level.name}. ${level.left} XP to the next level.`}><Ring percent={level.percent} size={38} width={4}>{level.level}</Ring><span><b>{level.name}</b><small>{stats.xp} XP</small></span></button>
    <button className="bar-search" onClick={onSearch} aria-label="Search the course"><Search size={18}/><span>Search topics, code and exam questions</span><kbd>{mac ? '⌘' : 'Ctrl'} K</kbd></button>
    <div className="bar-stats"><span className="stat stat-fire" title="Day streak" aria-label={`${stats.streak} day streak`}><Flame size={19} fill="currentColor"/><b>{stats.streak}</b></span><Hearts stats={stats}/><button className="bar-settings" onClick={() => onSelect('settings')} aria-label="Settings"><Settings size={20}/></button></div>
  </header>;
}
