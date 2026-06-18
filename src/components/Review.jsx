import React, { useState, useEffect } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import Title from "./Title";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const Review = ({ productId }) => {
const fallbackReviews = [
  {
    _id: "1",
    userName: "Dr. Muskan Bharadwaj",
    rating: 5,
    comment: "The bracelet looks classy and feels premium. Definitely better than I expected for this price.",
    userImage: "https://res.cloudinary.com/dqky5tir2/image/upload/v1758824033/WhatsApp_Image_2025-09-23_at_19.51.23_00071139_ubtplj.jpg",
  },
  {
    _id: "2",
    userName: "Ananya Rao",
    rating: 4,
    comment: "The fit was perfect and it feels very comfortable. I like how it works with both casual and semi-formal outfits, which makes it easy to wear daily.",
    userImage: "https://res.cloudinary.com/dqky5tir2/image/upload/v1758824281/WhatsApp_Image_2025-09-23_at_19.50.34_4ea9feea_rmt2rx.jpg",
  },
  {
    _id: "3",
    userName: "Aarav Sinha",
    rating: 5,
    comment: "Minimal yet classy. Got compliments the first day I wore it.",
    userImage: "https://res.cloudinary.com/dqky5tir2/image/upload/v1758823906/20250916_205545_q82zoe.jpg",

  },
  {
    _id: "4",
    userName: "Rajat Malhotra",
    rating: 4,
    comment: "Feels sturdy and the polish hasn’t faded. Worth buying again.",
    userImage: "https://res.cloudinary.com/dqky5tir2/image/upload/v1758823909/20250916_204705_rsvbmo.jpg",

  },
  {
    _id: "5",
    userName: "Rohan Kapoor",
    rating: 5,
    comment: "Perfect fit and very comfortable to wear all day.",
    userImage: "https://res.cloudinary.com/dqky5tir2/image/upload/v1758164031/photo1_jlh6bh.jpg",

  },
  {
    _id: "6",
    userName: "Siddharth Joshi",
    rating: 3,
    comment: "Good product but the delivery delay was disappointing.",
    userImage: "https://res.cloudinary.com/dqky5tir2/image/upload/v1758823901/20250916_210447_jrvzx9.jpg",

  },
  {
    _id: "7",
    userName: "Manish Kumar",
    rating: 4,
    comment: "Trendy design, feels light on the wrist and easy to style.",
    userImage: "https://res.cloudinary.com/dqky5tir2/image/upload/v1758824463/IMG_5893_ennw4w.jpg",
  }
];


  const [reviews, setReviews] = useState(fallbackReviews); // Default to fake reviews

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(`/api/reviews/${productId}`);
        if (response.data.success) {
          setReviews(response.data.reviews);
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
        // Continue using fallback
      }
    };

    fetchReviews();
  }, [productId]);

  const getStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <div className="">
      <div className="text-center py-4 text-3xl">
        <Title text1={"REVIEW FOR "} text2={"A REASON"} />
        <p className="w-full m-auto text-xs sm:text-sm md:text-base text-gray-800">
          Honest thoughts from people who’ve tried it. Take a look at the buzz.
        </p>
      </div>

      <div className="bg-black text-white py-4 px-2">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: true,
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          modules={[EffectCoverflow, Autoplay, Pagination]}
          className="mySwiper"
          loop={true}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review._id} className="max-w-4xl p-2">
              <div className="flex border rounded-xl flex-col md:flex-row items-center justify-between bg-black">
                <div className="flex-1 flex flex-col items-center p-4 gap-2 justify-between h-full text-center">
                  <p className="max-w-md text-lg mb-4">{review.comment}</p>
                  <div className="">
                    <h3 className="text-xl font-semibold tracking-wide">
                      {review.userName}
                    </h3>
                    <div className="text-2xl  text-yellow-400">
                      {getStars(review.rating)}
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex p-2 justify-center items-center">
                  <img
                    className="w-full max-w-xs p-2 rounded-xl"
                    src={review.userImage || assets.hero_img}
                    alt="review"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Review;
