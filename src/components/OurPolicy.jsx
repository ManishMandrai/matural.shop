import React from "react";
import { FaCheckCircle, FaShieldAlt, FaHeadset } from "react-icons/fa";

const ServicePolicies = () => {
  return (
    <section className="py-20 bg-[#F9F9F9]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8">

        {/* Card */}
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition duration-300">
          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-[#E8B241]/10 mb-6">
            <FaCheckCircle className="text-2xl text-[#E8B241]" />
          </div>
          <h3 className="font-semibold text-lg mb-2 text-gray-900">
            100% Original Products
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Handcrafted with natural & authentic materials
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition duration-300">
          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-[#E8B241]/10 mb-6">
            <FaShieldAlt className="text-2xl text-[#E8B241]" />
          </div>
          <h3 className="font-semibold text-lg mb-2 text-gray-900">
            Secure Payments
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            All transactions are safe and encrypted
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition duration-300">
          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-[#E8B241]/10 mb-6">
            <FaHeadset className="text-2xl text-[#E8B241]" />
          </div>
          <h3 className="font-semibold text-lg mb-2 text-gray-900">
            24/7 Customer Support
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            We’re here anytime you need help
          </p>
        </div>

      </div>
    </section>
  );
};

export default ServicePolicies;
