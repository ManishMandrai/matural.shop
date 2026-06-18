import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import Title from "./Title";

const EarlyBird = () => {
  const { products } = useContext(ShopContext);
  const navigate = useNavigate();

  const earlyBirdId = "681f42e631e377f303179c9c";
  const bundleProduct = products.find((product) => product._id === earlyBirdId);

  if (!bundleProduct) return null;

  return (
    <div className="my-10">
      {/* Title Section - Same style as LatestCollection */}
      <div className="text-center py-8 text-3xl">
        <Title text1={" EARLY BIRD"} text2={"BUNDLE"} />
        <p className="w-full m-auto text-xs sm:text-sm md:text-base text-gray-800">
          Be the first to grab our latest drop — with an exclusive discount.
        </p>
      </div>

      {/* Image Grid - Matching the grid layout from LatestCollection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {bundleProduct.image.slice(1, 4).map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Bundle item ${index + 1}`}
            className="w-full h-full object-cover"
            onClick={() => navigate(`/product/${bundleProduct._id}`)}
          />
        ))}
      </div>

      {/* Centered Button - Consistent spacing */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => navigate(`/product/${bundleProduct._id}`)}
          className="bg-black text-white w-full max-w-sm  py-3"
        >
          Quick View
        </button>
      </div>
    </div>
  );
};

export default EarlyBird;
