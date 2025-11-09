import React from 'react';
import './Home.css';

export default function Home() {
  return (
    <div className="home-banner">
      <div className="home-overlay">
        <h3>WELCOME TO STOCKER</h3>
        <h1>Invest Smart, Grow Faster</h1>
        <p>Maximize your returns with professional insights and easy-to-use investment tools. Take control of your financial future today!</p>
        <div className="home-buttons">
          <button className="btn">Watch Video</button>
          <button className="btn btn-secondary">Learn More</button>
        </div>
      </div>
    </div>
  );
}
