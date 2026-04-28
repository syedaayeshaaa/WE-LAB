import axios from 'axios';

const API = 'http://localhost:5000/api/products';

export default function ProductList({ products, onDelete, onEdit }) {

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    onDelete();
  };

  return (
    <div>
      <h2>Product List</h2>

      {products.length === 0 && <p>No products found.</p>}

      {products.map((p) => (
        <div key={p._id} style={{
          border: '1px solid #ccc',
          margin: '8px',
          padding: '8px'
        }}>
          <strong>{p.name}</strong> – Rs. {p.price}
          <br />
          Category: {p.category} | Stock: {p.stock}
          <br />

          <button onClick={() => onEdit(p)}>Edit</button>
          <button onClick={() => handleDelete(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}