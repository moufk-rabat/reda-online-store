import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { CartContext } from "../../../componets/contaxt/CartContaxt";
import {
  FaTrashAlt,
  FaTag,
  FaTimes,
  FaTruck,
  FaCheckCircle,
} from "react-icons/fa";
import PageTransition from "../../../componets/PageTransition";
import "./cart.css";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    FREE_SHIPPING_THRESHOLD,
    formatPrice,
  } = useContext(CartContext);
  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState("");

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

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyCoupon(promoInput);
    if (!res.ok) {
      toast.error(res.message);
      return;
    }
    toast.success(
      `Promo ${res.coupon.code} applied (${res.coupon.percent}% OFF)!`
    );
    setPromoInput("");
  };

  const handleRemovePromo = () => {
    removeCoupon();
    toast.success("Promo code removed.");
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    navigate("/checkout");
  };

  return (
    <PageTransition>
      <div className="checkout">
        <div className="ordersummary">
          <h1>Order Summary</h1>

          {cartItems.length > 0 && (
            <div className="free_shipping_bar">
              <div className="free_shipping_text">
                {remainingForFree === 0 ? (
                  <span className="unlocked">
                    <FaCheckCircle /> You unlocked{" "}
                    <strong>FREE Shipping</strong>!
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

          <div className="items">
            {cartItems.length === 0 ? (
              <p>Your Cart is empty.</p>
            ) : (
              cartItems.map((item, index) => (
                <div className="item_cart" key={index}>
                  <div className="image_name">
                    <div className="img_item">
                      <img src={item.images[0]} alt="" />
                    </div>

                    <div className="content">
                      <h4>{item.title}</h4>
                      <p className="price_item">{formatPrice(item.price)}</p>

                      <div className="quantity_control">
                        <button onClick={() => decreaseQuantity(item.id)}>
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button onClick={() => increaseQuantity(item.id)}>
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="delete_item"
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="bottom_summary">
            {cartItems.length > 0 && (
              <div className="promo_section">
                {appliedCoupon ? (
                  <div className="applied_coupon_bar">
                    <span>
                      <FaTag /> {appliedCoupon.code} ({appliedCoupon.percent}%
                      OFF)
                    </span>
                    <button
                      type="button"
                      onClick={handleRemovePromo}
                      title="Remove promo"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ) : (
                  <>
                    <form className="promo_form" onSubmit={handleApplyPromo}>
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (e.g. SAVE10, REDA20)"
                      />
                      <button type="submit">Apply</button>
                    </form>
                    <p className="promo_hint">
                      Try codes: <strong>SAVE10</strong> •{" "}
                      <strong>WELCOME15</strong> • <strong>REDA20</strong>
                    </p>
                  </>
                )}
              </div>
            )}

            {cartItems.length > 0 && (
              <>
                <div className="shop_table promo_row">
                  <p>Subtotal:</p>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {appliedCoupon && (
                  <div className="shop_table promo_row discount_row">
                    <p>Discount ({appliedCoupon.percent}%):</p>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="shop_table promo_row">
                  <p>Shipping:</p>
                  <span
                    style={
                      shipping === 0
                        ? { color: "#16a34a", fontWeight: 700 }
                        : undefined
                    }
                  >
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
              </>
            )}

            <div className="shop_table">
              <p>Total:</p>
              <span className="total_checkout">{formatPrice(total)}</span>
            </div>

            <div className="button_div">
              <button type="button" onClick={handleCheckout}>
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default Cart;