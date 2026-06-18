import React, { useContext, useState, useEffect, useRef } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);

  // Handle touch start
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  // Handle touch move
  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  // Handle touch end
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    }
    if (isRightSwipe) {
      goToPrev();
    }

    // Reset values
    setTouchStart(0);
    setTouchEnd(0);
  };

  // Auto-advance slider
  useEffect(() => {
    if (image.length > 1) {
      intervalRef.current = setInterval(() => {
        goToNext();
      }, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [currentIndex, image.length]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === image.length - 1 ? 0 : prev + 1));
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? image.length - 1 : prev - 1));
  };

  return (
    <div className="relative group">
      <Link
        to={`/product/${id}`}
        className="relative block overflow-hidden"
        onClick={() => window.scrollTo(0, 0)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={sliderRef}
          className="relative h-80 transition-transform duration-500 ease-out"
        >
          {image.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-transform duration-500 ${
                index === currentIndex
                  ? "translate-x-0"
                  : index < currentIndex
                    ? "-translate-x-full"
                    : "translate-x-full"
              }`}
            >
              <img
                className="w-full h-full object-cover"
                src={img}
                alt={`Product view ${index + 1}`}
              />
            </div>
          ))}
        </div>

        {/* Progress Indicator */}
        {image.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {image.map((_, index) => (
              <button
                key={index}
                className={`h-1 w-6 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-black" : "bg-gray-300"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentIndex(index);
                }}
              />
            ))}
          </div>
        )}
      </Link>

      {/* Button always visible on mobile, hover on desktop */}
      <Link to={`/product/${id}`}>
        <button
          className="w-full bg-black text-white py-4  text-xl
      block sm:absolute sm:bottom-0 sm:left-0 sm:right-0
      sm:opacity-0 sm:group-hover:opacity-100 
      transition-opacity duration-300"
        >
          Quick View 
        </button>
      </Link>
    </div>
  );
};

export default ProductItem;
