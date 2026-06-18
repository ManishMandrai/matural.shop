import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import Title from "./Title";

const FeaturedSix = () => {
  const { products, currency, addToCart } = useContext(ShopContext);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (products.length > 0) {
      setFeaturedProducts(products.slice(1, 7));
    }
  }, [products]);

  return (
    <section className="py-4  lg:px-8">
      {/* ===== Heading ===== */}
      <div className="text-center mb-6">
        <Title text1={"FEATURED"} text2={"PRODUCTS"} />
        <p className="text-gray-600  text-sm md:text-base">
          Handpicked pieces just for you
        </p>
      </div>

      {/* ===== Grid ===== */}
      {/* ===== Grid ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {featuredProducts.map((item) => (
          <div key={item._id} className="group">
            {/* Image Wrapper */}
            <div
              onClick={() => navigate(`/product/${item._id}`)}
              className="aspect-square rounded overflow-hidden bg-gray-100 cursor-pointer relative"
            >
              <img
                src={item.image[0]}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              {/* Cart Icon */}
            
            </div>

            {/* Product Info */}
            <div className="mt-4 text-center px-2">
              {/* <p className="text-sm font-medium truncate">{item.name}</p> */}

              <p className="text-sm text-gray-600 mt-1">
                {/* {currency} */}
                {/* {item.price} */}
              </p>

              {/* Shop Now Button */}
              <button
                onClick={() => navigate(`/product/${item._id}`)}
                className=" bg-[#E8B241] hover:opacity-90 text-white text-sm px-8 py-3 rounded-full transition"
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

export default FeaturedSix;
