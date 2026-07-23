import { useCallback, useEffect, useState } from 'react';

const POLL_MS = 2000;

export default function App() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    try {
      const response = await fetch('/api/items');
      if (!response.ok) throw new Error(`items request failed: ${response.status}`);
      const payload = await response.json();
      setItems(payload.items ?? []);
      setError(null);
    } catch (cause) {
      setError(cause.message);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, POLL_MS);
    return () => clearInterval(timer);
  }, [load]);

  return (
    <main>
      <header>
        <h1>Items</h1>
        <p className="subtitle">Read-only view · polling every {POLL_MS / 1000}s</p>
      </header>

      {error && <p className="error">Cannot reach the items API — {error}</p>}
      {!error && loaded && items.length === 0 && <p className="empty">No items yet.</p>}

      <ul className="items">
        {items.map((item) => (
          <li key={item.id}>
            <span className="title">{item.title}</span>
            <time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString()}</time>
          </li>
        ))}
      </ul>
    </main>
  );
}
