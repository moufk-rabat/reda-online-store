import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { IoClose } from "react-icons/io5";
import { FaStar, FaRegHeart, FaExternalLinkAlt } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "./contaxt/CartContaxt";
import "./quickViewModal.css";

function QuickViewModal() {
const {
  quickViewProduct,
  closeQuickView,
  cartItems,
  addToCart,
  favorites,
  addToFavorites,
  removeFromFavorites,
  formatPrice,
} = useContext(CartContext);

  const navigate = useNavigate();
  const [activeImg, setActiveImg] = useState("");

  useEffect(() => {
    if (quickViewProduct?.images?.length) {
      setActiveImg(quickViewProduct.images[0]);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeQuickView();
    };
    if (quickViewProduct) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => window.removeEventListener("keydown", handleEsc);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const isInCart = cartItems.some((i) => i.id === quickViewProduct.id);
  const isInFav = favorites.some((i) => i.id === quickViewProduct.id);

  const handleAddToCart = () => {
    if (isInCart) return;
    addToCart(quickViewProduct);
    toast.success(`${quickViewProduct.title} added to Cart`);
  };

  const handleToggleFav = () => {
    if (isInFav) {
      removeFromFavorites(quickViewProduct.id);
      toast.error(`${quickViewProduct.title} removed from Favorites`);
    } else {
      addToFavorites(quickViewProduct);
      toast.success(`${quickViewProduct.title} added to Favorites`);
    }
  };

  const handleViewDetails = () => {
    const id = quickViewProduct.id;
    closeQuickView();
    navigate(`/products/${id}`);
  };

  return (
    <div className="qv_overlay" onClick={closeQuickView}>
      <div className="qv_modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="qv_close_btn"
          onClick={closeQuickView}
          aria-label="Close Quick View"
        >
          <IoClose />
        </button>

        <div className="qv_grid">
          <div className="qv_images">
            <div className="qv_main_img">
              <img
                src={activeImg || quickViewProduct.images?.[0]}
                alt={quickViewProduct.title}
              />
            </div>

            {quickViewProduct.images?.length > 1 && (
              <div className="qv_thumbs">
                {quickViewProduct.images.slice(0, 4).map((img, idx) => (
                  <button
                    type="button"
                    key={idx}
                    className={`qv_thumb_btn ${
                      activeImg === img ? "active" : ""
                    }`}
                    onClick={() => setActiveImg(img)}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="qv_info">
            <span className="qv_category">
              {quickViewProduct.category?.replace("-", " ")}
            </span>
            <h2>{quickViewProduct.title}</h2>

            <div className="qv_rating">
              <FaStar />
              <span>{quickViewProduct.rating || "4.5"}</span>
              {quickViewProduct.brand && (
                <span className="qv_brand">• {quickViewProduct.brand}</span>
              )}
            </div>

            <p className="qv_price">{formatPrice(quickViewProduct.price)}</p>
            <p className="qv_desc">{quickViewProduct.description}</p>

            <p className="qv_stock">
              In Stock: <strong>{quickViewProduct.stock}</strong> available
            </p>

            <div className="qv_actions">
              <button
                type="button"
                className={`qv_cart_btn ${isInCart ? "in-cart" : ""}`}
                onClick={handleAddToCart}
                disabled={isInCart}
              >
                <TiShoppingCart /> {isInCart ? "Item in Cart" : "Add to Cart"}
              </button>

              <button
                type="button"
                className={`qv_fav_btn ${isInFav ? "in-fav" : ""}`}
                onClick={handleToggleFav}
                title="Toggle Favorite"
              >
                <FaRegHeart />
              </button>
            </div>

            <button
              type="button"
              className="qv_details_link"
              onClick={handleViewDetails}
            >
              View Full Product Details <FaExternalLinkAlt />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;