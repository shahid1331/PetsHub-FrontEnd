import React, { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate, Navigate } from "react-router-dom";

import Register from "./LR/Register";
import LogIn from "./LR/LogIn";
import Navbar from "./Nav/Navbar";
import Image from "./ImageSlider/Image";
import ShopCategory from "./ShpCat/ShopCategory";
import Cart from "./CartSec/Cart";
import Checkout from "./CartSec/Checkout";
import AllOrders from "./CartSec/AllOrders";
import WishlistPage from "./Wishlist/WishlistPage";
import ProductList from "./ProductSec/ProductList";
import ProductDetails from "./ProductSec/ProductDetails";
import DogProducts from "./ProductSec/DogProducts";
import CatProducts from "./ProductSec/CatProducts";
import SearchResults from "./Nav/SearchResults";
import ShopByPrice from "./ShpCat/ShopByPrice";
import PriceProducts from "./ProductSec/PriceProducts";
import Footer from "./Foot/Footer";

import AdminDashboard from "./AdminDash/AdminDashboard";
import Products from "./AdminDash/Products";
import Orders from "./AdminDash/Orders";
import Users from "./AdminDash/Users";

import PublicRoute from "./PR/PublicRouter";
import ProtectedRoute from "./ProtectRouter/ProtectRout";
import AdminProtectedRoute from "./AdminDash/AdminProtectedRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  
  const token = localStorage.getItem("access");
  let user = null;
  try {
    user = token ? JSON.parse(localStorage.getItem("user")) : null;
  } catch {
    user = null;
  }


  const isAdminPage = location.pathname.startsWith("/admin");
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  // ✅ Redirect logged-in users away from login/register
  useEffect(() => {
    if (user && isAuthPage) {
      if (user.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }

    // ✅ Prevent non-admins from accessing admin routes
    if (user && user.role !== "admin" && isAdminPage) {
      navigate("/", { replace: true });
    }
  }, [user, isAuthPage, isAdminPage, navigate]);

  return (
    <>
      {/* Navbar & Footer only for non-auth & non-admin pages */}
      {!isAdminPage && !isAuthPage && <Navbar />}

      <Routes>
        {/* Auth routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LogIn />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* Public routes */}
        <Route
          path="/"
          element={
            <>
              <Image />
              <ShopCategory />
              <ShopByPrice />
            </>
          }
        />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/dogs" element={<DogProducts />} />
        <Route path="/cats" element={<CatProducts />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/price/:price" element={<PriceProducts />} />

        {/* ✅ PROTECTED USER ROUTES (FIXED) */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <WishlistPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <AllOrders />
            </ProtectedRoute>
          }
        />

        {/* ✅ ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <AdminProtectedRoute>
              <Products />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <AdminProtectedRoute>
              <Orders />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <AdminProtectedRoute>
              <Users />
            </AdminProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!isAdminPage && !isAuthPage && <Footer />}

      <ToastContainer position="top-center" autoClose={1000} />
    </>
  );
}

export default App;