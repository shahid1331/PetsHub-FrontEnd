import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import "./ProductList.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("none");

  const location = useLocation();
  const categories = ["All", "Dog", "Cat"];

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/products/")
      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  useEffect(() => {
    if (location.state?.category) {
      const selectedCategory = location.state.category;
      setCategory(selectedCategory);
    }
  }, [location.state]);

  useEffect(() => {
    let tempProducts = [...products];

    if (category !== "All") {
      tempProducts = tempProducts.filter(
        (p) => p.category?.toLowerCase() === category.toLowerCase()
      );
    }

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
  }, [products, category, searchTerm, sortOption]);

  const handleCategoryChange = (selected) => {
    setCategory(selected);
  };

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  return (
    <div className="product-container">
      <h2 className="section-title">Our Products</h2>

      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${category === cat ? "active" : ""}`}
            onClick={() => handleCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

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
          onChange={handleSortChange}
          value={sortOption}
        >
          <option value="none">Sort By</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A-Z</option>
          <option value="name_desc">Name: Z-A</option>
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                className="product-img"
              />
              <h3 className="product-name">{product.name}</h3>
              <p className="product-desc">{product.description}</p>

              <div className="price-row">
                <span className="new-price">₹{product.price}</span>
              </div>

              <Link to={`/products/${product.id}`} className="view-details-btn">
                View Details
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;
