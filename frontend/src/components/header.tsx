import React from "react";
import "../styles/header.css";
import handymanImg from "../assets/images/handyman-pg.png";

const Header: React.FC = () => {
  return (
    <header
      className="header"
      style={{ backgroundImage: `url(${handymanImg})` }}
    >
      <div className="overlay">
        <h1 className="title">Helpfixs</h1>
        <p className="subtitle">Connect with trusted handymen and laborers near you</p>
        <a href="#services" className="ctaBtn">Get Started</a>
      </div>
    </header>
  );
};

export default Header;
