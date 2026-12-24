'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

type Entry = { id: string; name: string; message: string; created_at: string };
const PAGE = 20;

async function request(query: string, init: RequestInit = {}) {
  const response = await fetch(`/api/memories${query}`, { ...init, headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(15000) });
  if (response.status === 401) location.assign('/'); // signed out: back to the front page
  if (!response.ok) throw new Error(`Guestbook answered ${response.status}`);
  return response;
}

async function fetchPage(offset: number): Promise<Entry[]> {
  return (await request(`?offset=${offset}`)).json();
}

export default function Guestbook() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');
  const pending = useRef<{ id: string; name: string; message: string } | null>(null);

  const load = useCallback(async (offset = 0) => {
    setLoading(true);
    setStatus('Loading shared memories…');
    try {
      const batch = await fetchPage(offset);
      setEntries(old => (offset ? [...(old ?? []), ...batch.filter(b => !old?.some(o => o.id === b.id))] : batch));
      setMore(batch.length === PAGE);
      setStatus('');
      return true;
    } catch {
      setStatus('The guestbook can’t be reached right now. Please try again later.');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const message = String(data.get('message')).trim();
    if (!name || !message) return setStatus('Please enter your name and a memory.');
    // Keep the same ID when retrying a timed-out submission to avoid duplicate posts.
    if (pending.current?.name !== name || pending.current?.message !== message) pending.current = { id: crypto.randomUUID(), name, message };
    setSending(true);
    setStatus('Saving your memory online…');
    try {
      await request('', { method: 'POST', body: JSON.stringify(pending.current) });
      form.reset();
      pending.current = null;
      await load();
      setStatus('Thank you. Your memory is saved online and can be seen by Tharchaw’s family and other visitors.');
    } catch {
      setStatus('We could not confirm your memory was saved. Your text is still here; please try again. Retrying will not post the same message twice.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="band guestbook" id="guestbook">
      <div>
        <h2>Leave a memory for Tharchaw</h2>
        <form onSubmit={submit}>
          <div>
            <label htmlFor="gbName">Your name</label>
            <input id="gbName" name="name" maxLength={80} placeholder="Your name" autoComplete="name" required />
          </div>
          <div>
            <label htmlFor="gbMessage">Your memory</label>
            <textarea id="gbMessage" name="message" maxLength={3000} placeholder="Share a memory of Tharchaw..." required />
          </div>
          <button className="button" type="submit" disabled={sending}>{sending ? 'Sharing…' : 'Share memory'}</button>
          <p role="status" className="status">{status}</p>
        </form>
      </div>
      <div>
        {entries?.length === 0 && <p>No memories yet. You can leave the first one for Tharchaw.</p>}
        {entries?.map(entry => (
          <article key={entry.id} className="card">
            <p className="message">{entry.message}</p>
            <p className="meta">{entry.name}, {new Date(entry.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</p>
          </article>
        ))}
        <div className="guestbook-tools">
          <button type="button" className="button quiet" disabled={loading} onClick={() => load()}>Refresh memories</button>
          {more && <button type="button" className="button quiet" disabled={loading} onClick={() => load(entries!.length)}>Load older memories</button>}
        </div>
      </div>
    </section>
  );
}
