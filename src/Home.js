import React from "react";
import "./Home.css";
import Product from "./Product";
import { products } from "./data/products";
import banner from "./images/shoppingbanner.jpg";

function Home() {
  return (
    <div className="home">
      <div className="home__container">

        {/* Banner */}
        <img
          className="home__image"
          src={banner}
          alt="shopping banner"
        />

        {/* First Row (4 Products only) */}
        <div className="home__row">
          {products.slice(0, 4).map((product) => (
            <Product key={product.id} {...product} />
          ))}
        </div>

        {/* Second Row (optional) */}
        <div className="home__row">
          {products.slice(4, 8).map((product) => (
            <Product key={product.id} {...product} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default Home;