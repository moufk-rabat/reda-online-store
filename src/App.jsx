import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AnimatePresence } from "framer-motion";
import BtmHeader from "./componets/BtmHeader";
import TopHeader from "./componets/header/TopHeader";
import Footer from "./componets/footer/Footer.jsx";
import ScrollToTop from "./componets/ScrollToTop";
import MiniCartDrawer from "./componets/MiniCartDrawer";
import QuickViewModal from "./componets/QuickViewModal";
import BackToTop from "./componets/BackToTop";
import "./page/Home/Home.css";
const Developer = lazy(() => import("./page/Home/pages/Developer"));

const Home = lazy(() => import("./page/Home/Home"));
const ProductDetails = lazy(
  () => import("./page/Home/ProductDetails/porductDetails"),
);
const Cart = lazy(() => import("./page/Home/cart/Cart"));
const CategoryPage = lazy(
  () => import("./page/Home/CategoryPage/CategoryPage"),
);
const SearchResults = lazy(() => import("./page/Home/SearchResults"));
const Favorites = lazy(() => import("./page/Home/favorites/Favorites"));
const Accounts = lazy(() => import("./page/Home/pages/Accounts"));
const Checkout = lazy(() => import("./page/Home/pages/Checkout"));
const About = lazy(() => import("./page/Home/pages/About"));
const Blog = lazy(() => import("./page/Home/pages/Blog"));
const Contact = lazy(() => import("./page/Home/pages/Contact"));
const Compare = lazy(() => import("./page/Home/pages/Compare"));
const Admin = lazy(() => import("./page/Home/pages/Admin"));
const NotFound = lazy(() => import("./page/Home/pages/NotFound"));

function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BtmHeader />
      </header>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--bg_color)",
            color: "var(--color_heading)",
            border: "1px solid var(--border_color)",
            borderRadius: "5px",
            padding: "14px",
          },
        }}
      />

      <ScrollToTop />
      <MiniCartDrawer />
      <QuickViewModal />
      <BackToTop />

      <main className="main_content">
        <Suspense fallback={<div className="page_loader">Loading...</div>}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/accounts" element={<Accounts />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/category/:category" element={<CategoryPage />} />
              <Route path="*" element={<NotFound />} />
              <Route path="/developer" element={<Developer />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default App;
