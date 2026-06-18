import React from "react";
import { ChevronUpIcon } from "@heroicons/react/24/outline";
import { LockClosedIcon, ShieldCheckIcon, CreditCardIcon, DocumentTextIcon, EnvelopeIcon, ArrowPathIcon } from "@heroicons/react/24/solid";
import Title from "../components/Title";

const Privacy = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-gradient-to-b mt-20 min-h-screen py-10 ">
      <div className=" mx-auto space-y-12">

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="text-2xl">

        <Title text1={"PRIVACY"} text2={"POLICY"} />
          </div>
          <p className="text-gray-600 text-lg">
            Your trust is our priority. At Matural.shop, your privacy is protected with strong security and trusted technology like Stripe.
          </p>
        </div>

        {/* Information We Collect */}
        <section className="bg-white p-4 md:p-8 rounded-2xl shadow hover:shadow-xl transition-all">
          <div className="flex items-center gap-4 mb-4">
            <DocumentTextIcon className="w-8 h-8 text-purple-600" />
            <h2 className="text-2xl font-semibold text-gray-900">1. Information We Collect</h2>
          </div>
          <div className="space-y-4 pl-2">
            <p className="text-gray-600 text-sm">We collect necessary personal information to process your orders and provide better service:</p>
            <ul className="list-disc pl-5 text-gray-600 text-sm space-y-2">
              <li><strong>Personal Details:</strong> Name, email, phone number, and address</li>
              <li><strong>Payment Information:</strong> Handled securely via Stripe (we do not store card details)</li>
              <li><strong>Device & Browsing Info:</strong> IP address, browser type, device identifiers</li>
            </ul>
          </div>
        </section>

        {/* Data Protection */}
        <section className="bg-white p-4 md:p-8 rounded-2xl shadow hover:shadow-xl transition-all">
          <div className="flex items-center gap-4 mb-4">
            <ShieldCheckIcon className="w-8 h-8 text-green-600" />
            <h2 className="text-2xl font-semibold text-gray-900">2. Data Protection</h2>
          </div>
          <div className="space-y-6 pl-2">
            <div className="flex items-center gap-3">
              <LockClosedIcon className="w-6 h-6 text-green-600" />
              <p className="text-gray-600 text-sm">
                We use <strong>256-bit SSL encryption</strong> to protect your personal data during transmission.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <CreditCardIcon className="w-6 h-6 text-green-600" />
              <p className="text-gray-600 text-sm">
                Payments are securely processed through <strong>Stripe</strong>, ensuring PCI-DSS compliance and global security standards.
              </p>
            </div>
          </div>
        </section>

        {/* Cookie Policy */}
        <section className="bg-white p-4 md:p-8 rounded-2xl shadow hover:shadow-xl transition-all">
          <div className="flex items-center gap-4 mb-4">
            <DocumentTextIcon className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-semibold text-gray-900">3. Cookie Policy</h2>
          </div>
          <div className="pl-2 space-y-4 text-gray-600 text-sm">
            <p>We use essential cookies to improve user experience, analyze traffic, and enhance site functionality. You can manage cookie preferences anytime via browser settings.</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">Essential</span>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">Performance</span>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">Functional</span>
            </div>
          </div>
        </section>

        {/* Returns Policy */}
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow hover:shadow-xl transition-all">
          <div className="flex items-center gap-4 mb-4">
            <ArrowPathIcon className="w-8 h-8 text-yellow-500" />
            <h2 className="text-2xl font-semibold text-gray-900">4. Return Policy</h2>
          </div>
          <div className="pl-2 text-gray-600 text-sm space-y-4">
            <p>We offer a <strong>7-day return window</strong> from the date of delivery. To qualify for a return:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Item must be unused, in original packaging, and in the same condition as received.</li>
              <li>Returns are accepted only if the product seal is intact and not broken.</li>
              <li>Refunds (if applicable) will be processed to your original payment method via Stripe within 5–7 business days.</li>
            </ul>
          </div>
        </section>

        {/* Contact Support */}
        <section className="bg-purple-50 p-6 md:p-8 rounded-2xl text-center space-y-6 shadow hover:shadow-xl transition-all">
          <div className="inline-block p-4 bg-purple-600 rounded-full">
            <EnvelopeIcon className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Need Help?</h2>
          <p className="text-gray-600 mx-auto">
            For questions about your data, privacy, payments, or returns, reach out to our team anytime.
          </p>
          <a
            href="mailto:matural.shop@gmail.com"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold transition-colors"
          >
            <EnvelopeIcon className="w-5 h-5" />
            matural.shop@gmail.com
          </a>
        </section>

        {/* Scroll to Top */}
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-purple-600 text-white rounded-full shadow-lg hover:bg-purple-700 transition-all"
        >
          <ChevronUpIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Privacy;
