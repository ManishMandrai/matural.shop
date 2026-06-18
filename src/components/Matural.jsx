import React, { useState, useEffect } from "react";
import Title from "./Title";
import { assets } from "../assets/assets";

// Icons
import {
  FaLeaf,
  FaGift,
  FaRunning,
  FaSmile,
  FaRecycle,
  FaGlobe,
} from "react-icons/fa";

const Matural = () => {
  // Slider images
  const slides = [
    {
      image: assets.about_img,
      heading: "",
      desc: "",
    },
    {
      image: assets.imagew, // ← import 2nd image like this in assets
      heading: "Personalized Anniversary Calendar Plaque",
      desc:
        "Mark your love story with a handcrafted wooden calendar highlighting your special day. An ideal gift for anniversaries, weddings, and couples.",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sm:px-8 py-4 bg-white">
      {/* Section Title */}
      <div className="text-center py-2 text-3xl">
        <Title text1={"NATURE MEETS"} text2={"STYLE"} />
      </div>

      {/* Content Container */}
      <div className="flex flex-col lg:flex-row items-center justify-center relative">
        {/* Mobile Image Slider */}
        <div className="lg:hidden w-full relative">
          <img
            src={slides[current].image}
            alt="Nature meets style"
            className="w-full h-full mx-auto object-cover "
          />

          {slides[current].heading && (
            <div className="absolute top-6 left-4 right-4  text-black p-3 ">
              <h3 className="font-semibold text-lg mb-1">
                {slides[current].heading}
              </h3>
              <p className="text-xs">{slides[current].desc}</p>
            </div>
          )}
        </div>

        {/* Left Line */}
        <div className="hidden lg:block w-px  absolute left-0 top-0 h-full"></div>

        {/* Text Columns Container */}
        <div className="w-full grid grid-cols-2 lg:contents">
          {/* Left Text Column */}
          <div className="lg:w-1/3 p-4 space-y-8 sm:space-y-28 text-center">
            <div>
              <FaLeaf className="mx-auto text-green-600 text-2xl mb-2" />
              <h3 className="font-semibold text-gray-800 text-lg mb-2">
                Subtle Style
              </h3>
              <p className="hidden sm:block text-gray-600">
                Our nature-inspired designs bring peace and balance to your style.
              </p>
            </div>

            <div>
              <FaGift className="mx-auto text-pink-500 text-2xl mb-2" />
              <h3 className="font-semibold text-gray-800 text-lg mb-2">
                Gifting Ready
              </h3>
              <p className="hidden sm:block text-gray-600">
                Each piece is carefully crafted to reflect the beauty of the outdoors.
              </p>
            </div>

            <div>
              <FaRunning className="mx-auto text-yellow-600 text-2xl mb-2" />
              <h3 className="font-semibold text-gray-800 text-lg mb-2">
                Moving Moments
              </h3>
              <p className="hidden sm:block text-gray-600">
                Minimal yet bold – a perfect blend of earthy tones and elegance.
              </p>
            </div>
          </div>

          {/* Desktop Image Slider */}
          <div className="hidden lg:flex lg:w-[50%] justify-center my-10 lg:my-0 relative">
            <img
              src={slides[current].image}
              alt="Nature meets style"
              className="w-full max-w-md "
            />

            {slides[current].heading && (
              <div className="absolute bottom-4 left-4 right-4 bg-black/60 text-white p-4 ">
                <h3 className="font-semibold text-lg mb-1">
                  {slides[current].heading}
                </h3>
                <p className="text-sm">{slides[current].desc}</p>
              </div>
            )}
          </div>

          {/* Right Text Column */}
          <div className="lg:w-1/3 p-4 space-y-8 sm:space-y-28 text-center">
            <div>
              <FaSmile className="mx-auto text-blue-500 text-2xl mb-2" />
              <h3 className="font-semibold text-gray-800 text-lg mb-2">
                Calm Mind
              </h3>
              <p className="hidden sm:block text-gray-600">
                Ethically sourced, naturally beautiful. Style that speaks your values.
              </p>
            </div>

            <div>
              <FaRecycle className="mx-auto text-teal-600 text-2xl mb-2" />
              <h3 className="font-semibold text-gray-800 text-lg mb-2">
                Eco Trend
              </h3>
              <p className="hidden sm:block text-gray-600">
                Designed for comfort and durability – wear your nature daily.
              </p>
            </div>

            <div>
              <FaGlobe className="mx-auto text-lime-700 text-2xl mb-2" />
              <h3 className="font-semibold text-gray-800 text-lg mb-2">
                Green Fashion
              </h3>
              <p className="hidden sm:block text-gray-600">
                Join our movement towards sustainable fashion with every bracelet.
              </p>
            </div>
          </div>
        </div>

        {/* Right Line */}
        <div className="hidden lg:block w-px bg-gray-300 absolute right-0 top-0 h-full"></div>
      </div>
    </div>
  );
};

export default Matural;