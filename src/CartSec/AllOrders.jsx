import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AllOrders.css";

function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access");

    if (!token) {
      navigate("/login");
      return;
    }

    axios
      .get("http://127.0.0.1:8000/api/my-orders/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log("ORDERS RESPONSE 👉", res.data);
        setOrders(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch orders failed:", err);
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading orders...</p>;
  }

  if (orders.length === 0) {
    return <p style={{ textAlign: "center" }}>No orders found.</p>;
  }

  return (
   <div className="orders-page"> 
      <h2>📦 Your Orders</h2>

      {orders.map((order, index) => (
        <div className="order-card" key={order.id ?? index}>
          <h3>Order #{index + 1}</h3>

          <p>
            <strong>💰 Total:</strong>{" "}
            ₹{order.total ? Number(order.total).toFixed(2) : "0.00"}
          </p>

          <p>
            <strong>🕒 Date:</strong>{" "}
            {order.date ? new Date(order.date).toLocaleString() : "N/A"}
          </p>

          <h4>🛒 Items</h4>

          {Array.isArray(order.items) && order.items.length > 0 ? (
            order.items.map((item, i) => (
              <p key={i}>
                {item.name} × {item.quantity}
              </p>
            ))
          ) : (
            <p>No items for this order</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default AllOrders;
