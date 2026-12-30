import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 350);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={`back_to_top_btn ${visible ? "show" : ""}`}
      onClick={scrollToTop}
      title="Back to Top"
      aria-label="Back to Top"
    >
      <FaArrowUp />
    </button>
  );
}

export default BackToTop;