import React from "react";
import { Link } from "react-router-dom";
import { IoArrowForward } from "react-icons/io5";

const Shop = ({ shopProducts }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto">
      {shopProducts.map((product) => (
        <Link
          key={product.id}
          to="/shop"
          className="group relative block rounded-2xl overflow-hidden aspect-[4/3] shadow-md hover:shadow-2xl transition-shadow duration-300"
        >
          <img
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            src={product.imgUrl}
            alt={product.descraptions}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-linear-to-t from-wine-900/90 via-wine-900/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <h1 className="text-xl sm:text-2xl text-cream-100 font-bold font-serif">
              {product.descraptions}
            </h1>
            <p className="text-sm text-cream-100/85 mt-1">{product.catagory}</p>
            <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold-400">
              Shop now
              <IoArrowForward className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Shop;
