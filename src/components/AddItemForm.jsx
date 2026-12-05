import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === '') {
      setMessage('Name is required.');
      return;
    }
    setMessage('');
    const ok = await onAdd(name.trim());
    if (ok) setName('');
    else setMessage('Could not save the item.');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="item-name">Name</label>
      <input id="item-name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Add</button>
      {message && <p>{message}</p>}
    </form>
  );
}