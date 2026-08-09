import React from "react";

const TrustedPartenars = ({ partenars }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full max-w-6xl mx-auto">
      {partenars.map((partenar) => (
        <div
          key={partenar.id}
          className="bg-white border border-cream-300 p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
        >
          <div className="bg-wine-600 rounded-full flex items-center justify-center mb-4 w-20 h-20 text-2xl font-serif text-cream-100 font-bold shadow-lg">
            {partenar.logo}
          </div>
          <h1 className="text-base mb-1 font-serif text-wine-900 font-bold">
            {partenar.companyName}
          </h1>
          <p className="text-sm font-serif text-plum-500">{partenar.catagories}</p>
        </div>
      ))}
    </div>
  );
};

export default TrustedPartenars;
