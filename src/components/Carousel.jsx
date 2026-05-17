import Carousel from "react-bootstrap/Carousel";
import civil from "./../assets/iitb.jpg";
import agriculture from "./../assets/environment5.jpeg";
import healthcare from "./../assets/healthcare5.jpeg";
import welfare from "./../assets/education4.jpeg";

function CarouselHome() {
  return (
    <div className="relative">
      <Carousel
        className="md:h-[650px] h-[450px] w-full overflow-hidden shadow-2xl"
        controls={true}
        indicators={true}
        fade
      >
        <Carousel.Item interval={4000}>
          <div className="relative md:h-[650px] h-[450px]">
            <img
              src={agriculture}
              className="md:h-[650px] h-[450px] min-w-full object-cover brightness-90"
              alt="Environment"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="max-w-4xl">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-4 drop-shadow-2xl">
                  🌱 Protecting Our Environment
                </h2>
                <p className="text-lg md:text-xl text-white/90 font-medium drop-shadow-lg">
                  Creating a sustainable future through environmental awareness and action
                </p>
              </div>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item interval={4000}>
          <div className="relative md:h-[650px] h-[450px]">
            <img
              src={healthcare}
              className="md:h-[650px] h-[450px] min-w-full object-cover brightness-90"
              alt="Healthcare"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="max-w-4xl">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-4 drop-shadow-2xl">
                  🏥 Healthcare for All
                </h2>
                <p className="text-lg md:text-xl text-white/90 font-medium drop-shadow-lg">
                  Providing free health checkups and medical awareness to communities
                </p>
              </div>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item interval={4000}>
          <div className="relative md:h-[650px] h-[450px]">
            <img
              src={welfare}
              className="md:h-[650px] h-[450px] min-w-full object-cover brightness-90"
              alt="Education"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="max-w-4xl">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-4 drop-shadow-2xl">
                  📚 Education Empowers
                </h2>
                <p className="text-lg md:text-xl text-white/90 font-medium drop-shadow-lg">
                  Raising awareness and educating underprivileged sections of society
                </p>
              </div>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default CarouselHome;
