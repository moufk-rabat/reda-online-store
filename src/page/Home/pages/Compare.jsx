import React, { useContext } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FaStar, FaTrashAlt, FaTimes } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "../../../componets/contaxt/CartContaxt";
import PageTransition from "../../../componets/PageTransition";
import "./pages.css";

function Compare() {
  const {
    compareItems,
    removeFromCompare,
    clearCompare,
    cartItems,
    addToCart,
    formatPrice,
  } = useContext(CartContext);

  const handleAddToCart = (item) => {
    if (cartItems.some((c) => c.id === item.id)) return;
    addToCart(item);
    toast.success(`${item.title} added to Cart`);
  };

  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          <div className="page_header compare_header_row">
            <div>
              <h1>Compare Products ({compareItems.length}/3)</h1>
              <p>
                Compare specs, prices, ratings, and warranties side by side.
              </p>
            </div>
            {compareItems.length > 0 && (
              <button
                type="button"
                className="danger_btn"
                onClick={clearCompare}
              >
                <FaTrashAlt /> Clear All
              </button>
            )}
          </div>

          {compareItems.length === 0 ? (
            <div className="empty_box">
              <p>
                No products selected for comparison yet. Click the compare icon
                on any product card to add up to 3 items.
              </p>
              <Link to="/" className="btn">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="compare_table_wrapper">
              <table className="compare_table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    {compareItems.map((item) => (
                      <th key={item.id}>
                        <div className="compare_product_head">
                          <button
                            type="button"
                            className="compare_remove_btn"
                            onClick={() => removeFromCompare(item.id)}
                            title="Remove"
                          >
                            <FaTimes />
                          </button>
                          <Link to={`/products/${item.id}`}>
                            <img src={item.images?.[0]} alt={item.title} />
                            <h4>{item.title}</h4>
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Price</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="compare_price">
                        {formatPrice(item.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Discount</td>
                    {compareItems.map((item) => (
                      <td key={item.id}>
                        {item.discountPercentage
                          ? `${item.discountPercentage}% OFF`
                          : "—"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Rating</td>
                    {compareItems.map((item) => (
                      <td key={item.id}>
                        <span className="compare_rating">
                          <FaStar /> {item.rating || "N/A"}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Brand</td>
                    {compareItems.map((item) => (
                      <td key={item.id}>{item.brand || "Generic"}</td>
                    ))}
                  </tr>
                  <tr>
                    <td>Category</td>
                    {compareItems.map((item) => (
                      <td key={item.id} style={{ textTransform: "capitalize" }}>
                        {item.category?.replace("-", " ")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Availability</td>
                    {compareItems.map((item) => (
                      <td key={item.id}>
                        {item.availabilityStatus || "In Stock"} ({item.stock})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Warranty</td>
                    {compareItems.map((item) => (
                      <td key={item.id}>
                        {item.warrantyInformation || "Standard Warranty"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Return Policy</td>
                    {compareItems.map((item) => (
                      <td key={item.id}>
                        {item.returnPolicy || "14-day return policy"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Action</td>
                    {compareItems.map((item) => {
                      const inCart = cartItems.some((c) => c.id === item.id);
                      return (
                        <td key={item.id}>
                          <button
                            type="button"
                            className={`primary_btn compare_cart_btn ${
                              inCart ? "in-cart" : ""
                            }`}
                            onClick={() => handleAddToCart(item)}
                            disabled={inCart}
                          >
                            <TiShoppingCart />{" "}
                            {inCart ? "In Cart" : "Add to Cart"}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

export default Compare;
