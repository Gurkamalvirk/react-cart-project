import { useSelector } from 'react-redux';

function selectTotalQuantity(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

const Header = () => {
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = selectTotalQuantity(items);

  return (
    <header className="header">
      <div>
        <h1 className="header-title">Product Store</h1>
        <p className="header-subtitle">React + Redux Toolkit Cart</p>
      </div>
      <div className="cart-summary">
        <span>Cart Items:</span>
        <span className="cart-summary-count">{totalQuantity}</span>
      </div>
    </header>
  );
};

export default Header;

