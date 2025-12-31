import React, { useState, useEffect } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import './PartyOrder.css';

const PartyOrder = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    guests: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const message = `🎉 Party Order Request\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nDate: ${formData.date}\nNumber of Guests: ${formData.guests}\n\nAdditional Details:\n${formData.message}`;
    
    const whatsappUrl = `https://wa.me/919789888341?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        date: '',
        guests: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="party-order-page">
      <div className="party-hero">
        <h1 className="fade-in-up">Party Orders</h1>
        <div className="hero-line"></div>
        <p className="fade-in-up">Make your celebration memorable with our catering services</p>
      </div>

      <div className="party-content">
        <div className="party-info">
          <h2>Catering for All Occasions</h2>
          <p>
            Whether it's a birthday celebration, corporate event, wedding, or any special gathering, 
            Ustad Hotel brings authentic Kerala cuisine to your party. Our experienced team ensures 
            delicious food and seamless service.
          </p>
          <div className="party-features">
            <div className="feature-item">
              <MessageSquare size={24} className="feature-icon" />
              <div>
                <h3>Customized Menus</h3>
                <p>Tailored to your preferences and budget</p>
              </div>
            </div>
            <div className="feature-item">
              <MessageSquare size={24} className="feature-icon" />
              <div>
                <h3>Large Groups Welcome</h3>
                <p>From 20 to 500+ guests</p>
              </div>
            </div>
            <div className="feature-item">
              <MessageSquare size={24} className="feature-icon" />
              <div>
                <h3>Delivery & Setup</h3>
                <p>Complete catering solutions available</p>
              </div>
            </div>
          </div>
        </div>

        <div className="party-form-wrapper">
          <form className="party-form" onSubmit={handleSubmit}>
            <h2>Request a Quote</h2>
            
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Event Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Number of Guests *</label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                  placeholder="50"
                  min="1"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Additional Details</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Tell us about your event, preferred dishes, special requirements, etc."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={submitted}>
              {submitted ? 'Request Sent!' : (
                <>
                  Send Request <Send size={18} />
                </>
              )}
            </button>

            <p className="form-note">
              * Your request will be sent via WhatsApp for quick response
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PartyOrder;
