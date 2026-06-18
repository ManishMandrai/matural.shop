import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import { FaTrash } from "react-icons/fa";

const QuantitySelector = ({ quantity, setQuantity }) => {
  const handleMinus = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handlePlus = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="flex items-center text-white  bg-black  max-w-24">
      <button
        onClick={handleMinus}
        className="px-3 py-1  bg-black transition-colors disabled:text-gray-300"
        disabled={quantity === 1}
      >
        -
      </button>
      <div className="px-3 py-1 border-x">{quantity}</div>
      <button
        onClick={handlePlus}
        className="px-3 py-1   bg-black transition-colors"
      >
        +
      </button>
    </div>
  );
};

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate, token } =
    useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item],
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);

  return (
    <div className="lg:mt-20 mt-12 h-screen pt-14">
      <div className="text-2xl mb-8">
        <Title text1={"YOUR"} text2={"CART"} />
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Cart Items Section */}
        <div className="flex-1">
          <div className="space-y-6">
            {cartData.length === 0 ? (
              <div className="text-center py-24 flex flex-col items-center justify-center space-y-6">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
                  alt="Empty cart"
                  className="w-24 sm:w-32"
                />
                <h2 className="text-xl sm:text-2xl text-gray-600">
                  Your cart is empty
                </h2>
                <p className="text-sm text-gray-500">
                  Looks like you haven't added anything to your cart yet.
                </p>
                <a
                  href="/collection"
                  className="mt-4 px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition"
                >
                  Shop Now
                </a>
              </div>
            ) : (
              cartData.map((item, index) => {
                const productData = products.find(
                  (product) => product._id === item._id
                );
                return (
                  <div
                    key={index}
                    className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_1fr_0.5fr] items-center gap-4"
                  >
                    <div className="flex items-start gap-6">
                      <img
                        className="w-16 sm:w-28"
                        src={productData.image[0]}
                        alt={productData.name}
                      />
                      <div>
                        <p className="text-xs sm:text-lg font-medium">
                          {productData.name}
                        </p>
                        <div className="flex items-center gap-5 mt-2">
                          <p>
                            {currency}
                            {productData.price}
                          </p>
                        </div>
                      </div>
                    </div>
                    <QuantitySelector
                      quantity={item.quantity}
                      setQuantity={(newQty) =>
                        updateQuantity(item._id, item.size, newQty)
                      }
                    />
                    <FaTrash
                      onClick={() => updateQuantity(item._id, item.size, 0)}
                      className="text-red-500 text-lg mr-4 sm:text-xl cursor-pointer hover:opacity-75 transition-opacity"
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Cart Total Section */}
        <div className="lg:w-[40%] xl:w-[35%]">
          <div className="bg-gray-50 p-6 rounded-lg sticky top-24">
            <CartTotal />
            <button
              onClick={() => {
                if (token) {
                  navigate("/place-order");
                } else {
                  navigate("/login?redirect=/place-order");
                }
              }}
              disabled={cartData.length === 0}
              className={`text-sm w-full mt-6 px-8 py-3 transition-colors ${
                cartData.length === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              PROCEED TO CHECKOUT
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
