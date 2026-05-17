import React from "react";
import LifeLiving from "./../assets/lifeliving.png";
import "./../index.css";
import { Link } from "react-router-dom";
import { HiDocumentText } from "react-icons/hi";

const DocumentCard = ({ name, link }) => {
  return (
    <Link
      to={link}
      target="_blank"
      className="group w-[320px] h-[110px] rounded-2xl document_card flex document_link hover:text-gray-900 overflow-hidden bg-gradient-to-br from-white to-emerald-50 border-2 border-emerald-100 hover:border-emerald-400 transition-all duration-500 hover:shadow-[0_10px_30px_rgba(16,185,129,0.2)]"
    >
      <div className="w-full h-full flex">
        <div className="basis-1/3 bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center p-3 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 group-hover:scale-150 transition-transform duration-700"></div>
          <img
            src={LifeLiving}
            alt="Society Logo"
            className="max-w-full max-h-full object-contain z-10 group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="basis-2/3 flex items-center justify-center font-Poppins text-base md:text-lg font-bold px-4 text-center relative">
          <HiDocumentText className="absolute top-2 right-2 text-emerald-500 text-xl opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300" />
          <span className="group-hover:text-emerald-700 transition-colors">
            {name}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default DocumentCard;
