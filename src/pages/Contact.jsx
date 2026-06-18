import React, { useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'
import { FaInstagram,  FaLinkedin, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa'
import { FaXTwitter } from "react-icons/fa6";

const Contact = () => {
  const [copied, setCopied] = useState(false)
  const email = "matural.shop@gmail.com"

  const handleCopy = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      {/* Heading */}
      <div className="text-center mt-20  pt-10 border-t font-semibold tracking-wide">
        <div className='font-medium text-2xl'>

        <Title text1={'REACH'} text2={'OUT TO US'} />
        </div>
        <p className="text-gray-500 mt-2 text-sm">Reach out to us anytime — we’re here to help!</p>
      </div>

      {/* Contact Section */}
      <div className="my-10 flex flex-col lg:flex-row items-center justify-center gap-10 px-4 md:px-10 mb-20">
        {/* Left: Image */}
        <img
          className="w-full md:max-w-[480px] rounded-lg shadow-md"
          src={assets.contact_img}
          alt="Contact"
        />

        {/* Right: Contact Info */}
        <div className="flex flex-col gap-6 w-full md:max-w-[500px]">
          <p className="text-gray-700 text-lg">
            We'd love to hear from you! Whether you have questions, suggestions, or just want to connect — drop us a message.
          </p>

          {/* Address */}
          <div className="flex items-start gap-3">
            <FaMapMarkerAlt className="text-xl text-gray-600 mt-1" />
            <div>
              <p className="text-gray-800 font-semibold text-lg">Address</p>
              <p className="text-gray-600 leading-relaxed">
                JEC Hostel No. 6<br />
                JEC, Jabalpur, Madhya Pradesh, India
              </p>
            </div>
          </div>

          {/* Email with Copy */}
          <div className="flex items-start gap-3 cursor-pointer group" onClick={handleCopy}>
            <FaEnvelope className="text-xl text-gray-600 mt-1 group-hover:text-black transition" />
            <div>
              <p className="text-gray-800 font-semibold text-lg">Email</p>
              <p className="text-gray-600 group-hover:underline">{email}</p>
              {copied && <span className="text-green-500 text-sm mt-1">Copied to clipboard</span>}
            </div>
          </div>

          {/* Social Media */}
          <div>
            <p className="text-gray-800 font-semibold text-xl mb-3">Connect with us</p>
            <div className="flex gap-4 text-gray-600 text-2xl">
              <a href="https://x.com/matural_shop?t=v17iJrofEfZQC53o3gZUnA&s=09" target="_blank" rel="noopener noreferrer" className="hover:text-black transition">
                <FaXTwitter />
              </a>
              <a href="https://www.instagram.com/matural.shop?igsh=MXVva2R6Mm8zd2ZqOQ%3D%3D" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600 transition">
                <FaInstagram />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <NewsletterBox />
    </div>
  )
}

export default Contact
