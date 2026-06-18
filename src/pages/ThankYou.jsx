import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { ShopContext } from "../context/ShopContext";

const ThankYou = () => {
  const navigate = useNavigate();
  const { lastOrderItems } = useContext(ShopContext);

  const hasCustomProduct =
    lastOrderItems?.some((item) => item.isCustomizable);

  const phone = "917649816860";

  const message = encodeURIComponent(
    `Hi Matural Team 👋
I placed a customized order.

${lastOrderItems?.map((i) => "- " + i.name).join("\n")}`
  );

  const whatsappLink = `https://wa.me/${phone}?text=${message}`;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full border rounded-2xl p-6 text-center shadow-sm bg-white">

        <CheckCircle size={60} className="mx-auto text-green-500 mb-4" />

        <h1 className="text-2xl font-bold mb-2">Order Confirmed 🎉</h1>

        <p className="text-gray-600 mb-5 text-sm">
          Thank you for shopping with Matural. Your order has been placed successfully.
        </p>

        {hasCustomProduct && (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-green-600 text-white py-3 rounded-lg mb-5"
          >
            Send Customization Details on WhatsApp
          </a>
        )}

        <button
          onClick={() => navigate("/orders")}
          className="w-full bg-black text-white py-3 rounded-lg"
        >
          My Orders
        </button>
      </div>
    </div>
  );
};

export default ThankYou;