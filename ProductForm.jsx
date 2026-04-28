import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api/products';

export default function ProductForm({ onSave, editProduct, setEditProduct }) {
  const [form, setForm] = useState({
    name: '',
    price: '',
    category: '',
    stock: ''
  });

  useEffect(() => {
    if (editProduct) setForm(editProduct);
  }, [editProduct]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editProduct) {
      await axios.put(`${API}/${editProduct._id}`, form);
      setEditProduct(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ name: '', price: '', category: '', stock: '' });
    onSave();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editProduct ? 'Edit Product' : 'Add Product'}</h2>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
      <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
      <input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} />

      <button type="submit">
        {editProduct ? 'Update' : 'Add'}
      </button>

      {editProduct && (
        <button type="button" onClick={() => setEditProduct(null)}>
          Cancel
        </button>
      )}
    </form>
  );
}