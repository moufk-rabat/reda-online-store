import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaShoppingBag } from "react-icons/fa";
import PageTransition from "../../../componets/PageTransition";
import "./pages.css";

function NotFound() {
  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          <div className="notfound_box">
            <div className="notfound_code">404</div>
            <h1>Page Not Found</h1>
            <p>
              The page you are looking for might have been moved or does not
              exist.
            </p>
            <div className="notfound_actions">
              <Link to="/" className="btn">
                <FaHome /> Back to Home
              </Link>
              <Link to="/category/smartphones" className="btn">
                <FaShoppingBag /> Browse Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default NotFound;