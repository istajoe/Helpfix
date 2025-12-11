// src/components/Notifications.tsx
import React from "react";
import "../styles/welcomeBanner.css";

const Notifications: React.FC = () => {
  const notifications = [
    "Your vendor application is pending.",
    "You have a new review on your recent task.",
  ];

  return (
    <div className="notifications">
      <h3>Notifications</h3>
      <ul>
        {notifications.map((note, idx) => (
          <li key={idx}>{note}</li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;
