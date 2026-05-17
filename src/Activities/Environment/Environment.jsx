import React from "react";
import "./../../index.css";
import Banner from "../../components/Banner";
import Banner_img from "./../../assets/environmentBanner.jpg";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import Environment1 from "./../../assets/environment1.jpeg";
import Environment2 from "./../../assets/environment2.jpeg";
import Environment3 from "./../../assets/environment3.jpeg";
import Environment4 from "./../../assets/environment4.jpeg";
import Environment5 from "./../../assets/environment5.jpeg";
import Environment6 from "./../../assets/environment6.jpeg";

const Environment = () => {
  return (
    <div>
      <Banner name="Environment" image={Banner_img} />
      <div className="w-full h-full flex flex-col md:flex-row">
        <div className="h-full md:w-[70%] w-full text-justify font-Niramit p-10">
          Life Living Welfare Society is deeply committed to promoting
          environmental sustainability and awareness. Our initiatives aim to
          educate communities about the importance of environmental conservation
          and to take practical steps towards a greener future.
          <br />
          <br />
          <h4 className="font-semibold">
            Workshops on World Earth Day and World Water Day :{" "}
          </h4>{" "}
          To celebrate and raise awareness about World Earth Day and World Water
          Day, we have conducted numerous workshops in schools. These workshops
          are designed to educate young minds about the significance of these
          global observances. Through interactive sessions, presentations, and
          hands-on activities, students learn about the importance of protecting
          our planet, conserving water resources, and adopting sustainable
          practices. These workshops foster a sense of environmental
          responsibility and empower students to become active participants in
          environmental conservation.
          <br />
          <br />
          <h4 className="font-semibold">
            Workshops on Natural Farming :{" "}
          </h4>{" "}
          Recognizing the critical role that sustainable agriculture plays in
          environmental conservation, Life Living Welfare Society has organized
          workshops for farmers on natural farming practices. We held two
          workshops featuring agricultural professors from Banaras Hindu
          University (BHU), who shared their expertise on natural farming
          techniques. These workshops provided farmers with valuable knowledge
          on sustainable agricultural practices, reducing reliance on chemical
          fertilizers and pesticides, and enhancing soil health. By promoting
          natural farming, we aim to support sustainable agriculture and improve
          the livelihoods of farmers while protecting the environment. <br />
          <br />
          <h4 className="font-semibold">Tree Plantation Drive : </h4>
          In our efforts to combat deforestation and promote green spaces, we
          have also conducted a tree plantation drive. This initiative involved
          the community in planting trees in various locations, including
          schools, parks, and public spaces. Tree planting is a simple yet
          powerful way to combat climate change, improve air quality, and create
          healthier environments. Our tree plantation drive not only contributes
          to reforestation efforts but also raises awareness about the
          importance of trees and encourages community involvement in
          environmental stewardship.
        </div>
        <div className="h-full md:w-[30%] w-full py-1 md:my-auto md:py-10 photo-provider  flex items-center justify-evenly flex-wrap gap-1 md:gap-4">
          <PhotoProvider>
            <PhotoView src={Environment1}>
              <img src={Environment1} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Environment2}>
              <img src={Environment2} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Environment3}>
              <img src={Environment3} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Environment4}>
              <img src={Environment4} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Environment5}>
              <img src={Environment5} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Environment6}>
              <img src={Environment6} className="min-h-[150px] w-[200px]" />
            </PhotoView>
          </PhotoProvider>
        </div>
      </div>
    </div>
  );
};

export default Environment;
