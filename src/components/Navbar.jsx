import React, { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { IoMdCart, IoMdSearch } from "react-icons/io";
import { RiAccountCircleLine, RiMenu3Fill } from "react-icons/ri";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
  } = useContext(ShopContext);

  const logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-white  shadow-md" : "bg-transparent  "
      }`}
    >
      <div className="flex items-center font-bold justify-between py-2 px-4 lg:px-36">
        <Link to="/">
          <img src={assets.logo} className="w-32 cursor-pointer" alt="Logo" />
        </Link>

        <ul className="hidden sm:flex gap-12 ">
          <NavLink to="/" className="flex flex-col items-center gap-1">
            <p>HOME</p>
          </NavLink>
          <NavLink to="/collection" className="flex flex-col items-center gap-1">
            <p>SHOP</p>
          </NavLink>
          <NavLink to="/about" className="flex flex-col items-center gap-1">
            <p>ABOUT</p>
          </NavLink>
        </ul>

        <div className="flex items-center gap-6">
          {/* <div
            onClick={() => {
              setShowSearch(true);
              navigate("/collection");
            }}
            className="w-5 cursor-pointer"
            alt="Search"
          >
            <IoMdSearch size={30} />
          </div> */}
            <Link to="/cart" className="relative">
            <IoMdCart size={30} />
            <p className="absolute right-[-5px] top-[-5px] w-4 text-center leading-4 bg-red-600 text-white aspect-square rounded-full text-[8px]">
              {getCartCount()}
            </p>
          </Link>

          <div className="group relative">
            <div
              onClick={() => (token ? null : navigate("/login"))}
              className="w-5 cursor-pointer"
              alt="Profile"
            >
              <RiAccountCircleLine size={30} />
            </div>
            {token && (
              <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
                <div className="flex flex-col gap-2 w-36 py-4 px-2 bg-white text-center text-black border-2 text-xl rounded">
                  <p
                    onClick={() => navigate("/orders")}
                    className="cursor-pointer hover:text-black"
                  >
                    Orders
                  </p>
                  <p onClick={logout} className="cursor-pointer hover:text-black">
                    Logout
                  </p>
                </div>
              </div>
            )}
          </div>

        

          <div
            onClick={() => setVisible(true)}
            className="cursor-pointer sm:hidden"
            alt="Menu"
          >
            <RiMenu3Fill size={30} />
          </div>
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 w-full h-full bg-white z-50 transition-transform duration-300 ease-in-out ${
          visible ? "translate-x-0" : "translate-y-full"
        }`}
      >
        <button
          onClick={() => setVisible(false)}
          className="absolute top-6 right-6 text-3xl text-gray-700"
        >
          &times;
        </button>
        <div className="flex flex-col items-center justify-center h-full gap-2 text-xl">
          <img src={assets.logo} className="w-36 absolute top-6" alt="Logo" />
          <NavLink className="py-3 px-20 rounded" onClick={() => setVisible(false)} to="/">
            HOME
          </NavLink>
          <NavLink
            className="py-3 px-20 rounded"
            onClick={() => setVisible(false)}
            to="/collection"
          >
            SHOP
          </NavLink>
          <NavLink
            className="py-3 px-20 rounded"
            onClick={() => setVisible(false)}
            to="/about"
          >
            ABOUT
          </NavLink>
          <NavLink
            className="py-3 px-20 rounded"
            onClick={() => setVisible(false)}
            to="/contact"
          >
            CONTACT
          </NavLink>
          {token && (
            <>
              <p
                onClick={() => navigate("/orders")}
                className="py-3 px-20 rounded cursor-pointer"
              >
                ORDERS
              </p>
              <p
                onClick={() => {
                  logout();
                  setVisible(false);
                }}
                className="py-3 px-20 rounded cursor-pointer"
              >
                LOGOUT
              </p>
            </>
          )}
          {!token && (
            <NavLink
              className="py-3 px-20 rounded"
              onClick={() => setVisible(false)}
              to="/login"
            >
              LOGIN
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
