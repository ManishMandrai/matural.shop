import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';
import { FaInstagram, FaXTwitter, FaLinkedin } from "react-icons/fa6";
import { toast } from 'react-toastify';

const Footer = () => {
  const [currentYear] = useState(new Date().getFullYear());

  const copyEmail = () => {
    navigator.clipboard.writeText('matural.shop@gmail.com');
    toast('Email copied to clipboard!');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className='border-t mt-12 bg-black text-white'
    >
      <div className='grid grid-cols-1 sm:grid-cols-[2fr_3fr] gap-12 px-6 sm:px-12 lg:px-40 py-10 text-sm'>

        {/* Logo & Tagline */}
        <div className='flex flex-col items-center sm:items-start text-center sm:text-left gap-4'>
          <img src={assets.logo} className='w-40 invert' alt="Matural Logo" />
          <p className='text-lg font-medium'>A vibe that feels natural, it’s Matural</p>
          <div className='flex gap-6 pt-2'>
            <a href="https://www.instagram.com/matural.shop" target="_blank" rel="noopener noreferrer">
              <FaInstagram className='text-2xl hover:scale-110 transition-transform cursor-pointer' />
            </a>
            <a href="https://x.com/matural_shop" target="_blank" rel="noopener noreferrer">
              <FaXTwitter className='text-2xl hover:scale-110 transition-transform cursor-pointer' />
            </a>
            <a href="https://www.linkedin.com/in/anurag-lanjiwar-96658a363" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className='text-2xl hover:scale-110 transition-transform cursor-pointer' />
            </a>
          </div>
        </div>

        {/* Link Sections */}
        <div className='grid grid-cols-1 pl-4 sm:grid-cols-3 gap-8 sm:text-left'>

          {/* Shop */}
          <div>
            <p className='text-lg font-semibold mb-3'>Shop</p>
            <ul className='flex flex-col gap-2'>
              <li><a href="/cart" className='hover:underline'>Cart</a></li>
              <li><a href="/collection" className='hover:underline'>Collection</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className='text-lg font-semibold mb-3'>Company</p>
            <ul className='flex flex-col gap-2'>
              <li><a href="/about" className='hover:underline'>About</a></li>
              <li><a href="/privacy" className='hover:underline'>Privacy Policy</a></li>
              <li><a href="/tnc" className='hover:underline'>Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div >
            <p className='text-lg font-semibold mb-3'>Contact</p>
            <ul className='flex flex-col gap-2'>
              <li><a href="/contact" className='hover:underline'>Contact Us</a></li>
              <li>
                <span onClick={copyEmail} className='hover:underline cursor-pointer'>
                  matural.shop@gmail.com
                </span>
              </li>
              <li className='hover:underline cursor-pointer' onClick={scrollToTop}>Back to Top</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className='border-t pt-4 px-6'>
        <div className='flex flex-col items-center justify-center text-center py-2 text-sm gap-1'>
          <p>© {currentYear} Matural.shop · All Rights Reserved.</p>
          <p>Developed with ❤️ by <a href="https://www.devmanish.com/" >Manish</a></p>
        </div>
      </div>
    </motion.div>
  );
};

export default Footer;
