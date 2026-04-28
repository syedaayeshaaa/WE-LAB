import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';

const API = 'http://localhost:5000/api/products';

export default function App() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  const fetchProducts = async () => {
    const res = await axios.get(API);
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
      padding: '20px'
    }}>
      <h1>Product Manager (MERN)</h1>

      <ProductForm
        onSave={fetchProducts}
        editProduct={editProduct}
        setEditProduct={setEditProduct}
      />

      <ProductList
        products={products}
        onDelete={fetchProducts}
        onEdit={setEditProduct}
      />
    </div>
  );
}