import React, { useState, useEffect } from 'react';
import { menuData } from '../data/mockData';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Starters');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    // Smooth scroll to menu items
    const menuSection = document.querySelector('.menu-items-section');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="menu-page">
      <div className="menu-hero">
        <h1 className="fade-in-up">Our Menu</h1>
        <div className="hero-line"></div>
        <p className="fade-in-up">Explore our exquisite selection of Kerala delicacies</p>
      </div>

      <div className="menu-container">
        <aside className="menu-sidebar">
          <h3 className="sidebar-title">Categories</h3>
          <div className="category-list">
            {menuData.categories.map((category, index) => (
              <button
                key={category}
                className={`category-item ${activeCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category)}
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                {category}
              </button>
            ))}
          </div>
        </aside>

        <main className="menu-content">
          <div className="menu-items-section">
            <h2 className="category-title">{activeCategory}</h2>
            <div className="menu-items">
              {menuData.items[activeCategory]?.map((item, index) => (
                <div
                  key={index}
                  className="menu-item"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="item-header">
                    <h3 className="item-name">{item.name}</h3>
                    <span className="item-price">₹{item.price}</span>
                  </div>
                  <p className="item-description">{item.description}</p>
                </div>
              )) || (
                <p className="no-items">No items available in this category.</p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Menu;
