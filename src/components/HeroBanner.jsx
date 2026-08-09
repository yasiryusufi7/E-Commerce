import React from "react";

const HeroBanner = ({ title, description }) => {
  return (
    <div className="bg-linear-to-r from-wine-700 to-wine-900 px-4 sm:px-8 py-16 sm:py-20 md:py-24 text-center">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-serif font-bold text-3xl sm:text-5xl md:text-6xl text-cream-100">
          {title}
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-center mt-4 sm:mt-5 text-cream-100/85 max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </div>
  );
};

export default HeroBanner;
