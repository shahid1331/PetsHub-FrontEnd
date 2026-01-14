import React from "react";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    incrementQty,
    decrementQty,
  } = useCart();

  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    const token = localStorage.getItem("access");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    navigate("/checkout");
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty!</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-details">
                <img
                  src={item.image || "https://via.placeholder.com/80"}
                  alt={item.name}
                />
                <div>
                  <h4>{item.name}</h4>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => decrementQty(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => incrementQty(item.id)}>+</button>
                  </div>
                  <p>Price: ₹{item.price}</p>
                </div>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="total-bar">
            <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>

          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;