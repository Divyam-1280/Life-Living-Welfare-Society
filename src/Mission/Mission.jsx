import React from "react";
import "./../index.css";
import Donate from "../Donate/Donate";
import { Link } from "react-router-dom";

const Mission = () => {
  return (
    <div className="w-full px-[8%] max-md:mt-6 text-justify md:px-[20%] py-[2%] max-md:py-[5%] font-Niramit mission ">
      At Life Living Welfare Society, our mission is to foster an equitable,
      just, and prosperous society by empowering marginalized communities. We
      are committed to enhancing the lives of women, children, and youth through
      comprehensive programs in education, health, and livelihood. By focusing
      on self-dependence, we aim to create sustainable and lasting change.
      <br />
      <br />
      <h3>Key Objectives</h3>
      <br />
      <ol className="mission-list">
        <li>
          Quality Education for Village Children: <br />
          We believe education is the cornerstone of development. Our
          initiatives focus on providing quality education to children in remote
          village areas, ensuring they have the tools and opportunities to
          succeed.
        </li>
        <li>
          Health and Awareness for Rural Communities: <br />
          Health is a fundamental human right. We conduct health and awareness
          activities targeting rural women and children, promoting better health
          practices and access to essential healthcare services.
        </li>
        <li>
          Economic Empowerment for Youth:
          <br />
          Educated youth are the future leaders of our society. We facilitate
          economic activities that provide them with the skills and resources
          needed to secure sustainable livelihoods.
        </li>
        <li>
          Women Empowerment:
          <br />
          We empower women through self-help groups, providing them with the
          support and resources needed to achieve economic independence and
          participate actively in local governance.
        </li>
        <li>
          Agricultural Innovation and Economic Development:
          <br />
          Agriculture is the backbone of our economy. We promote innovation and
          collective action in the agricultural sector to boost economic
          development, especially in areas affected by climate change.
        </li>
        <li>
          Climate Change and Environmental Innovation:
          <br />
          We are dedicated to addressing the impacts of climate change. Our
          programs focus on sustainable farming practices and environmental
          innovations that protect and enhance our natural resources.
        </li>
      </ol>
      <br />
      <br />
      <h3>Thematic Areas of Focus</h3>
      <br />
      <ul className="thematic-areas">
        <li>Women Empowerment and Local Governance</li>
        <li>Community Health</li>
        <li>Integrated Child Development</li>
        <li>Livelihood</li>
        <li>Climate Change</li>
        <li>Agriculture</li>
      </ul>
      <br />
      <br />
      <h3>Experience and Collaborations</h3>
      <br />
      We bring extensive experience in various areas, including:
      <br />
      <br />
      <h4>Road Safety Programs</h4> In collaboration with the Ministry of Road
      Transport and Highways, we implement initiatives to improve road safety.
      <br />
      <br /> <h4>Micro, Small & Medium Enterprises (MSME)</h4> Working with the
      Ministry of MSMEs, we support the growth and development of small
      enterprises.
      <br />
      <br />
      <br />
      <h3>Vision</h3>
      <br />
      Our vision is to establish an equitable, just, and prosperous society
      where every individual, regardless of their background, has the
      opportunity to thrive and contribute to their community.
      <br />
      Join us in our mission to create a brighter, more equitable future for
      all. Your support can make a significant difference in the lives of those
      we serve. Together, we can transform communities and build a better world.
      <Link className="donate_link" to="/donate">
        <div className="button_donate mx-auto md:mt-16 mt-6 text-center">
          Donate
        </div>
      </Link>
    </div>
  );
};

export default Mission;
