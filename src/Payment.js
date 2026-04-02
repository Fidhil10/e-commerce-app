import React from "react";
import "./Payment.css";
import { useStateValue } from "./StateProvider";
import CheckoutProduct from "./Checkoutproduct";
import { useNavigate } from "react-router-dom";
import { getBasketTotal } from "./Reducer";

function Payment() {
  const [{ basket, user }, dispatch] = useStateValue();
  const navigate = useNavigate();

  const placeOrder = () => {
    if (!user) {
      alert("Log in first to place an order.");
      navigate("/login");
      return;
    }

    const order = {
      id: `order-${Date.now()}`,
      basket: basket,
      amount: getBasketTotal(basket),
      created: Date.now(),
    };

    dispatch({
      type: "SAVE_ORDER",
      order,
    });

    dispatch({
      type: "SET_ORDER_STATUS",
      orderId: order.id,
      status: "Pending",
    });

    dispatch({
      type: "EMPTY_BASKET",
    });

    setTimeout(() => {
      dispatch({ type: "SET_ORDER_STATUS", orderId: order.id, status: "Confirmed" });
    }, 2000);

    setTimeout(() => {
      dispatch({ type: "SET_ORDER_STATUS", orderId: order.id, status: "Delivered" });
    }, 5000);

    alert(`Order ${order.id} placed successfully!`);
    navigate("/orders");
  };

  return (
    <div className="payment">
      <div className="payment__container">
        <h1>Checkout ({basket.length} items)</h1>

        <div className="payment__section">
          <h3>Delivery Address</h3>
          <p>{user?.email || "Guest"}</p>
          <p>123 React Lane</p>
          <p>City, State, 12345</p>
        </div>

        <div className="payment__section">
          <h3>Review Items</h3>
          {basket.map((item) => (
            <CheckoutProduct
              key={item.id}
              id={item.id}
              title={item.title}
              image={item.image}
              price={item.price}
              rating={item.rating}
              hideButton
            />
          ))}
        </div>

        <div className="payment__section">
          <h3>Payment Method</h3>
          <p>Payment is simulated for development; click submit to confirm an order.</p>
          <h2>Total: ₹{getBasketTotal(basket).toFixed(2)}</h2>
          <button onClick={placeOrder} disabled={basket.length === 0}>
            Place Order (Simulated)
          </button>
        </div>
      </div>
    </div>
  );
}

export default Payment;
