import React from "react";
import CarouselHome from "../components/Carousel";
import { Link } from "react-router-dom";
import HomeCard from "../components/HomeCard";
import "./../index.css";
import Education from "./../assets/book.svg";
import Healthcare from "./../assets/healthcare.svg";
import Environment from "./../assets/planting.svg";
import Welfare from "./../assets/charity.svg";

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
    name: "Societal Welfare",
    link: "/activities/welfare",
    icon: Welfare,
  },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      <CarouselHome />

      {/* About Section with Premium Design */}
      <div className="w-full bg-gradient-to-b from-white via-gray-50 to-white py-16 md:py-24">
        <div className="w-[85%] md:w-[75%] mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Transforming Lives Together
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-orange-500 mx-auto rounded-full"></div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-gray-100 relative overflow-hidden">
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
              className="donate_link flex justify-center mt-12"
              to="/donate">
              <button className="button_donate shadow-2xl">
                ❤️ Donate Now
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Our Impact Section */}
      <div className="w-full bg-gradient-to-b from-white to-gray-50 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent font-Poppins">
            Our Impact
          </h2>
          <p className="text-gray-600 text-lg md:text-xl font-Inter max-w-2xl mx-auto px-4">
            Discover the areas where we're making a difference in people's lives
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-emerald-500 via-orange-500 to-purple-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="flex flex-wrap gap-6 md:gap-8 items-stretch justify-center max-w-6xl mx-auto px-4 pb-12">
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
    </div>
  );
};

export default Home;
