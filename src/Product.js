import React from "react";
import "./Product.css";
import { useStateValue } from "./StateProvider";
import { Link } from "react-router-dom";

function Product({ id, title, price, rating, image }) {
  const [, dispatch] = useStateValue();

  const addToBasket = () => {
    dispatch({
      type: "ADD_TO_BASKET",
      item: { id, title, image, price, rating },
    });
  };

  return (
    <div className="product">
      <Link to={`/product/${id}`} className="product__link">
        <img src={image} alt={title} className="product__image" />
      </Link>

      <div className="product__info">
        <p className="product__title">{title}</p>

        <p className="product__price">
          <strong>₹{price.toFixed(2)}</strong>
        </p>

        <div className="product__rating">
          {Array(rating).fill().map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>
      </div>

      <button className="product__addButton" onClick={addToBasket}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;