import React from "react";
import { useWishlist } from "./WishlistContext";
import { useCart } from "../CartSec/CartContext"; 
import { toast } from "react-toastify";
import "./WishlistPage.css";

function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return <h2 className="wishlist-empty">Your Wishlist is empty!</h2>;
  }

  return (
    <div className="wishlist-container">
      <h2>My Wishlist</h2>
      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <div key={item.id} className="wishlist-card">
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <p>₹ {item.price}</p>
            
            <div style={{ display: "flex", gap: "10px", width: "100%" }}>
              <button
                onClick={() => {
                  addToCart(item.product_id);
                  toast.success(`${item.name} added to cart!`);
                }}
                className="wishlist-add-cart-btn"
              >
                Add to Cart
              </button>

              <button
                onClick={() => removeFromWishlist(item.id)}
                className="wishlist-remove-btn"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WishlistPage;
