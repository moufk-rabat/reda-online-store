import React, { useEffect, useState } from "react";

function ProductImages({ product }) {
  const images = product.images?.length
    ? product.images
    : [product.thumbnail].filter(Boolean);

  const [activeImg, setActiveImg] = useState(images[0] || "");

  useEffect(() => {
    setActiveImg(images[0] || "");
  }, [product]);

  return (
    <div className="imgs_item">
      <div className="img_item">
        <img
          id="big_img"
          src={activeImg || images[0]}
          alt={product.title}
        />
      </div>

      <div className="sm_img">
        {images.map((img, index) => (
          <div className="img_dev_sm" key={index}>
            <img
              src={img}
              alt={`${product.title} ${index + 1}`}
              className={activeImg === img ? "active" : ""}
              onClick={() => setActiveImg(img)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductImages;