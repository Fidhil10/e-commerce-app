import React from "react";
import { useStateValue } from "./StateProvider";
import { Link } from "react-router-dom";
import "./OrdersPage.css";

function OrdersPage() {
  const [{ orders, orderStatus }] = useStateValue();

  return (
    <div className="ordersPage">
      <h1>Your Orders</h1>
      {orders.length === 0 ? (
        <p>
          No orders found. <Link to="/">Continue shopping</Link>
        </p>
      ) : (
        <div className="ordersPage__list">
          {orders.map((order) => (
            <div key={order.id} className="orderCard">
              <h3>Order #{order.id}</h3>
              <p>Amount: ₹{order.amount.toFixed(2)}</p>
              <p>Status: {orderStatus[order.id] || "Pending"}</p>
              <p>Items: {order.basket.length}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
