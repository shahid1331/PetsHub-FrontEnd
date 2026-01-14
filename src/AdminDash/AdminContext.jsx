import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedAdmin = localStorage.getItem("admin");
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin));
    }
  }, []);

  const fetchData = async () => {
    if (!admin) return;
    try {
      const [prodRes, userRes, orderRes] = await Promise.all([
        axios.get("http://localhost:3001/products"),
        axios.get("http://localhost:3001/users"),
        axios.get("http://localhost:3001/orders"),
      ]);

      setProducts(prodRes.data);
      setUsers(userRes.data);
      setOrders(orderRes.data);
    } catch (err) {
      console.error("Error fetching admin data:", err);
    }
  };

  useEffect(() => {
    if (admin) {
      fetchData();
    } else {
      setProducts([]);
      setUsers([]);
      setOrders([]);
    }
  }, [admin]);

  const loginAdmin = async (email, password) => {
    try {
      const res = await axios.get("http://localhost:3001/users", {
        params: {
          email,
          password,
          role: "admin",
        },
      });

      if (res.data.length > 0) {
        const adminUser = res.data[0];
        const adminData = {
          email: adminUser.email,
          name: adminUser.firstName + " " + adminUser.lastName,
          id: adminUser.id,
        };
        setAdmin(adminData);
        localStorage.setItem("admin", JSON.stringify(adminData));
        return { success: true, admin: adminData };
      } else {
        return { success: false, message: "Invalid admin credentials" };
      }
    } catch (error) {
      console.error("Admin login error:", error);
      return { success: false, message: "Error during admin login" };
    }
  };

  const logoutAdmin = () => {
    setAdmin(null);
    localStorage.removeItem("admin");
    setProducts([]);
    setUsers([]);
    setOrders([]);

    
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = () => {
      window.history.go(1);
    };
  };

  const addProduct = async (newProduct) => {
    const exists = products.some(
      (p) => p.name.toLowerCase() === newProduct.name.toLowerCase()
    );
    if (exists) {
      return { success: false, message: "Product already exists" };
    }
    try {
      const res = await axios.post("http://localhost:3001/products", {
        ...newProduct,
        active: true,
      });

      setProducts((prev) => [...prev, res.data]);
      return { success: true, product: res.data };
    } catch (error) {
      console.error("Add product error:", error);
      return { success: false, message: "Failed to add product" };
    }
  };

  const updateProduct = async (id, updatedData) => {
    try {
      const res = await axios.put(
        `http://localhost:3001/products/${id}`,
        updatedData
      );

      setProducts((prev) =>
        prev.map((p) => (p.id === id ? res.data : p))
      );
      return { success: true, product: res.data };
    } catch (error) {
      console.error("Update product error:", error);
      return { success: false, message: "Failed to update product" };
    }
  };

  const softDeleteProduct = async (id) => {
    try {
      const product = products.find((p) => p.id === id);
      if (!product) {
        return { success: false, message: "Product not found" };
      }

      const updated = { ...product, active: false };
      const res = await axios.put(
        'http://localhost:3001/products/${id}',
        updated
      );

      setProducts((prev) =>
        prev.map((p) => (p.id === id ? res.data : p))
      );
      return { success: true };
    } catch (error) {
      console.error("Soft delete product error:", error);
      return { success: false, message: "Failed to delete product" };
    }
  };

  const getProductsByCategory = (category) => {
    return products.filter(
      (p) =>
        p.category?.toLowerCase() === category.toLowerCase() &&
        p.active !== false
    );
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        products,
        users,
        orders,
        loginAdmin,
        logoutAdmin,
        fetchData,
        addProduct,
        updateProduct,
        softDeleteProduct,
        getProductsByCategory,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};