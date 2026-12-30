import React, { useContext } from "react";
import { FaPrint, FaTimes } from "react-icons/fa";
import { CartContext } from "./contaxt/CartContaxt";

function InvoiceModal({ order, onClose }) {
  const { formatPrice } = useContext(CartContext);

  if (!order) return null;

  const subtotal =
    order.subtotal ??
    order.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = order.discount ?? 0;
  const shipping = order.shipping ?? 0;

  return (
    <div className="invoice_overlay" onClick={onClose}>
      <div className="invoice_modal" onClick={(e) => e.stopPropagation()}>
        <div className="invoice_top_actions no_print">
          <button
            type="button"
            className="invoice_print_btn"
            onClick={() => window.print()}
          >
            <FaPrint /> Print / Save PDF
          </button>
          <button
            type="button"
            className="invoice_close_btn"
            onClick={onClose}
            aria-label="Close Invoice"
          >
            <FaTimes />
          </button>
        </div>

        <div className="invoice_header">
          <div>
            <h2>INVOICE</h2>
            <p className="invoice_store_name">Reda Online Store</p>
            <p>Main Commercial Street, Tech District</p>
            <p>support@redastore.com</p>
          </div>
          <div className="invoice_meta">
            <p>
              <strong>Invoice #:</strong> {order.id}
            </p>
            <p>
              <strong>Date:</strong> {order.date}
            </p>
            <p>
              <strong>Status:</strong> {order.status}
            </p>
            <p>
              <strong>Payment:</strong>{" "}
              {order.customer?.paymentMethod === "card"
                ? "Credit / Debit Card"
                : "Cash on Delivery"}
            </p>
          </div>
        </div>

        <div className="invoice_customer_box">
          <h4>Billed & Shipped To:</h4>
          <p>
            <strong>{order.customer?.fullName || "Customer"}</strong>
          </p>
          <p>{order.customer?.email || order.userEmail}</p>
          {order.customer?.phone && <p>{order.customer.phone}</p>}
          <p>
            {order.customer?.city}
            {order.customer?.address ? `, ${order.customer.address}` : ""}
          </p>
        </div>

        <table className="invoice_table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.quantity}</td>
                <td>{formatPrice(item.price)}</td>
                <td>{formatPrice(item.price * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice_totals">
          <div className="invoice_total_row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="invoice_total_row discount">
              <span>
                Discount {order.couponCode ? `(${order.couponCode})` : ""}
              </span>
              <span>-{formatPrice(discount)}</span>
            </div>
          )}
          <div className="invoice_total_row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
          </div>
          <div className="invoice_total_row grand">
            <span>Grand Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <p className="invoice_footer_note">
          Thank you for shopping with Reda Online Store!
        </p>
      </div>
    </div>
  );
}

export default InvoiceModal;