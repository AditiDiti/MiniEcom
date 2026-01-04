import React from 'react';
import '../styles/ProductModal.css';

function ProductModal({ product, isOpen, onClose, onAddToCart }) {
  if (!isOpen || !product) return null;

  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      onAddToCart(product);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        <div className="modal-body">
          <div className="modal-image">
            <img src={product.thumbnail} alt={product.title} />
          </div>

          <div className="modal-info">
            <h2>{product.title}</h2>
            
            <div className="modal-category">
              <span className="category-badge">{product.category}</span>
            </div>

            <div className="modal-price">
              <span className="price">${product.price.toFixed(2)}</span>
              {product.discountPercentage && (
                <span className="discount">-{product.discountPercentage}%</span>
              )}
            </div>

            <div className="modal-rating">
              <span className="rating">★ {product.rating || 'N/A'}</span>
              <span className="reviews">({product.reviews?.length || 0} reviews)</span>
            </div>

            <div className="modal-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            {product.dimensions && (
              <div className="modal-specs">
                <h3>Specifications</h3>
                <div className="specs-grid">
                  {product.dimensions.width && (
                    <div>
                      <span className="spec-label">Width:</span>
                      <span>{product.dimensions.width}</span>
                    </div>
                  )}
                  {product.dimensions.height && (
                    <div>
                      <span className="spec-label">Height:</span>
                      <span>{product.dimensions.height}</span>
                    </div>
                  )}
                  {product.dimensions.depth && (
                    <div>
                      <span className="spec-label">Depth:</span>
                      <span>{product.dimensions.depth}</span>
                    </div>
                  )}
                  {product.weight && (
                    <div>
                      <span className="spec-label">Weight:</span>
                      <span>{product.weight}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className={`modal-stock ${isOutOfStock ? 'out-of-stock' : 'in-stock'}`}>
              {isOutOfStock ? 'Out of Stock' : `In Stock (${product.stock} available)`}
            </div>

            <button
              className="modal-add-to-cart"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
