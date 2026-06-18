import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Verify from "./pages/Verify";
import ThankYou from "./pages/ThankYou";
import { Toaster } from "react-hot-toast";
// In your App.jsx or routing file
// import OrderDetails from "./pages/OrderDetails";
import Privacy from "./pages/Privacy";
// import TnC from "./pages/Tnc";
import ScrollToTop from "./components/ScrollToTop";
import "react-toastify/dist/ReactToastify.css";

import VerifyEmail from "./pages/VerifyEmail"; // adjust path if needed

// Add this route

const App = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      <ScrollToTop />
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        toastStyle={{
          background: "#4BB543", // green bg
          color: "white",
          fontSize: "14px",
          borderRadius: "10px",
          fontWeight: "bold",
        }}
      />
      <Toaster position="top-center" reverseOrder={false} />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Privacy />} />
        {/* <Route path="/tnc" element={<TnC />} /> */}
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:productId" element={<Product />} />
        {/* <Route path="/verify-email/:token" element={<VerifyEmail />} /> */}
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/thankyou" element={<ThankYou />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/orders" element={<Orders />} />
        {/* <Route path="/order-details" element={<OrderDetails />} /> */}
        <Route path="/verify" element={<Verify />} />
      </Routes>
      <div className="-mx-4 sm:-mx-[5vw] md:-mx-[7vw] lg:-mx-[9vw]">
        <Footer />
      </div>
    </div>
  );
};

export default App;
