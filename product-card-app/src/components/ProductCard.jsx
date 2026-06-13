import React from 'react';

const ProductCard = ({ name, price, category, image, stock }) => {
  const isOutOfStock = stock === 0;

  return (
    <div className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <span className="badge-category">{category}</span>
      
      {/* Conditionally show the Out of Stock badge or Stock Level badges */}
      {isOutOfStock ? (
        <span className="badge-stock out-of-stock-badge">Out of Stock</span>
      ) : stock <= 3 ? (
        <span className="badge-stock low-stock">Only {stock} Left</span>
      ) : (
        <span className="badge-stock in-stock">In Stock</span>
      )}

      {/* Image Wrapper */}
      <div className="product-image-wrapper">
        <img src={image} alt={name} className="product-image" loading="lazy" />
        {isOutOfStock && <div className="out-of-stock-overlay" />}
      </div>

      {/* Product Information */}
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        
        <div className="product-meta">
          <span className="product-price">${price.toFixed(2)}</span>
          <button 
            className="action-btn" 
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
