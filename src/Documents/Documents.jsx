import React from "react";

import DocumentCard from "../components/DocumentCard";

const documents = [
  {
    name: "NGO Profile",
    link: "https://drive.google.com/file/d/1OPAws-HLyJCgM7Y4azRq4Oc_GqpHQIRz/view?usp=drive_link",
  },
  {
    name: "CSR Letter",
    link: "https://drive.google.com/file/d/1x-oohjHDrB9bI6cqbuk5yOa9FjB4uDuv/view?usp=sharing",
  },
  {
    name: "80G",
    link: "https://drive.google.com/file/d/1pDfpqSP0YTSIVZYg_FoUUb96hmDq2Vj2/view?usp=drive_link",
  },
  {
    name: "12A",
    link: "https://drive.google.com/file/d/1PWBB2fiOLVKA8ebCv-4MPboHJy-1LHd1/view?usp=sharing",
  },
  {
    name: "PAN Card",
    link: "https://drive.google.com/file/d/19QzWjag66uG4QY_rSzA0dNi_Xtrk3wjA/view?usp=sharing",
  },
];

const Documents = () => {
  return (
    <div className="w-full flex md:flex-row flex-col md:h-[50vh] p-12 gap-12 items-center justify-around flex-wrap">
      {documents.map((document) => {
        return <DocumentCard name={document.name} link={document.link} />;
      })}
    </div>
  );
};

export default Documents;
