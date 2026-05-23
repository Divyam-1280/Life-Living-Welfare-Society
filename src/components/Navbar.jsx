import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import { IoHomeSharp } from "react-icons/io5";
import "../index.css";
import { Link } from "react-router-dom";
import { NavDropdown } from "react-bootstrap";

function BasicExample() {
  const navbarCollapse = React.createRef();

  const handleNavClick = () => {
    navbarCollapse.current.classList.remove("show");
  };

  return (
    <Navbar
      expand="lg"
      className="sticky top-0 z-50 shadow-lg"
      style={{
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.08)'
      }}
    >
      <Container className="navbar-light">
        <Navbar.Brand as={Link} to="/" className="text-2xl hover:scale-110 transition-transform duration-300">
          <IoHomeSharp className="text-emerald-600" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse ref={navbarCollapse} id="basic-navbar-nav">
          <Nav className="me-auto max-md:mt-2 justify-content-center gap-1 md:gap-6 w-100 font-semibold">
            <Nav.Link
              as={Link}
              to="/mission"
              onClick={handleNavClick}
              className="relative px-3 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300 group text-gray-700"
            >
              <span className="relative">
                Our Mission
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </span>
            </Nav.Link>
            <NavDropdown
              title={<span className="font-semibold text-gray-700">Our Works</span>}
              id="navbarScrollingDropdown"
              className="hover:bg-emerald-50 rounded-lg transition-all duration-300"
            >
              <NavDropdown.Item
                as={Link}
                to={"/activities/education"}
                onClick={handleNavClick}
                className="hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                📚 Education
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to={"/activities/healthcare"}
                onClick={handleNavClick}
                className="hover:bg-orange-50 hover:text-orange-700 transition-colors"
              >
                🏥 Healthcare
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to={"/activities/environment"}
                onClick={handleNavClick}
                className="hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                🌱 Environment
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to={"/activities/welfare"}
                onClick={handleNavClick}
                className="hover:bg-purple-50 hover:text-purple-700 transition-colors"
              >
                🤝 Societal Welfare
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link
              as={Link}
              to="/documents"
              onClick={handleNavClick}
              className="relative px-3 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300 group text-gray-700"
            >
              <span className="relative">
                Documents
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </span>
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/gallery"
              onClick={handleNavClick}
              className="relative px-3 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300 group text-gray-700"
            >
              <span className="relative">
                Gallery
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </span>
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/mentors"
              onClick={handleNavClick}
              className="relative px-3 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300 group text-gray-700"
            >
              <span className="relative">
                Our Mentors
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </span>
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/about"
              onClick={handleNavClick}
              className="relative px-3 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300 group text-gray-700"
            >
              <span className="relative">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </span>
            </Nav.Link>
          </Nav>
          <Link
            to="/donate"
            onClick={handleNavClick}
            className="max-md:mt-3 px-2 py-1.5 text-sm rounded-full bg-emerald-600 text-white font-bold w-40 hover:bg-emerald-700 hover:shadow-lg hover:scale-105 transition-all duration-300 text-center inline-block no-underline"
          >
            ❤️ Support Us
          </Link>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;
