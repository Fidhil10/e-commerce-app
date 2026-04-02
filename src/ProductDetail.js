import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "./data/products";
import "./ProductDetail.css";
import { useStateValue } from "./StateProvider";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [, dispatch] = useStateValue();

  const product = products.find((item) => item.id === id);
  if (!product) {
    return (
      <div className="productDetail">
        <h2>Product not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const addToCart = () => {
    dispatch({
      type: "ADD_TO_BASKET",
      item: product,
    });
    navigate("/checkout");
  };

  return (
    <div className="productDetail">
      <img src={product.image} alt={product.title} />
      <div className="productDetail__info">
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p className="price">₹{product.price.toFixed(2)}</p>
        <p className="rating">{Array(product.rating).fill("⭐")}</p>
        <button onClick={addToCart}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductDetail;
