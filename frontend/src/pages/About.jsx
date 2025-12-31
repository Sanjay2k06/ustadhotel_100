import React, { useEffect, useState } from 'react';
import { Award, Heart, Users, ChefHat } from 'lucide-react';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-content">
          <h1 className={isVisible ? 'fade-in-up' : ''}>About Ustad Hotel</h1>
          <div className="hero-line"></div>
          <p className={isVisible ? 'fade-in-up' : ''}>Where tradition meets taste</p>
        </div>
      </div>

      <div className="about-content">
        <section className="about-story">
          <h2>Our Story</h2>
          <div className="story-text">
            <p>
              Ustad Hotel brings the authentic flavors of Kerala to Chennai's vibrant food scene. 
              Located in the heart of Vettuvankeni on ECR, we've become a beloved destination for 
              those seeking traditional Malabar cuisine prepared with passion and authenticity.
            </p>
            <p>
              Our kitchen is led by experienced chefs who have mastered the art of Kerala cooking, 
              using time-honored recipes and the finest ingredients. From our signature Malabar 
              Biryani to our perfectly spiced seafood dishes, every plate tells a story of 
              culinary heritage and dedication.
            </p>
          </div>
        </section>

        <section className="about-values">
          <h2>What Makes Us Special</h2>
          <div className="values-grid">
            <div className="value-card">
              <ChefHat className="value-icon" size={40} />
              <h3>Authentic Recipes</h3>
              <p>Traditional Kerala recipes passed down through generations</p>
            </div>
            <div className="value-card">
              <Heart className="value-icon" size={40} />
              <h3>Quality Ingredients</h3>
              <p>Only the freshest spices and premium ingredients in every dish</p>
            </div>
            <div className="value-card">
              <Users className="value-icon" size={40} />
              <h3>Family Atmosphere</h3>
              <p>Warm hospitality that makes you feel right at home</p>
            </div>
            <div className="value-card">
              <Award className="value-icon" size={40} />
              <h3>Culinary Excellence</h3>
              <p>Award-winning dishes crafted by expert chefs</p>
            </div>
          </div>
        </section>

        <section className="about-cuisine">
          <h2>Kerala Cuisine</h2>
          <div className="cuisine-text">
            <p>
              Kerala's culinary tradition is a harmonious blend of flavors, influenced by its 
              coastal geography and rich cultural heritage. Our menu showcases the diversity of 
              Malabar cuisine - from aromatic biryanis and succulent seafood to perfectly layered 
              parottas and traditional curries.
            </p>
            <p>
              We take pride in offering an extensive menu that caters to all palates, whether 
              you're a fan of robust beef dishes, delicate seafood preparations, or flavorful 
              vegetarian options. Each dish is prepared with care, ensuring authentic taste in 
              every bite.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
