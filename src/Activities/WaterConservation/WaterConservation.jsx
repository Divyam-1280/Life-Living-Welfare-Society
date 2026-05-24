import React from "react";
import "./../../index.css";
import Banner from "../../components/Banner";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

const programs = [
  {
    emoji: "",
    title: "Community Water Saving Campaigns",
    description:
      "Understanding that every drop counts, Life Living Welfare Society has launched extensive campaigns focused on community water conservation. We educate households and local businesses on efficient water usage, detecting leaks, and adopting practices that significantly reduce daily water wastage. By transforming habits at the grassroots level, we help communities build a sustainable and water-secure future.",
    bg: "bg-blue-50",
  },
  {
    emoji: "",
    title: "Rainwater Harvesting & Ground Water Recharging",
    description:
      "To combat the depletion of the water table, we actively promote and assist in the setup of rainwater harvesting systems in residential and community buildings. Our initiatives also include organizing workshops to educate farmers and rural populations on the importance of groundwater recharging and sustainable irrigation techniques, ensuring that vital water resources are preserved for future generations.",
    bg: "bg-white",
  },
];

const photos = [
  "/water conservation/water 1.jpg",
  "/water conservation/water 2.jpg",
  "/water conservation/water 3.jpg",
  "/water conservation/water 4.jpg",
  "/water conservation/water 5.jpg",
];

const WaterConservation = () => {
  return (
    <div className="bg-white">
      {/* Banner */}
      <Banner
        name="Water Conservation"
        image="/water conservation/water 5.jpg"
        subtitle="Preserving every drop for a sustainable tomorrow"
      />

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-10" data-aos="fade-up">
        <p className="text-lg md:text-xl text-gray-700 font-Niramit leading-relaxed text-center max-w-4xl mx-auto">
          Life Living Welfare Society is committed to protecting our most precious natural resource. Our water conservation initiatives focus on raising awareness, implementing practical water-saving solutions, and driving community action to secure a sustainable water future for generations to come.
        </p>
      </section>

      {/* Program Cards */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pb-8 md:pb-10">
        <h2
          className="font-Poppins text-2xl md:text-3xl font-bold text-gray-800 text-center mb-6"
          data-aos="fade-up"
        >
          Our Initiatives
        </h2>
        <div className="flex flex-col gap-6">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`${program.bg} rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300`}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="flex items-start gap-4 md:gap-6">
                <span className="text-4xl md:text-5xl flex-shrink-0 mt-1">{program.emoji}</span>
                <div>
                  <h3 className="font-Poppins text-xl md:text-2xl font-semibold text-gray-800 mb-3">
                    {program.title}
                  </h3>
                  <p className="font-Niramit text-base md:text-lg text-gray-600 leading-relaxed text-justify">
                    {program.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-gray-50 py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2
            className="font-Poppins text-2xl md:text-3xl font-bold text-gray-800 text-center mb-6"
            data-aos="fade-up"
          >
            Gallery
          </h2>
          <PhotoProvider>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
              {photos.map((photo, index) => (
                <PhotoView key={index} src={photo}>
                  <img
                    src={photo}
                    alt={`Water Conservation activity ${index + 1}`}
                    className="w-full h-48 md:h-64 lg:h-48 object-cover rounded-xl cursor-pointer hover:scale-[1.03] transition-transform duration-300 shadow-md"
                    data-aos="zoom-in"
                    data-aos-delay={index * 80}
                  />
                </PhotoView>
              ))}
            </div>
          </PhotoProvider>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-gradient-to-r from-slate-800 to-slate-900 py-10 md:py-12 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-slate-600/20 rounded-full blur-3xl -ml-20 -mt-20"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-700/30 rounded-full blur-3xl -mr-20 -mb-20"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6" data-aos="fade-up">
          <span className="text-5xl block mb-4"></span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-Poppins mb-4">
            Support Our Conservation Efforts
          </h2>
          <p className="text-blue-50 text-base md:text-lg font-Niramit leading-relaxed max-w-3xl mx-auto mb-4">
            Help us protect vital water resources and educate communities on sustainable practices. Your support is crucial for our planet's future.
          </p>
          <a
            href="/donate"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-10 rounded-full text-lg shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            Donate Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default WaterConservation;
