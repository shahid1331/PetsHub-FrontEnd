import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const token =localStorage.getItem("access");

  const authHeader = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchWishlist = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/wishlist/",
        authHeader
      );
      setWishlistItems(res.data);
    } catch (err) {
      console.error("Wishlist fetch error", err);
    }
  };

  useEffect(() => {
    if (token) fetchWishlist();
  }, []);

  const addToWishlist = async (productId) => {
  try {
    await axios.post(
      "http://127.0.0.1:8000/api/wishlist/",
      { product_id: productId },
      authHeader
    );

    toast.success("Added to wishlist");
    fetchWishlist();
  } catch (err) {
    console.error(err.response?.data);
    toast.error("Wishlist error");
  }
};


const removeFromWishlist = async (productId) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/wishlist/${productId}/`,
        authHeader
      );
      toast.info("Removed from wishlist");
      fetchWishlist();
    } catch (err) {
      toast.error("Remove failed");
    }
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
