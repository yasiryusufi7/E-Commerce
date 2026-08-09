import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { TfiMedallAlt } from "react-icons/tfi";
import { IoMdContacts } from "react-icons/io";
import { RiGlobalLine } from "react-icons/ri";
import { IoArrowForward } from "react-icons/io5";
import { Link } from "react-router-dom";

const values = [
  {
    icon: <FaRegHeart />,
    title: "Cultural Preservation",
    text: "Honoring and preserving traditional craftsmanship for future generations",
  },
  {
    icon: <TfiMedallAlt />,
    title: "Quality Excellence",
    text: "Premium materials and expert craftsmanship in every piece",
  },
  {
    icon: <IoMdContacts />,
    title: "Artisan Support",
    text: "Empowering local artisans and preserving traditional techniques",
  },
  {
    icon: <RiGlobalLine />,
    title: "Global Reach",
    text: "Sharing cultural heritage with the world through authentic fashion",
  },
];

const commitments = [
  {
    title: "Authentic Materials",
    text: "We use only premium fabrics including silk, cotton, and fine blends, ensuring both comfort and durability. Every material is carefully selected to match traditional standards.",
  },
  {
    title: "Timeless Craftsmanship",
    text: "Every design is handcrafted by skilled artisans using generations-old techniques passed down through families.",
  },
  {
    title: "Sustainable Practices",
    text: "We source responsibly and ensure fair working conditions to keep heritage alive in an ethical and sustainable way.",
  },
];

const AboutUs = () => {
  return (
    <>
      {/* HERO */}
      <section className="bg-wine-700 flex flex-col gap-3 text-center px-4 py-16 sm:py-20">
        <h1 className="text-cream-100 text-4xl sm:text-5xl md:text-6xl font-serif font-bold">
          Our Story
        </h1>
        <p className="text-cream-100 text-base sm:text-lg md:text-xl font-semibold max-w-2xl mx-auto">
          Preserving cultural heritage through authentic traditional fashion
        </p>
      </section>

      {/* OUR MISSION */}
      <section className="bg-cream-200/70 flex flex-col items-center py-16 md:py-20 px-4 sm:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl text-wine-900 mb-8 font-serif font-bold">
          Our Mission
        </h1>
        <p className="w-full md:w-3/4 lg:w-1/2 text-base sm:text-lg md:text-xl mb-6 text-wine-900 font-serif leading-relaxed">
          At Heritage Threads, we believe that traditional attire is more than
          just clothing—it's a celebration of cultural identity, craftsmanship,
          and history. Our mission is to preserve and promote authentic national
          dresses by connecting skilled artisans with customers who appreciate
          the beauty of cultural heritage.
        </p>
        <p className="w-full md:w-3/4 lg:w-1/2 text-base sm:text-lg md:text-xl text-wine-900 font-serif leading-relaxed">
          Every piece in our collection tells a story, crafted with meticulous
          attention to detail by master artisans who have inherited
          centuries-old techniques. We are committed to maintaining the
          authenticity of traditional designs while adapting them for modern
          elegance and comfort.
        </p>
      </section>

      {/* OUR VALUES */}
      <section className="pt-16 md:pt-20 pb-12 bg-[#E8E1D94C] px-4 sm:px-8 md:px-12 lg:px-20">
        <h1 className="text-center text-3xl sm:text-4xl font-bold font-serif text-wine-900">
          Our Values
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 max-w-6xl mx-auto">
          {values.map((value) => (
            <div
              key={value.title}
              className="flex flex-col gap-3 text-center items-center p-6 rounded-2xl bg-white border border-cream-300 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="bg-wine-600 text-white text-2xl w-16 h-16 rounded-full flex items-center justify-center">
                {value.icon}
              </div>
              <h1 className="text-lg sm:text-xl font-serif text-wine-900 font-bold">
                {value.title}
              </h1>
              <p className="text-sm sm:text-base text-plum-500">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR COMMITMENT TO QUALITY */}
      <section className="bg-neutral-200/60 py-16 md:py-20 px-4 sm:px-8">
        <h1 className="text-center text-2xl sm:text-3xl font-serif font-bold text-wine-900 mb-12">
          Our Commitment to Quality
        </h1>

        <div className="flex flex-col items-center gap-6 max-w-3xl mx-auto">
          {commitments.map((item) => (
            <div
              key={item.title}
              className="bg-white w-full p-6 rounded-2xl shadow-sm border-l-4 border-wine-600"
            >
              <h1 className="pb-2 text-lg sm:text-xl text-wine-900 font-serif font-bold">
                {item.title}
              </h1>
              <p className="text-sm sm:text-base text-plum-500 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* JOIN OUR JOURNEY */}
      <section className="flex flex-col items-center gap-6 bg-wine-700 py-16 md:py-20 px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-cream-100 font-bold text-center">
          Join Our Cultural Journey
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-center text-cream-100/90 w-full sm:w-[80%] md:w-[60%]">
          Experience the beauty of traditional fashion and become part of our
          mission to preserve cultural heritage through authentic attire.
        </p>
        <Link to="/shop">
          <button className="mt-2 inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-wine-900 px-8 py-3.5 rounded-xl font-semibold transition-colors duration-300 cursor-pointer">
            Explore the Collection
            <IoArrowForward className="size-5" />
          </button>
        </Link>
      </section>
    </>
  );
};

export default AboutUs;
