import React, { useEffect, useState } from 'react';
import './Navbar.css';
import { FaComments, FaSearch, FaHeart, FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../CartSec/CartContext';
import { useWishlist } from '../Wishlist/WishlistContext';

function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  useEffect(() => {
  const checkLoginStatus = () => {
    const token = localStorage.getItem("access");
    setIsLoggedIn(!!token);
  };

  checkLoginStatus();
  window.addEventListener("storage", checkLoginStatus);
  return () => window.removeEventListener("storage", checkLoginStatus);
}, []);


  const handleLogout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("access"); // ✅ ADD THIS
  setIsLoggedIn(false);
  toast.success("Logged out successfully");
  navigate("/");
  setMenuOpen(false);
};


  const totalCartCount = cartItems.reduce((sum,item)=>sum+item.quantity,0)
  const totalWishlistCount = wishlistItems.length;

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleSearchSubmit = () => {
    if (searchQuery.trim() !== '') {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <FaComments className="icon" />
          <span>+91 -874-4012053/35</span>
          <span className="shipping-info">Free Shipping on orders above ₹ 599</span>
        </div>
      </div>

      <nav className="navbar">
        <div className="navbar-left">
          <div className="logo">PetsHub</div>
        </div>

        <div className={`menu ${menuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
          {isLoggedIn && (
            <Link to="/orders" onClick={() => setMenuOpen(false)}>Orders</Link>
          )}

          <div className="search-wrapper inline-search">
            <input
              type="text"
              placeholder="Search"
              aria-label="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              className="search-icon"
              aria-label="Search"
              onClick={handleSearchSubmit}
            >
              <FaSearch />
            </button>
          </div>
        </div>

        <div className="navbar-right">
          <div className="icons">
            <Link to="/wishlist" className="icon-link" aria-label="Wishlist">
              <FaHeart />
              {totalWishlistCount > 0 && (
                <span className="badge">{totalWishlistCount}</span>
              )}
            </Link>

            <Link to="/cart" className="icon-link" aria-label="Cart">
              <FaShoppingBag />
              {totalCartCount > 0 && (
                <span className="badge">{totalCartCount}</span>
              )}
            </Link>

            <button
              className="hamburger"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {!isLoggedIn && (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              <button className="auth-button">Login</button>
            </Link>
          )}

          {isLoggedIn && (
            <button onClick={handleLogout} className="auth-button">
              Logout
            </button>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;