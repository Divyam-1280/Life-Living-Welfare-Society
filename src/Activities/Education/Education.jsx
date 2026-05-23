import React from "react";
import "./../../index.css";
import Banner from "../../components/Banner";
import Banner_img from "./../../assets/educationBanner.jpg";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import Education1 from "./../../assets/education.jpeg";
import Education2 from "./../../assets/education2.jpeg";
import Education3 from "./../../assets/education3.jpeg";
import Education4 from "./../../assets/education4.jpeg";
import Education5 from "./../../assets/education5.jpeg";
import Education6 from "./../../assets/education6.jpeg";

const programs = [
  {
    emoji: "",
    title: "National Science Day Celebrations",
    description:
      "Our National Science Day programs ignite curiosity and passion for science among children. Through interactive exhibitions, hands-on experiments, and engaging workshops, we make science accessible and exciting, encouraging critical thinking and exploration.",
    bg: "bg-blue-50",
  },
  {
    emoji: "",
    title: "Road Safety Programs",
    description:
      "Our Road Safety Program educates children and the community on fundamental road safety principles. Through interactive sessions and demonstrations, we teach the importance of traffic rules, helmet and seatbelt use, and safe road navigation, fostering responsible future drivers and pedestrians.",
    bg: "bg-white",
  },
  {
    emoji: "",
    title: "Future Program: Funding School & Coaching Education",
    description:
      "A key focus for the future is our planned program to fund school and coaching education for underprivileged children. We are currently in the preparation phase of this initiative, which aims to cover school fees, textbooks, uniforms, and essential supplies, as well as partner with coaching centers to provide supplementary support. This program is designed to alleviate financial burdens and create a stable learning environment, empowering children to succeed academically and professionally.",
    bg: "bg-blue-50",
  },
];

const photos = [Education1, Education2, Education3, Education4, Education5, Education6];

const Education = () => {
  return (
    <div className="bg-white">
      {/* Banner */}
      <Banner
        name="Education"
        image={Banner_img}
        subtitle="Empowering minds through knowledge and learning"
      />

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-10" data-aos="fade-up">
        <p className="text-lg md:text-xl text-gray-700 font-Niramit leading-relaxed text-center max-w-4xl mx-auto">
          At Life Living Welfare Society, we are dedicated to fostering educational opportunities
          for all, particularly underprivileged children. Our initiatives aim to bridge educational
          gaps and provide essential resources to empower young minds.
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
                    alt={`Education activity ${index + 1}`}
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
      <section className="py-8 md:py-10 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="font-Poppins text-2xl md:text-3xl font-bold text-white mb-4">
            Support Our Education Programs
          </h2>
          <p className="text-blue-100 text-lg mb-5 font-Inter">
            Help us empower underprivileged children with the gift of education. Every
            contribution makes a difference.
          </p>
          <a
            href="/donate"
            className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-full text-lg hover:bg-blue-50 transition-colors duration-300 shadow-lg"
          >
            Donate Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default Education;
