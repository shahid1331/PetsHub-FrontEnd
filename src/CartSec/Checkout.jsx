import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import axios from "axios";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    paymentMethod: "UPI", // default
  });

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access");
    if (!token) {
      navigate("/login");
      return;
    }

    const orderData = {
      name: formData.name,
      address: formData.address,
      phone: formData.phone,
      payment_method: formData.paymentMethod,
      items: cartItems.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
    };

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/my-orders/",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      clearCart();
      navigate("/orders");
    } catch (err) {
      alert("Order failed");
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}> 
        <div>
        <input
          placeholder="Name"
          required
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
       </div>
       <div>
        <textarea
          placeholder="Address"
          required
          onChange={(e) =>
            setFormData({ ...formData, address: e.target.value })
          }
        />
      </div>
      <div>
        <input
          placeholder="Phone"
          required
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
        />
      </div>
        {/* 🔹 PAYMENT METHOD */}
        <h4>Payment Method</h4>

        <label>
          <input
            type="radio"
            value="COD"
            checked={formData.paymentMethod === "COD"}
            onChange={(e) =>
              setFormData({ ...formData, paymentMethod: e.target.value })
            }
          />
          Cash on Delivery
        </label>

        <label>
          <input
            type="radio"
            value="UPI"
            checked={formData.paymentMethod === "UPI"}
            onChange={(e) =>
              setFormData({ ...formData, paymentMethod: e.target.value })
            }
          />
          UPI
        </label>

        <label>
          <input
            type="radio"
            value="CARD"
            checked={formData.paymentMethod === "CARD"}
            onChange={(e) =>
              setFormData({ ...formData, paymentMethod: e.target.value })
            }
          />
          Credit / Debit Card
        </label>

        <h3>Total: ₹{totalPrice.toFixed(2)}</h3>

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
