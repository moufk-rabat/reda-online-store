import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import {
  FaDollarSign,
  FaShoppingBag,
  FaUsers,
  FaEnvelope,
  FaFileInvoice,
  FaTrashAlt,
} from "react-icons/fa";
import { CartContext } from "../../../componets/contaxt/CartContaxt";
import PageTransition from "../../../componets/PageTransition";
import InvoiceModal from "../../../componets/InvoiceModal";
import "./pages.css";

const ORDER_STATUSES = [
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function Admin() {
  const { orders, updateOrderStatus, deleteOrder, formatPrice } =
    useContext(CartContext);

  const [activeTab, setActiveTab] = useState("orders");
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const [messages, setMessages] = useState(() =>
    JSON.parse(localStorage.getItem("contactMessages") || "[]")
  );
  const [subscribers, setSubscribers] = useState(() =>
    JSON.parse(localStorage.getItem("newsletterEmails") || "[]")
  );
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((acc, o) => acc + Number(o.total || 0), 0);

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    toast.success(`Order ${orderId} updated to ${newStatus}`);
  };

  const handleDeleteOrder = (orderId) => {
    deleteOrder(orderId);
    toast.error(`Order ${orderId} deleted`);
  };

  const handleDeleteMessage = (id) => {
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    localStorage.setItem("contactMessages", JSON.stringify(updated));
    toast.error("Message removed");
  };

  const handleDeleteSubscriber = (email) => {
    const updated = subscribers.filter((e) => e !== email);
    setSubscribers(updated);
    localStorage.setItem("newsletterEmails", JSON.stringify(updated));
    toast.error("Subscriber removed");
  };

  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          <div className="page_header">
            <h1>Admin Dashboard</h1>
            <p>
              Overview of store sales, customer orders, messages, and newsletter
              subscribers.
            </p>
          </div>

          <div className="admin_stats_grid">
            <div className="admin_stat_card">
              <div className="admin_stat_icon">
                <FaDollarSign />
              </div>
              <div>
                <span>Total Revenue</span>
                <h3>{formatPrice(totalRevenue)}</h3>
              </div>
            </div>

            <div className="admin_stat_card">
              <div className="admin_stat_icon">
                <FaShoppingBag />
              </div>
              <div>
                <span>Total Orders</span>
                <h3>{orders.length}</h3>
              </div>
            </div>

            <div className="admin_stat_card">
              <div className="admin_stat_icon">
                <FaUsers />
              </div>
              <div>
                <span>Registered Users</span>
                <h3>{users.length}</h3>
              </div>
            </div>

            <div className="admin_stat_card">
              <div className="admin_stat_icon">
                <FaEnvelope />
              </div>
              <div>
                <span>Messages / Subs</span>
                <h3>
                  {messages.length} / {subscribers.length}
                </h3>
              </div>
            </div>
          </div>

          <div className="admin_tabs">
            <button
              type="button"
              className={activeTab === "orders" ? "active" : ""}
              onClick={() => setActiveTab("orders")}
            >
              Orders ({orders.length})
            </button>
            <button
              type="button"
              className={activeTab === "messages" ? "active" : ""}
              onClick={() => setActiveTab("messages")}
            >
              Contact Messages ({messages.length})
            </button>
            <button
              type="button"
              className={activeTab === "subscribers" ? "active" : ""}
              onClick={() => setActiveTab("subscribers")}
            >
              Newsletter ({subscribers.length})
            </button>
          </div>

          {activeTab === "orders" && (
            <div className="admin_panel">
              {orders.length === 0 ? (
                <p className="admin_empty_msg">No orders placed yet.</p>
              ) : (
                <div className="admin_table_wrap">
                  <table className="admin_table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td>
                            <strong>{order.id}</strong>
                          </td>
                          <td>
                            <div>{order.customer?.fullName || "Guest"}</div>
                            <small>{order.userEmail}</small>
                          </td>
                          <td>{order.date}</td>
                          <td>{order.items?.length || 0}</td>
                          <td>
                            <strong>{formatPrice(order.total)}</strong>
                          </td>
                          <td>
                            <select
                              className={`admin_status_select status_${order.status.toLowerCase()}`}
                              value={order.status}
                              onChange={(e) =>
                                handleStatusChange(order.id, e.target.value)
                              }
                            >
                              {ORDER_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <div className="admin_row_actions">
                              <button
                                type="button"
                                className="invoice_open_btn"
                                onClick={() => setSelectedInvoice(order)}
                                title="View Invoice"
                              >
                                <FaFileInvoice />
                              </button>
                              <button
                                type="button"
                                className="admin_delete_btn"
                                onClick={() => handleDeleteOrder(order.id)}
                                title="Delete Order"
                              >
                                <FaTrashAlt />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "messages" && (
            <div className="admin_panel">
              {messages.length === 0 ? (
                <p className="admin_empty_msg">No contact messages yet.</p>
              ) : (
                <div className="admin_messages_list">
                  {messages.map((msg) => (
                    <div className="admin_message_card" key={msg.id}>
                      <div className="admin_message_top">
                        <div>
                          <h4>
                            {msg.name} <span>({msg.email})</span>
                          </h4>
                          <small>{msg.date}</small>
                        </div>
                        <button
                          type="button"
                          className="admin_delete_btn"
                          onClick={() => handleDeleteMessage(msg.id)}
                          title="Delete Message"
                        >
                          <FaTrashAlt />
                        </button>
                      </div>
                      {msg.subject && (
                        <p className="admin_message_subject">
                          Subject: {msg.subject}
                        </p>
                      )}
                      <p className="admin_message_body">{msg.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "subscribers" && (
            <div className="admin_panel">
              {subscribers.length === 0 ? (
                <p className="admin_empty_msg">
                  No newsletter subscribers yet.
                </p>
              ) : (
                <ul className="admin_subs_list">
                  {subscribers.map((email) => (
                    <li key={email}>
                      <span>{email}</span>
                      <button
                        type="button"
                        className="admin_delete_btn"
                        onClick={() => handleDeleteSubscriber(email)}
                        title="Remove Subscriber"
                      >
                        <FaTrashAlt />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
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

export default Admin;