import React, { useContext, useEffect, useState } from "react";
import Heroslider from "../../componets/header/Heroslider";
import "./Home.css";
import SlideProduct from "../../componets/slideProducts/SlideProduct";
import SlideProductLoading from "../../componets/slideProducts/SlideProductLoading";
import PageTransition from "../../componets/PageTransition";
import { CartContext } from "../../componets/contaxt/CartContaxt";

const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "sunglasses",
  "sports-accessories",
];

function Home() {
  const { recentlyViewed } = useContext(CartContext);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(
              `https://dummyjson.com/products/category/${category}`
            );
            const data = await res.json();
            return { [category]: data.products };
          })
        );

        const productsData = Object.assign({}, ...results);
        setProducts(productsData);
      } catch (error) {
        console.error("Error Fetching", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <PageTransition>
      <div>
        <Heroslider />

        {recentlyViewed.length > 0 && (
          <SlideProduct data={recentlyViewed} title="Recently Viewed" />
        )}

        {loading
          ? categories.map((category) => <SlideProductLoading key={category} />)
          : categories.map((category) => (
              <SlideProduct
                key={category}
                data={products[category]}
                title={category.replace("-", " ")}
              />
            ))}
      </div>
    </PageTransition>
  );
}

export default Home;