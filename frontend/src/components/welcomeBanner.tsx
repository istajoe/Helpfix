// src/components/WelcomeBanner.tsx
import React from "react";
import "../styles/welcomeBanner.css";

interface WelcomeBannerProps {
  firstname: string;
}

const WelcomeBanner: React.FC<WelcomeBannerProps> = ({ firstname }) => {
  return (
    <div className="welcome-banner">
      <h2>Welcome back, {firstname}!</h2>
      <p>Here’s what’s happening today in your HelpFix dashboard.</p>
    </div>
  );
};

export default WelcomeBanner;
