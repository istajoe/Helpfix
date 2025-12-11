import React from "react";
import "../styles/howitwork.css";
import HowImage from "../assets/images/Home_Apartment_Cleaning.png"

const steps = [
  {
    num: 1,
    text: "Choose a Vendor by price, skills, Location and reviews.",
    color: "#E2DEFF",
  },
   {
    num: 2,
    text: "Search a vendor with location",
    color: "#E2DEFF",
  },
  {
    num: 3,
    text: "Schedule a Vendor as early as today.",
    color: "#FFF7D6",
  },
  {
    num: 4,
    text: "Chat, pay, tip, and review all in one place.",
    color: "#DFF7EA",
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="hiw-container">
      <div className="hiw-card">
        <h2 className="hiw-title">How it works</h2>

        <div className="hiw-steps">
          {steps.map((step) => (
            <div key={step.num} className="hiw-step">
              <div
                className="hiw-number"
                style={{ backgroundColor: step.color }}
              >
                {step.num}
              </div>

              <p className="hiw-text">{step.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hiw-image">
        {/* PLACE YOUR IMAGE HERE (same size as screenshot for accuracy) */}
        <img src={HowImage} alt="How it works visual" />
      </div>
    </section>
  );
};

export default HowItWorks;
