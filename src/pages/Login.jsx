import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import { useLocation } from "react-router-dom";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login");
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const verified = params.get("verified");

    if (verified === "success") {
      toast.success("Email verified successfully!");
    } else if (verified === "failed") {
      toast.error("Email verification failed or link expired.");
    }
  }, [location]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (currentState === "Sign Up") {
        const response = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        });

        if (response.data.success) {
          toast.success("A verification link has been sent to your email.");
          setCurrentState("Login");
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  useEffect(() => {
    if (token) {
      const redirect =
        new URLSearchParams(location.search).get("redirect") || "/";
      navigate(redirect);
    }
  }, [token, location.search, navigate]);

  return (
    <div className="-mx-4 sm:-mx-[5vw] md:-mx-[7vw] lg:-mx-[9vw]">
      <section className="relative w-screen h-screen">
        <picture className="w-full h-full absolute top-0 left-0 z-0">
          <source srcSet={assets.hero1} media="(max-width: 639px)" />
          <source srcSet={assets.hero_img} media="(min-width: 640px)" />
          <img
            src={assets.hero_img}
            alt="Background"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </picture>

        <div className="absolute inset-0  bg-gradient-to-b w-full from-black/10 to-black/30" />

        <div className="relative h-full w-full  flex flex-col justify-center items-center">
          <form
            onSubmit={onSubmitHandler}
            className="flex flex-col justify-center border sm:p-8 p-7 rounded-2xl bg-white/20 items-center gap-4 text-black"
          >
            <div className="inline-flex sm:w-[440px] w-[360px] items-center gap-2 mb-2 mt-10">
              <p className="prata-regular text-3xl">{currentState}</p>
            </div>

            {currentState === "Sign Up" && (
              <div className="w-full">
                <label className="block text-sm font-medium mb-1 text-black">
                  Name
                </label>
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  type="text"
                  className="w-full px-3 py-2 border-2 rounded-lg border-black bg-white/50 placeholder:text-black/80"
                  placeholder="Name"
                  required
                />
              </div>
            )}

            <div className="w-full">
              <label className="block text-sm font-medium mb-1 text-black">
                Email
              </label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                className="w-full px-3 py-2 border-2 rounded-lg border-black bg-white/50 placeholder:text-black/80"
                placeholder="Email"
                required
              />
            </div>

            <div className="w-full">
              <label className="block text-sm font-medium mb-1 text-black">
                Password
              </label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                className="w-full px-3 py-2 border-2 rounded-lg border-black bg-white/50 placeholder:text-black/80"
                placeholder="Password"
                required
              />
            </div>

            <button className="bg-black text-white font-light px-16 py-2 mt-4 rounded transition">
              {currentState === "Login" ? "Sign In" : "Sign Up"}
            </button>

            {currentState === "Login" ? (
              <p
                onClick={() => setCurrentState("Sign Up")}
                className="cursor-pointer  text-red-700 bg-white py-2 px-8 rounded-xl  transition"
              >
                <span className="text-black">Don't have an account?</span>{" "}
                Create here
              </p>
            ) : (
              <p
                onClick={() => setCurrentState("Login")}
                className="cursor-pointer text-red-700 bg-white py-2 px-8 rounded-xl transition"
              >
                <span className="text-black">Already user? </span>Login Here
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};

export default Login;
