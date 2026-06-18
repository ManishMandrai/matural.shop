import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link, useNavigate } from "react-router-dom";

const NewHero = () => {
  const { products } = useContext(ShopContext);
  const [smallProducts, setSmallProducts] = useState([]);
  const [bigProducts, setBigProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    if (products.length > 0) {
      setSmallProducts(products.slice(2, 6));
      setBigProducts(products.slice(3, 5));

      // small delay = smoother premium feel
      setTimeout(() => setLoading(false), 400);
    }
  }, [products]);

  // ===== Skeleton Component =====
  const Skeleton = ({ className }) => (
    <div
      className={`animate-pulse bg-gray-200 rounded ${className}`}
    />
  );

  return (
    <section className="px-4 pt-24 md:px-16 md:pt-16">

      {/* ================= MOBILE ROUND ================= */}
      <div className="flex  justify-between">
        {(loading ? Array(4).fill(null) : smallProducts).map((item, i) => (
          <div key={i} className="flex flex-col items-center w-[22%]">
            {loading ? (
              <Skeleton className="w-20 h-20 rounded-full" />
            ) : (
              <div
                onClick={() => navigate(`/product/${item._id}`)}
                className="w-20 h-20 rounded-full overflow-hidden shadow-sm border cursor-pointer"
              >
                <img
                  src={item.image[0]}
                  alt={item.name}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ================= BIG PRODUCTS ================= */}
      <div className="grid grid-cols-2 my-4 max-w-6xl mx-auto">
        {(loading ? Array(2).fill(null) : bigProducts).map((item, i) => (
          <div key={i} className="text-center">
            {loading ? (
              <Skeleton className="aspect-square w-full" />
            ) : (
              <div
                onClick={() => navigate(`/product/${item._id}`)}
                className="aspect-square rounded overflow-hidden cursor-pointer"
              >
                <img
                  src={item.image[0]}
                  alt={item.name}
                  className="w-full h-full object-contain transition-opacity duration-500"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ================= BUTTON ================= */}
      <div className="flex justify-center w-full my-4">
        {loading ? (
          <Skeleton className="w-32 h-10 rounded-full" />
        ) : (
          <Link
            to="/collection"
            className="bg-[#E8B241] hover:opacity-90 text-white px-8 py-3 rounded-full text-sm font-medium transition"
          >
            Shop now
          </Link>
        )}
      </div>
    </section>
  );
};

export default NewHero;