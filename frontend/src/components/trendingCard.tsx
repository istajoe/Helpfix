import React from 'react';
import '../styles/trendyCard.css';
//import handymanImage from '../assets/images/handyman-service.png'; // replace with your image

const TrendingCard: React.FC = () => {
  return (
    <section className="trending-section">
      <div className="background-card">
        <div className="image-card">
          <div className="overlay-card">
            <p>
             Have a home task that needs fixing, installing, or upgrading?
             Book a skilled Tasker to handle it quickly and professionally.
            </p>
            <p className="trending-text">
             Now Trending: kitchen faucet swaps, wall-mounting projects, and small home repairs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingCard;
