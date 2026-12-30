import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../img/logo.png";
import { FaRegHeart, FaMoon, FaSun, FaExchangeAlt } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext, CURRENCIES } from "../contaxt/CartContaxt";
import "./header.css";
import SearchBox from "./SearchBox";

function TopHeader() {
  const {
    cartItems,
    favorites,
    compareItems,
    openCartDrawer,
    currency,
    setCurrency,
  } = useContext(CartContext);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="top_header">
      <div className="container">
        <Link className="logo" to="/">
          <img src={Logo} alt="Logo" />
        </Link>

        <SearchBox />

        <div className="header_icons">
          <select
            className="currency_select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Select Currency"
            title="Change Currency"
          >
            {Object.keys(CURRENCIES).map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="icon theme_toggle_btn"
            onClick={() => setDarkMode((prev) => !prev)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <div className="icon">
            <Link to="/compare" title="Compare Products">
              <FaExchangeAlt />
              <span className="count">{compareItems.length}</span>
            </Link>
          </div>

          <div className="icon">
            <Link to="/favorites" title="Favorites">
              <FaRegHeart />
              <span className="count">{favorites.length}</span>
            </Link>
          </div>

          <div
            className="icon"
            onClick={openCartDrawer}
            title="Open Cart"
            role="button"
            style={{ cursor: "pointer" }}
          >
            <TiShoppingCart />
            <span className="count">{cartItems.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopHeader;