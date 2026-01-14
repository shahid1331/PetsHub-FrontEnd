import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import "./PriceProducts.css";

function PriceProducts() {
  const { price } = useParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("none");

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/products/price/${price}/`)

      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch((err) => console.error("Error fetching price filtered products:", err));
  }, [price]);

  useEffect(() => {
    let tempProducts = [...products];

    if (searchTerm.trim() !== "") {
      tempProducts = tempProducts.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortOption === "price_asc") {
      tempProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price_desc") {
      tempProducts.sort((a, b) => b.price - a.price);
    } else if (sortOption === "name_asc") {
      tempProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "name_desc") {
      tempProducts.sort((a, b) => b.name.localeCompare(a.name));
    }

    setFilteredProducts(tempProducts);
  }, [products, searchTerm, sortOption]);

  return (
    <div className="prd-page">
      <h2>Products under ₹{price}</h2>

      <div className="controls-wrapper">
        <input
          className="search-input"
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="sort-select"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="none">Sort By</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A-Z</option>
          <option value="name_desc">Name: Z-A</option>
        </select>
      </div>

      <div className="prd-grid">
        {filteredProducts.length === 0 && <p>No products found.</p>}
        {filteredProducts.map((item) => (
          <div key={item.id} className="prd-card">
            {/* <img src={item.image} alt={item.name} /> */}
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <Link to={`/products/${item.id}`} className="view-details-button">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PriceProducts;