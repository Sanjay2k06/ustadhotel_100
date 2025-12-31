# 🍽️ Ustad Hotel - Premium Restaurant Website

A stunning, premium restaurant website for **Ustad Hotel Chennai** featuring authentic Kerala cuisine. Built with **React**, featuring a **black & orange theme** with sophisticated motion-based animations.

---

## ✨ Features

### 🎨 Design Highlights
- **Premium Black & Orange Theme**: Sophisticated color scheme (#000000 & #F28C28)
- **Motion-Based Animations**: 
  - Fade-in-up animations on scroll
  - Staggered list reveals
  - Hover lift effects
  - Image zoom on hover
  - Smooth transitions throughout
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile
- **Fixed Navigation**: Sticky navbar with smooth scrolling
- **Glass Morphism Effects**: Modern UI elements with backdrop blur

### 📄 Pages

1. **Home** (`/`)
   - Hero section with video background support
   - 5 Special dishes showcase with premium food images
   - Location & contact info cards
   - Call-to-action buttons

2. **About** (`/about`)
   - Restaurant story and heritage
   - Core values with icons
   - Kerala cuisine introduction

3. **Menu** (`/menu`)
   - Fixed category sidebar (18 categories)
   - 2-column menu grid layout
   - Text-only menu items (as requested)
   - Special dishes with images on home page only

4. **Party Order** (`/party-order`)
   - Catering services information
   - Quote request form with WhatsApp integration
   - Feature highlights

5. **Contact** (`/contact`)
   - Contact form with WhatsApp integration
   - Location cards with Google Maps
   - Embedded map
   - Social media links

### 🔗 Integrations

- **WhatsApp**: Party orders and contact messages sent via WhatsApp
- **Google Maps**: Location integration with directions
- **Social Media**: Instagram profile link
- **Food Delivery**: Swiggy and Zomato order links

---

## 🎥 Video Background Setup (Optional)

The hero section is designed to support a video background. To add your restaurant video:

### Steps:

1. **Place your video file** in the public folder:
   ```
   /app/frontend/public/videos/hero-bg.mp4
   ```

2. **Update the Home page** (`/app/frontend/src/pages/Home.jsx`):
   
   Replace the current hero section background with:
   ```jsx
   <section className="hero">
     <video 
       autoPlay 
       loop 
       muted 
       playsInline 
       className="hero-video"
     >
       <source src="/videos/hero-bg.mp4" type="video/mp4" />
     </video>
     <div className="hero-overlay"></div>
     <div className="hero-content">
       {/* existing content */}
     </div>
   </section>
   ```

3. **Add video CSS** to (`/app/frontend/src/pages/Home.css`):
   ```css
   .hero-video {
     position: absolute;
     top: 0;
     left: 0;
     width: 100%;
     height: 100%;
     object-fit: cover;
     z-index: 1;
   }
   ```

4. **Adjust overlay z-index** in the same CSS file:
   ```css
   .hero-overlay {
     position: absolute;
     top: 0;
     left: 0;
     right: 0;
     bottom: 0;
     background: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%);
     z-index: 2; /* Add this line */
   }
   ```

### Current Placeholder:
Currently using a high-quality restaurant background image from Unsplash as a fallback.

---

## 🎯 Motion Animation Guidelines

The website follows human-centered animation principles:

### Used Animations:
1. **Fade In on Scroll** - Primary animation for most elements
2. **Staggered List Reveal** - Menu items and cards (0.08-0.12s delay)
3. **Slow Image Reveal** - Food images (1-1.2s duration)
4. **Subtle Hover Lift** - Cards and buttons (translateY: -4px to -8px)
5. **Soft Shadow Bloom** - Hover state enhancement
6. **Button Micro-Interaction** - Smooth color transitions (0.3s)
7. **Sticky Navbar** - Smooth scroll behavior
8. **Text Line Reveal** - Hero text with animation delays
9. **One-Time Scroll Trigger** - Animations play once only
10. **Image Hover Zoom** - Scale 1 → 1.04 on food images
11. **Divider Line Expand** - Horizontal line growth animation
12. **Delayed Hero Text** - Staggered title → subtitle → CTA

### Animation Timing:
- Fast interactions: 0.2-0.3s
- Standard animations: 0.6-0.8s
- Slow reveals: 1-1.2s

---

## 📁 Project Structure

```
/app/frontend/src/
├── components/
│   ├── Navbar.jsx          # Fixed navigation with active states
│   ├── Navbar.css
│   ├── Footer.jsx          # Footer with contact & social links
│   └── Footer.css
├── pages/
│   ├── Home.jsx            # Landing page with hero & specials
│   ├── Home.css
│   ├── About.jsx           # Restaurant story & values
│   ├── About.css
│   ├── Menu.jsx            # Full menu with category sidebar
│   ├── Menu.css
│   ├── PartyOrder.jsx      # Catering inquiry form
│   ├── PartyOrder.css
│   ├── Contact.jsx         # Contact form & info
│   └── Contact.css
├── data/
│   └── mockData.js         # Menu data & special dishes
├── App.js                  # Main routing
├── App.css                 # Global styles
└── index.css               # Base styles & theme colors
```

---

## 🎨 Color Palette

```css
/* Primary Colors */
--background: #000000      /* Pure black */
--primary: #F28C28         /* Burnt orange */
--secondary: #d97920       /* Darker orange (hover) */

/* Text Colors */
--text-primary: #ffffff    /* White */
--text-secondary: #cccccc  /* Light gray */
--text-muted: #aaaaaa      /* Muted gray */
--text-dim: #888888        /* Dim gray */

/* Borders & Overlays */
--border: rgba(242, 140, 40, 0.2)
--overlay: rgba(0, 0, 0, 0.7)
```

---

## 📱 Contact Information

- **Phone**: +91 97898 88341
- **Address**: 5, 2nd Ave, First Avenue, Sakthi Vinayakar Nagar, Vettuvankeni, Chennai, Tamil Nadu 600115
- **Hours**: Open Daily 11:00 AM - 12:00 AM
- **Instagram**: [@ustadhotel_chennai](https://www.instagram.com/ustadhotel_chennai/)

---

## 🚀 Development

### Running Locally:
The app is already running on port 3000. Access it at:
```
http://localhost:3000
```

### Key Libraries:
- **React** 19.0.0
- **React Router** 7.5.1
- **Lucide React** (Icons)
- **Tailwind CSS** 3.4.17
- **Shadcn UI Components**

---

## ✅ Features Implemented

- ✅ Black & orange premium theme
- ✅ Motion-based animations throughout
- ✅ 5 separate pages with smooth navigation
- ✅ Fixed category sidebar in menu (no motion)
- ✅ Special dishes with images (home only)
- ✅ Text-only menu items (as requested)
- ✅ WhatsApp integration for forms
- ✅ Google Maps integration
- ✅ Social media links
- ✅ Swiggy/Zomato order links
- ✅ Fully responsive design
- ✅ Logo integration
- ✅ Party order inquiry system
- ✅ Contact form with map

---

## 🎉 Next Steps

1. **Add Video Background** (optional): Follow instructions above
2. **Update Menu Data**: Edit `/app/frontend/src/data/mockData.js`
3. **Change Images**: Replace Unsplash URLs with your own food photos
4. **Customize Content**: Update text in each page component
5. **Deploy**: Ready for deployment as-is

---

## 📝 Notes

- **No cart functionality** (as requested)
- **Review page removed** and replaced with Party Order page
- **Menu categories are fixed** (no motion) in sidebar
- **Special dishes only** have images, regular menu items are text-only
- All external links open in new tabs
- Forms integrate with WhatsApp for instant responses

---

**Built with ❤️ for Ustad Hotel Chennai**
