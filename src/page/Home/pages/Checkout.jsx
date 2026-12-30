import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { CartContext } from "../../../componets/contaxt/CartContaxt";
import PageTransition from "../../../componets/PageTransition";
import "./pages.css";

function Checkout() {
  const {
    cartItems,
    user,
    placeOrder,
    appliedCoupon,
    FREE_SHIPPING_THRESHOLD,
    formatPrice,
  } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    city: "",
    address: "",
    paymentMethod: "cod",
  });

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discount = appliedCoupon
    ? (subtotal * appliedCoupon.percent) / 100
    : 0;
  const shipping = subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? 10 : 0;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      toast.error("Please fill in all required shipping details.");
      return;
    }

    const order = placeOrder(formData);
    toast.success(`Order ${order.id} confirmed!`);
    navigate("/accounts");
  };

  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          <div className="page_header">
            <h1>Checkout</h1>
            <p>
              Complete your shipping and payment details to confirm your order.
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty_box">
              <p>Your cart is currently empty.</p>
              <Link to="/" className="btn">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="checkout_grid">
              <form className="checkout_card" onSubmit={handleSubmit}>
                <h2>Shipping Details</h2>

                <div className="form_row">
                  <div className="form_group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="form_group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form_row">
                  <div className="form_group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+963 ..."
                      required
                    />
                  </div>

                  <div className="form_group">
                    <label>City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                      required
                    />
                  </div>
                </div>

                <div className="form_group">
                  <label>Full Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street, building, apartment"
                    required
                  />
                </div>

                <h2>Payment Method</h2>
                <div className="payment_options">
                  <label
                    className={`payment_option ${
                      formData.paymentMethod === "cod" ? "active" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === "cod"}
                      onChange={handleChange}
                    />
                    Cash on Delivery
                  </label>

                  <label
                    className={`payment_option ${
                      formData.paymentMethod === "card" ? "active" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === "card"}
                      onChange={handleChange}
                    />
                    Credit / Debit Card (Demo)
                  </label>
                </div>

                <button type="submit" className="primary_btn">
                  Confirm Order ({formatPrice(grandTotal)})
                </button>
              </form>

              <div className="checkout_card">
                <h2>Order Summary ({cartItems.length})</h2>

                <div className="order_items_list">
                  {cartItems.map((item) => (
                    <div className="order_item_row" key={item.id}>
                      <div className="order_item_left">
                        <img src={item.images[0]} alt={item.title} />
                        <div>
                          <p>{item.title}</p>
                          <small>Qty: {item.quantity}</small>
                        </div>
                      </div>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="summary_row">
                  <p>Subtotal</p>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {appliedCoupon && (
                  <div className="summary_row">
                    <p>
                      Promo ({appliedCoupon.code} - {appliedCoupon.percent}%)
                    </p>
                    <span style={{ color: "#16a34a", fontWeight: 600 }}>
                      -{formatPrice(discount)}
                    </span>
                  </div>
                )}

                <div className="summary_row">
                  <p>Shipping</p>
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
                <div className="summary_total">
                  <p>Total</p>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

export default Checkout;