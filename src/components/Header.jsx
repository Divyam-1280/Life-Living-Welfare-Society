import React from "react";
import "./../index.css";

const Header = () => {
  return (
    <div className="w-full header md:h-[110px] h-[200px] flex justify-center items-center">
      <div className="md:w-[70%] w-[85%] h-full mx-auto md:flex max-md:flex max-md:flex-col gap-5 justify-center items-center">
        <div className="logo size-[140px] md:size-[100px]"></div>
        <div className="flex flex-col font-Poppins text-white justify-center items-center md:items-start text-center md:text-left">
          <h1 className="font-bold header-text text-3xl md:text-5xl lg:text-6xl leading-tight">
            Life Living Welfare Society
          </h1>
          <p className="text-white/90 text-sm md:text-base mt-2 font-medium">
            Empowering Communities Since 2013
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
