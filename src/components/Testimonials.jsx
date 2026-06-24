import React from "react";

const Testimonials = () => {
  const data = [
    {
      name: "Sarah Williams",
      role: "Marketing Director",
    },
    {
      name: "David Thompson",
      role: "Operations Manager",
    },
    {
      name: "Emma Clarke",
      role: "CEO",
    },
  ];

  return (
    <section id="testimonials" className="testimonials">
      <h2>Client Testimonials</h2>

      <div className="testimonial-grid">
        {data.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p>
              Their strategic approach helped us increase engagement and improve
              operational efficiency.
            </p>

            <h4>{item.name}</h4>

            <span>{item.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
