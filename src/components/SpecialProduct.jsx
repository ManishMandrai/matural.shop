import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

const SpecialProduct = () => {
  const { products, currency, addToCart, navigate, token } =
    useContext(ShopContext);

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (products.length > 0) {
      setProduct(products[3]); // change index if needed
    }
  }, [products]);

  if (!product) return null;

  return (
    <section className="  py-8">
      {/* Heading */}
      <div className="text-center py-4">
        <h2 className="text-3xl md:text-4xl font-medium">
          A Trio Made to Shine
        </h2>
      </div>

      {/* Layout */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        {/* LEFT - IMAGE */}
        <div className="flex-1">
          <div className="rounded-xl overflow-hidden">
            <img
              src={product.image[0]}
              alt={product.name}
              className="w-full max-h-[500px] object-contain"
            />
          </div>
        </div>

        {/* RIGHT - INFO */}
        <div className="flex-1 space-y-4">
          {/* Product Name */}
          <h3 className="text-2xl md:text-3xl font-medium leading-snug">
            {product.name}
          </h3>

          {/* Price */}
          {/* Price (same as product page) */}
          {product && (
            <div className="mt-4 flex items-center gap-3">
              {product.mrp && (
                <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded-md">
                  {Math.round(
                    ((product.mrp - product.price) / product.mrp) * 100,
                  )}
                  % OFF
                </span>
              )}

              <div className="flex items-end gap-3">
                {product.mrp && (
                  <p className="text-base text-gray-400 line-through">
                    {currency}
                    {product.mrp}
                  </p>
                )}

                <p className="text-3xl font-semibold text-black">
                  {currency}
                  {product.price}
                </p>
              </div>
            </div>
          )}

          {/* Quantity */}
          {/* <div className="flex items-center gap-6 border w-fit px-6 py-3 rounded-lg">
            <button
              onClick={() =>
                setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
              }
              className="text-xl"
            >
              −
            </button>
            <span className="text-lg">{quantity}</span>
            <button
              onClick={() => setQuantity((prev) => prev + 1)}
              className="text-xl"
            >
              +
            </button>
          </div> */}

          {/* Buttons (same as product page style) */}
          <div className="flex flex-col gap-4 pt-4">
            <button
              onClick={() => addToCart(product._id, quantity)}
              className="bg-black text-white py-4 rounded-lg text-lg active:bg-gray-700"
            >
              Add to Cart
            </button>

            <button
              onClick={() => {
                addToCart(product._id, quantity);
                if (token) {
                  navigate("/place-order");
                } else {
                  navigate("/login?redirect=/place-order");
                }
              }}
              className="bg-black text-white py-4 rounded-lg text-lg active:bg-gray-700"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialProduct;
