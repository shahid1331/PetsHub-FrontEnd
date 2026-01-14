import React, { useEffect, useState, useContext } from "react";
import AdminLayout from "./AdminLayout";
import { AdminContext } from "./AdminContext";
import "./Users.css";

const Users = () => {
  const { admin, logoutAdmin } = useContext(AdminContext);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [orders, setOrders] = useState([]);


  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => {
  
        const filtered = data.filter((user) => user.role !== "admin");
        setUsers(filtered);
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3001/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error("Error fetching orders:", err));
  }, []);

  
  const handleBlock = (id) => patchUser(id, { blocked: true });
  const handleUnblock = (id) => patchUser(id, { blocked: false });
  const handleDelete = (id) => patchUser(id, { active: false });
  const handleRestore = (id) => patchUser(id, { active: true });

  const patchUser = (id, data) => {
    fetch(`http://localhost:3001/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(() => {
        setUsers(users.map((user) => (user.id === id ? { ...user, ...data } : user)));
      })
      .catch((err) => console.error("Error updating user:", err));
  };

  const getUserOrders = (userId) => orders.filter((order) => order.userId === userId);

  return (
    <AdminLayout admin={admin} logoutAdmin={logoutAdmin}>
      <div className="users-container">
        <h2>User Management</h2>
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Blocked</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user.id}
                  className={!user.active ? "inactive" : ""}
                  onClick={() => setSelectedUser(user)}
                >
                  <td>{user.id}</td>
                  <td>{`${user.firstName} ${user.lastName}`}</td>
                  <td>{user.email}</td>
                  <td>{user.active ? "Active" : "Inactive"}</td>
                  <td>{user.blocked ? "Yes" : "No"}</td>
                  <td>
                    {user.blocked ? (
                      <button
                        className="unblock-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUnblock(user.id);
                        }}
                      >
                        Unblock
                      </button>
                    ) : (
                      <button
                        className="block-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBlock(user.id);
                        }}
                      >
                        Block
                      </button>
                    )}

                    {user.active ? (
                      <button
                        className="delete-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(user.id);
                        }}
                      >
                        Delete
                      </button>
                    ) : (
                      <button
                        className="restore-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRestore(user.id);
                        }}
                      >
                        Restore
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No users found</td>
              </tr>
            )}
          </tbody>
        </table>

        {selectedUser && (
          <div className="user-details">
            <h3>User Details</h3>
            <p><strong>ID:</strong> {selectedUser.id}</p>
            <p><strong>Name:</strong> {`${selectedUser.firstName} ${selectedUser.lastName}`}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Status:</strong> {selectedUser.active ? "Active" : "Inactive"}</p>
            <p><strong>Blocked:</strong> {selectedUser.blocked ? "Yes" : "No"}</p>
            <h4>Orders</h4>
            <ul>
              {getUserOrders(selectedUser.id).length > 0 ? (
                getUserOrders(selectedUser.id).map((order) => (
                  <li key={order.id}>
                    <div>
                      <strong>Order #{order.id}</strong> - ₹{order.total || order.amount}
                    </div>
                    <div>Status: {order.status}</div>
                    <div>Date: {order.date}</div>
                    <div>Time: {order.time || new Date(order.date).toLocaleTimeString()}</div>
                  </li>
                ))
              ) : (
                <p>No orders found for this user</p>
              )}
            </ul>

            <button className="close-btn" onClick={() => setSelectedUser(null)}>Close</button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Users;
