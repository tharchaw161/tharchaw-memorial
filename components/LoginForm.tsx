'use client';
import { useState } from 'react';

export default function LoginForm() {
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name')).trim();
    const password = String(data.get('password')).trim();
    if (!name || !password) return setError('Please fill in all fields');
    setBusy(true);
    setError('');
    try {
      // The server checks the password. Nothing in this file knows it.
      const response = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, password }) });
      if (response.ok) return location.assign('/home');
      setError((await response.json()).message);
    } catch {
      setError('Could not reach the site. Please try again.');
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} method="post">
      <div>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" placeholder="Enter your name" autoComplete="username" aria-describedby="error" />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <div className="password">
          <input id="password" name="password" type={show ? 'text' : 'password'} placeholder="Enter your password" autoComplete="current-password" aria-describedby="error" />
          <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>
            {show ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>
      <button className="button" type="submit" disabled={busy}>{busy ? 'Opening…' : 'Open memory book'}</button>
      <p id="error" className="error" role="alert">{error}</p>
    </form>
  );
}
