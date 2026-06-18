import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useLocation, useNavigate } from "react-router-dom";
import Title from "../components/Title";
import NewsletterBox from "../components/NewsletterBox";

const Collection = () => {
  const { products, search, showSearch, currency, addToCart } =
    useContext(ShopContext);

  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  const navigate = useNavigate();
  const location = useLocation();

  // ===== Category Toggle =====
  const toggleCategory = (e) => {
    const value = e.target.value;

    if (category.includes(value)) {
      setCategory((prev) => prev.filter((item) => item !== value));
    } else {
      setCategory((prev) => [...prev, value]);
    }
  };

  // ===== URL Category Support =====
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const categoryParam = queryParams.get("category");

    if (categoryParam) {
      setCategory([categoryParam]);
    }
  }, [location.search]);

  // ===== FILTER + SORT LOGIC (Clean) =====
  useEffect(() => {
    let productsCopy = [...products];

    // 🔍 Search
    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // 🏷 Category
    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category)
      );
    }

    // 🔽 Sort
    if (sortType === "low-high") {
      productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      productsCopy.sort((a, b) => b.price - a.price);
    }

    setFilterProducts(productsCopy);

  }, [products, category, search, showSearch, sortType]);

  return (
    <div className="pt-10 mt-8 sm:mt-20 px-4">

      {/* ===== TOP BAR ===== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">

        <div className="text-3xl">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />
          <p className="text-gray-600 text-sm md:text-base mt-2">
            Explore a curated collection of categories to match your vibe
          </p>
        </div>

        {/* Filters + Sort */}
        <div className="flex gap-3 w-full sm:w-auto">

          {/* Category */}
          <div className="relative group w-1/2 sm:w-40">
            <button className="w-full bg-white border border-gray-200 px-4 py-2 text-sm rounded-lg shadow-sm">
              Categories
            </button>

            <div className="absolute left-0 mt-2 w-full bg-white border border-gray-200 shadow-lg rounded-lg hidden group-hover:block z-10">
              <div className="flex flex-col p-2 text-sm text-gray-700">
                {["Him", "Her", "For All"].map((item) => (
                  <label key={item} className="flex items-center gap-2 p-2 cursor-pointer">
                    <input
                      type="checkbox"
                      value={item}
                      onChange={toggleCategory}
                      checked={category.includes(item)}
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Sort */}
          <div className="relative group w-1/2 sm:w-40">
            <button className="w-full bg-white border border-gray-200 px-4 py-2 text-sm rounded-lg shadow-sm">
              Sort By
            </button>

            <div className="absolute left-0 mt-2 w-full bg-white border border-gray-200 shadow-lg rounded-lg hidden group-hover:block z-10">
              <div className="flex flex-col p-2 text-sm text-gray-700">
                <label className="p-2 cursor-pointer">
                  <input
                    type="radio"
                    name="sort"
                    value="relavent"
                    checked={sortType === "relavent"}
                    onChange={(e) => setSortType(e.target.value)}
                  />{" "}
                  Popularity
                </label>

                <label className="p-2 cursor-pointer">
                  <input
                    type="radio"
                    name="sort"
                    value="low-high"
                    checked={sortType === "low-high"}
                    onChange={(e) => setSortType(e.target.value)}
                  />{" "}
                  Low to High
                </label>

                <label className="p-2 cursor-pointer">
                  <input
                    type="radio"
                    name="sort"
                    value="high-low"
                    checked={sortType === "high-low"}
                    onChange={(e) => setSortType(e.target.value)}
                  />{" "}
                  High to Low
                </label>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ===== PRODUCT GRID ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">

        {filterProducts.map((item) => (
          <div key={item._id} className="group">

            <div
              onClick={() => navigate(`/product/${item._id}`)}
              className="aspect-square rounded-xl overflow-hidden bg-gray-100 cursor-pointer relative"
            >
              <img
                src={item.image[0]}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              {/* Cart */}
             
            </div>

            <div className="mt-4 text-center px-2">
              {/* <p className="text-sm font-medium truncate">
                {item.name}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                {currency}{item.price}
              </p> */}

              <button
                onClick={() => navigate(`/product/${item._id}`)}
                className=" bg-[#E8B241] hover:opacity-90 text-white text-sm px-6 py-2 rounded-full transition"
              >
                Shop now
              </button>
            </div>

          </div>
        ))}

      </div>
        <NewsletterBox />

    </div>
  );
};

export default Collection;
