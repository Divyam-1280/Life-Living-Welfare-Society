import React from "react";
import lifeliving from "./../assets/lifeliving.png";
import guru from "./../assets/guru_prasad.jpeg";
import triveni from "./../assets/triveni.jpeg";
import anshul from "./../assets/anshul.jpeg";
import SponsorCard from "../components/SponsorCard";
import vijai from "./../assets/vijai.jpeg";
import anirudh from "./../assets/anirudh.jpeg";

const Sponsors = () => {
  return (
    <div className="h-[130vh] pt-10 flex items-center justify-evenly flex-wrap">
      <SponsorCard
        name={"Prof. Guru Prasad Singh"}
        position={`Professor in Dept. of Animal Husbandry and Dairy, BHU. \n Member, Board of Directors, National Dairy Develeopment Board, Govt. of India`}
        photo={guru}
      />
      <SponsorCard
        name={"Triveni Lal Srivastava"}
        position={`Retired Principal - Shivaji Inter College, Kaushambi \n Former Member of Madhyamik Shiksha Parishad, Uttar Pradesh`}
        photo={triveni}
      />
      <SponsorCard
        name={"Dr. Shambhunath Tripathi"}
        position={
          "Retired Principal - Triveni Sanskrit Mahavidyalay \n Mahamantri - Vishwa Sanskrit Sansthanam, Prayagraj"
        }
        photo={anshul}
      />
      <SponsorCard
        name={"Dr. Vijai Krishna"}
        position={
          "Assistant Professor in Department of Environmental Science (Environmental Technology), BHU"
        }
        photo={vijai}
      />
      <SponsorCard
        name={"Dr. Anirudh Singh"}
        position={
          "Assistant Professor, Mohd. Hasan PG College, Jaunpur \n Author - Gandhari Pattiyan"
        }
        photo={anirudh}
      />
    </div>
  );
};

export default Sponsors;
