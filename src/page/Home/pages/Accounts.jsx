import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { FaFileInvoice } from "react-icons/fa";
import { CartContext } from "../../../componets/contaxt/CartContaxt";
import PageTransition from "../../../componets/PageTransition";
import InvoiceModal from "../../../componets/InvoiceModal";
import "./pages.css";

function Accounts() {
  const { user, login, register, logout, orders, formatPrice } =
    useContext(CartContext);
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    const tab = new URLSearchParams(location.search).get("tab");
    if (tab === "register" || tab === "login") {
      setActiveTab(tab);
    }
  }, [location.search]);

  const handleLogin = (e) => {
    e.preventDefault();
    const res = login({ email, password });
    if (!res.ok) {
      toast.error(res.message);
      return;
    }
    toast.success("Welcome back!");
    setEmail("");
    setPassword("");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    const res = register({ name, email, password });
    if (!res.ok) {
      toast.error(res.message);
      return;
    }
    toast.success("Account created successfully!");
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out.");
  };

  const userOrders = user
    ? orders.filter(
        (order) => order.userEmail?.toLowerCase() === user.email.toLowerCase()
      )
    : orders;

  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          <div className="page_header">
            <h1>{user ? "My Account" : "Account Access"}</h1>
            <p>
              {user
                ? "Manage your profile, view invoices, and track your orders."
                : "Sign in or create a new account to track your orders."}
            </p>
          </div>

          {!user ? (
            <div className="auth_box">
              <div className="auth_tabs">
                <button
                  type="button"
                  className={activeTab === "login" ? "active" : ""}
                  onClick={() => setActiveTab("login")}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className={activeTab === "register" ? "active" : ""}
                  onClick={() => setActiveTab("register")}
                >
                  Create Account
                </button>
              </div>

              {activeTab === "login" ? (
                <form onSubmit={handleLogin}>
                  <div className="form_group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="form_group">
                    <label>Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <button type="submit" className="primary_btn">
                    Sign In
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegister}>
                  <div className="form_group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="form_group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="form_group">
                    <label>Password (min 6 chars)</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <button type="submit" className="primary_btn">
                    Create Account
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="account_layout">
              <div className="profile_card">
                <div className="profile_avatar">{user.name[0]}</div>
                <h2>{user.name}</h2>
                <p>{user.email}</p>
                <button
                  type="button"
                  className="danger_btn"
                  onClick={handleLogout}
                >
                  Sign Out
                </button>
              </div>

              <div className="orders_panel">
                <h2>Order History ({userOrders.length})</h2>

                {userOrders.length === 0 ? (
                  <div className="empty_box">
                    <p>You have not placed any orders yet.</p>
                    <Link to="/" className="btn">
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  userOrders.map((order) => (
                    <div className="order_card" key={order.id}>
                      <div className="order_card_top">
                        <div>
                          <strong>{order.id}</strong> — {order.date}
                        </div>
                        <div className="order_top_actions">
                          <span
                            className={`order_badge status_${order.status.toLowerCase()}`}
                          >
                            {order.status}
                          </span>
                          <button
                            type="button"
                            className="invoice_open_btn"
                            onClick={() => setSelectedInvoice(order)}
                          >
                            <FaFileInvoice /> Invoice
                          </button>
                        </div>
                      </div>

                      <div className="order_items_list">
                        {order.items.map((item) => (
                          <div className="order_item_row" key={item.id}>
                            <div className="order_item_left">
                              <img src={item.images[0]} alt={item.title} />
                              <span>
                                {item.title} × {item.quantity}
                              </span>
                            </div>
                            <span>
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="order_footer">
                        <p>
                          Ship to: {order.customer.city},{" "}
                          {order.customer.address}
                        </p>
                        <span>Total: {formatPrice(order.total)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <InvoiceModal
            order={selectedInvoice}
            onClose={() => setSelectedInvoice(null)}
          />
        </div>
      </div>
    </PageTransition>
  );
}

export default Accounts;