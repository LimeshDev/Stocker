import React from "react";
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">

          {/* Column 1: About */}
          <div className="footer-col">
            <h2 className="logo">🧭 Stocker</h2>
            <p>
              We help businesses and investors grow with smart financial solutions, market insights, and expert guidance.
            </p>
            <div className="store-buttons">
              <a href="#" className="appstore"> App Store</a>
              <a href="#" className="googleplay">▶ Google Play</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/service">Services</a></li>
              <li><a href="/feature">Feature</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Disclaimer</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Help</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="contact-info">
              <li>📍 123 Street, New York, USA</li>
              <li>✉ info@example.com</li>
              <li>📞 (+012) 3456 7890</li>
              <li>🌐 www.example.com</li>
            </ul>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© Stocker. All rights reserved. | Designed by <a href="#">Your Name</a></p>
        </div>
      </div>
    </footer>
  );
}
