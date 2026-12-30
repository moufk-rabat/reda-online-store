import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";
import SlideProduct from "../../../componets/slideProducts/SlideProduct";
import ProductDetails_Loading from "./porductDetails_Loading";
import SlideProductLoading from "../../../componets/slideProducts/SlideProductLoading";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import ProductReviews from "./ProductReviews";
import PageTransition from "../../../componets/PageTransition";
import { CartContext } from "../../../componets/contaxt/CartContaxt";

function ProductDetails() {
  const { id } = useParams();
  const { recentlyViewed, addToRecentlyViewed } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) {
          setProduct(null);
          return;
        }
        const data = await res.json();
        if (data?.id) {
          setProduct(data);
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product?.id) {
      addToRecentlyViewed(product);
    }
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    setLoadingRelatedProducts(true);
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedProducts(data.products);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoadingRelatedProducts(false));
  }, [product?.category]);

  if (!loading && !product) return <p>Product Not Found</p>;

  return (
    <PageTransition key={id}>
      <div>
        {loading ? (
          <ProductDetails_Loading />
        ) : (
          <>
            <div className="item_details">
              <div className="container">
                <ProductImages product={product} />
                <ProductInfo product={product} />
              </div>
            </div>

            <ProductReviews product={product} />
          </>
        )}

        {loadingRelatedProducts ? (
          <SlideProductLoading />
        ) : (
          <SlideProduct
            key={product?.category}
            data={relatedProducts}
            title={product?.category?.replace("-", " ")}
          />
        )}

        {recentlyViewed.filter((item) => item.id !== product?.id).length > 0 && (
          <SlideProduct
            data={recentlyViewed.filter((item) => item.id !== product?.id)}
            title="Recently Viewed"
          />
        )}
      </div>
    </PageTransition>
  );
}

export default ProductDetails;