import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";
import Review from "../components/Review";
// import ReviewForm from "../components/ReviewForm";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart, navigate, token } =
    useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState("");

  useEffect(() => {
    const selectedProduct = products.find((item) => item._id === productId);
    if (selectedProduct) {
      setProductData(selectedProduct);
      setImage(selectedProduct.image[0]);
    }
  }, [productId, products]);

  return productData ? (
    <div className="sm:mt-20 mt-10 pt-10 pb-28 md:pb-0 transition-opacity ease-in duration-500 opacity-100">
      {/* --------- Product Main Section --------- */}
      <div className="flex gap-8 sm:gap-12 md:gap-10  flex-col-reverse sm:flex-row">
        {/* -------- Product Info ---------- */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>

          {/* <div className="flex items-center gap-1 mt-2">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={assets.star_icon} alt="star" className="w-3.5" />
            ))}
            <img src={assets.star_dull_icon} alt="star" className="w-3.5" />
            <p className="pl-2">(122)</p>
          </div> */}

          {productData && (
            <div className="mt-6 flex items-center gap-3">
              {productData.mrp && (
                <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded-md">
                  {Math.round(
                    ((productData.mrp - productData.price) / productData.mrp) *
                      100,
                  )}
                  % OFF
                </span>
              )}

              <div className="flex items-end gap-3">
                {productData.mrp && (
                  <p className="text-base text-gray-400 line-through">
                    {currency}
                    {productData.mrp}
                  </p>
                )}

                <p className="text-3xl font-semibold text-black">
                  {currency}
                  {productData.price}
                </p>
              </div>
            </div>
          )}

          {/* ===== NEW BUTTONS BELOW PRICE ===== */}
          <div className="mt-6 flex flex-col gap-4 md:w-4/5">
            <button
              onClick={() => addToCart(productData._id)}
              className="w-full bg-[#E8B241]  hover:opacity-90 text-white py-3 rounded-full transition"
            >
              Add to Cart
            </button>

            <button
              onClick={() => {
                addToCart(productData._id);
                if (token) {
                  setTimeout(() => navigate("/place-order"), 100);
                } else {
                  navigate("/login?redirect=/place-order");
                }
              }}
              className="w-full bg-[#E8B241] hover:opacity-90 text-white py-3 rounded-full transition"
            >
              Buy Now
            </button>
          </div>

          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData.description}
          </p>

          {productData.isCustomizable && (
            <div className="mt-4 p-4 border border-dashed border-gray-400 rounded-lg bg-gray-50 text-sm text-gray-700 md:w-4/5">
              <p className="font-medium mb-1">🛠 Customized Product</p>
              <p>
                This product is made specially for you. After placing the order,
                our team will collect customization details via WhatsApp.
              </p>
            </div>
          )}

          {/* Buttons for medium and large screens only */}

          <hr className="mt-8 sm:w-4/5" />

          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>✔️ Guaranteed 100% authentic & handcrafted product</p>
            <p>💰 Cash on Delivery available across India</p>
            <p>🔄 Easy 7-day return & exchange policy</p>
          </div>
        </div>

        {/* -------- Product Images ---------- */}
        <div className="flex-1 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
          <div className="w-full sm:w-[80%] md:w-full lg:w-[80%]">
            <img className="w-full h-auto" src={image} alt="main" />
          </div>
          <div className="flex sm:flex-col md:flex-row  sm:gap-[10px] lg:flex-col overflow-x-auto sm:overflow-y-scroll md:overflow-x-scroll lg:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] md:w-full lg:w-[18.7%] w-full">
            {productData.image.map((img, index) => (
              <img
                onClick={() => setImage(img)}
                src={img}
                key={index}
                className="w-[20%] sm:w-full md:w-[20%] lg:w-full sm:mb-3 md:mb-0 md:mr-3 lg:mr-0 flex-shrink-0 cursor-pointer"
                alt="thumbnail"
              />
            ))}
          </div>
        </div>
      </div>

      {/* --------- Reviews and Form --------- */}
      <div className="-mx-4 sm:-mx-[5vw] md:-mx-[7vw] lg:-mx-[9vw]">
        <Review productId={productData._id} />
      </div>
      {/* --------- Related Products --------- */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />

      {/* --------- Sticky Bottom Bar (mobile only) --------- */}
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
