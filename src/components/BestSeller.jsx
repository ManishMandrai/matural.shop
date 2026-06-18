import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import Title from "./Title";

const BestSeller = () => {
  const { products, currency, addToCart } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestseller);
    setBestSeller(bestProduct.slice(0, 6));
  }, [products]);

  return (
    <section className="py-4">

      {/* ===== Heading ===== */}
      <div className="text-center mb-6">
        <Title text1={"BEST"} text2={"SELLERS"} />
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Our most-loved products, carefully curated for quality,
          comfort, and everyday ease.
        </p>
      </div>

      {/* ===== Grid ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">

        {bestSeller.map((item) => (
          <div key={item._id} className="group">

            {/* Image Wrapper */}
            <div
              onClick={() => navigate(`/product/${item._id}`)}
              className="aspect-square rounded-2xl overflow-hidden bg-gray-100 cursor-pointer relative"
            >
              <img
                src={item.image[0]}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              {/* Cart Icon */}
             
            </div>

            {/* Product Info */}
            <div className=" text-center px-2">
           
              <button
                onClick={() => navigate(`/product/${item._id}`)}
                className="mt-3 bg-[#E8B241] hover:opacity-90 text-white text-sm px-6 py-2 rounded-full transition"
              >
                Shop now
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default BestSeller;
