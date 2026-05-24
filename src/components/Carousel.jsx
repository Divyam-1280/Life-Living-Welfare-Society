import Carousel from "react-bootstrap/Carousel";
import { Link } from "react-router-dom";
import agriculture from "./../assets/environment5.jpeg";
import healthcare from "./../assets/healthcare5.jpeg";
import welfare from "./../assets/education4.jpeg";
import "./../index.css"; // Ensure custom carousel styles are loaded

function CarouselHome() {
  return (
    <div className="relative w-full overflow-hidden custom-carousel">
      <Carousel
        className="w-full h-[650px] md:h-[550px] shadow-2xl"
        controls={false}
        indicators={true}
        fade={false}
        interval={3000}
      >
        {/* Slide 1: Environment */}
        <Carousel.Item className="h-full">
          <div className="flex flex-col md:flex-row w-full h-[650px] md:h-[550px]">
            <div className="w-full md:w-2/3 h-[50%] md:h-full relative">
              <img
                src={agriculture}
                className="w-full h-full object-cover"
                alt="Environment"
              />
              <div className="hidden md:block absolute top-0 right-0 bottom-0 w-48 bg-gradient-to-r from-transparent to-slate-800"></div>
              <div className="md:hidden absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-800 to-transparent"></div>
            </div>
            <div className="w-full md:w-1/3 h-[50%] md:h-full bg-slate-800 flex items-center px-8 md:px-12 py-10 md:py-0">
              <div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white uppercase leading-tight md:leading-snug mb-6 tracking-wide drop-shadow-sm">
                  PROTECTING OUR ENVIRONMENT: CREATING A SUSTAINABLE FUTURE THROUGH ACTION
                </h2>
                <Link
                  to="/activities/environment"
                  className="bg-white text-gray-900 px-6 py-2.5 rounded-md font-bold text-sm md:text-base inline-block hover:bg-gray-100 transition-colors shadow-sm"
                >
                  Read Now
                </Link>
              </div>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 2: Healthcare */}
        <Carousel.Item className="h-full">
          <div className="flex flex-col md:flex-row w-full h-[650px] md:h-[550px]">
            <div className="w-full md:w-2/3 h-[50%] md:h-full relative">
              <img
                src={healthcare}
                className="w-full h-full object-cover"
                alt="Healthcare"
              />
              <div className="hidden md:block absolute top-0 right-0 bottom-0 w-48 bg-gradient-to-r from-transparent to-emerald-700"></div>
              <div className="md:hidden absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-emerald-700 to-transparent"></div>
            </div>
            <div className="w-full md:w-1/3 h-[50%] md:h-full bg-emerald-700 flex items-center px-8 md:px-12 py-10 md:py-0">
              <div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white uppercase leading-tight md:leading-snug mb-6 tracking-wide drop-shadow-sm">
                  HEALTHCARE FOR ALL: PROVIDING FREE MEDICAL AWARENESS TO COMMUNITIES
                </h2>
                <Link
                  to="/activities/healthcare"
                  className="bg-white text-gray-900 px-6 py-2.5 rounded-md font-bold text-sm md:text-base inline-block hover:bg-gray-100 transition-colors shadow-sm"
                >
                  Read Now
                </Link>
              </div>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 3: Education */}
        <Carousel.Item className="h-full">
          <div className="flex flex-col md:flex-row w-full h-[650px] md:h-[550px]">
            <div className="w-full md:w-2/3 h-[50%] md:h-full relative">
              <img
                src={welfare}
                className="w-full h-full object-cover"
                alt="Education"
              />
              <div className="hidden md:block absolute top-0 right-0 bottom-0 w-48 bg-gradient-to-r from-transparent to-teal-800"></div>
              <div className="md:hidden absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-teal-800 to-transparent"></div>
            </div>
            <div className="w-full md:w-1/3 h-[50%] md:h-full bg-teal-800 flex items-center px-8 md:px-12 py-10 md:py-0">
              <div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white uppercase leading-tight md:leading-snug mb-6 tracking-wide drop-shadow-sm">
                  EDUCATION EMPOWERS: RAISING AWARENESS AMONG UNDERPRIVILEGED SECTIONS
                </h2>
                <Link
                  to="/activities/education"
                  className="bg-white text-gray-900 px-6 py-2.5 rounded-md font-bold text-sm md:text-base inline-block hover:bg-gray-100 transition-colors shadow-sm"
                >
                  Read Now
                </Link>
              </div>
            </div>
          </div>
        </Carousel.Item>
        {/* Slide 4: Yoga Day */}
        <Carousel.Item className="h-full">
          <div className="flex flex-col md:flex-row w-full h-[650px] md:h-[550px]">
            <div className="w-full md:w-2/3 h-[50%] md:h-full relative">
              <img
                src="/Yoga day/yoga 1.jpg"
                className="w-full h-full object-cover"
                alt="Yoga Day"
              />
              <div className="hidden md:block absolute top-0 right-0 bottom-0 w-48 bg-gradient-to-r from-transparent to-indigo-700"></div>
              <div className="md:hidden absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-indigo-700 to-transparent"></div>
            </div>
            <div className="w-full md:w-1/3 h-[50%] md:h-full bg-indigo-700 flex items-center px-8 md:px-12 py-10 md:py-0">
              <div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white uppercase leading-tight md:leading-snug mb-6 tracking-wide drop-shadow-sm">
                  YOGA FOR WELLNESS: PROMOTING HOLISTIC HEALTH AND MENTAL WELL-BEING
                </h2>
                <Link
                  to="/activities/healthcare"
                  className="bg-white text-gray-900 px-6 py-2.5 rounded-md font-bold text-sm md:text-base inline-block hover:bg-gray-100 transition-colors shadow-sm"
                >
                  Read Now
                </Link>
              </div>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 5: Water Conservation */}
        <Carousel.Item className="h-full">
          <div className="flex flex-col md:flex-row w-full h-[650px] md:h-[550px]">
            <div className="w-full md:w-2/3 h-[50%] md:h-full relative">
              <img
                src="/water conservation/water 2.jpg"
                className="w-full h-full object-cover"
                alt="Water Conservation"
              />
              <div className="hidden md:block absolute top-0 right-0 bottom-0 w-48 bg-gradient-to-r from-transparent to-blue-800"></div>
              <div className="md:hidden absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-blue-800 to-transparent"></div>
            </div>
            <div className="w-full md:w-1/3 h-[50%] md:h-full bg-blue-800 flex items-center px-8 md:px-12 py-10 md:py-0">
              <div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white uppercase leading-tight md:leading-snug mb-6 tracking-wide drop-shadow-sm">
                  WATER CONSERVATION: PRESERVING EVERY DROP FOR A SUSTAINABLE TOMORROW
                </h2>
                <Link
                  to="/activities/water-conservation"
                  className="bg-white text-gray-900 px-6 py-2.5 rounded-md font-bold text-sm md:text-base inline-block hover:bg-gray-100 transition-colors shadow-sm"
                >
                  Read Now
                </Link>
              </div>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default CarouselHome;
