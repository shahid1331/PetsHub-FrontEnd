import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";
import "./SearchResults.css";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function SearchResults() {
  const query = useQuery();
  const searchTerm = query.get("q") || "";

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredProducts([]);
      return;
    }

    setLoading(true);

    axios
      .get("http://localhost:3001/products")
      .then((res) => {
        setProducts(res.data);
        const filtered = res.data.filter((product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredProducts(filtered);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setFilteredProducts([]);
      })
      .finally(() => setLoading(false));
  }, [searchTerm]);

  return (
    <div className="search-results-container">
      <h2>Search Results</h2>
      {searchTerm ? (
        <p className="search-query">
          Showing results for: <strong>{searchTerm}</strong>
        </p>
      ) : (
        <p className="no-query">No search query provided.</p>
      )}

      {loading && <p className="loading">Loading products...</p>}

      {!loading && filteredProducts.length === 0 && searchTerm && (
        <p className="no-results">No products found matching your search.</p>
      )}

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="product-card"
          >
            <img
              src={
                Array.isArray(product.image) ? product.image[0] : product.image
              }
              alt={product.name}
              className="product-image"
            />
            <span className="product-name">{product.name}</span>
            <span className="product-price">₹{product.price}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SearchResults;