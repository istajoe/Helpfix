import React from 'react';
import '../styles/statsCard.css';

const statsData = [
  { label: 'Furniture Assemblies', count: '3.4 million+' },
  { label: 'Moving tasks', count: '1.5 million+' },
  { label: 'Items mounted', count: '1 million+' },
  { label: 'Home Repairs', count: '700,000+' },
  { label: 'Homes cleaned', count: '890,000+' },
];

const StatsCard: React.FC = () => {
  return (
    <section className="stats-section">
      <div className="stats-card">
        {statsData.map((item, index) => (
          <div className="stat-item" key={index}>
            <h3>{item.count}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsCard;
