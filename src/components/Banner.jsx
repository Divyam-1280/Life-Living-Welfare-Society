import React from "react";

const Banner = ({ name, image, subtitle }) => {
  return (
    <div className="relative w-full h-[220px] md:h-[280px] overflow-hidden">
      {/* Background Image */}
      <img
        src={image}
        alt={`${name} Banner`}
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />

      {/* Gradient Overlay — dark from bottom, subtle tint from top */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1
          className="font-Poppins text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide"
          style={{ textShadow: "2px 4px 12px rgba(0,0,0,0.6)" }}
        >
          {name}
        </h1>
        {subtitle && (
          <p
            className="mt-3 md:mt-4 text-base md:text-lg text-white/90 font-Inter max-w-2xl tracking-wide"
            style={{ textShadow: "1px 2px 8px rgba(0,0,0,0.5)" }}
          >
            {subtitle}
          </p>
        )}
        {/* Small decorative line */}
        <div className="mt-4 w-16 h-1 rounded-full bg-emerald-400" />
      </div>

      {/* Bottom Wave SVG */}
      <div className="absolute bottom-0 left-0 w-full leading-none">
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[30px] md:h-[40px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,30 1440,40 L1440,60 L0,60 Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  );
};

export default Banner;
