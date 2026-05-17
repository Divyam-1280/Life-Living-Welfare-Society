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

const Healthcare = () => {
  return (
    <div>
      <Banner name="Healthcare" image={Banner_img} />
      <div className="w-full h-full flex flex-col md:flex-row">
        <div className="h-full md:w-[70%] w-full text-justify font-Niramit text-lg p-10">
          Life Living Welfare Society is dedicated to improving the health and
          well-being of the communities we serve. Our healthcare initiatives
          focus on providing essential resources and services, particularly to
          those who lack access to quality healthcare. <br />
          <br />
          <h4 className="font-semibold">
            COVID-19 Prevention Masks Distribution :{" "}
          </h4>{" "}
          During the COVID-19 pandemic, Life Living Welfare Society responded
          promptly to the urgent need for protective measures. Recognizing the
          critical importance of masks in preventing the spread of the virus, we
          launched a large-scale initiative to distribute COVID-19 prevention
          masks. Throughout the waves of the pandemic, our team worked
          tirelessly to ensure that masks reached the most vulnerable
          populations, including those in remote and underserved areas. By
          providing these essential protective items, we helped reduce
          transmission rates and protect the health of our communities.
          <br />
          <br />
          <h4 className="font-semibold">Free Healthcare Camps : </h4> In
          addition to our COVID-19 response, we organized free healthcare camps
          to provide essential medical services to those in need. Although this
          was a one-time initiative due to available funds, these camps offered
          a range of healthcare services, including general health check-ups,
          diagnostic tests, and consultations with doctors and healthcare
          professionals. Our healthcare camps were designed to reach people who
          may not have easy access to medical facilities, ensuring they received
          the care they needed at a critical time. This initiative was
          instrumental in addressing health issues early on and providing
          guidance on maintaining good health practices.
        </div>
        <div className="h-full md:w-[30%] w-full py-1 md:py-10 md:my-auto photo-provider  flex items-center justify-evenly flex-wrap gap-1 md:gap-4">
          <PhotoProvider>
            <PhotoView src={Healthcare3}>
              <img src={Healthcare3} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Healthcare4}>
              <img src={Healthcare4} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Healthcare5}>
              <img src={Healthcare5} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Healthcare6}>
              <img src={Healthcare6} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Healthcare1}>
              <img src={Healthcare1} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Healthcare2}>
              <img src={Healthcare2} className="min-h-[150px] w-[200px]" />
            </PhotoView>
          </PhotoProvider>
        </div>
      </div>
    </div>
  );
};

export default Healthcare;
