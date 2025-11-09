import React from 'react';
import './Feature.css';

export default function Feature() {
  return (
    <div className="features-section">
      <h4 className="subheading">Our Features</h4>
      <h2 className="main-heading">Connecting Businesses, Ideas, and People for Greater Impact</h2>
      <p className="description">
        We offer a wide range of services that connect businesses, streamline financial operations, and foster growth globally.
      </p>

      <div className="card-grid">
        {/* Card 1 */}
        <div className="card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg8XPci9RAVO-Ovgy5fflaqz5gp6StXQOchQ&s" alt="Global Management" />
          <div className="card-body">
            <h5 className="card-title">Global Management</h5>
            <p className="card-text">Providing worldwide financial solutions with scalable operations.</p>
            <a href="#" className="btn">Learn More</a>
          </div>
        </div>

        {/* Card 2 */}
        <div className="card">
          <img src="https://png.pngtree.com/png-vector/20230925/ourmid/pngtree-home-icon-blue-button-build-png-image_10111766.png" alt="Corporate Banking" />
          <div className="card-body">
            <h5 className="card-title">Corporate Banking</h5>
            <p className="card-text">Tailored financial services for enterprises and corporations.</p>
            <a href="#" className="btn">Learn More</a>
          </div>
        </div>

        {/* Card 3 */}
        <div className="card">
          <img src="https://cdn-icons-png.flaticon.com/512/5361/5361612.png" alt="Asset Management" />
          <div className="card-body">
            <h5 className="card-title">Asset Management</h5>
            <p className="card-text">Professional investment management to grow and protect assets.</p>
            <a href="#" className="btn">Learn More</a>
          </div>
        </div>

        {/* Card 4 */}
        <div className="card">
          <img src="https://img.freepik.com/premium-vector/investment-bank-icon-vector-image-can-be-used-banking_120816-187804.jpg" alt="Investment Bank" />
          <div className="card-body">
            <h5 className="card-title">Investment Bank</h5>
            <p className="card-text">Helping clients raise capital and make strategic acquisitions.</p>
            <a href="#" className="btn">Learn More</a>
          </div>
        </div>
      </div>
    </div>
  );
}
