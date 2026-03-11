import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice.js';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const inCart = items.some((item) => item.id === product.id);

  const handleAdd = () => {
    if (!inCart) {
      dispatch(addToCart(product));
    }
  };

  return (
    <div className="card product-card">
      <img src={product.thumbnail} alt={product.title} className="product-image" />
      <div className="product-title">{product.title}</div>
      <div className="product-price">${product.price}</div>
      <button
        className="btn btn-primary"
        onClick={handleAdd}
        disabled={inCart}
      >
        {inCart ? 'Added' : 'Add to Cart'}
      </button>
    </div>
  );
};

export default ProductCard;

