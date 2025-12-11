// src/components/StatsCard.tsx
import React from "react";
import "../styles/welcomeBanner.css";

interface StatsCardProps {
  title: string;
  value: string | number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value }) => {
  return (
    <div className="stats-card">
      <h3>{value}</h3>
      <p>{title}</p>
    </div>
  );
};

export default StatsCard;
