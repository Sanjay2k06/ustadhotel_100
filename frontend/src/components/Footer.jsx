import React from 'react';
import { MapPin, Phone, Mail, Instagram, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <img 
            src="https://customer-assets.emergentagent.com/job_43252f54-8f5d-4a7d-9241-d79a10824199/artifacts/12l7s6y0_logo%20ustad.jpeg" 
            alt="Ustad Hotel" 
            className="footer-logo"
          />
          <p className="footer-tagline">Authentic Kerala Cuisine in Chennai</p>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <div className="footer-info">
            <MapPin size={18} />
            <p>5, 2nd Ave, First Avenue, Sakthi Vinayakar Nagar, Vettuvankeni, Chennai, Tamil Nadu 600115</p>
          </div>
          <div className="footer-info">
            <Phone size={18} />
            <a href="tel:+919789888341">+91 97898 88341</a>
          </div>
          <div className="footer-info">
            <Mail size={18} />
            <a href="mailto:info@ustadhotel.com">info@ustadhotel.com</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Opening Hours</h3>
          <div className="footer-info">
            <Clock size={18} />
            <p>Open Daily: 11:00 AM - 12:00 AM</p>
          </div>
          <div className="footer-social">
            <a href="https://www.instagram.com/ustadhotel_chennai/" target="_blank" rel="noopener noreferrer" className="social-link">
              <Instagram size={24} />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Order Online</h3>
          <div className="order-buttons">
            <a href="https://www.swiggy.com/city/chennai/ustad-hotel-vettuvankeni-rest377341" target="_blank" rel="noopener noreferrer" className="order-btn">
              Order on Swiggy
            </a>
            <a href="https://www.zomato.com/chennai/ustad-hotel-vettuvankeni" target="_blank" rel="noopener noreferrer" className="order-btn">
              Order on Zomato
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Ustad Hotel. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
