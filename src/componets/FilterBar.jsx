import React from "react";
import { FaFilter, FaRedo } from "react-icons/fa";
import "./filterBar.css";

function FilterBar({
  brands,
  selectedBrand,
  setSelectedBrand,
  sortBy,
  setSortBy,
  maxPrice,
  priceLimit,
  setMaxPrice,
  onReset,
  filteredCount,
  totalCount,
}) {
  const isFiltered =
    selectedBrand !== "All" || sortBy !== "default" || maxPrice < priceLimit;

  return (
    <div className="filter_bar">
      <div className="filter_bar_left">
        <span className="filter_title">
          <FaFilter /> Filter & Sort
        </span>
        <span className="filter_count">
          Showing {filteredCount} of {totalCount}
        </span>
      </div>

      <div className="filter_controls">
        {brands.length > 0 && (
          <div className="filter_item">
            <label htmlFor="brandFilter">Brand</label>
            <select
              id="brandFilter"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option value="All">All Brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="filter_item">
          <label htmlFor="sortFilter">Sort By</label>
          <select
            id="sortFilter"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
          </select>
        </div>

        {priceLimit > 0 && (
          <div className="filter_item price_range_item">
            <label htmlFor="priceRange">
              Max Price: <span>${maxPrice}</span>
            </label>
            <input
              id="priceRange"
              type="range"
              min="0"
              max={priceLimit}
              step="1"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
        )}

        {isFiltered && (
          <button type="button" className="reset_filter_btn" onClick={onReset}>
            <FaRedo /> Reset
          </button>
        )}
      </div>
    </div>
  );
}

export default FilterBar;