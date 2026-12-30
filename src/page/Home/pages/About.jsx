import React from "react";
import { Link } from "react-router-dom";
import {
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaUndo,
} from "react-icons/fa";
import PageTransition from "../../../componets/PageTransition";
import "./pages.css";

const stats = [
  { value: "15K+", label: "Happy Customers" },
  { value: "500+", label: "Quality Products" },
  { value: "40+", label: "Trusted Brands" },
  { value: "24/7", label: "Customer Support" },
];

const features = [
  {
    icon: <FaShippingFast />,
    title: "Fast Delivery",
    desc: "Quick and reliable shipping right to your doorstep with real-time order updates.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Shopping",
    desc: "Your orders and account data are protected with modern security standards.",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Support",
    desc: "Our team is ready to help with product questions, orders, and after-sales care.",
  },
  {
    icon: <FaUndo />,
    title: "Easy Returns",
    desc: "Hassle-free 14-day return and exchange policy if anything is not right.",
  },
];

function About() {
  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          <div className="page_header">
            <h1>About Us</h1>
            <p>Learn more about our store, mission, and commitment to quality.</p>
          </div>

          <div className="about_intro">
            <h2>Your Trusted Online Tech & Lifestyle Store</h2>
            <p>
              We built this store with one goal in mind: making online shopping
              fast, transparent, and enjoyable. From smartphones and laptops to
              everyday accessories, every product is selected for real value and
              dependable performance.
            </p>
            <p>
              Whether you are upgrading your workspace or picking out a gift,
              our catalog, smart search, and streamlined checkout help you find
              what you need in seconds.
            </p>
          </div>

          <div className="about_stats">
            {stats.map((stat) => (
              <div className="stat_card" key={stat.label}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="features_grid">
            {features.map((item) => (
              <div className="feature_card" key={item.title}>
                <div className="feature_icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="about_cta">
            <h2>Ready to Explore Our Collection?</h2>
            <p>Browse our latest arrivals and best-selling categories today.</p>
            <Link to="/" className="btn">
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default About;