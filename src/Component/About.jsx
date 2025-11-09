import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about-container">
      <div className="about-row">
        {/* Left Side Content */}
        <div className="about-left">
          <h3 className="green">About Us</h3>
          <h1>Meet Our Company and Never Miss the Opportunity</h1>
          <p>
            We provide expert business consulting and guidance to help your company grow and maximize profits. Our team is dedicated to delivering the best strategies for your success.
          </p>

          <div className="features">
            <div className="feature">
              <h3>💡 Business Consulting</h3>
              <p>Professional advice to optimize your business performance and growth.</p>
            </div>
            <div className="feature">
              <h3>💟 Years of Expertise</h3>
              <p>We have extensive experience helping businesses succeed in competitive markets.</p>
            </div>
          </div>

          <div className="cta">
            <button className="discover-btn">Discover Now</button>
            <div className="call-us">
              <h4>📞 Call Us <br /> +01234567890</h4>
            </div>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="about-right">
          <img
            src="https://top10stockbroker.com/wp-content/uploads/2017/09/timing-stock-market.jpg"
            alt="Business growth"
          />
        </div>
      </div>
    </div>
  );
}
