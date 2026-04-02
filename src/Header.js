import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import { useStateValue } from "./StateProvider";
import { auth } from "./Firebase";

// ✅ Import images correctly
import logo from "./images/homelogo.jpg";
import location from "./images/location.png";

function Header() {
  const [{ basket, user }] = useStateValue();

  const handleAuthentication = () => {
    if (user) {
      auth.signOut();
    }
  };

  return (
    <div className="header">
      {/* LOGO */}
      <Link to="/">
        <img
          className="header__logo"
          src={logo}   // ✅ Use imported logo
          alt="shop logo"
        />
      </Link>

      {/* LOCATION */}
      <div className="header__location">
        <img src={location} alt="location" className="location__icon" />
        <div className="header__locationText">
          <span>Hello</span>
          <span>Malappuram</span>
        </div>
      </div>

      {/* SEARCH */}
      <div className="header__search">
        <input
          className="header__searchInput"
          type="text"
          placeholder="Search products..."
        />
        <span className="header__searchIcon">🔎</span>
      </div>

      {/* NAV */}
      <div className="header__nav">
        {/* SIGN IN */}
        <Link to={!user && "/login"}>
          <div onClick={handleAuthentication} className="header__option">
            <span className="header__optionLineOne">
              Hello {!user ? "Guest" : user.email}
            </span>
            <span className="header__optionLineTwo">
              {user ? "Sign Out" : "Sign In"}
            </span>
          </div>
        </Link>

        {/* ORDERS */}
        <Link to="/orders">
          <div className="header__option">
            <span className="header__optionLineOne">Returns</span>
            <span className="header__optionLineTwo">& Orders</span>
          </div>
        </Link>

        {/* BASKET */}
        <Link to="/checkout">
          <div className="header__optionBasket">
            <span style={{ fontSize: "20px", marginRight: "6px" }}>🛒</span>
            <span className="header__basketCount">
              {basket?.length}
            </span>
          </div>
        </Link>

        {/* ADMIN */}
        <Link to="/admin">
          <div className="header__option">
            <span className="header__optionLineOne">Admin</span>
            <span className="header__optionLineTwo">Dashboard</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Header;