import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Logo from "../../img/logo.png";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import "./footer.css";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    const list = JSON.parse(localStorage.getItem("newsletterEmails") || "[]");
    if (list.includes(email.trim().toLowerCase())) {
      toast.error("This email is already subscribed.");
      return;
    }

    localStorage.setItem(
      "newsletterEmails",
      JSON.stringify([...list, email.trim().toLowerCase()])
    );
    toast.success("Subscribed to our newsletter!");
    setEmail("");
  };

  return (
    <footer className="site_footer">
      <div className="container">
        <div className="footer_grid">
          <div className="footer_col footer_brand">
            <Link to="/" className="footer_logo">
              <img src={Logo} alt="Store Logo" />
            </Link>
            <p className="footer_desc">
              Your one-stop online store for smartphones, laptops, tablets, and
              everyday accessories with fast delivery and trusted quality.
            </p>
            <div className="footer_socials">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FaFacebookF />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <FaLinkedinIn />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>
            </div>
          </div>

          <div className="footer_col">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/accounts">My Account</Link>
              </li>
            </ul>
          </div>

          <div className="footer_col">
            <h3>Top Categories</h3>
            <ul>
              <li>
                <Link to="/category/smartphones">Smartphones</Link>
              </li>
              <li>
                <Link to="/category/laptops">Laptops</Link>
              </li>
              <li>
                <Link to="/category/tablets">Tablets</Link>
              </li>
              <li>
                <Link to="/category/mobile-accessories">Mobile Accessories</Link>
              </li>
              <li>
                <Link to="/category/sunglasses">Sunglasses</Link>
              </li>
            </ul>
          </div>

          <div className="footer_col">
            <h3>Newsletter & Contact</h3>
            <p className="footer_newsletter_text">
              Subscribe to get updates on new arrivals and special offers.
            </p>
            <form className="footer_newsletter_form" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                required
              />
              <button type="submit">Join</button>
            </form>

            <div className="footer_contact_mini">
              <p>
                <FaMapMarkerAlt /> Main Commercial Street, Tech District
              </p>
              <p>
                <FaPhoneAlt /> +963 11 000 0000
              </p>
              <p>
                <FaEnvelope /> support@redastore.com
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer_bottom">
        <div className="container footer_bottom_inner">
          <p>© {new Date().getFullYear()} Reda Store. All rights reserved.</p>
          <div className="footer_bottom_links">
            <Link to="/cart">Cart</Link>
            <Link to="/favorites">Favorites</Link>
            <Link to="/contact">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
  <div className="footer_bottom_links">
            <Link to="/cart">Cart</Link>
            <Link to="/favorites">Favorites</Link>
            <Link to="/compare">Compare</Link>
            <Link to="/admin">Admin</Link>
            <Link to="/contact">Support</Link>
          </div>
}

export default Footer;