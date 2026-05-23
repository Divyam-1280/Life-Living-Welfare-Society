import React from "react";
import "./../../index.css";
import Banner from "../../components/Banner";
import Banner_img from "./../../assets/environmentBanner.jpg";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import Environment1 from "./../../assets/environment1.jpeg";
import Environment2 from "./../../assets/environment2.jpeg";
import Environment3 from "./../../assets/environment3.jpeg";
import Environment4 from "./../../assets/environment4.jpeg";
import Environment5 from "./../../assets/environment5.jpeg";
import Environment6 from "./../../assets/environment6.jpeg";

const programs = [
  {
    emoji: "",
    title: "Workshops on World Earth Day & World Water Day",
    description:
      "To celebrate and raise awareness about World Earth Day and World Water Day, we have conducted numerous workshops in schools. These workshops are designed to educate young minds about the significance of these global observances. Through interactive sessions, presentations, and hands-on activities, students learn about the importance of protecting our planet, conserving water resources, and adopting sustainable practices. These workshops foster a sense of environmental responsibility and empower students to become active participants in environmental conservation.",
    bg: "bg-green-50",
  },
  {
    emoji: "",
    title: "Workshops on Natural Farming",
    description:
      "Recognizing the critical role that sustainable agriculture plays in environmental conservation, Life Living Welfare Society has organized workshops for farmers on natural farming practices. We held two workshops featuring agricultural professors from Banaras Hindu University (BHU), who shared their expertise on natural farming techniques. These workshops provided farmers with valuable knowledge on sustainable agricultural practices, reducing reliance on chemical fertilizers and pesticides, and enhancing soil health. By promoting natural farming, we aim to support sustainable agriculture and improve the livelihoods of farmers while protecting the environment.",
    bg: "bg-white",
  },
  {
    emoji: "",
    title: "Tree Plantation Drive",
    description:
      "In our efforts to combat deforestation and promote green spaces, we have also conducted a tree plantation drive. This initiative involved the community in planting trees in various locations, including schools, parks, and public spaces. Tree planting is a simple yet powerful way to combat climate change, improve air quality, and create healthier environments. Our tree plantation drive not only contributes to reforestation efforts but also raises awareness about the importance of trees and encourages community involvement in environmental stewardship.",
    bg: "bg-green-50",
  },
];

const photos = [
  Environment1,
  Environment2,
  Environment3,
  Environment4,
  Environment5,
  Environment6,
];

const Environment = () => {
  return (
    <div className="bg-white">
      {/* Banner */}
      <Banner
        name="Environment"
        image={Banner_img}
        subtitle="Nurturing nature for a sustainable tomorrow"
      />

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-10" data-aos="fade-up">
        <p className="text-lg md:text-xl text-gray-700 font-Niramit leading-relaxed text-center max-w-4xl mx-auto">
          Life Living Welfare Society is deeply committed to promoting environmental sustainability
          and awareness. Our initiatives aim to educate communities about the importance of
          environmental conservation and to take practical steps towards a greener future.
        </p>
      </section>

      {/* Program Cards */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pb-8 md:pb-10">
        <h2
          className="font-Poppins text-2xl md:text-3xl font-bold text-gray-800 text-center mb-6"
          data-aos="fade-up"
        >
          Our Programs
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
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {photos.map((photo, index) => (
                <PhotoView key={index} src={photo}>
                  <img
                    src={photo}
                    alt={`Environment activity ${index + 1}`}
                    className="w-full h-48 md:h-64 object-cover rounded-xl cursor-pointer hover:scale-[1.03] transition-transform duration-300 shadow-md"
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
            Support Our Environmental Initiatives
          </h2>
          <p className="text-emerald-50 text-base md:text-lg font-Niramit leading-relaxed max-w-3xl mx-auto mb-4">
            Join us in nurturing nature and building a sustainable future for the communities of
            Prayagraj and beyond.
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

export default Environment;
