import React from "react";
import "./../index.css";
import { Link } from "react-router-dom";

const objectives = [
  {
    icon: "",
    title: "Quality Education for Village Children",
    description:
      "We believe education is the cornerstone of development. Our initiatives focus on providing quality education to children in remote village areas, ensuring they have the tools and opportunities to succeed.",
  },
  {
    icon: "",
    title: "Health and Awareness for Rural Communities",
    description:
      "Health is a fundamental human right. We conduct health and awareness activities targeting rural women and children, promoting better health practices and access to essential healthcare services.",
  },
  {
    icon: "",
    title: "Economic Empowerment for Youth",
    description:
      "Educated youth are the future leaders of our society. We facilitate economic activities that provide them with the skills and resources needed to secure sustainable livelihoods.",
  },
  {
    icon: "",
    title: "Women Empowerment",
    description:
      "We empower women through self-help groups, providing them with the support and resources needed to achieve economic independence and participate actively in local governance.",
  },
  {
    icon: "",
    title: "Agricultural Innovation",
    description:
      "Agriculture is the backbone of our economy. We promote innovation and collective action in the agricultural sector to boost economic development, especially in areas affected by climate change.",
  },
  {
    icon: "",
    title: "Climate Change & Environmental Innovation",
    description:
      "We are dedicated to addressing the impacts of climate change. Our programs focus on sustainable farming practices and environmental innovations that protect and enhance our natural resources.",
  },
];

const thematicAreas = [
  "Women Empowerment",
  "Community Health",
  "Integrated Child Development",
  "Livelihood",
  "Climate Change",
  "Agriculture",
];

const Mission = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ───────── 1. Hero Section ───────── */}
      <div className="w-full bg-slate-800 pt-12 pb-20 md:pt-16 md:pb-24 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-slate-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-slate-700/30 rounded-full blur-3xl"></div>

        <div className="relative z-10 text-center px-6" data-aos="fade-up">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white font-Poppins mb-3 leading-tight">
            Our Mission & Vision
          </h1>
          <p className="text-emerald-100 text-lg md:text-xl font-Inter max-w-2xl mx-auto leading-relaxed">
            Empowering marginalized communities towards an equitable, just, and
            prosperous society through education, health, and livelihood.
          </p>
          <div className="w-24 h-1 bg-orange-400 mx-auto rounded-full mt-4"></div>
        </div>
      </div>

      {/* ───────── 2. Mission Statement Card ───────── */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 -mt-16 relative z-20" data-aos="fade-up">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl"></span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-Poppins">
              Our Mission
            </h2>
          </div>
          <p className="font-Niramit text-base md:text-lg text-gray-700 leading-relaxed text-justify">
            At Life Living Welfare Society, our mission is to foster an equitable,
            just, and prosperous society by empowering marginalized communities. We
            are committed to enhancing the lives of women, children, and youth through
            comprehensive programs in education, health, and livelihood. By focusing
            on self-dependence, we aim to create sustainable and lasting change in
            the communities we serve across Prayagraj and beyond.
          </p>
        </div>
      </div>

      {/* ───────── 3. Key Objectives ───────── */}
      <div className="w-full py-8 md:py-10">
        <div className="text-center mb-5 px-4" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 font-Poppins mb-3">
            Key Objectives
          </h2>
          <p className="text-gray-600 text-lg font-Inter max-w-xl mx-auto">
            Six pillars that guide every program and initiative we undertake
          </p>
          <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-6xl mx-auto px-4 md:px-6">
          {objectives.map((obj, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-5 md:p-6 border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform duration-300">
                {obj.icon}
              </span>
              <h3 className="text-lg md:text-xl font-bold text-slate-700 font-Poppins mb-3">
                {obj.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base font-Inter leading-relaxed">
                {obj.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ───────── 4. Thematic Areas ───────── */}
      <div className="w-full bg-white py-8 md:py-10">
        <div className="text-center mb-4 px-4" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-Poppins mb-3">
            Thematic Areas of Focus
          </h2>
          <p className="text-gray-600 text-lg font-Inter max-w-xl mx-auto">
            The domains where our efforts create the deepest impact
          </p>
          <div className="w-24 h-1 bg-emerald-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div
          className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto px-4"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {thematicAreas.map((area, index) => (
            <span
              key={index}
              className="bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold px-5 py-2.5 rounded-full text-sm md:text-base font-Inter hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-300 cursor-default"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      {/* ───────── 5. Experience & Collaborations ───────── */}
      <div className="w-full bg-gradient-to-b from-gray-50 to-white py-8 md:py-10">
        <div className="text-center mb-5 px-4" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-Poppins mb-3">
            Experience & Collaborations
          </h2>
          <p className="text-gray-600 text-lg font-Inter max-w-xl mx-auto">
            Partnering with government ministries to amplify our reach
          </p>
          <div className="w-24 h-1 bg-emerald-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-5xl mx-auto px-4 md:px-6">
          {/* Road Safety Card */}
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden"
            data-aos="fade-right"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-50 to-transparent rounded-full -mr-10 -mt-10"></div>
            <span className="text-4xl block mb-4"></span>
            <h3 className="text-xl font-bold text-gray-800 font-Poppins mb-2">
              Road Safety Programs
            </h3>
            <p className="text-sm text-slate-500 font-semibold font-Inter mb-3">
              In collaboration with Ministry of Road Transport & Highways
            </p>
            <p className="text-gray-600 text-base font-Inter leading-relaxed">
              We implement comprehensive road safety awareness initiatives across
              Prayagraj and surrounding districts, educating communities about
              traffic rules, helmet usage, and pedestrian safety to reduce
              accidents and save lives.
            </p>
          </div>

          {/* MSME Card */}
          <div
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden"
            data-aos="fade-left"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-50 to-transparent rounded-full -mr-10 -mt-10"></div>
            <span className="text-4xl block mb-4"></span>
            <h3 className="text-xl font-bold text-gray-800 font-Poppins mb-2">
              Micro, Small & Medium Enterprises
            </h3>
            <p className="text-sm text-slate-500 font-semibold font-Inter mb-3">
              In collaboration with Ministry of MSMEs
            </p>
            <p className="text-gray-600 text-base font-Inter leading-relaxed">
              Working alongside the Ministry of MSMEs, we support the growth and
              development of small enterprises by providing training, resources,
              and guidance to aspiring entrepreneurs from underprivileged
              backgrounds.
            </p>
          </div>
        </div>
      </div>

      {/* ───────── 6. Vision Section ───────── */}
      <div className="w-full bg-gradient-to-r from-slate-800 to-slate-900 py-10 md:py-12 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-slate-600/20 rounded-full blur-3xl -ml-20 -mt-20"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-700/30 rounded-full blur-3xl -mr-20 -mb-20"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6" data-aos="fade-up">
          <span className="text-5xl block mb-4"></span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-Poppins mb-4">
            Our Vision
          </h2>
          <p className="text-emerald-50 text-base md:text-lg font-Niramit leading-relaxed max-w-3xl mx-auto mb-4">
            Our vision is to establish an equitable, just, and prosperous society
            where every individual, regardless of their background, has the
            opportunity to thrive and contribute to their community.
          </p>
          <p className="text-emerald-100 text-base md:text-lg font-Niramit leading-relaxed max-w-3xl mx-auto">
            Join us in our mission to create a brighter, more equitable future for
            all. Your support can make a significant difference in the lives of those
            we serve. Together, we can transform communities and build a better world.
          </p>
        </div>
      </div>

      {/* ───────── 7. CTA ───────── */}
      <div className="w-full bg-white py-8 md:py-10">
        <div className="text-center px-4" data-aos="fade-up">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 font-Poppins mb-4">
            Ready to Make a Difference?
          </h3>
          <p className="text-gray-600 text-base md:text-lg font-Inter max-w-lg mx-auto mb-5">
            Your generosity fuels our programs and empowers communities across
            Prayagraj and beyond.
          </p>
          <Link to="/donate">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-10 rounded-full text-lg shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              Donate Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Mission;
