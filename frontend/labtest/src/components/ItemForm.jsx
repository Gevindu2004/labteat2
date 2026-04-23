import { useState } from 'react';
import { createItem } from '../api';

export default function ItemForm({ onItemAdded }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(''); // NEW [cite: 216]

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createItem({ name, description, price: Number(price) });
      setName('');
      setDescription('');
      setPrice('');
      onItemAdded();
    } catch (err) {
      console.error('Error adding item:', err);
      alert('Failed to add item. Check if the backend is running.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <h2>Add New Item</h2>
      <div>
        <input placeholder="Item name" value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div>
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
      </div>
      <div>
        <input 
          placeholder="Price (e.g. 29.99)" 
          type="number" 
          value={price} 
          onChange={e => setPrice(e.target.value)} 
          required 
        /> {/* NEW [cite: 251-259] */}
      </div>
      <button type="submit">Add Item</button>
    </form>
  );
}