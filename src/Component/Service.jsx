import React from 'react';
import './Service.css';

export default function Service() {
  return (
    <div className="service-container">
      <h3 className="section-subtitle">Our Services</h3>
      <h2 className="section-title">We Provide the Best Offers</h2>
      <p className="section-desc">
        Explore our expert services designed to grow your business and maximize your returns.
      </p>

      <div className="card-grid">
        {/* Service Cards */}
        <div className="service-card">
          <img src="https://miro.medium.com/v2/resize:fit:1200/1*wq5m6hHMAKP13zdOvwO9Qw.jpeg" alt="Strategy Consulting" />
          <div className="card-body">
            <h5 className="card-title">Strategy Consulting</h5>
            <p className="card-text">Boost your business with smart strategies.</p>
            <a href="#" className="card-btn">Explore</a>
          </div>
        </div>

        <div className="service-card">
          <img src="https://rupiko.in/wp-content/uploads/2022/12/Stock-Market-Investor.jpg" alt="Financial Advisory" />
          <div className="card-body">
            <h5 className="card-title">Financial Advisory</h5>
            <p className="card-text">Get expert financial planning and advice.</p>
            <a href="#" className="card-btn">Explore</a>
          </div>
        </div>

        <div className="service-card">
          <img src="https://www.shutterstock.com/image-photo/financial-advisor-explaining-invest-stock-260nw-2438190465.jpg" alt="Management" />
          <div className="card-body">
            <h5 className="card-title">Management</h5>
            <p className="card-text">Efficient and innovative management services.</p>
            <a href="#" className="card-btn">Explore</a>
          </div>
        </div>

        <div className="service-card">
          <img src="https://www.shutterstock.com/image-photo/businessman-hand-working-new-modern-600nw-134150393.jpg" alt="Marketing Plans" />
          <div className="card-body">
            <h5 className="card-title">Marketing Plans</h5>
            <p className="card-text">Custom marketing strategies for growth.</p>
            <a href="#" className="card-btn">Explore</a>
          </div>
        </div>

        <div className="service-card">
          <img src="https://www.shutterstock.com/image-photo/stock-market-computer-business-black-260nw-2340756993.jpg" alt="IT Solutions" />
          <div className="card-body">
            <h5 className="card-title">IT Solutions</h5>
            <p className="card-text">Reliable and scalable tech solutions.</p>
            <a href="#" className="card-btn">Explore</a>
          </div>
        </div>

        <div className="service-card">
          <img src="https://vir.com.vn/stores/news_dataimages/2024/082024/06/12/croped/asian-stocks-rebound-from-rout-as-fed-faces-calls-to-cut-rates-early-20240806120533.jpg" alt="HR Consulting" />
          <div className="card-body">
            <h5 className="card-title">HR Consulting</h5>
            <p className="card-text">Smart hiring and workforce planning.</p>
            <a href="#" className="card-btn">Explore</a>
          </div>
        </div>

        <div className="service-card">
          <img src="https://www.shutterstock.com/image-photo/two-diverse-crypto-traders-brokers-600nw-2153706577.jpg" alt="Legal Support" />
          <div className="card-body">
            <h5 className="card-title">Legal Support</h5>
            <p className="card-text">Stay compliant with expert legal guidance.</p>
            <a href="#" className="card-btn">Explore</a>
          </div>
        </div>

        <div className="service-card">
          <img src="https://thumbs.dreamstime.com/b/double-exposure-market-traider-making-analysis-digital-investment-block-chain-crypto-currency-red-green-candlestick-146909397.jpg" alt="Startup Incubation" />
          <div className="card-body">
            <h5 className="card-title">Startup Incubation</h5>
            <p className="card-text">From idea to launch, we help you grow.</p>
            <a href="#" className="card-btn">Explore</a>
          </div>
        </div>
      </div>
    </div>
  );
}
