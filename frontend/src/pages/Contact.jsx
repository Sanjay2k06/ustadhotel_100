import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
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
    const message = `📧 Contact Form Message\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`;
    
    const whatsappUrl = `https://wa.me/919789888341?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1 className="fade-in-up">Contact Us</h1>
        <div className="hero-line"></div>
        <p className="fade-in-up">We'd love to hear from you</p>
      </div>

      <div className="contact-content">
        <div className="contact-info-section">
          <div className="info-cards">
            <div className="contact-info-card">
              <MapPin className="contact-icon" size={32} />
              <h3>Location</h3>
              <p>
                5, 2nd Ave, First Avenue,<br />
                Sakthi Vinayakar Nagar,<br />
                Vettuvankeni, Chennai,<br />
                Tamil Nadu 600115
              </p>
              <a
                href="https://www.google.com/maps?q=5,+2nd+Ave,+First+Avenue,+Sakthi+Vinayakar+Nagar,+Vettuvankeni,+Chennai,+Kotivakkam,+Tamil+Nadu+600115"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                View on Map
              </a>
            </div>

            <div className="contact-info-card">
              <Phone className="contact-icon" size={32} />
              <h3>Phone</h3>
              <p>Give us a call for reservations<br />and inquiries</p>
              <a href="tel:+919789888341" className="contact-link">
                +91 97898 88341
              </a>
            </div>

            <div className="contact-info-card">
              <Mail className="contact-icon" size={32} />
              <h3>Email</h3>
              <p>Send us your questions<br />or feedback</p>
              <a href="mailto:info@ustadhotel.com" className="contact-link">
                info@ustadhotel.com
              </a>
            </div>

            <div className="contact-info-card">
              <Clock className="contact-icon" size={32} />
              <h3>Hours</h3>
              <p>
                Open Daily<br />
                11:00 AM - 12:00 AM
              </p>
              <div className="social-links">
                <a
                  href="https://www.instagram.com/ustadhotel_chennai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <Instagram size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-section">
          <h2>Send us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={submitted}>
              {submitted ? 'Message Sent!' : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>

            <p className="form-note">
              * Your message will be sent via WhatsApp for quick response
            </p>
          </form>
        </div>
      </div>

      <div className="map-section">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.2!2d80.2577!3d12.9519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525de2c1156927%3A0x365946e0145a9159!2sUstad%20Hotel!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ustad Hotel Location"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
