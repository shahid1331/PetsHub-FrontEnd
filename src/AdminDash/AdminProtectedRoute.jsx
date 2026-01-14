import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AdminContext } from "./AdminContext";

const AdminProtectedRoute = ({ children }) => {
  const { admin } = useContext(AdminContext);

  if (!admin) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminProtectedRoute;