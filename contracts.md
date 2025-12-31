# Ustad Hotel Website - Technical Contracts

## Project Overview
Premium restaurant website for Ustad Hotel Chennai featuring black & orange theme with motion-based animations.

---

## Frontend Structure

### Pages & Routes
```
/ (Home)           - Hero + Special Dishes + Info Cards
/about             - Restaurant Story + Values
/menu              - Full Menu with Category Sidebar
/party-order       - Catering Inquiry Form
/contact           - Contact Form + Map
```

### Data Structure (mockData.js)

#### Special Dishes (5 items with images)
```javascript
{
  id: number,
  name: string,
  description: string,
  price: number,
  image: string (URL),
  category: string
}
```

#### Menu Categories (18 categories)
```javascript
categories: [
  'Starters', 'Biryani', 'Indian Rice', 'Oriental Rice & Noodles',
  'Grills & Barbecues', 'Tandoori', 'Indian Breads', 'Tandoori Breads',
  'Indian (Non-Veg)', 'Indian (Veg)', 'Chinese (Non-Veg)', 'Chinese (Veg)',
  'Continental (Non-Veg)', 'Continental (Veg)', 'Eggetarian',
  'Sandwich / Burger / Pizza', 'Dessert', 'Drinks & Beverages'
]
```

#### Menu Items
```javascript
items: {
  [category]: [
    {
      name: string,
      description: string,
      price: number
    }
  ]
}
```

---

## Component Architecture

### Navbar Component
- Fixed position on scroll
- Active link highlighting
- Mobile menu toggle
- Logo with home link
- Smooth transitions

**Props**: None (uses useLocation for active state)

### Footer Component
- Contact information
- Social media links
- Order platform links (Swiggy, Zomato)
- Opening hours

**Props**: None

### Home Page
**State**:
- `isVisible` - Controls animation triggers

**Data Used**:
- `menuData.specialDishes` - 5 featured items

### Menu Page
**State**:
- `activeCategory` - Currently selected category

**Data Used**:
- `menuData.categories` - Sidebar navigation
- `menuData.items[category]` - Menu items for active category

### Party Order Page
**State**:
- `formData` - { name, phone, email, date, guests, message }
- `submitted` - Form submission state

**Actions**:
- Form submission → WhatsApp message

### Contact Page
**State**:
- `formData` - { name, email, phone, message }
- `submitted` - Form submission state

**Actions**:
- Form submission → WhatsApp message
- External links to map, phone, Instagram

---

## Animation Specifications

### Keyframes Defined
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scaleIn {
  from { opacity: 0; transform: scale(1.05); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes expandLine {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
```

### Animation Timing
- **Fast**: 0.2-0.3s (buttons, micro-interactions)
- **Standard**: 0.6-0.8s (page elements, cards)
- **Slow**: 1-1.2s (images, major reveals)

### Stagger Delays
- Menu items: `${index * 0.08}s`
- Special dishes: `${index * 0.12}s`
- Category items: `${index * 0.03}s`

---

## Color System

### CSS Variables
```css
/* Not using CSS vars - direct values used */
```

### Direct Color Usage
- **Background**: `#000000` (pure black)
- **Primary**: `#F28C28` (burnt orange)
- **Primary Hover**: `#d97920`
- **Text Primary**: `#ffffff`
- **Text Secondary**: `#cccccc`
- **Text Muted**: `#aaaaaa`
- **Text Dim**: `#888888`
- **Border**: `rgba(242, 140, 40, 0.1-0.4)`
- **Overlay**: `rgba(0, 0, 0, 0.7)`

---

## External Integrations

### WhatsApp Integration
**Phone Number**: `919789888341`

**Party Order Message Format**:
```
🎉 Party Order Request

Name: {name}
Phone: {phone}
Email: {email}
Date: {date}
Number of Guests: {guests}

Additional Details:
{message}
```

**Contact Form Message Format**:
```
📧 Contact Form Message

Name: {name}
Email: {email}
Phone: {phone}

Message:
{message}
```

### Google Maps
**Embed URL**: Google Maps iframe for location
**Coordinates**: Chennai, Vettuvankeni area

### Social Media
- **Instagram**: `https://www.instagram.com/ustadhotel_chennai/`

### Food Delivery
- **Swiggy**: `https://www.swiggy.com/city/chennai/ustad-hotel-vettuvankeni-rest377341`
- **Zomato**: `https://www.zomato.com/chennai/ustad-hotel-vettuvankeni`

---

## Typography

### Font Stack
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
```

### Heading Sizes (clamp for responsive)
- **Hero Title**: `clamp(3rem, 8vw, 6rem)`
- **Hero Subtitle**: `clamp(1.2rem, 2.5vw, 1.8rem)`
- **Section Title**: `clamp(2rem, 4vw, 3rem)`
- **Page Hero**: `clamp(2.5rem, 5vw, 4rem)`
- **Card Title**: `1.4rem`

---

## Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 768px) {
  /* Single column layouts */
  /* Stacked navigation */
  /* Larger touch targets */
}

/* Tablet */
@media (max-width: 1024px) {
  /* 2-column grids */
  /* Adjusted spacing */
}

/* Desktop */
/* Default styles optimized for 1920px viewport */
```

---

## Image URLs (Special Dishes)

1. **Malabar Chicken Biryani**: 
   `https://images.unsplash.com/photo-1589302168068-964664d93dc0?...`

2. **Chicken Lollipop**: 
   `https://images.unsplash.com/photo-1766589221509-61951995e435?...`

3. **Kerala Beef Roast**: 
   `https://images.unsplash.com/photo-1735190093468-e59af2d86382?...`

4. **Prawn Masala**: 
   `https://images.unsplash.com/photo-1632660345494-9cc2607f89c2?...`

5. **Fish Pollichathu**: 
   `https://images.unsplash.com/photo-1620894580123-466ad3a0ca06?...`

---

## File Organization

### Components (Reusable)
- `Navbar.jsx` + `Navbar.css`
- `Footer.jsx` + `Footer.css`

### Pages (Route-based)
- `Home.jsx` + `Home.css`
- `About.jsx` + `About.css`
- `Menu.jsx` + `Menu.css`
- `PartyOrder.jsx` + `PartyOrder.css`
- `Contact.jsx` + `Contact.css`

### Data
- `mockData.js` - All menu data and special dishes

### Global Styles
- `App.css` - Global animations and base styles
- `index.css` - Theme colors and Tailwind base

---

## Key Design Rules Followed

### ✅ DO's
- Black background throughout
- Orange (#F28C28) for all primary elements
- Motion-based animations on all interactions
- Lucide React icons (no emojis)
- Shadcn UI components
- Smooth transitions (0.3s default)
- Hover effects on all interactive elements
- Generous whitespace
- Fixed navbar on scroll

### ❌ DON'Ts
- No emojis for icons
- No cart functionality
- No review page
- No images in menu items (except home specials)
- No motion on category sidebar
- No dark purple/pink gradients
- No system-ui fonts
- No centered app container

---

## Performance Optimizations

### Image Loading
- Uses Unsplash CDN for optimized delivery
- Lazy loading ready (native browser support)

### Animations
- CSS transforms over position changes
- One-time scroll triggers (no loops)
- Staggered delays prevent animation overload

### Code Splitting
- React Router handles route-based code splitting
- Each page is a separate component

---

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox
- CSS animations and transitions
- ES6+ JavaScript

---

## Contact Information in Data

```javascript
{
  phone: "+91 97898 88341",
  address: "5, 2nd Ave, First Avenue, Sakthi Vinayakar Nagar, Vettuvankeni, Chennai, Tamil Nadu 600115",
  hours: "Open Daily 11:00 AM - 12:00 AM",
  email: "info@ustadhotel.com",
  instagram: "https://www.instagram.com/ustadhotel_chennai/"
}
```

---

## Future Enhancements (Optional)

1. Video background in hero section
2. Backend integration for form submissions
3. Admin panel for menu management
4. Online ordering system
5. Reservation booking system
6. Multi-language support
7. SEO optimization
8. Performance analytics

---

**Document Version**: 1.0  
**Last Updated**: December 2024  
**Status**: Frontend Complete (Mock Data)
