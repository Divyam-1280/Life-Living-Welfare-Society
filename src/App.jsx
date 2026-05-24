import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Home from "./Home/Home";
import About from "./About/About";
import Gallery from "./Gallery/Gallery";
import Sponsors from "./Sponsors/Sponsors";
import Donate from "./Donate/Donate";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Education from "./Activities/Education/Education";
import Environment from "./Activities/Environment/Environment";
import WaterConservation from "./Activities/WaterConservation/WaterConservation";
import Healthcare from "./Activities/Healthcare/Healthcare";
import Welfare from "./Activities/Welfare/Welfare";

import Mission from "./Mission/Mission";
import Documents from "./Documents/Documents";
import NotFound from "./components/NotFound";

AOS.init();

const App = () => {
  return (
    <BrowserRouter>
      <div>

        <Navbar />

        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/mentors" element={<Sponsors />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/activities/education" element={<Education />} />
          <Route path="/activities/environment" element={<Environment />} />
          <Route path="/activities/water-conservation" element={<WaterConservation />} />
          <Route path="/activities/healthcare" element={<Healthcare />} />
          <Route path="/activities/welfare" element={<Welfare />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
