import React, { useState } from "react";
import toast from "react-hot-toast";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";
import PageTransition from "../../../componets/PageTransition";
import "./pages.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const saved = JSON.parse(localStorage.getItem("contactMessages") || "[]");
    localStorage.setItem(
      "contactMessages",
      JSON.stringify([
        { ...formData, id: Date.now(), date: new Date().toLocaleString() },
        ...saved,
      ])
    );

    toast.success("Your message has been sent! We will reply soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          <div className="page_header">
            <h1>Contact Us</h1>
            <p>Have a question about an order or product? Send us a message.</p>
          </div>

          <div className="contact_grid">
            <div className="contact_info_list">
              <div className="contact_info_card">
                <div className="contact_icon_box">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h3>Store Location</h3>
                  <p>Main Commercial Street, Tech District</p>
                </div>
              </div>

              <div className="contact_info_card">
                <div className="contact_icon_box">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h3>Phone</h3>
                  <p>+963 11 000 0000</p>
                </div>
              </div>

              <div className="contact_info_card">
                <div className="contact_icon_box">
                  <FaEnvelope />
                </div>
                <div>
                  <h3>Email</h3>
                  <p>support@redastore.com</p>
                </div>
              </div>

              <div className="contact_info_card">
                <div className="contact_icon_box">
                  <FaClock />
                </div>
                <div>
                  <h3>Working Hours</h3>
                  <p>Sat – Thu: 9:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>

            <form className="checkout_card" onSubmit={handleSubmit}>
              <h2>Send a Message</h2>

              <div className="form_row">
                <div className="form_group">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    required
                  />
                </div>

                <div className="form_group">
                  <label>Email Address *</label>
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

              <div className="form_group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Order inquiry, product question..."
                />
              </div>

              <div className="form_group">
                <label>Message *</label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                />
              </div>

              <button type="submit" className="primary_btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default Contact;