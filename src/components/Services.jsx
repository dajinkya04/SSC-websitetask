import React from "react";

import { FaCode, FaSearch, FaBullseye, FaChartLine } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: <FaCode />,
      title: "Website Development",
      desc: "Responsive websites designed to deliver exceptional user experiences.",
    },
    {
      icon: <FaSearch />,
      title: "UX Optimisation",
      desc: "Improving customer journeys through usability research.",
    },
    {
      icon: <FaChartLine />,
      title: "SEO & Performance",
      desc: "Optimising websites for visibility and speed.",
    },
    {
      icon: <FaBullseye />,
      title: "Digital Strategy",
      desc: "Aligning technology and business objectives.",
    },
  ];

  return (
    <section id="services" className="services">
      <h2>Our Services</h2>

      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="icon">{service.icon}</div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
