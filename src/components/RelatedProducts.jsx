import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import Title from "./Title";

const RelatedProducts = ({ category, subCategory }) => {
  const { products, currency, addToCart } = useContext(ShopContext);
  const [related, setRelated] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = [...products];

      productsCopy = productsCopy.filter(
        (item) =>
          item.category === category &&
          item.subCategory === subCategory
      );

      setRelated(productsCopy.slice(0, 6));
    }
  }, [products, category, subCategory]);

  return (
    <section className="my-24">

      {/* ===== Heading ===== */}
      <div className="text-center text-3xl mb-12">
        <Title text1={"RELATED"} text2={"PRODUCTS"} />
      </div>

      {/* ===== Grid ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">

        {related.map((item) => (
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
            <div className="mt-4 text-center px-2">
             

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

    </section>
  );
};

export default RelatedProducts;
