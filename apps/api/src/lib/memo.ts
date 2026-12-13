/**
 * Keeps the result of an expensive public read for a short time (D-159). Requests that arrive
 * while it is being computed share the one computation, so a burst of visitors costs one database
 * round, not one each. Failures are never kept: the next request tries again.
 *
 * The lifetime matches the `max-age` these responses already send to browsers, so a published change
 * reaches visitors no later than it did before.
 */
export function memoize<K, V>(ttlMs: number, compute: (key: K) => Promise<V>, max = 100) {
  const entries = new Map<K, { at: number; value: Promise<V> }>();
  const get = (key: K): Promise<V> => {
    const hit = entries.get(key);
    if (hit && Date.now() - hit.at < ttlMs) return hit.value;
    const value = compute(key);
    entries.set(key, { at: Date.now(), value });
    // Oldest first: a Map keeps insertion order.
    if (entries.size > max) {
      const oldest = entries.keys().next().value;
      if (oldest !== undefined) entries.delete(oldest);
    }
    value.catch(() => {
      if (entries.get(key)?.value === value) entries.delete(key);
    });
    return value;
  };
  return Object.assign(get, { clear: () => entries.clear() });
}
