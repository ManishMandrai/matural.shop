import React, { useState } from "react";
import { FiSend, FiCheck } from "react-icons/fi";
import Title from "./Title";

const NewsletterBox = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const onSubmitHandler = (e) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 2000);
    setEmail("");
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="text-center space-y-4">
        <div className="text-center py-8 text-3xl">
          <Title text1={"BE FIRST"} text2={"TO KNOW"} />
          <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
            Get early access to new drops, exclusive deals, and style tips
          </p>
        </div>

        {!isSubscribed ? (
          <form onSubmit={onSubmitHandler} className="space-y-4 mt-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border-b focus:outline-none border-black transition-all text-center"
            />
            <button
              type="submit"
              className="w-full py-3 bg-[#24A6C3] text-white flex items-center justify-center gap-2 hover:bg-black transition-all"
            >
              <FiSend className="text-sm" />
              Subscribe Now
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-center gap-2 py-4 text-gray-600">
            <FiCheck className="text-xl" />
            Thank you for subscribing
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsletterBox;