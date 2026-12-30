import React, { useState } from "react";
import { FaCalendarAlt, FaTag, FaArrowRight, FaTimes } from "react-icons/fa";
import PageTransition from "../../../componets/PageTransition";
import "./pages.css";

const posts = [
  {
    id: 1,
    category: "Guides",
    date: "Dec 18, 2026",
    title: "How to Choose the Right Laptop for Study and Development",
    excerpt:
      "Key specs that actually matter—RAM, SSD speed, battery life, and screen comfort—without overpaying.",
    content:
      "When shopping for a laptop for programming or university work, prioritize at least 16GB of RAM and an NVMe SSD for smooth multitasking. A matte Full HD display with good brightness reduces eye strain during long sessions, while a solid keyboard and 8+ hours of battery life make daily carry effortless. Focus on balanced thermals rather than just peak processor numbers.",
  },
  {
    id: 2,
    category: "Tech",
    date: "Dec 12, 2026",
    title: "Top Smartphone Accessories Worth Buying This Year",
    excerpt:
      "From GaN fast chargers to magnetic stands, here are the everyday add-ons that upgrade your phone experience.",
    content:
      "Modern smartphones charge faster and last longer when paired with certified GaN chargers and braided USB-C cables. Add a slim shock-absorbing case, a compact power bank for travel days, and low-latency wireless earbuds to cover 90% of daily situations without carrying bulky gear.",
  },
  {
    id: 3,
    category: "Deals",
    date: "Dec 05, 2026",
    title: "Smart Shopping Checklist: Getting the Best Value Online",
    excerpt:
      "Use favorites, compare specs side by side, and track stock levels before placing your order.",
    content:
      "Saving shortlisted items to your Favorites list makes it easy to compare prices, brands, and availability before committing. Always check product descriptions and remaining stock on popular tech items, and bundle smaller accessories into a single order to save on shipping costs.",
  },
  {
    id: 4,
    category: "Guides",
    date: "Nov 28, 2026",
    title: "Tablet vs. Laptop: Which One Fits Your Daily Workflow?",
    excerpt:
      "A practical breakdown of portability, note-taking, and productivity so you pick the right device.",
    content:
      "Tablets shine for reading, sketching, media streaming, and lightweight travel—especially when paired with a stylus. However, if your routine involves coding, spreadsheets, or heavy browser multitasking, a dedicated laptop still wins on window management and software flexibility.",
  },
  {
    id: 5,
    category: "Tech",
    date: "Nov 20, 2026",
    title: "Keeping Your Gadgets Battery Healthy for Years",
    excerpt:
      "Simple charging habits that preserve lithium-ion battery capacity over the long run.",
    content:
      "Avoid leaving devices in extreme heat and try to keep daily charge levels between 20% and 80% when possible. Using certified power adapters prevents voltage spikes and keeps your phone, tablet, or laptop running close to day-one endurance.",
  },
  {
    id: 6,
    category: "Deals",
    date: "Nov 11, 2026",
    title: "Essential Gear for a Clean and Productive Desk Setup",
    excerpt:
      "Small ergonomic upgrades that make a big difference in comfort and focus.",
    content:
      "Start with a laptop stand to bring your screen to eye level, pair it with an external keyboard and mouse, and route cables cleanly behind the desk. Good task lighting and clutter-free surfaces immediately make long work or study blocks more comfortable.",
  },
];

const categories = ["All", "Guides", "Tech", "Deals"];

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activePost, setActivePost] = useState(null);

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          <div className="page_header">
            <h1>Our Blog</h1>
            <p>Buying guides, tech tips, and shopping insights.</p>
          </div>

          <div className="blog_filters">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`blog_filter_btn ${
                  selectedCategory === cat ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="blog_grid">
            {filteredPosts.map((post) => (
              <article className="blog_card" key={post.id}>
                <div className="blog_card_banner">
                  <span className="blog_tag">
                    <FaTag /> {post.category}
                  </span>
                  <h3>{post.title}</h3>
                </div>

                <div className="blog_card_body">
                  <div className="blog_meta">
                    <FaCalendarAlt />
                    <span>{post.date}</span>
                  </div>
                  <p>{post.excerpt}</p>
                  <button
                    type="button"
                    className="blog_read_btn"
                    onClick={() => setActivePost(post)}
                  >
                    Read More <FaArrowRight />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {activePost && (
            <div
              className="blog_modal_overlay"
              onClick={() => setActivePost(null)}
            >
              <div
                className="blog_modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="blog_modal_close"
                  onClick={() => setActivePost(null)}
                >
                  <FaTimes />
                </button>
                <div className="blog_meta">
                  <FaTag /> <span>{activePost.category}</span> •{" "}
                  <FaCalendarAlt /> <span>{activePost.date}</span>
                </div>
                <h2>{activePost.title}</h2>
                <p className="blog_modal_text">{activePost.content}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

export default Blog;