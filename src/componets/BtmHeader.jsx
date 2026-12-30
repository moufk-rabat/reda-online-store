import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";
import { IoMenu, IoClose } from "react-icons/io5";
import { IoMdArrowDropdown } from "react-icons/io";
import "./header/header.css";

function BtmHeader() {
  const Navlist = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Accounts", link: "/accounts" },
  { title: "Blog", link: "/blog" },
  { title: "Contact", link: "/contact" },
  { title: "About Developer", link: "/developer" },
];
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [isCategoryopen, setCategoryopen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setCategoryopen(false);
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="btm_header">
      <div className="container">
        <nav className="nav">
          <div className="category_nav">
            <div
              className="category_btn"
              onClick={() => setCategoryopen(!isCategoryopen)}
            >
              <IoMenu />
              <p>Browse category</p>
              <IoMdArrowDropdown />
            </div>

            <div
              className={`category_nav_list ${isCategoryopen ? "active" : ""}`}
            >
              {categories.map((category) => (
                <Link key={category.slug} to={`/category/${category.slug}`}>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div
            className={`menu_overlay ${isMenuOpen ? "active" : ""}`}
            onClick={() => setIsMenuOpen(false)}
          ></div>

          <ul className={`nav_links ${isMenuOpen ? "active" : ""}`}>
            <div className="mobile_menu_header">
              <span>Menu</span>
              <button
                type="button"
                className="close_menu_btn"
                onClick={() => setIsMenuOpen(false)}
              >
                <IoClose />
              </button>
            </div>

            {Navlist.map((item) => (
              <li
                key={item.link}
                className={location.pathname === item.link ? "active" : ""}
              >
                <Link to={item.link}>{item.title}</Link>
              </li>
            ))}
          </ul>

          <div className="sign_regs_icon">
            <Link to="/accounts?tab=login" title="Sign In">
              <PiSignInBold />
            </Link>
            <Link to="/accounts?tab=register" title="Create Account">
              <FaUserPlus />
            </Link>
            <button
              type="button"
              className="menu_toggle_btn"
              onClick={() => setIsMenuOpen(true)}
            >
              <IoMenu />
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default BtmHeader;