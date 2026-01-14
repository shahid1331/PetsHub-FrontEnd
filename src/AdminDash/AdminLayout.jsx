import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {FaUsers,FaBox,FaShoppingCart,FaSignOutAlt,FaHome,} from "react-icons/fa";
import { toast } from "react-toastify";

export default function AdminLayout({ children, admin, logoutAdmin }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("user");
    logoutAdmin();
    toast.success("Logged out successfully");
    navigate("/", { replace: true });
  };

  const isActive = (path) =>
    location.pathname === path ? "active-link" : "";
  const getPageTitle = () => {
    switch (location.pathname) {
      case "/admin/dashboard":
        return "Dashboard";
      case "/admin/products":
        return "Products";
      case "/admin/users":
        return "Users";
      case "/admin/orders":
        return "Orders";
      default:
        return "Admin Panel";
    }
  };

  return (
    <div className="admin-dashboard">
      <aside className="sidebar">
        <div className="sidebar-header">Admin Panel</div>

        <nav className="sidebar-nav top-links">
          <button
            className={isActive("/admin/dashboard")}
            onClick={() => navigate("/admin/dashboard")}
          >
            <FaHome /> Dashboard
          </button>

          <button
            className={isActive("/admin/products")}
            onClick={() => navigate("/admin/products")}
          >
            <FaBox /> Products
          </button>

          <button
            className={isActive("/admin/users")}
            onClick={() => navigate("/admin/users")}
          >
            <FaUsers /> Users
          </button>

          <button
            className={isActive("/admin/orders")}
            onClick={() => navigate("/admin/orders")}
          >
            <FaShoppingCart /> Orders
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>
      <div className="main-content">
        <header className="top-bar">
          <h2>{getPageTitle()}</h2>
          <span style={{color: "white"}}>Welcome, {admin?.email || "Admin"}</span>
        </header>

        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
