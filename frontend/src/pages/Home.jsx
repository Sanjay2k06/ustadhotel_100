import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MapPin, Phone } from 'lucide-react';
import { menuData } from '../data/mockData';
import './Home.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'fade-in-up' : ''}`}>
            USTAD HOTEL
          </h1>
          <div className="hero-line"></div>
          <p className={`hero-subtitle ${isVisible ? 'fade-in-up' : ''}`}>
            Authentic Kerala Cuisine in Chennai
          </p>
          <p className={`hero-description ${isVisible ? 'fade-in-up' : ''}`}>
            Experience the rich flavors of traditional Malabar dishes,
            <br />
            crafted with love and served with passion
          </p>
          <div className={`hero-buttons ${isVisible ? 'fade-in-up' : ''}`}>
            <Link to="/menu" className="btn-primary">
              Explore Menu <ChevronRight size={20} />
            </Link>
            <a href="tel:+919789888341" className="btn-secondary">
              <Phone size={18} /> Call to Order
            </a>
          </div>
        </div>
      </section>

      {/* Special Dishes Section */}
      <section className="special-section">
        <div className="section-header">
          <h2 className="section-title">Our Specialties</h2>
          <div className="title-underline"></div>
          <p className="section-description">
            Handpicked signature dishes that define our culinary excellence
          </p>
        </div>

        <div className="special-grid">
          {menuData.specialDishes.map((dish, index) => (
            <div
              key={dish.id}
              className="special-card"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <div className="special-image-wrapper">
                <img src={dish.image} alt={dish.name} className="special-image" />
                <div className="special-overlay">
                  <span className="special-category">{dish.category}</span>
                </div>
              </div>
              <div className="special-content">
                <h3 className="special-name">{dish.name}</h3>
                <p className="special-description">{dish.description}</p>
                <div className="special-footer">
                  <span className="special-price">₹{dish.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-container">
          <Link to="/menu" className="btn-view-all">
            View Full Menu <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="info-section">
        <div className="info-grid">
          <div className="info-card">
            <MapPin className="info-icon" size={32} />
            <h3>Visit Us</h3>
            <p>5, 2nd Ave, First Avenue,<br />Sakthi Vinayakar Nagar,<br />Vettuvankeni, Chennai 600115</p>
            <a
              href="https://www.google.com/maps?q=5,+2nd+Ave,+First+Avenue,+Sakthi+Vinayakar+Nagar,+Vettuvankeni,+Chennai,+Kotivakkam,+Tamil+Nadu+600115"
              target="_blank"
              rel="noopener noreferrer"
              className="info-link"
            >
              Get Directions <ChevronRight size={16} />
            </a>
          </div>

          <div className="info-card">
            <Phone className="info-icon" size={32} />
            <h3>Call Us</h3>
            <p>For reservations & takeaway orders</p>
            <a href="tel:+919789888341" className="info-link phone-number">
              +91 97898 88341
            </a>
          </div>

          <div className="info-card">
            <div className="info-icon-text">OPEN</div>
            <h3>Opening Hours</h3>
            <p>Open Daily<br />11:00 AM - 12:00 AM</p>
            <Link to="/party-order" className="info-link">
              Book for Party <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
