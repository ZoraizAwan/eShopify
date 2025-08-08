import React, { useState } from "react";
import ProductCard from "./ProductCard";

// Example: products = [{ id, name, category, price, image, tags: [] }]
const ProductList = ({ products }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortOrder, setSortOrder] = useState(""); // "low" | "high"
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 6;

  // All categories for dropdown
  const categories = [...new Set(products.map((p) => p.category))];

  // === Filtering ===
  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((product) =>
      categoryFilter ? product.category === categoryFilter : true
    )
    .filter((product) =>
      priceRange.min !== "" ? product.price >= parseFloat(priceRange.min) : true
    )
    .filter((product) =>
      priceRange.max !== "" ? product.price <= parseFloat(priceRange.max) : true
    );

  // === Sorting ===
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "low") return a.price - b.price;
    if (sortOrder === "high") return b.price - a.price;
    return 0;
  });

  // === Pagination ===
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + productsPerPage);

  const clearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("");
    setPriceRange({ min: "", max: "" });
    setSortOrder("");
    setCurrentPage(1);
  };

  return (
    <div className="p-4">
      {/* Filters Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Search product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-full sm:w-1/3"
        />

        <select
          className="border p-2 rounded w-full sm:w-1/4"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <div className="flex gap-2 w-full sm:w-auto">
          <input
            type="number"
            placeholder="Min Price"
            className="border p-2 rounded w-1/2"
            value={priceRange.min}
            onChange={(e) =>
              setPriceRange({ ...priceRange, min: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Max Price"
            className="border p-2 rounded w-1/2"
            value={priceRange.max}
            onChange={(e) =>
              setPriceRange({ ...priceRange, max: e.target.value })
            }
          />
        </div>

        <select
          className="border p-2 rounded w-full sm:w-1/4"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

        <button
          onClick={clearFilters}
          className="bg-red-500 text-white p-2 rounded w-full sm:w-auto"
        >
          Clear Filters
        </button>
      </div>

      {/* Product Grid */}
      {paginatedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No products match your filters.</p>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded ${
                currentPage === i + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
