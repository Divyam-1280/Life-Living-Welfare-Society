import React from "react";
import { Link } from "react-router-dom";
import "./../index.css";

const HomeCard = ({ name, link, icon, className }) => {
  // Color mapping for each card type
  const colorMap = {
    "Education": {
      gradient: "from-blue-500 to-blue-700",
      shadow: "hover:shadow-[0_20px_50px_rgba(30,64,175,0.3)]",
      iconBg: "bg-blue-100",
      borderColor: "border-blue-500"
    },
    "Healthcare": {
      gradient: "from-orange-500 to-orange-700",
      shadow: "hover:shadow-[0_20px_50px_rgba(249,115,22,0.3)]",
      iconBg: "bg-orange-100",
      borderColor: "border-orange-500"
    },
    "Environment": {
      gradient: "from-emerald-500 to-emerald-700",
      shadow: "hover:shadow-[0_20px_50px_rgba(16,185,129,0.3)]",
      iconBg: "bg-emerald-100",
      borderColor: "border-emerald-500"
    },
    "Societal Welfare": {
      gradient: "from-purple-500 to-purple-700",
      shadow: "hover:shadow-[0_20px_50px_rgba(124,58,237,0.3)]",
      iconBg: "bg-purple-100",
      borderColor: "border-purple-500"
    }
  };

  const colors = colorMap[name] || colorMap["Education"];

  return (
    <Link
      className={`w-full md:w-[280px] h-[180px] md:h-[220px] rounded-2xl bg-white hover:bg-gradient-to-br ${colors.gradient} text-gray-900 hover:text-white border-2 ${colors.borderColor} impact_card_link flex flex-col items-center justify-center cursor-pointer group transition-all duration-500 ${colors.shadow} ${className}`}
      to={link}
    >
      <div className="flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-110">
        <div className={`${colors.iconBg} group-hover:bg-white/20 p-4 rounded-2xl mb-3 transition-all duration-500 group-hover:rotate-6`}>
          <img src={icon} className="w-[50px] h-[50px] md:w-[60px] md:h-[60px]" alt={name} />
        </div>
        <div className="font-bold font-Inter text-lg md:text-xl name transition-all duration-500 group-hover:drop-shadow-lg px-4 text-center">
          {name}
        </div>
      </div>
    </Link>
  );
};

export default HomeCard;
