import React from "react";

const Banner = ({ name, image }) => {
  return (
    <div className="relative w-full h-[180px]">
      <img
        src={image}
        alt="Banner Image"
        className="absolute min-w-full max-h-[180px] brightness-50 object-cover"
      />
      <h1 className="text-white absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
        {name}
      </h1>
    </div>
  );
};

export default Banner;
