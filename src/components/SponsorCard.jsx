import React from "react";

const SponsorCard = ({ name, position, photo }) => {
  return (
    <div className="group md:w-[550px] md:h-[220px] w-[350px] h-[160px] rounded-2xl flex document_card overflow-hidden hover:scale-[1.03] transition-all duration-500 bg-gradient-to-br from-white to-gray-50 border-2 border-emerald-100 hover:border-emerald-300">
      <div className="basis-[38%] flex items-center justify-center overflow-hidden relative">
        <img
          src={photo}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20"></div>
      </div>
      <div className="basis-[62%] flex flex-col items-center justify-center font-Poppins bg-gradient-to-br from-white via-emerald-50/30 to-blue-50/30 p-4 relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-blue-500"></div>

        <div className="px-4 flex items-center justify-center text-center">
          <h3 className="font-bold md:text-2xl text-base text-gray-900 group-hover:text-emerald-700 transition-colors">
            {name}
          </h3>
        </div>
        <div className="px-4 text-center mt-3 flex items-center font-Inter md:text-base text-xs justify-center text-gray-600 leading-relaxed">
          {position}
        </div>
      </div>
    </div>
  );
};

export default SponsorCard;
