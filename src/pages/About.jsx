import React from "react";
import assets from "../assets/assets"; // Ensure your assets object maps correctly
import Title from "../components/Title";
import { FaInstagram } from "react-icons/fa6";

const About = () => {
  return (
    <div className="mx-auto  mt-12 py-10 text-center">
      <div className=" text pb-8 uppercase">
        <Title text1={"established fact "} text2={"that a reader"} />
      </div>

      {/* Founder Intro */}
      <div className="flex flex-col-reverse sm:border-black sm:border-y md:flex-row items-start gap-6 mb-10 text-left">
        <div className="md:w-1/2 sm:p-8 p-2 font-medium">
          <h2 className="text-2xl py-4  title-aclonica "> Hey! I'm Anurag, </h2>
          <p className="mb-4">
            the founder of matural.shop — a brand that started as a dream and is
            now growing into something real and rooted in purpose.
          </p>
          <p className="mb-4">
            This vlog is a behind-the-scenes look into that journey. From the
            spark of an idea to the daily grind of building a brand that stands
            for natural, mindful living—I'm here to share it all. The wins, the
            struggles, the learning curves, and everything in between.
          </p>
          <p className="mb-4">
            matural.shop isn’t just a business to me—it’s a reflection of what I
            believe in: simplicity, sustainability, and staying true to
            yourself.
          </p>
          <p className="mb-4">
            Thank you for being here. Your support means the world, and I’m so
            excited to build this dream with you by my side.
          </p>
          <a
            href="https://www.instagram.com/anurag.here._?igsh=aXV5YnloNDQwcHBm"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="text-3xl text-pink-600 hover:scale-110 transition-transform cursor-pointer" />
          </a>
        </div>

        <div className="md:w-1/2 mb-6 md:mb-0 flex justify-end items-end pr-6">
          <img
            src={assets.abhi}
            alt="Founder"
            className="w-[95%] object-cover"
          />
        </div>
      </div>

      {/* Mid Image + Text */}
      <div className="flex flex-col md:flex-row sm:border-black sm:border-y items-start gap-6 mb-10 text-left">
        <div className="md:w-1/2 mb-6 md:mb-0">
          <img
            src={assets.tree}
            alt="Nature"
            className=" w-full object-cover"
          />
        </div>
        <div className="md:w-1/2 sm:p-8 p-2 font-medium">
          <h3 className="font-semibold mb-2">
            Have you ever heard the story behind the Vaijanti ? It's not just a
            string of beads, but a sacred symbol of nature and devotion. These
            beautiful seeds come from a special plant called Job’s Tears.
          </h3>
          <p className="mb-4">
            Wearing a Vaijanti is believed to bring peace, focus, and spiritual
            strength. At matural.shop, we grow these plants naturally and
            handcraft each Bracelet with love. Every piece carries a touch of earth
            and tradition.
          </p>
          <p className="mb-4">
            It’s more than just jewelry — it’s energy for your soul. Reconnect
            with nature, honor our roots, and wear something meaningful. Get
            your own Vaijanti bracelet today, only at matural.shop.
          </p>
        </div>
      </div>

      {/* Our Mission */}
      <div className="flex flex-col-reverse  md:flex-row items-start gap-6 mb-10 text-left">
        <div className="md:w-1/2 sm:p-8 p-2 font-medium lg:mt-28">

          <h2 className="font-semibold text-2xl mb-2">Our Mission</h2>
          <p className="mb-2">
            At matural.shop, our mission is to blend nature and style—bringing
            you fashion that feels good, looks good, and does good.
          </p>
          <p className=" mb-2">
            We’re here to prove that you don’t have to choose between being
            trendy and being mindful.
          </p>
          <p className="mb-2">
            Born from my dream, I'm Anurag—and I started matural.shop to create a
            space where natural values and modern fashion meet. From fabric to
            finish, every piece is chosen with care, intention, and style in
            mind.
          </p>
        </div>
        <div className="md:w-1/3 mb-6 md:mb-0">
          <img
            src={assets.abt1}
            alt="Mission"
            className="rounded-md w-full object-cover"
          />
        </div>
      </div>

      {/* Our Values */}
      <div className="flex flex-col-reverse md:flex-row items-start gap-6 text-left">
        <div className="md:w-1/2 sm:p-8 p-2  font-medium">

          <h3 className="font-semibold text-2xl mb-4">Our Value</h3>
          <ul className=" space-y-2">
            <li>
              <strong>Conscious Fashion:</strong> We follow trends, but with
              purpose. Our products are curated to be stylish and sustainable—so
              you can wear what you love without compromising your values.
            </li>
            <li>
              <strong>Authenticity:</strong> Everything we do reflects who we
              are. Real, transparent, and honest—because that’s what builds
              trust and long-term impact.
            </li>
            <li>
              <strong>Sustainability:</strong> Fashion shouldn’t cost the Earth.
              We prioritize eco-friendly materials, low-impact production, and
              pieces that last.
            </li>
            <li>
              <strong>Confidence:</strong> We believe fashion is about feeling
              good in your own skin. Our collections are designed to empower
              you—naturally and effortlessly.
            </li>
          </ul>
        </div>
        <div className="md:w-1/3 mt-6 md:mt-0">
          <img
            src={assets.abt2}
            alt="Values"
            className="rounded-md w-full object-cover mb-4"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
