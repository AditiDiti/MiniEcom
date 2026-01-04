import React from 'react';
import ProductCard from './ProductCard';
import '../styles/ProductListing.css';

function ProductListing({ products, cart, onAddToCart }) {
  return (
    <div className="product-listing">
      <h2>Products</h2>
      <div className="products-grid">
        {products.map(product => {
          const cartItem = cart.find(item => item.id === product.id);
          const cartQuantity = cartItem ? cartItem.quantity : 0;
          
          return (
            <ProductCard
              key={product.id}
              product={product}
              isInCart={!!cartItem}
              cartQuantity={cartQuantity}
              onAddToCart={onAddToCart}
            />
          );
        })}
      </div>
    </div>
  );
}

export default ProductListing;
