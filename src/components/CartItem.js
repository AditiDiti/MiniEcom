import React from 'react';
import '../styles/CartItem.css';

function CartItem({ item, onRemove, onUpdateQuantity }) {
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > item.stock) {
      alert(`Cannot exceed available stock (${item.stock} available)`);
      return;
    }
    onUpdateQuantity(item.id, newQuantity);
  };

  const handleIncrement = () => {
    if (item.quantity < item.stock) {
      handleQuantityChange(item.quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      handleQuantityChange(item.quantity - 1);
    }
  };

  const canIncrement = item.quantity < item.stock;

  return (
    <div className="cart-item">
      <button
        className="remove-btn"
        onClick={() => onRemove(item.id)}
        title="Remove from cart"
      >
        ×
      </button>
      <div className="item-image">
        <img src={item.thumbnail} alt={item.title} />
      </div>
      <div className="item-info">
        <h4>{item.title}</h4>
        <div className="item-row">
          <span className="item-price">${item.price.toFixed(2)}</span>
          <span>×</span>
          <div className="quantity-control">
            <button
              className="qty-btn"
              onClick={handleDecrement}
              disabled={item.quantity <= 1}
              title="Decrease quantity"
            >
              −
            </button>
            <input
              type="number"
              min="1"
              max={item.stock}
              value={item.quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value, 10) || 1)}
              className="quantity-input"
            />
            <button
              className="qty-btn"
              onClick={handleIncrement}
              disabled={!canIncrement}
              title={canIncrement ? 'Increase quantity' : 'Maximum stock reached'}
            >
              +
            </button>
          </div>
          <span>=</span>
          <span className="item-total">${(item.price * item.quantity).toFixed(2)}</span>
        </div>
        <div className="item-stock-info">
          {item.quantity >= item.stock && item.stock > 0 && (
            <span className="stock-warning">Max quantity in cart</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartItem;
