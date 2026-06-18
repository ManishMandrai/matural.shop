import React from "react";
import Title from "./Title";
import { assets } from "../assets/assets";
import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Category = () => {
  const navigate = useNavigate();

  const handleClick = (category) => {
    navigate(`/collection?category=${category}`);
  };

  return (
    <div className="px-4 sm:px-8 py-12">
      <div className="text-center py-4 text-3xl">
        <Title text1={"SHOP BY "} text2={"CATEGORY"} />
        <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base">
        Tailored picks for Him and Her. Dive in and find your next favorite.
        </p>
      </div>

      {/* Desktop Layout */}
      <div className="hidden sm:flex mt-4 max-w-6xl mx-auto">
        {/* HIM */}
        <div
          onClick={() => handleClick("Men")}
          className="relative flex-1 group cursor-pointer"
        >
          <div className="relative overflow-hidden rounded-l-2xl">
            <img
              src={assets.anurag1}
              alt="Men's style"
              className="w-full h-[550px] object-cover transform group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <button
            className="absolute bottom-6 right-6 text-white px-6 py-3 rounded-full text-lg font-medium hover:scale-110 transition-all pointer-events-none"
          >
            HIM
          </button>
          <FiArrowRight className="absolute bottom-6 left-6 text-white text-3xl pointer-events-none" />
        </div>

        {/* HER */}
        <div
          onClick={() => handleClick("Women")}
          className="relative flex-1 group cursor-pointer"
        >
          <div className="relative overflow-hidden rounded-r-2xl">
            <img
              src={assets.prgya1}
              alt="Women's style"
              className="w-full h-[550px] object-cover transform group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
          </div>
          <button
            className="absolute top-6 right-6 px-6 py-3 text-white rounded-full text-lg font-medium hover:scale-110 transition-all pointer-events-none"
          >
            HER
          </button>
          <FiArrowRight className="absolute top-6 left-6 text-white text-3xl pointer-events-none" />
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="sm:hidden mt-8 overflow-hidden">
        <div className="flex h-[450px] gap-0">
          {/* HIM */}
          <div
            className="relative flex-1 cursor-pointer"
            onClick={() => handleClick("Men")}
          >
            <img
              src={assets.anurag}
              alt="Men's style"
              className="w-full h-full object-cover rounded-l-2xl"
            />
            <button
              className="absolute bottom-4 right-4 text-white 
              border-r-2 border-white pr-2 pb-1 text-sm font-medium pointer-events-none"
            >
              HIM
            </button>
          </div>

          {/* HER */}
          <div
            className="relative flex-1 cursor-pointer"
            onClick={() => handleClick("Women")}
          >
            <img
              src={assets.prgya}
              alt="Women's style"
              className="w-full h-full object-cover rounded-r-2xl"
            />
            <button
              className="absolute top-4 left-4 text-white 
              border-l-2 border-white pl-2 pt-1 text-sm font-medium pointer-events-none"
            >
              HER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
