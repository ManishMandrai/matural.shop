import React, { useContext, useEffect, useState } from "react";
import CartTotal from "../components/CartTotal";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");

  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
    setLastOrderItems,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    building: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
  });

  const onChangeHandler = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // ===== Detect custom products =====
  const hasCustomProduct = Object.keys(cartItems).some((id) => {
    const p = products.find((item) => item._id === id);
    return p?.isCustomizable;
  });

  useEffect(() => {
    if (hasCustomProduct) setMethod("razorpay");
  }, [hasCustomProduct]);

  // ===== Razorpay =====
  const initPay = (order, orderItems) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      order_id: order.id,

      handler: async (response) => {
        try {
          const verifyData = {
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
          };

          const { data } = await axios.post(
            backendUrl + "/api/order/verifyRazorpay",
            verifyData,
            { headers: { token } }
          );

          if (data.success) {
            setLastOrderItems(orderItems);
            navigate("/thankyou");
            setTimeout(() => setCartItems({}), 300);
          } else {
            toast.error("Payment verification failed");
          }
        } catch (err) {
          toast.error(err.message);
        }
      },

      prefill: {
        name: formData.name,
        contact: formData.phone,
      },
    };

    new window.Razorpay(options).open();
  };

  // ===== Submit =====
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    let orderItems = [];

    for (const items in cartItems) {
      for (const size in cartItems[items]) {
        if (cartItems[items][size] > 0) {
          const itemInfo = structuredClone(
            products.find((p) => p._id === items)
          );
          itemInfo.size = size;
          itemInfo.quantity = cartItems[items][size];
          orderItems.push(itemInfo);
        }
      }
    }

    const orderData = {
      address: formData,
      items: orderItems,
      amount: getCartAmount() + delivery_fee,
    };

    try {
      if (method === "cod") {
        const res = await axios.post(
          backendUrl + "/api/order/place",
          orderData,
          { headers: { token } }
        );

        if (res.data.success) {
          setLastOrderItems(orderItems);
          setCartItems({});
          navigate("/thankyou");
        }
      }

      if (method === "razorpay") {
        const res = await axios.post(
          backendUrl + "/api/order/razorpay",
          orderData,
          { headers: { token } }
        );

        if (res.data.success) {
          initPay(res.data.order, orderItems);
        }
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="mt-20 flex flex-col lg:flex-row gap-8 pb-20 px-4"
    >
      {/* ADDRESS */}
      <div className="w-full lg:max-w-[500px] bg-white border rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Delivery Address</h2>

        <div className="flex gap-3">
          <input
            required
            name="name"
            value={formData.name}
            onChange={onChangeHandler}
            placeholder="Full Name"
            className="border rounded-lg p-2 w-full"
          />
          <input
            required
            name="phone"
            value={formData.phone}
            onChange={onChangeHandler}
            placeholder="Phone Number"
            className="border rounded-lg p-2 w-full"
          />
        </div>

        <input
          required
          name="building"
          value={formData.building}
          onChange={onChangeHandler}
          placeholder="House No / Building"
          className="border rounded-lg p-2 w-full mt-3"
        />

        <input
          required
          name="street"
          value={formData.street}
          onChange={onChangeHandler}
          placeholder="Street / Area"
          className="border rounded-lg p-2 w-full mt-3"
        />

        <div className="flex gap-3 mt-3">
          <input
            required
            name="city"
            value={formData.city}
            onChange={onChangeHandler}
            placeholder="City"
            className="border rounded-lg p-2 w-full"
          />
          <input
            required
            name="state"
            value={formData.state}
            onChange={onChangeHandler}
            placeholder="State"
            className="border rounded-lg p-2 w-full"
          />
        </div>

        <input
          required
          name="zipcode"
          value={formData.zipcode}
          onChange={onChangeHandler}
          placeholder="Pincode"
          className="border rounded-lg p-2 w-full mt-3"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1">
        <CartTotal />

        <div className="mt-6 border rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Payment Method</h3>

          {hasCustomProduct && (
            <p className="text-sm text-red-600 mb-3">
              Customized products require online payment.
            </p>
          )}

          <div className="flex flex-col gap-3">
            <div
              onClick={() => setMethod("razorpay")}
              className="border rounded-lg p-3 cursor-pointer flex items-center gap-3"
            >
              <div
                className={`w-3 h-3 rounded-full border ${
                  method === "razorpay" ? "bg-green-600" : ""
                }`}
              />
              Pay Online
            </div>

            {!hasCustomProduct && (
              <div
                onClick={() => setMethod("cod")}
                className="border rounded-lg p-3 cursor-pointer flex items-center gap-3"
              >
                <div
                  className={`w-3 h-3 rounded-full border ${
                    method === "cod" ? "bg-green-600" : ""
                  }`}
                />
                Cash on Delivery
              </div>
            )}
          </div>

          <button className="mt-6 w-full bg-black text-white py-3 rounded-lg">
            PLACE ORDER
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;