import React from "react";
import "./../../index.css";
import Banner from "../../components/Banner";
import Banner_img from "./../../assets/healthcareBanner.jpg";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import Healthcare1 from "./../../assets/healthcare.jpeg";
import Healthcare2 from "./../../assets/healthcare2.jpeg";
import Healthcare3 from "./../../assets/healthcare3.jpeg";
import Healthcare4 from "./../../assets/healthcare4.jpeg";
import Healthcare5 from "./../../assets/healthcare5.jpeg";
import Healthcare6 from "./../../assets/healthcare6.jpeg";

const programs = [
  {
    emoji: "",
    title: "COVID-19 Prevention Masks Distribution",
    description:
      "During the COVID-19 pandemic, Life Living Welfare Society responded promptly to the urgent need for protective measures. Recognizing the critical importance of masks in preventing the spread of the virus, we launched a large-scale initiative to distribute COVID-19 prevention masks. Throughout the waves of the pandemic, our team worked tirelessly to ensure that masks reached the most vulnerable populations, including those in remote and underserved areas. By providing these essential protective items, we helped reduce transmission rates and protect the health of our communities.",
    bg: "bg-emerald-50",
  },
  {
    emoji: "",
    title: "Free Healthcare Camps",
    description:
      "In addition to our COVID-19 response, we organized free healthcare camps to provide essential medical services to those in need. Although this was a one-time initiative due to available funds, these camps offered a range of healthcare services, including general health check-ups, diagnostic tests, and consultations with doctors and healthcare professionals. Our healthcare camps were designed to reach people who may not have easy access to medical facilities, ensuring they received the care they needed at a critical time. This initiative was instrumental in addressing health issues early on and providing guidance on maintaining good health practices.",
    bg: "bg-white",
  },
  {
    emoji: "",
    title: "Yoga Day Initiatives",
    description:
      "Promoting holistic health and mental well-being, Life Living Welfare Society actively organizes Yoga Day initiatives. These sessions are aimed at educating the community on the numerous physical and mental benefits of practicing yoga daily. By bringing people together for guided yoga sessions and awareness campaigns, we strive to build a healthier, more active, and stress-free community.",
    bg: "bg-emerald-50",
  },
];

const photos = [Healthcare3, Healthcare4, Healthcare5, Healthcare6, Healthcare1, Healthcare2, "/Yoga day/yoga 1.jpg", "/Yoga day/yoga 2.jpg"];

const Healthcare = () => {
  return (
    <div className="bg-white">
      {/* Banner */}
      <Banner
        name="Healthcare"
        image={Banner_img}
        subtitle="Bringing healthcare to every doorstep"
      />

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-10" data-aos="fade-up">
        <p className="text-lg md:text-xl text-gray-700 font-Niramit leading-relaxed text-center max-w-4xl mx-auto">
          Life Living Welfare Society is dedicated to improving the health and well-being of the
          communities we serve. Our healthcare initiatives focus on providing essential resources
          and services, particularly to those who lack access to quality healthcare.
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
                    alt={`Healthcare activity ${index + 1}`}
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
            Support Our Healthcare Initiatives
          </h2>
          <p className="text-emerald-50 text-base md:text-lg font-Niramit leading-relaxed max-w-3xl mx-auto mb-4">
            Help us bring essential medical services to underserved communities. Your support
            saves lives.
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

export default Healthcare;
