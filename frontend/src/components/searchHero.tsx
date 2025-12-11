import React from 'react';
import '../styles/searchHero.css';

const SearchHero: React.FC = () => {
  return (
    <section className="search-hero">
      <h1 className="hero-title">
        Book trusted help <br /> for home and office tasks
      </h1>
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="What service do you need?"
          className="search-input"
        />
        <button className="search-button">Search</button>
      </div>
    </section>
  );
};

export default SearchHero;
