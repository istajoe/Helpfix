import React from "react";
import "../styles/review.css";
import { FaUserCircle } from "react-icons/fa";

interface Review {
  name: string;
  rating: number;
  text: string;
  category: string;
  color: string;
}

const reviews: Review[] = [
  {
    name: "Elizabeth P.",
    rating: 5,
    text: "Vitalii assembled the IKEA Norli drawer chest for me in less than 30 minutes, and he assembled a metal wire shelving unit as well in about 10 minutes. He also fixed a drawer on an already assembled desk so it...",
    category: "IKEA Furniture Assembly",
    color: "#ff6b6b",
  },
  {
    name: "Tiffany B.",
    rating: 5,
    text: "David did an awesome job assembling crib and dresser for nursery. Really appreciate this! He cleaned up the area after his work, organized the boxes for easy disposal and went through the...",
    category: "Furniture Assembly",
    color: "#4dabf7",
  },
  {
    name: "Sabrina K.",
    rating: 5,
    text: "Aleksandr was fantastic! He came on time and helped fix my furniture quickly and efficiently. Highly recommended!",
    category: "Furniture Assembly",
    color: "#51cf66",
  },
  {
    name: "James L.",
    rating: 5,
    text: "I hired Joe to patch 2 holes on my wall. He did an amazing job, very professional and clean.",
    category: "Home Repairs",
    color: "#f59f00",
  },
  {
    name: "Maria R.",
    rating: 5,
    text: "The team came to clean my apartment. Excellent attention to detail and super friendly.",
    category: "Home Cleaning",
    color: "#be4bdb",
  },
  {
    name: "Ahmed S.",
    rating: 5,
    text: "HelpFix helped me mount my TV and organize cables. Everything was perfect and fast.",
    category: "Mounting & Installation",
    color: "#339af0",
  },
];

const Reviews: React.FC = () => {
  return (
    <div className="reviews-container">
      <h2 className="reviews-title">
        See what happy customers are saying about HelpFix
      </h2>

      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <div key={index} className="review-box">
            <div
              className="review-header"
              style={{ backgroundColor: review.color }}
            >
              {/* TypeScript-safe: call icon as function */}
              {FaUserCircle({ size: 36, color: "#fff" })}
              <strong>{review.name}</strong>
              <span className="stars" aria-label={`${review.rating} stars`}>
                {"★".repeat(review.rating)}
              </span>
            </div>

            <p className="review-text">{review.text}</p>
            <p className="review-category">{review.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
