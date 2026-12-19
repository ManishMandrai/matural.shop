import React, { useState, useEffect } from "react";
import Hero from "../components/Hero";
// import LatestCollection from "../components/LatestCollection";
import BestSeller from "../components/BestSeller";
import OurPolicy from "../components/OurPolicy";
import NewsletterBox from "../components/NewsletterBox";
// import Category from "../components/Category";
import Matural from "../components/matural";
// import EarlyBird from "../components/EarlyBird";
// import OfferPopup from "../components/OfferPopup";
import Review from "../components/Review";
import NewHero from "../components/NewHero";
import FeaturedSix from "../components/FeaturedSix";
import SpecialProduct from "../components/SpecialProduct";

const Home = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {/* {showPopup && <OfferPopup onClose={() => setShowPopup(false)} />} */}
      <div className="-mx-4 sm:-mx-[5vw] md:-mx-[7vw] lg:-mx-[9vw]">
        <NewHero />
        <Hero />
      </div>

      <div className="pt-4">
        {/* <EarlyBird /> */}
        <FeaturedSix />
        {/* <Category /> */}
        <div className="-mx-4 sm:-mx-[5vw] md:-mx-[7vw] lg:-mx-[9vw]">
          <Matural />
        </div>
        <BestSeller />
        <div className="-mx-4 sm:-mx-[5vw] md:-mx-[7vw] lg:-mx-[9vw]">
          <Review />
        </div>
        <SpecialProduct/>
        <OurPolicy />
        <NewsletterBox />
      </div>
    </div>
  );
};

export default Home;
