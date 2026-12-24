// A simple counter kept in memory. A host may run several copies of the server,
// each with its own counter, so this slows guessing down; a long password stops it.
const hits = new Map<string, number[]>();

export function tooMany(key: string, max: number, minutes: number): boolean {
  const now = Date.now();
  const since = now - minutes * 60_000;
  if (hits.size > 5000) for (const [k, times] of hits) if (times.at(-1)! < since) hits.delete(k);
  const recent = (hits.get(key) ?? []).filter(t => t > since);
  if (recent.length >= max) return true;
  hits.set(key, [...recent, now]);
  return false;
}
