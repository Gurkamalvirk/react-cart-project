import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './components/Header.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import CartPanel from './components/CartPanel.jsx';

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get('https://dummyjson.com/products');
        setProducts(response.data.products || []);
      } catch (err) {
        console.error(err);
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="app-container">
      <Header />

      {error && (
        <div className="card" style={{ marginTop: '1rem', color: '#b91c1c' }}>
          {error}
        </div>
      )}

      <div className="layout">
        <section className="card">
          <h2 style={{ marginBottom: '0.75rem' }}>Products</h2>
          <ProductGrid products={products} loading={loading} />
        </section>
        <CartPanel />
      </div>
    </div>
  );
};

export default App;

