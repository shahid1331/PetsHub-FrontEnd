import React from "react";
import "./ShopByPrice.css";
import { useNavigate } from "react-router-dom";

const priceRanges = [
  { label: "₹599", value: 599, bg: "#f3b75c" },
  { label: "₹999", value: 999, bg: "#8eb8fa" },
  { label: "₹1499", value: 1499, bg: "#b7e394" },
  { label: "₹2499", value: 2499, bg: "#ffa2cb" },
  { label: "₹3499", value: 3499, bg: "#c791e1" },
  { label: "₹5999", value: 5999, bg: "#e26432" },
];

export default function ShopByPrice() {
  const navigate = useNavigate();

  const handleClick = (price) => {
    navigate(`/price/${price}`);
  };

  return (
    <div className="shop-by-price">
      <h2 className="shop-by-price-title">Shop By Price</h2>
      <div className="price-grid">
        {priceRanges.map((range, idx) => (
          <div
            key={idx}
            className="price-card"
            style={{ backgroundColor: range.bg, cursor: "pointer" }}
            onClick={() => handleClick(range.value)}
          >
            <p className="price-heading">Under</p>
            <p className="price-value">{range.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
