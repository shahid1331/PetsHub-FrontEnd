import React, { useContext } from "react";
import { AdminContext } from "./AdminContext";
import { Bar } from "react-chartjs-2";
import {Chart as ChartJS,CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend,} from "chart.js";
import AdminLayout from "./AdminLayout";
import { FaRupeeSign, FaShoppingCart, FaUsers, FaBox } from "react-icons/fa";
import "./AdminDashboard.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AdminDashboard() {
  const { admin, logoutAdmin, products, users, orders } = useContext(AdminContext);

  const ordersArray = Array.isArray(orders) ? orders : [];
  const usersArray = Array.isArray(users) ? users : [];
  const productsArray = Array.isArray(products) ? products : [];

  const totalRevenue = ordersArray.reduce((sum, order) => sum + (order.total || 0), 0);

  const monthlyRevenue = new Array(12).fill(0);
  ordersArray.forEach((order) => {
    const monthIndex = new Date(order.date).getMonth();
    if (monthIndex >= 0 && monthIndex < 12) {
      monthlyRevenue[monthIndex] += order.total || 0;
    }
  });

  const revenueData = {
    labels: [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec"
    ],
    datasets: [
      {
        label: "Monthly Revenue (₹)",
        data: monthlyRevenue,
        backgroundColor: "#4c77afff",
      },
    ],
  };

  
  const getStatusClass = (status) => {
    switch ((status || "").toLowerCase()) {
      case "completed":
      case "delivered":
        return "status-completed";
      case "pending":
        return "status-pending";
      case "cancelled":
      case "failed":
        return "status-cancelled";
      default:
        return "status-unknown";
    }
  };

  return (
    <AdminLayout admin={admin} logoutAdmin={logoutAdmin}>

      <div className="stats-grid">
        <div className="stat-card purple">
          <FaRupeeSign className="stat-icon" />
          <div>
            <p>Total Revenue</p>
            <h2>₹{totalRevenue.toLocaleString()}</h2>
          </div>
        </div>
        <div className="stat-card orange">
          <FaShoppingCart className="stat-icon" />
          <div>
            <p>Total Orders</p>
            <h2>{ordersArray.length}</h2>
          </div>
        </div>
        <div className="stat-card green">
          <FaUsers className="stat-icon" />
          <div>
            <p>Total Users</p>
            <h2>{usersArray.length}</h2>
          </div>
        </div>
        <div className="stat-card blue">
          <FaBox className="stat-icon" />
          <div>
            <p>Total Products</p>
            <h2>{productsArray.length}</h2>
          </div>
        </div>
      </div>

      <div className="chart-card">
        <h3>Monthly Revenue</h3>
        <Bar data={revenueData} />
      </div>

      <div className="recent-orders">
        <h3>Recent Orders</h3>

        {ordersArray.length > 0 ? (
          ordersArray.slice(0, 5).map((order, index) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <span>
                  #{index + 1} - {order.userName || order.name || "Unknown"}
                </span>
                <span>₹{order.total}</span>
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <p key={item.id} className="order-item">
                    {item.name} (Qty: {item.quantity})
                  </p>
                ))}
              </div>

              <div className="order-footer">
                <span>{order.date}</span>
                <span className={`order-status ${getStatusClass(order.status)}`}>
                  {order.status || "Pending"}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p>No recent orders found.</p>
        )}
      </div>
    </AdminLayout>
  );
}