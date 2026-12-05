import { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch('/api/items')
      .then((res) => {
        if (!res.ok) throw new Error('bad response');
        return res.json();
      })
      .then((data) => setItems(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  async function addItem(name) {
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) return false;
      const created = await res.json();
      setItems((current) => [...current, created]);
      return true;
    } catch {
      return false;
    }
  }

  return (
    <div>
      <h1>Items</h1>
      {loading && <p role="status">Loading...</p>}
      {error && <p>Error: failed to load items.</p>}
      {!loading && !error && <ItemList items={items} onSelect={setSelected} />}
      <ItemDetail item={selected} />
      <AddItemForm onAdd={addItem} />
    </div>
  );
}