import React from 'react';
import './Order.css';
import moment from "moment";
import CheckoutProduct from "./Checkoutproduct";
import { NumericFormat } from "react-number-format";

function Order({ order }) {

  // ✅ STOP ERROR HERE
  if (!order) return null;
  if (!order.data) return null;

  const data = order.data;

  return (
    <div className='order'>
      <h2>Order</h2>

      <p>
        {data.created
          ? moment.unix(data.created).format("MMMM Do YYYY, h:mma")
          : ""}
      </p>

      <p className="order__id">
        <small>{order.id}</small>
      </p>

      {data.basket && data.basket.map(item => (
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

      <NumericFormat
        value={(data.amount || 0) / 100}
        displayType="text"
        thousandSeparator
        decimalScale={2}
        prefix="₹"
        renderText={(value) => (
          <h3 className="order__total">Order Total: {value}</h3>
        )}
      />
    </div>
  );
}

export default Order;