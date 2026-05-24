import React, { useState, useEffect, useRef } from "react";
import CarouselHome from "../components/Carousel";
import { Link } from "react-router-dom";
import HomeCard from "../components/HomeCard";
import "./../index.css";
import Education from "./../assets/book.svg";
import Healthcare from "./../assets/healthcare.svg";
import Environment from "./../assets/planting.svg";
import Water from "./../assets/water.svg";
import Welfare from "./../assets/charity.svg";

import education_photo from "./../assets/education.jpeg";
import healthcare_photo from "./../assets/healthcare5.jpeg";
import environment_photo from "./../assets/environment_photo.jpeg";
import welfare_photo from "./../assets/welfare_prashad.jpeg";
import societymeet from "./../assets/societymeet.jpeg";
import covid_mask from "./../assets/covid_mask.jpeg";

const impacts = [
  {
    name: "Education",
    link: "/activities/education",
    icon: Education,
  },
  {
    name: "Healthcare",
    link: "/activities/healthcare",
    icon: Healthcare,
  },
  {
    name: "Environment",
    link: "/activities/environment",
    icon: Environment,
  },
  {
    name: "Water Conservation",
    link: "/activities/water-conservation",
    icon: Water,
  },
  {
    name: "Societal Welfare",
    link: "/activities/welfare",
    icon: Welfare,
  },
];

const stats = [
  { icon: "", value: 10, suffix: "+", label: "Years of Service" },
  { icon: "", value: 5000, suffix: "+", label: "Lives Impacted" },
  { icon: "", value: 4, suffix: "", label: "Focus Areas" },
  { icon: "", value: 20, suffix: "+", label: "Programs Conducted" },
];

const photoHighlights = [
  { src: education_photo, label: "Education Initiatives" },
  { src: healthcare_photo, label: "Healthcare Camps" },
  { src: environment_photo, label: "Environment Conservation" },
  { src: welfare_photo, label: "Community Welfare" },
  { src: societymeet, label: "Society Meetings" },
  { src: covid_mask, label: "COVID-19 Relief" },
];

/* ─── Animated counter hook ─── */
const useCountUp = (end, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    let animationFrame;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      }
    };
    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);
  return count;
};

/* ─── StatCard component ─── */
const StatCard = ({ icon, value, suffix, label, isVisible }) => {
  const count = useCountUp(value, value > 100 ? 2000 : 1200, isVisible);
  return (
    <div
      className="flex flex-col items-center justify-center p-6"
      data-aos="zoom-in"
    >
      <span className="text-5xl mb-3">{icon}</span>
      <span className="text-4xl md:text-5xl font-extrabold font-Poppins text-white">
        {count}
        {suffix}
      </span>
      <span className="text-emerald-100 text-base md:text-lg font-Inter mt-2 text-center">
        {label}
      </span>
    </div>
  );
};

const Home = () => {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <CarouselHome />

      {/* ───────── About Section (existing) ───────── */}
      <div className="w-full bg-gradient-to-b from-white via-gray-50 to-white py-8 md:py-10">
        <div className="w-[85%] md:w-[75%] mx-auto">
          <div className="text-center mb-4">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Transforming Lives Together
            </h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto rounded-full"></div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 border-2 border-gray-100 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-100/50 to-transparent rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-orange-100/50 to-transparent rounded-full blur-3xl -z-10"></div>

            <p className="font-Inter text-base md:text-lg text-gray-700 leading-relaxed text-justify mb-6">
              <span className="text-2xl font-bold text-emerald-600">Established in 2013,</span> Life Living Welfare Society has been dedicated to
              creating positive change in disadvantaged communities. We operate in the
              fields of education, safety, healthcare, environment, and societal
              welfare. Our initiatives range from raising awareness about social
              issues to providing free health checkups, educating underprivileged
              sections of society and promoting cultural values and activities.
            </p>

            <p className="font-Inter text-base md:text-lg text-gray-700 leading-relaxed text-justify">
              Due to our limited availability of resources, making a
              significant impact is a monumental task, which is why we need <span className="font-bold text-orange-600">your
                support</span> to bring about positive changes and help thousands of people
              live dignified lives. Donate to the cause to help us create a better
              future for the needy.
            </p>

            <Link
              className="donate_link flex justify-center mt-6"
              to="/donate">
              <button className="button_donate shadow-2xl">
                Donate Now
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ───────── Our Impact Section (existing) ───────── */}
      <div className="w-full bg-gradient-to-b from-white to-gray-50 py-8 md:py-10">
        <div className="text-center mb-6">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-gray-800 font-Poppins">
            Our Impact
          </h2>
          <p className="text-gray-600 text-lg md:text-xl font-Inter max-w-2xl mx-auto px-4">
            Discover the areas where we're making a difference in people's lives
          </p>
          <div className="w-32 h-1 bg-emerald-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="flex flex-wrap gap-6 md:gap-8 items-stretch justify-center max-w-6xl mx-auto px-4 pb-6">
          {impacts.map((impact, index) => (
            <HomeCard
              key={index}
              name={impact.name}
              link={impact.link}
              icon={impact.icon}
              className={impact.name}
            />
          ))}
        </div>
      </div>

      {/* ───────── NEW SECTION 1: Impact Statistics ───────── */}
      <div
        ref={statsRef}
        className="w-full bg-slate-800 py-10 md:py-12"
      >
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white font-Poppins mb-3">
            Our Journey in Numbers
          </h2>
          <p className="text-emerald-100 text-lg font-Inter max-w-xl mx-auto px-4">
            A decade of relentless service towards building a better tomorrow
          </p>
          <div className="w-24 h-1 bg-orange-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto px-6">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} isVisible={statsVisible} />
          ))}
        </div>
      </div>

      {/* ───────── NEW SECTION 2: Photo Highlights Grid ───────── */}
      <div className="w-full bg-gradient-to-b from-gray-50 to-white py-8 md:py-10">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 font-Poppins mb-3">
            Photo Highlights
          </h2>
          <p className="text-gray-600 text-lg font-Inter max-w-xl mx-auto px-4">
            Glimpses of our work across communities in Uttar Pradesh
          </p>
          <div className="w-24 h-1 bg-emerald-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto px-4 md:px-6">
          {photoHighlights.map((photo, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden group shadow-lg aspect-[4/3]"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <img
                src={photo.src}
                alt={photo.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-semibold text-sm md:text-base font-Inter">
                  {photo.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ───────── NEW SECTION 3: Call-to-Action Banner ───────── */}
      <div className="w-full bg-gradient-to-r from-slate-800 to-slate-900 py-10 md:py-12">
        <div
          className="max-w-4xl mx-auto text-center px-6"
          data-aos="fade-up"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white font-Poppins mb-4 leading-tight">
            Join Our Mission to Transform Lives
          </h2>
          <p className="text-emerald-100 text-base md:text-lg font-Inter max-w-2xl mx-auto mb-5 leading-relaxed">
            Every contribution matters. Whether you volunteer your time, share our
            story, or make a donation — you become a part of our movement to uplift
            the underprivileged communities of Prayagraj and beyond. Together, we
            can build a future where everyone has access to education, healthcare,
            and opportunity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link to="/donate">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                Donate Now
              </button>
            </Link>
            <Link to="/about">
              <button className="bg-white/10 backdrop-blur-sm border-2 border-white text-white font-bold py-3 px-8 rounded-full text-lg shadow-xl transition-all duration-300 hover:bg-white hover:text-emerald-700 hover:scale-105">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
