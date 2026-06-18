import React, { useState } from "react";
import { toast } from "react-toastify";
import { FaStar } from "react-icons/fa";
import { db, storage } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";
import { IoCameraOutline } from "react-icons/io5";

const ReviewModal = ({ orderId, productName, onClose, user }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      let photoURL = "";

      if (image) {
        const imageRef = ref(
          storage,
          `review_photos/${Date.now()}_${image.name}`
        );
        await uploadBytes(imageRef, image);
        photoURL = await getDownloadURL(imageRef);
      }

      await addDoc(collection(db, "product_reviews"), {
        orderId,
        productName,
        userId: user?.uid || "anonymous",
        userName: user?.name || "Guest",
        reviewText,
        rating,
        photoURL,
        createdAt: serverTimestamp(),
      });

      toast.success("Review submitted!");
      onClose(); // closes modal
    } catch (err) {
      console.error(err);
      setError("Failed to submit review");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md">
        <h2 className="text-xl font-semibold mb-4">Review: {productName}</h2>

        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Write your review"
          className="w-full p-2 border rounded mb-4"
        />

        <div className="flex items-center mb-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <FaStar
              key={i}
              className={`text-2xl cursor-pointer ${
                (hoverRating || rating) >= i
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
              onMouseEnter={() => setHoverRating(i)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(i)}
            />
          ))}
        </div>

        <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 mb-4">
          <IoCameraOutline className="text-xl" />
          <span>Add Photo</span>
          <input
            type="file"
            className="hidden"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
