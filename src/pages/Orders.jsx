import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";
import { toast } from "react-toastify";
import ReviewModal from "../components/ReviewModal"; // ✅

const Orders = () => {
  const { backendUrl, token, currency, user } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);
  const [reviewingItem, setReviewingItem] = useState(null);

  const loadOrderData = async () => {
    try {
      if (!token) return;

      const response = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        const allOrdersItem = response.data.orders.flatMap((order) =>
          order.items.map((item) => ({
            ...item,
            status: order.status,
            payment: order.payment,
            paymentMethod: order.paymentMethod,
            date: order.date,
            orderId: order._id,
          }))
        );
        setOrderData(allOrdersItem.reverse());
      }
    } catch (error) {
      console.error("Error loading orders:", error);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="mt-16 pt-16">
      <div className="text-2xl">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div>
        {orderData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-6">
            <p className="text-xl text-gray-600">
              You don't have any purchases yet.
            </p>
            <a
              href="/collection"
              className="px-6 py-3 bg-black text-white rounded hover:bg-black transition"
            >
              Shop Now
            </a>
          </div>
        ) : (
          orderData.map((item, index) => (
            <div
              key={index}
              className="p-4 border text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
            >
              <div className="flex items-start p-2 gap-6 text-sm">
                <img className="w-20 sm:w-28" src={item.image[0]} alt={item.name} />
                <div>
                  <p className="sm:text-base font-medium">{item.name}</p>
                  <div className="flex items-center gap-3 mt-1 text-base text-gray-700">
                    <p>
                      {currency}
                      {item.price}
                    </p>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                  <p className="mt-1">
                    Date:{" "}
                    <span className="text-gray-400">
                      {new Date(item.date).toDateString()}
                    </span>
                  </p>
                  <p className="mt-1">
                    Payment:{" "}
                    <span className="text-gray-400">{item.paymentMethod}</span>
                  </p>
                </div>
              </div>

              <div className="md:w-1/2 flex justify-between">
                <div className="flex items-center gap-2">
                  <p
                    className={`min-w-2 h-2 rounded-full ${
                      item.status === "Cancelled"
                        ? "bg-red-500"
                        : item.status === "Delivered"
                        ? "bg-green-500"
                        : "bg-yellow-500"
                    }`}
                  ></p>
                  <p className="text-sm md:text-base">{item.status}</p>
                </div>
                <div className="flex flex-col gap-2 text-right">
                  <button className="border px-4 py-2 text-sm font-medium rounded-sm hover:bg-gray-50">
                    Track Order
                  </button>
                  <p className="text-sm">Return eligible after delivery</p>
                  {item.status === "Delivered" && (
                    <button
                      onClick={() => setReviewingItem(item)}
                      className="text-blue-600 text-sm underline mt-2"
                    >
                      Write a Review
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 🔽 Review Modal Overlay */}
      {reviewingItem && (
        <ReviewModal
          orderId={reviewingItem.orderId}
          productName={reviewingItem.name}
          user={user}
          onClose={() => setReviewingItem(null)}
        />
      )}
    </div>
  );
};

export default Orders;
