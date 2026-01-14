import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>PetsHub</h3>
          <p>Your one-stop shop for all your pet’s needs.</p>
        </div>
        <div className="footer-section">
          <h4>Customer Care</h4>
          <ul>
            <li>Contact Us</li>
            <li>FAQs</li>
            <li>Shipping Policy</li>
            <li>Returns & Refunds</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} PetsHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
