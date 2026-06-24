import React from "react";
import heroImg from "../assets/hero.png";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <span className="tagline">SSC-STRATEGIES SHAPING CHANGE</span>

        <h1>
          Strategic
          <br />
          Marketing &
          <br />
          Communications
          <br />
          Consultancy
        </h1>

        <p>
          We help organisations build stronger brands, improve visibility,
          engage audiences, and achieve measurable business growth through
          strategic marketing, communications, and digital innovation.
        </p>

        <div className="hero-btns">
          <button className="gold-btn">Schedule Consultation</button>

          <button className="outline-btn">Learn More</button>
        </div>
      </div>

      <div className="hero-right">
        <img src={heroImg} alt="SSC Strategic Marketing Consultancy" />
      </div>
    </section>
  );
};

export default Hero;
