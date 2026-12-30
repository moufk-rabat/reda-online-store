import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import PageTransition from "../../componets/PageTransition";
import SlideProductLoading from "../../componets/slideProducts/SlideProductLoading";
import Product from "../../componets/slideProducts/Product";
import FilterBar from "../../componets/FilterBar";

function SearchResults() {
  const [results, setResults] = useState([]);
  const query = new URLSearchParams(useLocation().search).get("query");

  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(0);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      setSelectedBrand("All");
      setSortBy("default");
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`
        );
        const data = await res.json();
        const list = data.products || [];
        setResults(list);
        const highest = list.length
          ? Math.ceil(Math.max(...list.map((p) => p.price)))
          : 0;
        setMaxPrice(highest);
      } catch (error) {
        console.error("Search Error :", error);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchResults();
    } else {
      setResults([]);
      setLoading(false);
    }
  }, [query]);

  const priceLimit = useMemo(() => {
    return results.length
      ? Math.ceil(Math.max(...results.map((p) => p.price)))
      : 0;
  }, [results]);

  const brands = useMemo(() => {
    return [...new Set(results.map((p) => p.brand).filter(Boolean))];
  }, [results]);

  const filteredResults = useMemo(() => {
    let list = [...results];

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
  }, [results, selectedBrand, sortBy, maxPrice, priceLimit]);

  const handleReset = () => {
    setSelectedBrand("All");
    setSortBy("default");
    setMaxPrice(priceLimit);
  };

  return (
    <PageTransition key={query}>
      <div className="category_products">
        {loading ? (
          <SlideProductLoading key={query} />
        ) : results.length > 0 ? (
          <div className="container">
            <div className="top_slide">
              <h2>
                Results For : {query} ({filteredResults.length})
              </h2>
            </div>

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
              filteredCount={filteredResults.length}
              totalCount={results.length}
            />

            {filteredResults.length === 0 ? (
              <p className="no_filtered_msg">
                No products match your selected filters.
              </p>
            ) : (
              <div className="products">
                {filteredResults.map((item) => (
                  <Product item={item} key={item.id} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="container">
            <p className="no_filtered_msg">No Results found.</p>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

export default SearchResults;