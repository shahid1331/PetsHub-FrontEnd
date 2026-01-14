import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const CartContext = createContext();
const API = "http://127.0.0.1:8000/api";

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const getAuthHeader = () => {
    const token = localStorage.getItem("access");
    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const fetchCart = async () => {
    const token = localStorage.getItem("access");
    if (!token) {
      setCartItems([]);
      return;
    }

    try {
      const res = await axios.get(`${API}/cart/`, getAuthHeader());
      setCartItems(res.data);
    } catch (err) {
      console.error("Fetch cart error", err);
      setCartItems([]);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId) => {
    try {
      await axios.post(
        `${API}/cart/add/`,
        { product_id: productId },
        getAuthHeader()
      );
      fetchCart();
      toast.success("Product added to cart");
    } catch {
      toast.error("Login required");
    }
  };

  const incrementQty = async (id) => {
    const item = cartItems.find((i) => i.id === id);
    await axios.patch(
      `${API}/cart/update/${id}/`,
      { quantity: item.quantity + 1 },
      getAuthHeader()
    );
    fetchCart();
  };

  const decrementQty = async (id) => {
    const item = cartItems.find((i) => i.id === id);
    if (item.quantity > 1) {
      await axios.patch(
        `${API}/cart/update/${id}/`,
        { quantity: item.quantity - 1 },
        getAuthHeader()
      );
      fetchCart();
    }
  };

  const removeFromCart = async (id) => {
    await axios.delete(`${API}/cart/delete/${id}/`, getAuthHeader());
    fetchCart();
  };

  const clearCart = async () => {
    for (let item of cartItems) {
      await axios.delete(`${API}/cart/delete/${item.id}/`, getAuthHeader());
    }
    fetchCart();
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        incrementQty,
        decrementQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);