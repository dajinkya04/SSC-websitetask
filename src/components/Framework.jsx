import React from "react";

const Framework = () => {
  const steps = ["Discover", "Strategise", "Implement", "Measure"];

  return (
    <section id="framework" className="framework">
      <h2>Value Generation Framework</h2>

      <div className="framework-grid">
        {steps.map((step, index) => (
          <div className="framework-card" key={index}>
            <div className="number">{index + 1}</div>

            <h3>{step}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Framework;
