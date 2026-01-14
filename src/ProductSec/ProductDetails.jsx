import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../CartSec/CartContext";
import { useWishlist } from "../Wishlist/WishlistContext";
import { toast } from "react-toastify";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/products/${id}/`)
      .then((res) => {
        setProduct(res.data);
        setSelectedIndex(0);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Product not found");
        navigate("/products");
      });
  }, [id, navigate]);

  if (!product) return <p>Loading product details...</p>;

  const images = Array.isArray(product.image)
    ? product.image
    : [product.image];

  const handleQuantityChange = (e) => {
    setQuantity(Number(e.target.value));
  };

  return (
    <div className="product-details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="product-details-card">
        <div className="images-section">
          <img
            src={images[selectedIndex]}
            alt={`${product.name} - image ${selectedIndex + 1}`}
            className="product-details-main-img"
          />
          <div className="images-thumbnails">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.name} thumbnail ${idx + 1}`}
                className={`thumbnail-img ${idx === selectedIndex ? "active" : ""}`}
                onClick={() => setSelectedIndex(idx)}
              />
            ))}
          </div>
        </div>

        <div className="product-details-info">
          <h2>{product.name}</h2>
          <p className="product-details-description">{product.description}</p>
          <p className="product-details-price">Price: ₹{product.price}</p>

          <label
            htmlFor="quantity"
            style={{ marginBottom: "10px", display: "block", fontWeight: "600" }}
          >
            Quantity:
            <select
              id="quantity"
              value={quantity}
              onChange={handleQuantityChange}
              style={{ marginLeft: "10px", padding: "5px", borderRadius: "4px" }}
            >
              {[...Array(10)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>

          <div className="product-details-actions">
            <button
              className="add-cart-btn"
              onClick={() => {
                addToCart(product.id);
                // toast.success(`${quantity} x ${product.name} added to cart!`);
              }}
            >
              Add to Cart
            </button>

            <button
              className="add-wishlist-btn"
              onClick={() => {
                addToWishlist(product.id);
                // toast.success(`${product.name} added to wishlist!`);
              }}
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
