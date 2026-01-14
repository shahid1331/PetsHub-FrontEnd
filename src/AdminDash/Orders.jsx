import React, { useEffect, useState, useContext } from "react";
import AdminLayout from "./AdminLayout";
import { AdminContext } from "./AdminContext";
import { getOrders } from "./OrderService";
import "./Orders.css";

export default function Orders() {
  const { admin, logoutAdmin } = useContext(AdminContext);
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        setLoading(true);
        const data = await getOrders();

        const processedOrders = data.map((order) => {
          let dateObj = null;
          if (order.date) {
            const parsed = new Date(order.date);
            if (!isNaN(parsed)) dateObj = parsed;
          }
          return { ...order, dateObj };
        });

        setOrders(processedOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((order) => order.status?.toLowerCase() === filter);

  const groupedOrders = filteredOrders.reduce((groups, order) => {
    let monthYear;

    if (order.dateObj && !isNaN(order.dateObj)) {
      monthYear = order.dateObj.toLocaleString("default", {
        month: "long",
        year: "numeric",
      });
    } else {
      monthYear = "No Date";
    }

    if (!groups[monthYear]) {
      groups[monthYear] = [];
    }
    groups[monthYear].push(order);
    return groups;
  }, {});

  const sortedMonths = Object.keys(groupedOrders).sort((a, b) => {
    if (a === "No Date") return 1;
    if (b === "No Date") return -1;
    return (
      new Date(groupedOrders[a][0].dateObj) -
      new Date(groupedOrders[b][0].dateObj)
    );
  });

  return (
    <AdminLayout admin={admin} logoutAdmin={logoutAdmin}>
      <div className="orders-container">
        <h2>Orders</h2>
        <div className="filter-buttons">
          {["all", "pending", "shipped", "delivered"].map((status) => (
            <button
              key={status}
              className={filter === status ? "active" : ""}
              onClick={() => setFilter(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <p>Loading orders...</p>
        ) : sortedMonths.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          sortedMonths.map((month) => (
            <div key={month} className="order-group">
              <h3>{month}</h3>
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Email</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {groupedOrders[month].map((order, index) => (
                    <tr key={order.id || order.date}>
                      <td data-label="ID">{index + 1}</td>
                      <td data-label="User">{order.userName || "N/A"}</td>
                      <td data-label="Email">{order.userEmail || "N/A"}</td>
                      <td data-label="Items" className="orders-items">
                        {order.items?.map((item, idx) => (
                          <div key={idx}>
                            {item.name} (Qty: {item.quantity})
                          </div>
                        ))}
                      </td>
                      <td data-label="Total">₹{order.total?.toFixed(2) || "-"}</td>
                      <td data-label="Date">
                        {order.dateObj
                          ? order.dateObj.toLocaleDateString()
                          : order.date || "N/A"}
                      </td>
                      <td data-label="Status">
                        <span className={`status-badge ${order.status?.toLowerCase()}`}>
                          {order.status || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}