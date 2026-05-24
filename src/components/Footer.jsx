import React from "react";
import { FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";
import "../index.css";

const Footer = () => {
  return (
    <div className="w-full flex flex-col mt-0 footer">
      {/* CTA Bar */}
      <div className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="font-Poppins text-lg md:text-xl font-bold text-white">
              Stay Updated with Our Work
            </h3>
            <p className="text-emerald-100 text-sm mt-1 font-Inter">
              Get in touch to learn how you can make a difference in the community.
            </p>
          </div>
          <a
            href="mailto:secretary@lifelivingwelfaresociety.org"
            className="inline-block bg-white text-emerald-700 font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-emerald-50 transition-colors duration-300 shadow-md whitespace-nowrap"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="w-full px-6 md:px-12 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          {/* Footer Grid - Compact */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-white text-sm">
            {/* Column 1: Logo */}
            <div className="flex flex-col items-center md:items-start">
              <div className="logo size-[80px] mb-3"></div>
              <p className="text-white/80 text-xs leading-relaxed text-center md:text-left">
                Creating positive change since 2013
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col items-center md:items-start">
              <h3 className="font-bold text-white mb-3">Quick Links</h3>
              <div className="flex flex-col gap-2 text-white/80">
                <a href="/mission" className="hover:text-emerald-300 transition-colors">Our Mission</a>
                <a href="/about" className="hover:text-emerald-300 transition-colors">About Us</a>
                <a href="/donate" className="hover:text-emerald-300 transition-colors">Donate</a>
              </div>
            </div>

            {/* Column 3: Contact */}
            <div className="flex flex-col items-center md:items-start">
              <h3 className="font-bold text-white mx-12 mb-3">Contact</h3>
              <div className="flex flex-col gap-2 text-white/80 text-center md:text-left">
                <p>424 AVC Yojana-2, Jhunsi<br />Prayagraj, UP 211019</p>
                <a href="tel:+919161406115" className="hover:text-emerald-300 transition-colors">
                  +91 9161406115
                </a>
                <a
                  href="mailto:secretary@lifelivingwelfaresociety.org"
                  className="hover:text-emerald-300 transition-colors break-all"
                >
                  secretary@lifelivingwelfaresociety.org
                </a>
              </div>
            </div>

            {/* Column 4: Social */}
            <div className="flex flex-col items-center md:items-start">
              <h3 className="font-bold text-white mb-3">Follow Us</h3>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="text-white hover:text-emerald-300 transition-colors text-xl"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="#"
                  className="text-white hover:text-emerald-300 transition-colors text-xl"
                  aria-label="Facebook"
                >
                  <FaFacebook />
                </a>
                <a
                  href="#"
                  className="text-white hover:text-emerald-300 transition-colors text-xl"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/20 my-4"></div>

          {/* Copyright - Compact */}
          <div className="text-white/70 text-xs text-center">
            © 2025 Life Living Welfare Society. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
