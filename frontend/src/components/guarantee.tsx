import React from "react";
//import { FaShieldAlt, FaUsers, FaHeadset } from "react-icons/fa";
//import type { IconType } from "react-icons";
import "../styles/guarantee.css";

interface Feature {
  title: string;
  description: string;
  //icon: IconType;
}

const features: Feature[] = [
  {
    title: "Happiness Pledge",
    description: "If you’re not satisfied, we’ll work to make it right.",
    //icon: FaShieldAlt,
  },
  {
    title: "Vendors",
    description:
      "Vendors are always background checked before joining the platform.",
    //icon: FaUsers,
  },
  {
    title: "Dedicated Support",
    description:
      "Friendly service when you need us – every day of the week.",
    //icon: FaHeadset,
  },
];

const Guarantee: React.FC = () => {
  return (
    <section className="guarantee-section">
      <div className="guarantee-container">
        <h2 className="guarantee-title">
          Your satisfaction, <span>guaranteed</span>
        </h2>

        <div className="guarantee-grid">
          {features.map((feature, index) => (
            <div key={index} className="guarantee-card">
              <div className="icon-wrapper">
                
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
