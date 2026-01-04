import React, { useState } from 'react';
import '../styles/ProductCard.css';
import ProductModal from './ProductModal';

function ProductCard({ product, isInCart, cartQuantity = 0, onAddToCart }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isOutOfStock = product.stock === 0;
  const isAtMaxQuantity = cartQuantity >= product.stock;
  const isButtonDisabled = isOutOfStock || isAtMaxQuantity;

  const handleAddToCart = () => {
    if (!isButtonDisabled) {
      onAddToCart(product);
    }
  };

  const getButtonText = () => {
    if (isOutOfStock) return 'Out of Stock';
    if (isAtMaxQuantity) return 'Max Quantity Added';
    return isInCart ? 'In Cart' : 'Add to Cart';
  };

  const getButtonTooltip = () => {
    if (isOutOfStock) return 'Product is out of stock';
    if (isAtMaxQuantity) return `Maximum quantity (${product.stock}) already in cart`;
    return 'Add to cart';
  };

  return (
    <>
      <div className="product-card">
        <div className="product-image" onClick={() => setIsModalOpen(true)}>
          <img src={product.thumbnail} alt={product.title} />
          {isOutOfStock && <div className="out-of-stock-overlay">Out of Stock</div>}
        </div>
        <div className="product-info">
          <h3 onClick={() => setIsModalOpen(true)} className="product-title-clickable">
            {product.title}
          </h3>
          <p className="category">{product.category}</p>
          <p className="price">${product.price.toFixed(2)}</p>
          <p className={`stock-status ${isOutOfStock ? 'out-of-stock' : 'in-stock'}`}>
            {isOutOfStock ? 'Out of Stock' : `In Stock (${product.stock})`}
          </p>
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={isButtonDisabled}
            title={getButtonTooltip()}
          >
            {getButtonText()}
          </button>
        </div>
      </div>

      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={onAddToCart}
      />
    </>
  );
}

export default ProductCard;
