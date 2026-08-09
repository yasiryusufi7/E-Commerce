import React from "react";
import { FcGoogle } from "react-icons/fc";
import { RxGithubLogo } from "react-icons/rx";
import { HiArrowLongLeft } from "react-icons/hi2";
import { MdOutlineMailOutline } from "react-icons/md";
import { IoLockClosedOutline } from "react-icons/io5";
import { GoPerson } from "react-icons/go";
import { NavLink } from "react-router-dom";

const tabStyle = (active) =>
  `flex-1 h-8 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer ${
    active ? "bg-white text-wine-900 shadow-sm" : "text-plum-500 hover:text-wine-900"
  }`;

const inputClass =
  "w-full h-full bg-cream-100 rounded-xl pl-12 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-wine-600 transition-all duration-200";

const Signup = () => {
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
            Create Account
          </h1>
          <p className="text-plum-500 text-sm mt-1.5 font-serif">
            Join Heritage Threads and discover authentic fashion
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-wine-900 text-sm font-medium">Full Name</label>
              <div className="relative h-11">
                <GoPerson className="absolute left-4 top-1/2 -translate-y-1/2 text-plum-500 text-xl" />
                <input
                  required
                  type="text"
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-wine-900 text-sm font-medium">Email</label>
              <div className="relative h-11">
                <MdOutlineMailOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-plum-500 text-xl" />
                <input
                  required
                  type="email"
                  placeholder="your@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-wine-900 text-sm font-medium">Password</label>
              <div className="relative h-11">
                <IoLockClosedOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-plum-500 text-xl" />
                <input
                  required
                  type="password"
                  placeholder="Enter your password"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-wine-900 text-sm font-medium">Confirm Password</label>
              <div className="relative h-11">
                <IoLockClosedOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-plum-500 text-xl" />
                <input
                  required
                  type="password"
                  placeholder="Confirm password"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 mt-1">
              <input
                type="checkbox"
                id="terms"
                required
                className="w-4 h-4 shrink-0 accent-wine-700"
              />
              <label htmlFor="terms" className="text-sm text-plum-700 cursor-pointer">
                I agree to the Terms of Service and Privacy Policy
              </label>
            </div>

            <button className="w-full h-11 bg-wine-700 hover:bg-wine-600 text-cream-100 rounded-xl font-semibold transition-colors duration-200 cursor-pointer">
              Create Account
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

export default Signup;
