import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity } from '../features/cart/cartSlice.js';

function selectTotalPrice(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

const CartPanel = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalPrice = selectTotalPrice(items);

  const handleIncrease = (id, currentQty) => {
    dispatch(updateQuantity({ id, quantity: currentQty + 1 }));
  };

  const handleDecrease = (id, currentQty) => {
    dispatch(updateQuantity({ id, quantity: currentQty - 1 }));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <aside>
      <h2>Cart</h2>

      {items.length === 0 && (
        <p>Your cart is empty. Add some products.</p>
      )}

      {items.map((item) => (
        <div key={item.id}>
          <div>
            <div>{item.title}</div>
            <div>
              ${item.price} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>

          <div>
            <button onClick={() => handleDecrease(item.id, item.quantity)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => handleIncrease(item.id, item.quantity)}>+</button>
            <button onClick={() => handleRemove(item.id)}>Remove</button>
          </div>
        </div>
      ))}

      <div>
        <strong>Total:</strong> ${totalPrice.toFixed(2)}
      </div>
    </aside>
  );
};

export default CartPanel;

