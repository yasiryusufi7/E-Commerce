import React from "react";
import { FcGoogle } from "react-icons/fc";
import { RxGithubLogo } from "react-icons/rx";
import { HiArrowLongLeft } from "react-icons/hi2";
import { MdOutlineMailOutline } from "react-icons/md";
import { IoLockClosedOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";

const tabStyle = (active) =>
  `flex-1 h-8 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer ${
    active ? "bg-white text-wine-900 shadow-sm" : "text-plum-500 hover:text-wine-900"
  }`;

const inputClass =
  "w-full h-full bg-cream-100 rounded-xl pl-12 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-wine-600 transition-all duration-200";

const Signin = () => {
  return (
    <div className="flex flex-col items-center bg-cream-50 min-h-screen px-4 py-10">
      {/* HEADER */}
      <NavLink to="/" className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-wine-900 hover:text-wine-600 transition-colors">
          Heritage Threads
        </h1>
      </NavLink>

      {/* SIGNIN / SIGNUP TOGGLE */}
      <div className="bg-cream-300 w-full max-w-[443px] h-12 flex justify-around items-center rounded-xl p-1.5 gap-1">
        <NavLink to="/signin" className="flex-1">
          {({ isActive }) => (
            <button className={`w-full ${tabStyle(isActive)}`}>Sign In</button>
          )}
        </NavLink>
        <NavLink to="/signup" className="flex-1">
          {({ isActive }) => (
            <button className={`w-full ${tabStyle(isActive)}`}>Sign Up</button>
          )}
        </NavLink>
      </div>

      {/* CARD */}
      <div className="w-full max-w-[443px] mt-8 bg-white rounded-2xl shadow-xl shadow-wine-900/10 overflow-hidden">
        <div className="p-6 sm:p-8 text-center sm:text-left">
          <h1 className="text-wine-900 text-2xl font-serif font-semibold">
            Welcome Back
          </h1>
          <p className="text-plum-500 text-sm mt-1.5 font-serif">
            Sign in to your account
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-wine-900 text-sm font-medium">Email</label>
              <div className="relative h-11">
                <MdOutlineMailOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-plum-500 text-xl" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-wine-900 text-sm font-medium">Password</label>
              <div className="relative h-11">
                <IoLockClosedOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-plum-500 text-xl" />
                <input
                  type="password"
                  placeholder="Enter your password"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm flex-wrap">
              <input type="checkbox" id="remember-me" className="w-4 h-4 accent-wine-700" />
              <label htmlFor="remember-me" className="text-plum-700 cursor-pointer">
                Remember me
              </label>
              <a
                href="#"
                className="ml-auto font-semibold text-wine-600 hover:text-wine-700"
              >
                Forgot Password?
              </a>
            </div>

            <button className="w-full h-11 bg-wine-700 hover:bg-wine-600 text-cream-100 rounded-xl font-semibold transition-colors duration-200 cursor-pointer">
              Sign In
            </button>
          </form>

          {/* OR CONTINUE WITH */}
          <div className="flex items-center justify-center mt-6 text-xs gap-3">
            <hr className="flex-1 border-t border-cream-300" />
            <span className="text-plum-500">OR CONTINUE WITH</span>
            <hr className="flex-1 border-t border-cream-300" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
            <button className="flex items-center justify-center gap-2 border border-cream-300 rounded-xl h-11 font-semibold text-wine-900 bg-cream-100 hover:bg-wine-700 hover:text-white hover:border-wine-700 transition-colors duration-200 cursor-pointer">
              <FcGoogle className="text-xl" />
              Google
            </button>
            <button className="flex items-center justify-center gap-2 border border-cream-300 rounded-xl h-11 font-semibold text-wine-900 bg-cream-100 hover:bg-wine-700 hover:text-white hover:border-wine-700 transition-colors duration-200 cursor-pointer">
              <RxGithubLogo className="text-xl" />
              GitHub
            </button>
          </div>
        </div>
      </div>

      {/* BACK TO HOME */}
      <NavLink to="/" className="mt-6">
        <button className="flex items-center text-sm font-semibold text-wine-600 hover:text-wine-800 transition-colors cursor-pointer">
          <HiArrowLongLeft className="text-xl mr-2" />
          Back to Home
        </button>
      </NavLink>
    </div>
  );
};

export default Signin;
