import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Hero = () => {
  const slides = [
    {
      image: assets.hero_img,
      title: "A vibe that feels natural, It’s matural",
      desc: "EXPLORE HOW THE WISDOM OF EXPERIENCE AND THE RICHNESS OF NATURE COME TOGETHER",
      button: "Customize your’s",
      align: "center",
    },
    {
      image: assets.slide2,
      title: "Handcrafted Wooden Photo Puzzle Frame-Fully Customizable",
      desc: `Your photo, transformed into a handcrafted wooden puzzle and framed to perfection.
            An ideal gift for birthdays, anniversaries, weddings & special moments.`,
      button: "Customize your’s",
      align: "left",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const isLeft = slides[current].align === "left";

  return (
    <section className="relative w-full h-[36vh] overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide.image}
            alt="Hero"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-start">
        <div
          className={`w-full px-4 pt-2 ${isLeft ? "text-left" : "text-center"}`}
        >
          <div
            className={`max-w-xs ${
              isLeft ? "text-black" : "text-white mx-auto"
            }`}
          >
            <h1
              className={`font-serif font-semibold leading-tight ${
                isLeft ? "text-[18px]" : "text-2xl"
              }`}
            >
              {slides[current].title}
            </h1>

            <p
              className={`mt-3 text-sm leading-snug whitespace-pre-line ${
                isLeft ? "text-black/90" : "text-white/90"
              }`}
            >
              {slides[current].desc}
            </p>

            <div className={`${isLeft ? "mt-6" : "mt-6"}`}>
              <Link
                to="/collection"
                className="inline-block bg-[#E8B241] text-black px-6 py-2.5 rounded-full text-sm font-medium"
              >
                {slides[current].button}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
