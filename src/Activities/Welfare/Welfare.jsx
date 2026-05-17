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

const Welfare = () => {
  return (
    <div>
      <Banner name="Welfare" image={Banner_img} />
      <div className="w-full h-full flex flex-col md:flex-row">
        <div className="h-full md:w-[70%] w-full text-justify font-Niramit p-10">
          Life Living Welfare Society is dedicated to the holistic development
          of communities, focusing on societal welfare initiatives that promote
          economic growth, cultural preservation, civic engagement, and
          community support.
          <br />
          <br />
          <h4 className="font-semibold">MSME Promotion Workshop : </h4>In
          collaboration with the Ministry of Micro, Small and Medium Enterprises
          (MSME), Government of India, we have conducted workshops to promote
          and support MSMEs. These workshops provide aspiring entrepreneurs and
          small business owners with valuable insights into business
          development, access to funding, and government schemes available for
          MSMEs.
          <br />
          <br />
          <h4 className="font-semibold">Voting Promotion Campaigns : </h4>
          Recognizing the importance of active civic participation, Life Living
          Welfare Society has launched campaigns to promote voting among the
          populace. Our campaigns focus on raising awareness about the
          significance of voting, the electoral process, and the impact of every
          vote on shaping the future of the community and the nation. Through
          informational sessions we encourage citizens to exercise their right
          to vote and engage in the democratic process.
          <br />
          <br />
          <h4 className="font-semibold">Folksong Tradition Workshops : </h4> To
          preserve and promote cultural heritage, we have organized workshops to
          revive the tradition of folksongs. These workshops aim to educate
          people about the rich history and cultural significance of folksongs,
          encouraging them to embrace and pass on this tradition. Participants
          learn about the various styles and forms of folksongs, engage in
          singing sessions, and connect with local folk artists.
          <br />
          <br />
          <h4 className="font-semibold">Free Prasad Distribution : </h4> As part
          of our commitment to community support and religious harmony, we have
          conducted numerous free prasad distribution events for devotees
          visiting Prayagraj. These events provide devotees with free prasad,
          fostering a sense of community and goodwill. This initiative not only
          supports the religious sentiments of the community but also promotes
          inclusivity and shared cultural experiences.
        </div>
        <div className="h-full md:w-[30%] w-full py-1 md:py-10 photo-provider md:my-auto flex items-center justify-evenly flex-wrap gap-1 md:gap-4">
          <PhotoProvider>
            <PhotoView src={Welfare1}>
              <img src={Welfare1} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Welfare3}>
              <img src={Welfare3} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Welfare2}>
              <img src={Welfare2} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Welfare4}>
              <img src={Welfare4} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Welfare5}>
              <img src={Welfare5} className="min-h-[150px] w-[200px]" />
            </PhotoView>
            <PhotoView src={Welfare6}>
              <img src={Welfare6} className="min-h-[150px] w-[200px]" />
            </PhotoView>
          </PhotoProvider>
        </div>
      </div>
    </div>
  );
};

export default Welfare;
