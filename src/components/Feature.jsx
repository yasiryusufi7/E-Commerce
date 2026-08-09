import React from "react";
import { CiShoppingCart } from "react-icons/ci";

const Feature = ({ products }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full max-w-7xl mx-auto">
      {products.map((product) => (
        <div
          key={product.Id}
          className="group bg-white border border-cream-300 shadow-sm hover:shadow-xl rounded-2xl overflow-hidden flex flex-col transition-shadow duration-300"
        >
          <div className="relative overflow-hidden aspect-[4/5] bg-cream-100">
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
            />
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-cream-50/90 backdrop-blur text-xs font-semibold text-wine-700 uppercase tracking-wide">
              {product.category}
            </span>
          </div>

          <div className="p-4 flex flex-col flex-1">
            <h2 className="font-serif font-bold text-lg text-wine-900">
              {product.name}
            </h2>
            <p className="font-serif text-sm text-plum-500 mb-3 line-clamp-2">
              {product.description}
            </p>

            <div className="mt-auto pt-3 flex items-center justify-between">
              <p className="font-sans text-xl font-semibold text-wine-700">
                ${product.price.toFixed(2)}
              </p>
              <button className="flex items-center gap-2 bg-wine-600 hover:bg-wine-500 active:scale-95 text-white text-sm font-medium py-2 px-3.5 rounded-lg transition-all duration-200 cursor-pointer">
                Add to Cart <CiShoppingCart className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feature;
