import React from "react";
import heroBanner from "../images/hero-image.jpg";
import { FaArrowRight } from "react-icons/fa6";
import Feature from "@/components/Feature";
import { products } from "../utils/data";
import Shop from "@/components/Shop";
import { shopProducts } from "@/utils/newData";
import { IoArrowForward } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
import TrustedPartenars from "@/components/TrustedPartenars";
import { partenars } from "@/utils/partenar";
import PeopleComment from "@/components/PeopleComment";
import { comments } from "@/utils/comments";

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] md:h-[720px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBanner}
            alt="Heritage Fashion"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-wine-900/90 via-wine-900/60 to-wine-500/20" />
        </div>

        <div className="relative h-full min-h-[70vh] md:h-[720px] flex items-center justify-center px-4 sm:px-8">
          <div className="max-w-3xl text-center md:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-400/90 text-wine-900 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-6">
              Authentic Cultural Fashion
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold font-serif leading-tight">
              Celebrate Heritage Through Fashion
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mt-6 text-cream-100/90">
              Discover authentic national dresses and cultural attire that blend
              tradition with modern elegance.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center md:justify-start justify-center gap-4">
              <NavLink to="/shop" className="w-full sm:w-auto">
                <button className="bg-gold-400 hover:bg-gold-500 cursor-pointer flex w-full sm:w-auto justify-center px-7 py-3.5 rounded-xl items-center gap-3 font-semibold text-wine-900 transition-colors duration-300">
                  Shop Collection
                  <FaArrowRight />
                </button>
              </NavLink>
              <NavLink to="/about-us" className="w-full sm:w-auto">
                <button className="bg-white hover:bg-cream-100 cursor-pointer flex w-full sm:w-auto justify-center px-7 py-3.5 rounded-xl items-center gap-3 font-semibold text-wine-900 transition-colors duration-300">
                  Our Story
                </button>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="bg-wine-100/40 py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl md:text-5xl text-wine-900 font-bold font-serif text-center">
            Shop By Category
          </h1>
          <p className="text-plum-500 text-center text-base sm:text-lg max-w-xl mx-auto">
            Explore our curated collections of traditional attire and
            accessories
          </p>
          <div className="mt-8">
            <Shop shopProducts={shopProducts} />
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="pt-14 md:pt-20 pb-16 bg-[#E8E1D94C] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-wine-900 pb-2">
            Featured Collection
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-serif text-plum-500 pb-10 max-w-2xl">
            Handpicked pieces celebrating cultural craftsmanship
          </p>
        </div>

        <Feature products={products} />

        <div className="flex justify-center mt-10">
          <Link to="/shop">
            <button className="flex items-center bg-wine-600 hover:bg-wine-500 text-cream-100 px-8 py-3 rounded-xl cursor-pointer text-sm sm:text-base font-medium transition-colors duration-300">
              View All Products
              <IoArrowForward className="ml-3 size-5" />
            </button>
          </Link>
        </div>
      </section>

      {/* OUR TRUSTED PARTNERS */}
      <section className="bg-[#c2b2a233] py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-center items-center text-center mb-10">
          <h1 className="pb-2 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-wine-900">
            Our Trusted Partners
          </h1>
          <p className="text-sm sm:text-base md:text-lg max-w-2xl text-plum-500 font-serif">
            We collaborate with renowned traditional artisans and cultural
            fashion houses worldwide
          </p>
        </div>

        <TrustedPartenars partenars={partenars} />

        {/* PARTNERING WITH US */}
        <div className="flex flex-col items-center gap-5 mt-10">
          <h1 className="text-plum-500 text-sm sm:text-base md:text-lg font-serif">
            Interested in partnering with us?
          </h1>
          <Link to="/contact">
            <button className="flex items-center border border-wine-900 text-sm sm:text-base font-bold font-serif text-wine-900 px-6 py-2.5 rounded-xl cursor-pointer hover:bg-mint-500 hover:text-white transition-colors duration-300">
              Become a Partner
              <IoArrowForward className="ml-3 size-5" />
            </button>
          </Link>
        </div>
      </section>

      {/* WHAT OUR CUSTOMERS SAY */}
      <section className="pt-14 md:pt-20 bg-[#f5f3f3] pb-16 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-wine-900 text-center mb-10">
          What Our Customers Say
        </h1>

        <PeopleComment comments={comments} />

        {/* JOIN OUR CULTURE JOURNEY */}
        <div className="flex flex-col items-center gap-5 bg-wine-600 text-center rounded-2xl mx-auto mt-16 px-4 sm:px-6 py-10 sm:py-12 max-w-4xl">
          <h1 className="text-3xl sm:text-4xl font-serif text-cream-100 font-bold">
            Join Our Cultural Journey
          </h1>
          <p className="text-base sm:text-lg font-serif text-cream-100/90 max-w-xl">
            Subscribe to receive updates on new collections, exclusive offers,
            and cultural fashion inspiration.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row items-center gap-3 mt-2 w-full sm:w-auto max-w-md"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white w-full sm:w-[300px] h-12 px-4 rounded-xl text-sm sm:text-base border border-transparent focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
            <button className="bg-gold-400 hover:bg-gold-500 text-wine-900 text-sm sm:text-base font-serif font-semibold px-6 py-3 rounded-xl transition-colors duration-300 cursor-pointer w-full sm:w-auto">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;
