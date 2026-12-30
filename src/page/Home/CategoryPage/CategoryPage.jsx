import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import Product from "../../../componets/slideProducts/Product";
import "./categorypage.css";
import SlideProductLoading from "../../../componets/slideProducts/SlideProductLoading";
import PageTransition from "../../../componets/PageTransition";
import FilterBar from "../../../componets/FilterBar";

function CategoryPage() {
  const { category } = useParams();

  const [categoryProducts, setCategoryProducts] = useState({});
  const [loading, setLoading] = useState(true);

  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(0);

  useEffect(() => {
    setLoading(true);
    setSelectedBrand("All");
    setSortBy("default");

    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setCategoryProducts(data);
        const list = data.products || [];
        const highest = list.length
          ? Math.ceil(Math.max(...list.map((p) => p.price)))
          : 0;
        setMaxPrice(highest);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [category]);

  const rawProducts = categoryProducts.products || [];

  const priceLimit = useMemo(() => {
    return rawProducts.length
      ? Math.ceil(Math.max(...rawProducts.map((p) => p.price)))
      : 0;
  }, [rawProducts]);

  const brands = useMemo(() => {
    return [...new Set(rawProducts.map((p) => p.brand).filter(Boolean))];
  }, [rawProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...rawProducts];

    if (selectedBrand !== "All") {
      list = list.filter((p) => p.brand === selectedBrand);
    }

    if (priceLimit > 0) {
      list = list.filter((p) => p.price <= maxPrice);
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return list;
  }, [rawProducts, selectedBrand, sortBy, maxPrice, priceLimit]);

  const handleReset = () => {
    setSelectedBrand("All");
    setSortBy("default");
    setMaxPrice(priceLimit);
  };

  return (
    <PageTransition key={category}>
      <div className="category_products">
        {loading ? (
          <SlideProductLoading key={category} />
        ) : (
          <div className="container">
            <div className="top_slide">
              <h2>
                {category.replace("-", " ")} : {filteredProducts.length}
              </h2>
              <p>
                Browse and filter products by brand, price range, or customer
                rating.
              </p>
            </div>

            {rawProducts.length > 0 && (
              <FilterBar
                brands={brands}
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
                sortBy={sortBy}
                setSortBy={setSortBy}
                maxPrice={maxPrice}
                priceLimit={priceLimit}
                setMaxPrice={setMaxPrice}
                onReset={handleReset}
                filteredCount={filteredProducts.length}
                totalCount={rawProducts.length}
              />
            )}

            {filteredProducts.length === 0 ? (
              <p className="no_filtered_msg">
                No products match your selected filters.
              </p>
            ) : (
              <div className="products">
                {filteredProducts.map((item) => (
                  <Product item={item} key={item.id} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </PageTransition>
  );
}

export default CategoryPage;