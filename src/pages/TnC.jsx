import React from "react";
import { ChevronUpIcon } from "@heroicons/react/24/solid";
import { EnvelopeIcon } from "@heroicons/react/24/solid";
import Title from "../components/Title";

const TnC = () => {
  return (
    <div className="min-h-screen pt-20  px-4 ">
      <div className=" mx-auto py-12 space-y-12">
        {/* Heading */}
        <div className="text-center space-y-4">
          <div className="text-2xl">
            <Title text1={"TERMS & "} text2={"CONDITION"} />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            By accessing Matural.shop, you agree to our terms. Please review
            them carefully.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          {/* Section 1 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              General Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms apply to all users of Matural.shop. We reserve the
              right to update them without prior notice. Continued use after
              changes constitutes acceptance.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              Products & Pricing
            </h2>
            <p className="text-gray-700 leading-relaxed">
              All products are subject to availability. We may update product
              descriptions, pricing, and availability at any time without prior
              notice.
            </p>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              Order Process
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Orders placed through Matural.shop are subject to acceptance. We
              reserve the right to cancel any order at our discretion if
              inaccurate or suspicious information is provided.
            </p>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">Payment</h2>
            <p className="text-gray-700 leading-relaxed">
              Payments are processed securely via Stripe. We do not store your
              card details. Transaction confirmation will be sent to your email.
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              Shipping
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We aim for prompt deliveries. Tracking details will be provided.
              Delays caused by third-party couriers are beyond our control.
            </p>
          </div>

          {/* Section 6 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              Returns & Refunds
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed">
              <li>Returns accepted within 7 days of delivery.</li>
              <li>
                Items must be unused, in original packaging, and the product
                seal must not be broken.
              </li>
              <li>
                Refunds (if applicable) are processed to the original payment
                method via Stripe within 5–7 business days.
              </li>
              <li>Shipping charges are non-refundable.</li>
            </ul>
          </div>

          {/* Section 7 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              Intellectual Property
            </h2>
            <p className="text-gray-700 leading-relaxed">
              All content, logos, and designs on Matural.shop are protected.
              Unauthorized use is prohibited.
            </p>
          </div>

          {/* Section 8 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We are not liable for any indirect, incidental, or consequential
              damages resulting from the use of our platform or products.
            </p>
          </div>

          {/* Section 9 */}
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              Governing Law
            </h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms are governed by the laws of India. Any disputes will
              be settled in the jurisdiction of Jabalpur.
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-purple-50 p-8 rounded-2xl text-center space-y-4 shadow-md">
          <div className="inline-flex items-center justify-center p-4 bg-purple-600 rounded-full mb-4">
            <EnvelopeIcon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Need Help?</h3>
          <p className="text-gray-600">
            Contact our support team for any clarifications regarding our Terms.
          </p>
          <a
            href="mailto:matural.shop@gmail.com"
            className="inline-block mt-3 text-purple-600 font-semibold hover:underline"
          >
            matural.shop@gmail.com
          </a>
        </div>
      </div>

      {/* Scroll to Top Button */}
    
    </div>
  );
};

export default TnC;
