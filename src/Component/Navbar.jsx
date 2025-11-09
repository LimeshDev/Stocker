import React from "react";
import { Link } from "react-router-dom";
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Stocker</h2>
      <ul className="ulbar">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/service">Service</Link></li>
        <li><Link to="/feature">Feature</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        
      </ul>
      
      <button className="btn">Get Started</button>
    </nav>
  );
}
