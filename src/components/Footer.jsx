import React from "react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-col">
        <img src={logo} alt="SSC Logo" className="footer-logo" />

        <p>Strategies Shaping Change</p>

        <p className="footer-desc">
          Strategic Marketing & Communications Consultancy
        </p>
      </div>

      <div className="footer-col">
        <h4>Quick Links</h4>

        <a href="#home">Home</a>

        <a href="#services">Services</a>

        <a href="#framework">Framework</a>

        <a href="#testimonials">Testimonials</a>

        <a href="#contact">Contact</a>
      </div>

      <div className="footer-col">
        <h4>Contact</h4>

        <a href="mailto:contact@consultwithssc.com">
          contact@consultwithssc.com
        </a>

        <a href="#contact">Book Consultation →</a>
        <div className="footer-bottom">
        <p>© 2026 SSC - Strategies Shaping Change. All Rights Reserved.</p>
      </div>
      </div>
      
    </footer>
  );
};

export default Footer;
