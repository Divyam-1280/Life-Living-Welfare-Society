import React from "react";
import "./../../index.css";
import Banner from "../../components/Banner";
import Banner_img from "./../../assets/welfareBanner.jpg";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

import Welfare1 from "./../../assets/welfare1.jpeg";
import Welfare2 from "./../../assets/welfare2.jpeg";
import Welfare3 from "./../../assets/welfare3.jpeg";
import Welfare4 from "./../../assets/welfare4.jpeg";
import Welfare5 from "./../../assets/welfare5.jpeg";
import Welfare6 from "./../../assets/welfare6.jpeg";

const programs = [
  {
    emoji: "",
    title: "MSME Promotion Workshop",
    description:
      "In collaboration with the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India, we have conducted workshops to promote and support MSMEs. These workshops provide aspiring entrepreneurs and small business owners with valuable insights into business development, access to funding, and government schemes available for MSMEs.",
    bg: "bg-purple-50",
  },
  {
    emoji: "",
    title: "Voting Promotion Campaigns",
    description:
      "Recognizing the importance of active civic participation, Life Living Welfare Society has launched campaigns to promote voting among the populace. Our campaigns focus on raising awareness about the significance of voting, the electoral process, and the impact of every vote on shaping the future of the community and the nation. Through informational sessions we encourage citizens to exercise their right to vote and engage in the democratic process.",
    bg: "bg-white",
  },
  {
    emoji: "",
    title: "Folksong Tradition Workshops",
    description:
      "To preserve and promote cultural heritage, we have organized workshops to revive the tradition of folksongs. These workshops aim to educate people about the rich history and cultural significance of folksongs, encouraging them to embrace and pass on this tradition. Participants learn about the various styles and forms of folksongs, engage in singing sessions, and connect with local folk artists.",
    bg: "bg-purple-50",
  },
  {
    emoji: "",
    title: "Free Prasad Distribution",
    description:
      "As part of our commitment to community support and religious harmony, we have conducted numerous free prasad distribution events for devotees visiting Prayagraj. These events provide devotees with free prasad, fostering a sense of community and goodwill. This initiative not only supports the religious sentiments of the community but also promotes inclusivity and shared cultural experiences.",
    bg: "bg-white",
  },
];

const photos = [Welfare1, Welfare3, Welfare2, Welfare4, Welfare5, Welfare6];

const Welfare = () => {
  return (
    <div className="bg-white">
      {/* Banner */}
      <Banner
        name="Welfare"
        image={Banner_img}
        subtitle="Building stronger communities together"
      />

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-10" data-aos="fade-up">
        <p className="text-lg md:text-xl text-gray-700 font-Niramit leading-relaxed text-center max-w-4xl mx-auto">
          Life Living Welfare Society is dedicated to the holistic development of communities,
          focusing on societal welfare initiatives that promote economic growth, cultural
          preservation, civic engagement, and community support.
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
                    alt={`Welfare activity ${index + 1}`}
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
            Support Our Welfare Programs
          </h2>
          <p className="text-emerald-50 text-base md:text-lg font-Niramit leading-relaxed max-w-3xl mx-auto mb-4">
            Help us strengthen communities, preserve culture, and empower citizens across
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

export default Welfare;
