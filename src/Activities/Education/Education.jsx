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

const Education = () => {
  return (
    <div>
      <Banner name="Education" image={Banner_img} />
      <div className="w-full h-full flex flex-col md:flex-row">
        <div className="h-full md:w-[70%] w-full text-justify font-Niramit text-lg p-10">
          At Life Living Welfare Society, we are dedicated to fostering
          educational opportunities for all, particularly underprivileged
          children. Our initiatives aim to bridge educational gaps and provide
          essential resources to empower young minds.
          <br />
          <br />
          <h4 className="font-semibold">
            National Science Day Celebrations :{" "}
          </h4>
          Our National Science Day programs ignite curiosity and passion for
          science among children. Through interactive exhibitions, hands-on
          experiments, and engaging workshops, we make science accessible and
          exciting, encouraging critical thinking and exploration.
          <br />
          <br />
          <h4 className="font-semibold">Road Safety Programs : </h4>
          Our Road Safety Program educates children and the community on
          fundamental road safety principles. Through interactive sessions and
          demonstrations, we teach the importance of traffic rules, helmet and
          seatbelt use, and safe road navigation, fostering responsible future
          drivers and pedestrians. <br />
          <br />
          <h4 className="font-semibold">
            Future Program: Funding School and Coaching Education{" "}
          </h4>
          A key focus for the future is our planned program to fund school and
          coaching education for underprivileged children. We are currently in
          the preparation phase of this initiative, which aims to cover school
          fees, textbooks, uniforms, and essential supplies, as well as partner
          with coaching centers to provide supplementary support. This program
          is designed to alleviate financial burdens and create a stable
          learning environment, empowering children to succeed academically and
          professionally.
        </div>
        <div className="h-full md:w-[30%] w-full py-1 md:my-auto md:py-10 photo-provider  flex items-center justify-evenly flex-wrap gap-1 md:gap-4">
          <PhotoProvider>
            <PhotoView src={Education1}>
              <img src={Education1} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Education2}>
              <img src={Education2} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Education3}>
              <img src={Education3} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Education4}>
              <img src={Education4} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Education5}>
              <img src={Education5} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Education6}>
              <img src={Education6} className="min-h-[150px] w-[200px]" />
            </PhotoView>
          </PhotoProvider>
        </div>
      </div>
    </div>
  );
};

export default Education;
