import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-info">
            <div className="contact-info">
              <span className="info-item">
                <i className="icon-phone">📞</i>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </span>
              <span className="info-item">
                <i className="icon-email">✉️</i>
                <a href="mailto:info@travelwise.com">info@travelwise.com</a>
              </span>
              <span className="info-item">
                <i className="icon-location">📍</i>
                <span>New Delhi, India</span>
              </span>
            </div>
            <div className="social-links">
              <a href="#" className="social-link facebook" aria-label="Facebook">
                <i>📘</i>
              </a>
              <a href="#" className="social-link instagram" aria-label="Instagram">
                <i>📷</i>
              </a>
              <a href="#" className="social-link twitter" aria-label="Twitter">
                <i>🐦</i>
              </a>
              <a href="#" className="social-link youtube" aria-label="YouTube">
                <i>📺</i>
              </a>
              <a href="#" className="social-link whatsapp" aria-label="WhatsApp">
                <i>💬</i>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="header-promo">
        <div className="container">
          <div className="promo-banner">
            <span className="promo-text">🎉 Special Offer: Get 25% OFF on Early Bird Bookings!</span>
            <button className="promo-close" aria-label="Close">×</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
