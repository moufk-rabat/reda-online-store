import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { FaStar, FaRegStar, FaUserCircle } from "react-icons/fa";
import { CartContext } from "../../../componets/contaxt/CartContaxt";

function ProductReviews({ product }) {
  const { customReviews, addProductReview, user } = useContext(CartContext);

  const [reviewerName, setReviewerName] = useState(user?.name || "");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");

  const savedForProduct = customReviews[product.id] || [];
  const apiReviews = product.reviews || [];
  const allReviews = [...savedForProduct, ...apiReviews];

  const averageRating = allReviews.length
    ? (
        allReviews.reduce((acc, r) => acc + Number(r.rating || 0), 0) /
        allReviews.length
      ).toFixed(1)
    : product.rating || "0.0";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !comment.trim()) {
      toast.error("Please enter your name and review comment.");
      return;
    }

    addProductReview(product.id, { reviewerName, rating, comment });
    toast.success("Thank you! Your review has been published.");
    setComment("");
    setRating(5);
  };

  return (
    <section className="reviews_section">
      <div className="container">
        <div className="reviews_header">
          <div>
            <h2>Customer Reviews ({allReviews.length})</h2>
            <p>Verified buyer feedback and ratings for {product.title}</p>
          </div>
          <div className="reviews_avg_badge">
            <FaStar />
            <strong>{averageRating}</strong>
            <span>/ 5</span>
          </div>
        </div>

        <div className="reviews_grid">
          <div className="reviews_list">
            {allReviews.length === 0 ? (
              <p className="no_reviews_msg">
                No reviews yet. Be the first to review this product!
              </p>
            ) : (
              allReviews.map((rev, idx) => (
                <div className="review_card" key={rev.id || idx}>
                  <div className="review_card_top">
                    <div className="reviewer_info">
                      <FaUserCircle />
                      <div>
                        <h4>{rev.reviewerName}</h4>
                        <span>
                          {rev.date
                            ? new Date(rev.date).toLocaleDateString()
                            : "Recent"}
                        </span>
                      </div>
                    </div>

                    <div className="review_stars">
                      {[1, 2, 3, 4, 5].map((star) =>
                        star <= Math.round(rev.rating) ? (
                          <FaStar key={star} />
                        ) : (
                          <FaRegStar key={star} />
                        )
                      )}
                    </div>
                  </div>
                  <p className="review_comment">{rev.comment}</p>
                </div>
              ))
            )}
          </div>

          <form className="review_form" onSubmit={handleSubmit}>
            <h3>Write a Review</h3>

            <div className="review_form_group">
              <label>Your Rating</label>
              <div className="star_picker">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    className={star <= (hoverRating || rating) ? "active" : ""}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {star <= (hoverRating || rating) ? (
                      <FaStar />
                    ) : (
                      <FaRegStar />
                    )}
                  </button>
                ))}
                <span>({rating} / 5)</span>
              </div>
            </div>

            <div className="review_form_group">
              <label>Your Name *</label>
              <input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="review_form_group">
              <label>Your Review *</label>
              <textarea
                rows="4"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this product..."
                required
              />
            </div>

            <button type="submit" className="btn review_submit_btn">
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ProductReviews;