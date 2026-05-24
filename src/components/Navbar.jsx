import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import { IoHomeSharp } from "react-icons/io5";
import { FaSearch, FaBars } from "react-icons/fa";
import "../index.css";
import { Link } from "react-router-dom";
import { NavDropdown } from "react-bootstrap";

function BasicExample() {
  const navbarCollapse = React.createRef();

  const handleNavClick = () => {
    if (navbarCollapse.current) {
      navbarCollapse.current.classList.remove("show");
    }
  };

  return (
    <Navbar
      expand="lg"
      variant="light"
      className="sticky top-0 z-50 bg-white shadow-sm py-2 md:py-3"
    >
      <Container className="max-w-[1440px] px-4 md:px-8">
        <Navbar.Brand as={Link} to="/" className="flex items-center gap-3 transition-transform duration-300">
          <div className="logo w-[50px] h-[50px] md:w-[60px] md:h-[60px] bg-center bg-contain bg-no-repeat rounded-full shadow-sm"></div>
          <div className="flex items-center hidden sm:flex">
            <span className="font-bold text-lg md:text-2xl text-gray-800 font-Playfair tracking-tight">
              Life Living Welfare Society
            </span>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 focus:ring-0 text-black">
          <FaBars size={26} color="#000000" />
        </Navbar.Toggle>
        
        <Navbar.Collapse ref={navbarCollapse} id="basic-navbar-nav" className="justify-content-end">
          <Nav className="align-items-center gap-2 md:gap-4 font-semibold mt-3 mt-lg-0">
            <Nav.Link
              as={Link}
              to="/mission"
              onClick={handleNavClick}
              className="text-gray-800 hover:text-[#e32726] transition-colors font-Inter text-sm md:text-base px-2"
            >
              Our Mission
            </Nav.Link>
            
            <NavDropdown
              title={<span className="text-gray-800 hover:text-[#e32726] transition-colors font-Inter text-sm md:text-base">Our Works</span>}
              id="navbarScrollingDropdown"
              className="px-2"
            >
              <NavDropdown.Item as={Link} to={"/activities/education"} onClick={handleNavClick}>
                Education
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to={"/activities/healthcare"} onClick={handleNavClick}>
                Healthcare
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to={"/activities/environment"} onClick={handleNavClick}>
                Environment
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to={"/activities/water-conservation"} onClick={handleNavClick}>
                Water Conservation
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to={"/activities/welfare"} onClick={handleNavClick}>
                Societal Welfare
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link
              as={Link}
              to="/documents"
              onClick={handleNavClick}
              className="text-gray-800 hover:text-[#e32726] transition-colors font-Inter text-sm md:text-base px-2"
            >
              Documents
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/gallery"
              onClick={handleNavClick}
              className="text-gray-800 hover:text-[#e32726] transition-colors font-Inter text-sm md:text-base px-2"
            >
              Gallery
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/mentors"
              onClick={handleNavClick}
              className="text-gray-800 hover:text-[#e32726] transition-colors font-Inter text-sm md:text-base px-2"
            >
              Our Mentors
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/about"
              onClick={handleNavClick}
              className="text-gray-800 hover:text-[#e32726] transition-colors font-Inter text-sm md:text-base px-2"
            >
              About
            </Nav.Link>

            {/* Search Icon */}
            <div className="d-none d-lg-flex items-center justify-center cursor-pointer hover:text-[#e32726] transition-colors text-gray-800 px-3">
              <FaSearch size={18} />
            </div>

            {/* Donate Button */}
            <Link
              to="/donate"
              onClick={handleNavClick}
              className="ml-lg-3 mt-3 mt-lg-0 bg-[#e32726] text-white font-bold py-2 px-6 rounded-md hover:bg-red-700 transition-all shadow-md text-center inline-block no-underline font-Inter"
            >
              Donate Now
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;
