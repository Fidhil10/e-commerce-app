import React from "react";
import { useStateValue } from "./StateProvider";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [{ orders, orderStatus }] = useStateValue();

  return (
    <div className="admin">
      <h1>Admin Dashboard</h1>
      <p>Quick order & stock overview (simulated)</p>

      <div className="admin__cards">
        <div className="admin__card">
          <h2>Total Orders</h2>
          <p>{orders.length}</p>
        </div>
        <div className="admin__card">
          <h2>Pending</h2>
          <p>{Object.values(orderStatus).filter((s) => s === "Pending").length}</p>
        </div>
        <div className="admin__card">
          <h2>Confirmed</h2>
          <p>{Object.values(orderStatus).filter((s) => s === "Confirmed").length}</p>
        </div>
        <div className="admin__card">
          <h2>Delivered</h2>
          <p>{Object.values(orderStatus).filter((s) => s === "Delivered").length}</p>
        </div>
      </div>

      <h3>Order history</h3>
      <div className="admin__orders">
        {orders.length === 0 && <p>No orders yet.</p>}
        {orders.map((order) => (
          <div key={order.id} className="admin__orderCard">
            <strong>Order ID:</strong> {order.id}
            <br />
            <strong>Total:</strong> ₹{order.amount.toFixed(2)}
            <br />
            <strong>Status:</strong> {orderStatus[order.id] || "Pending"}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
