'use client';
import { useEffect, useState } from 'react';

const LIT = 'tharchaw_candle_lit';
const COUNT = 'tharchaw_candle_count';

export default function Candle() {
  const [lit, setLit] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    try {
      setLit(localStorage.getItem(LIT) === 'true');
      setCount(parseInt(localStorage.getItem(COUNT) ?? '0', 10) || 0);
    } catch { /* storage is blocked: the candle still works for this visit */ }
  }, []);

  function toggle() {
    const nextLit = !lit;
    const nextCount = nextLit ? count + 1 : count;
    setLit(nextLit);
    setCount(nextCount);
    try {
      localStorage.setItem(LIT, String(nextLit));
      localStorage.setItem(COUNT, String(nextCount));
    } catch { /* as above */ }
  }

  return (
    <section className={lit ? 'shrine lit' : 'shrine'} id="candle">
      <img src="/photos/tharchaw-login-1600.webp" alt="Tharchaw sitting upright with his eyes closed" loading="lazy" />
      <div className="shrine-side">
        <svg className="candle" viewBox="0 0 150 230" aria-hidden="true">
          <defs>
            <linearGradient id="wax" x2="1"><stop offset="0" stopColor="#fffaf2" /><stop offset="1" stopColor="#cfc3b4" /></linearGradient>
            <linearGradient id="fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff8b3d" /><stop offset="1" stopColor="#ffe9a3" /></linearGradient>
          </defs>
          <path d="M45 104q30-12 60 0v112q-30 12-60 0z" fill="url(#wax)" />
          <ellipse cx="75" cy="104" rx="30" ry="8" fill="#fffdf8" />
          <path d="M54 107q0 30 5 30t5-28z" fill="#fffdf8" />
          <path d="M75 104V86" stroke="#a89f94" strokeWidth="3" strokeLinecap="round" />
          <g className="flame"><path d="M75 28c5 18 18 28 18 44a18 18 0 0 1-36 0c0-16 13-26 18-44z" fill="url(#fire)" /></g>
        </svg>
        <h2>Always in my heart</h2>
        <button type="button" className="button" aria-pressed={lit} onClick={toggle}>
          {lit ? 'Candle lit for Tharchaw' : 'Light a candle for Tharchaw'}
        </button>
        <p aria-live="polite">{count > 0 && `You have lit this candle ${count} time${count === 1 ? '' : 's'} in this browser`}</p>
      </div>
    </section>
  );
}
