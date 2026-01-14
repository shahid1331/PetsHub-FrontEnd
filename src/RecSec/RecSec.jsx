import React from 'react';
import './RecSec.css';
import { useWishlist } from '../Wishlist/WishlistContext';

const RecSec = ({ products }) => {
  const { addToWishlist } = useWishlist();

  return (
    <section className="recommended-section">
      <h2 className="section-title">Recommended Products</h2>
      <p className="section-subtitle">Must-Haves For Your Pets</p>
      <div className="product-list">
        {products.map((product) => (
          <div className="product-card1" key={product.id}>
            <img src={product.image} alt={product.name} className="product-img" />
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">₹{product.price}</p>
            <button
              className="wishlist-btn"
              onClick={() => addToWishlist(product)}
            >
              ❤️ Add to Wishlist
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecSec;
