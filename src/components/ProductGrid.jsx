import ProductCard from './ProductCard.jsx';

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="card">
        <p>Loading products...</p>
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="card">
        <p className="empty-state">No products available.</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;

