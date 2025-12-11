import React from 'react';
import '../styles/serviceCard.css';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string; // path to icon
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => {
  return (
    <div className="service-card">
      <img src={icon} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ServiceCard;
