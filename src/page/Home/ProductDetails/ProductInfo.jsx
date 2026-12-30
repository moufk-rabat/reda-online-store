import React, { useContext } from "react";
import { FaRegHeart, FaShare, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../../componets/contaxt/CartContaxt";
import toast from "react-hot-toast";

function ProductInfo({ product }) {
  const {
    cartItems,
    addToCart,
    addToFavorites,
    favorites,
    removeFromFavorites,
    formatPrice,
  } = useContext(CartContext);
  const navigate = useNavigate();

  const isInCart = cartItems.some((i) => i.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);

    toast.success(
      <div className="toast-wrapper">
        <img src={product.images[0]} alt="" className="toast-img" />

        <div className="toast-content">
          <strong>{product.title}</strong>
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

  // Favorites
  const isInFav = favorites.some((i) => i.id === product.id);

  const handleAddToFav = () => {
    if (isInFav) {
      removeFromFavorites(product.id);
      toast.error(`${product.title} Removed from favorites`);
    } else {
      addToFavorites(product);
      toast.success(`${product.title} added to Favorites`);
    }
  };

  // Share
  const handleShare = async () => {
    const productUrl = `${window.location.origin}/products/${product.id}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.title,
          text: `Check out ${product.title}`,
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
    <div className="details_item">
      <h1 className="name">{product.title}</h1>
      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfAlt />
      </div>
      <p className="price">{formatPrice(product.price)}</p>
      <h5>
        Availability : <span>{product.availabilityStatus}</span>
      </h5>
      <h5>
        Brand : <span>{product.brand}</span>
      </h5>
      <p className="desc">{product.description}</p>
      <h5 className="stock">
        <span>Hurry Up! Only {product.stock} products left in stock.</span>
      </h5>

      <button
        onClick={handleAddToCart}
        className={`btn ${isInCart ? "in-cart" : ""}`}
      >
        {isInCart ? "Item in cart" : "Add to Cart"} <TiShoppingCart />
      </button>

      <div className="icons">
        <span
          className={`${isInFav ? "in-fav" : ""}`}
          onClick={handleAddToFav}
          title="Add to Favorites"
        >
          <FaRegHeart />
        </span>
        <span onClick={handleShare} title="Share Product">
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default ProductInfo;
