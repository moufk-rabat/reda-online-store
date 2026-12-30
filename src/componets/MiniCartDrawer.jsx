import React, { useContext, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import {
  FaTrashAlt,
  FaTruck,
  FaShoppingBag,
  FaCheckCircle,
} from "react-icons/fa";
import { CartContext } from "./contaxt/CartContaxt";
import "./miniCartDrawer.css";

function MiniCartDrawer() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    appliedCoupon,
    isCartDrawerOpen,
    closeCartDrawer,
    FREE_SHIPPING_THRESHOLD,
    formatPrice,
  } = useContext(CartContext);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    closeCartDrawer();
  }, [location]);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discount = appliedCoupon
    ? (subtotal * appliedCoupon.percent) / 100
    : 0;
  const shipping = subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? 10 : 0;
  const total = Math.max(0, subtotal - discount + shipping);

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  const handleGoTo = (path) => {
    closeCartDrawer();
    navigate(path);
  };

  return (
    <>
      <div
        className={`cart_drawer_overlay ${isCartDrawerOpen ? "active" : ""}`}
        onClick={closeCartDrawer}
      ></div>

      <aside className={`cart_drawer ${isCartDrawerOpen ? "active" : ""}`}>
        <div className="cart_drawer_header">
          <h3>
            <FaShoppingBag /> Your Cart ({cartItems.length})
          </h3>
          <button
            type="button"
            className="cart_drawer_close"
            onClick={closeCartDrawer}
            aria-label="Close Cart"
          >
            <IoClose />
          </button>
        </div>

        {cartItems.length > 0 && (
          <div className="free_shipping_bar drawer_shipping">
            <div className="free_shipping_text">
              {remainingForFree === 0 ? (
                <span className="unlocked">
                  <FaCheckCircle /> You unlocked <strong>FREE Shipping</strong>!
                </span>
              ) : (
                <span>
                  <FaTruck /> Add{" "}
                  <strong>{formatPrice(remainingForFree)}</strong> more for{" "}
                  <strong>FREE Shipping</strong>
                </span>
              )}
            </div>
            <div className="free_shipping_track">
              <div
                className={`free_shipping_fill ${
                  remainingForFree === 0 ? "complete" : ""
                }`}
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}

        <div className="cart_drawer_items">
          {cartItems.length === 0 ? (
            <div className="cart_drawer_empty">
              <FaShoppingBag />
              <p>Your cart is empty.</p>
              <button
                type="button"
                className="btn"
                onClick={() => handleGoTo("/")}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div className="drawer_item" key={item.id}>
                <Link
                  to={`/products/${item.id}`}
                  className="drawer_item_img"
                  onClick={closeCartDrawer}
                >
                  <img src={item.images[0]} alt={item.title} />
                </Link>

                <div className="drawer_item_info">
                  <Link
                    to={`/products/${item.id}`}
                    className="drawer_item_title"
                    onClick={closeCartDrawer}
                  >
                    {item.title}
                  </Link>
                  <p className="drawer_item_price">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                  <div className="drawer_qty_controls">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="drawer_delete_btn"
                  onClick={() => removeFromCart(item.id)}
                  title="Remove item"
                >
                  <FaTrashAlt />
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart_drawer_footer">
            <div className="drawer_summary_row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            {appliedCoupon && (
              <div className="drawer_summary_row discount">
                <span>Discount ({appliedCoupon.code})</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}

            <div className="drawer_summary_row">
              <span>Shipping</span>
              <span className={shipping === 0 ? "free_tag" : ""}>
                {shipping === 0 ? "FREE" : formatPrice(shipping)}
              </span>
            </div>

            <div className="drawer_summary_total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <div className="drawer_footer_actions">
              <button
                type="button"
                className="drawer_btn_outline"
                onClick={() => handleGoTo("/cart")}
              >
                View Cart
              </button>
              <button
                type="button"
                className="drawer_btn_primary"
                onClick={() => handleGoTo("/checkout")}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

export default MiniCartDrawer;