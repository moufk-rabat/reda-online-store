import React, { useContext } from "react";
import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";
import {
  FaCartArrowDown,
  FaRegHeart,
  FaShare,
  FaCheck,
  FaEye,
  FaExchangeAlt,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../contaxt/CartContaxt";
import toast from "react-hot-toast";

function Product({ item }) {
  const navigate = useNavigate();
  const {
    cartItems,
    addToCart,
    addToFavorites,
    favorites,
    removeFromFavorites,
    openQuickView,
    compareItems,
    toggleCompare,
    formatPrice,
  } = useContext(CartContext);

  const isInCart = cartItems.some((i) => i.id === item.id);
  const isInFav = favorites.some((i) => i.id === item.id);
  const isInCompare = compareItems.some((i) => i.id === item.id);

  const handleAddToCart = () => {
    addToCart(item);

    toast.success(
      <div className="toast-wrapper">
        <img src={item.images[0]} alt="" className="toast-img" />

        <div className="toast-content">
          <strong>{item.title}</strong>
          added to Cart
          <div>
            <button className="btn" onClick={() => navigate("/cart")}>
              View Cart
            </button>
          </div>
        </div>
      </div>,
      { duration: 3500 },
    );
  };

  const handleAddToFav = () => {
    if (isInFav) {
      removeFromFavorites(item.id);
      toast.error(`${item.title} Removed from favorites`);
    } else {
      addToFavorites(item);
      toast.success(`${item.title} added to Favorites`);
    }
  };

  const handleCompare = () => {
    const res = toggleCompare(item);
    if (!res.ok) {
      toast.error(res.message);
      return;
    }
    if (res.action === "added") {
      toast.success(`${item.title} added to Compare`);
    } else {
      toast.error(`${item.title} removed from Compare`);
    }
  };

  const handleShare = async () => {
    const productUrl = `${window.location.origin}/products/${item.id}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: item.title,
          text: `Check out ${item.title}`,
          url: productUrl,
        });
      } else {
        await navigator.clipboard.writeText(productUrl);
        toast.success("Product link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        await navigator.clipboard.writeText(productUrl);
        toast.success("Product link copied!");
      }
    }
  };

  return (
    <div className={`product ${isInCart ? "in-cart" : ""}`}>
      <Link to={`/products/${item.id}`}>
        <span className="status_cart">
          <FaCheck /> in cart
        </span>

        <div className="img_product">
          <img src={item.images[0]} alt="" />
        </div>

        <p className="name_product">{item.title}</p>

        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>

        <p className="price">
          <span>{formatPrice(item.price)}</span>
        </p>
      </Link>

      <div className="icons">
        <span
          className="btn_addtocart"
          onClick={handleAddToCart}
          title="Add to Cart"
        >
          <FaCartArrowDown />
        </span>
        <span
          className={`${isInFav ? "in-fav" : ""}`}
          onClick={handleAddToFav}
          title="Add to Favorites"
        >
          <FaRegHeart />
        </span>
        <span onClick={() => openQuickView(item)} title="Quick View">
          <FaEye />
        </span>
        <span
          className={`${isInCompare ? "in-fav" : ""}`}
          onClick={handleCompare}
          title="Compare Product"
        >
          <FaExchangeAlt />
        </span>
        <span onClick={handleShare} title="Share Product">
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default Product;
