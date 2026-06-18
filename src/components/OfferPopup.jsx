import { Link } from "react-router-dom";

const OfferPopup = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 text-center space-y-4 animate-fadeIn">
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl"
          onClick={onClose}
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-pink-600">
          🎉 Get 15% OFF Your First Order
        </h2>
        <p className="text-gray-700 font-medium">
          Plus{" "}
          <span className="text-pink-500 font-semibold">
            25% OFF All Couple Bracelets
          </span>{" "}
          – This Week Only!
        </p>
        <p className="text-sm text-gray-500">
          Join our bracelet-loving fam and unlock instant style + savings.{" "}
          <br />
          <strong>Trendy. Affordable. Unforgettable.</strong>
        </p>
        <div className="bg-pink-50 p-4 rounded-lg border border-pink-200 text-left text-sm text-pink-800">
          <p>
            <strong>Use code:</strong>{" "}
            <code className="font-mono">MATURAL15</code> for 15% OFF
          </p>
          <p>
            <strong>Use code:</strong>{" "}
            <code className="font-mono">COUPLE25</code> for 25% OFF Couple
            Bracelets
          </p>
          <p className="text-xs text-gray-500 mt-2">
            You’ll also join our email list for exclusive deals!
          </p>
        </div>
        <Link
          to="/collection"
          className="inline-block bg-black transition-all duration-300 text-white px-8 py-3 sm:px-10 sm:py-4 rounded-xl text-sm sm:text-base font-semibold shadow-lg hover:shadow-xl"
        >
          Shop Now →
        </Link>
      </div>
    </div>
  );
};
export default OfferPopup;
