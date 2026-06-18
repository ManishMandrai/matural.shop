import React from 'react';

const OfferBanner = () => {
  return (
    <div className="bg-black text-white flex flex-col md:flex-row items-center justify-between px-6 py-10 md:py-16">
      {/* Left Side Text Content */}
      <div className="md:w-2/3 text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Matural Exclusive Sale is Live!
        </h2>
        <p className="text-lg md:text-xl font-semibold italic mb-4">
          "Get 15% OFF Your First Order – Plus 25% OFF All Couple Bracelets This Week Only!"
        </p>
        <p className="text-md md:text-lg italic">
          "Join our bracelet-loving fam and unlock instant style + savings. <br />
          Trendy. Affordable. Unforgettable."
        </p>
      </div>

      {/* Right Side Discount Text */}
      <div className="md:w-1/3 flex justify-center md:justify-end mt-8 md:mt-0">
        <div className="text-right">
          <div className="text-[100px] font-bold leading-none">15%</div>
          <div className="text-[70px] font-bold leading-none">OFF</div>
        </div>
      </div>
    </div>
  );
};

export default OfferBanner;
