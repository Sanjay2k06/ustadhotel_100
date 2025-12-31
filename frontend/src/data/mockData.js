export const menuData = {
  categories: [
    'Starters',
    'Biryani',
    'Indian Rice',
    'Oriental Rice & Noodles',
    'Grills & Barbecues',
    'Tandoori',
    'Indian Breads',
    'Tandoori Breads',
    'Indian (Non-Veg)',
    'Indian (Veg)',
    'Chinese (Non-Veg)',
    'Chinese (Veg)',
    'Continental (Non-Veg)',
    'Continental (Veg)',
    'Eggetarian',
    'Sandwich / Burger / Pizza',
    'Dessert',
    'Drinks & Beverages'
  ],

  specialDishes: [
    {
      id: 1,
      name: 'Malabar Chicken Biryani',
      description: 'Tender chicken layered with aromatic Malabar rice, cooked in traditional Kerala dum style',
      price: 219,
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYmlyeWFuaXxlbnwwfHx8fDE3NjcxNzYyNjZ8MA&ixlib=rb-4.1.0&q=85',
      category: 'Biryani'
    },
    {
      id: 2,
      name: 'Chicken Lollipop',
      description: 'Crispy fried chicken wings tossed in spicy Indo-Chinese sauce',
      price: 199,
      image: 'https://images.unsplash.com/photo-1766589221509-61951995e435?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwbG9sbGlwb3B8ZW58MHx8fHwxNzY3MTc2MjczfDA&ixlib=rb-4.1.0&q=85',
      category: 'Starters'
    },
    {
      id: 3,
      name: 'Kerala Beef Roast',
      description: 'Slow-cooked beef in onion-tomato masala with authentic Kerala spices',
      price: 289,
      image: 'https://images.unsplash.com/photo-1735190093468-e59af2d86382?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHxiZWVmJTIwcm9hc3R8ZW58MHx8fHwxNzY3MTc2Mjg2fDA&ixlib=rb-4.1.0&q=85',
      category: 'Indian (Non-Veg)'
    },
    {
      id: 4,
      name: 'Prawn Masala',
      description: 'Juicy prawns in spicy onion-tomato gravy with curry leaves',
      price: 339,
      image: 'https://images.unsplash.com/photo-1632660345494-9cc2607f89c2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxwcmF3biUyMGN1cnJ5fGVufDB8fHx8MTc2NzE3NjI5MXww&ixlib=rb-4.1.0&q=85',
      category: 'Indian (Non-Veg)'
    },
    {
      id: 5,
      name: 'Fish Pollichathu',
      description: 'Fresh fish wrapped in banana leaf and slow roasted with Kerala spices',
      price: 339,
      image: 'https://images.unsplash.com/photo-1620894580123-466ad3a0ca06?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxmaXNoJTIwY3Vycnl8ZW58MHx8fHwxNzY3MTc2Mjk4fDA&ixlib=rb-4.1.0&q=85',
      category: 'Indian (Non-Veg)'
    }
  ],

  items: {
    'Starters': [
      { name: 'Chicken Soup', description: 'Lightly spiced broth with tender chicken pieces', price: 89 },
      { name: 'Sweet Corn Chicken Soup', description: 'Creamy corn and chicken soup, mildly seasoned', price: 99 },
      { name: 'Hot & Sour Chicken Soup', description: 'Spicy and tangy chicken soup with Asian flavors', price: 109 },
      { name: 'Veg Soup', description: 'Fresh vegetable soup, simple and healthy', price: 79 },
      { name: 'Sweet Corn Veg Soup', description: 'Creamy corn and mixed vegetable blend', price: 89 },
      { name: 'Hot & Sour Veg Soup', description: 'Tangy-spicy vegetarian soup with herbs', price: 99 },
      { name: 'Chicken Lollipop', description: 'Crispy fried chicken wings tossed in spicy sauce', price: 199 },
      { name: 'Chicken 65', description: 'South Indian deep-fried chicken bites with curry leaves', price: 199 },
      { name: 'Chilli Chicken', description: 'Boneless chicken tossed with capsicum, onion, and spicy sauce', price: 229 },
      { name: 'Paneer 65', description: 'Crispy paneer cubes fried with South Indian spices', price: 199 },
      { name: 'Chilli Paneer', description: 'Paneer cubes stir-fried in Indo-Chinese style sauce', price: 219 }
    ],
    'Biryani': [
      { name: 'Traditional Malabar (Thalassery) Dum Biryani', description: 'Fragrant Kerala-style dum biryani with rich spices', price: 199 },
      { name: 'Malabar Chicken Biryani', description: 'Tender chicken layered with aromatic Malabar rice', price: 219 },
      { name: 'Malabar Beef Biryani', description: 'Beef cooked in Kerala masala with ghee-flavored rice', price: 219 },
      { name: 'Malabar Fish Biryani', description: 'Fresh fish chunks layered with spicy rice', price: 299 },
      { name: 'Malabar Prawn Biryani', description: 'Juicy prawns simmered in coconut-spice masala and rice', price: 299 },
      { name: 'Malabar Mutton Biryani', description: 'Slow-cooked mutton infused with Kerala spices', price: 319 },
      { name: 'Pothi Choru (Chicken/Beef)', description: 'Traditional Kerala-style packed meal with biryani & side dishes', price: 219 },
      { name: 'Kalyana Egg Biryani', description: 'Wedding-style egg biryani with rich masala flavor', price: 179 },
      { name: 'Kalyana Chicken Biryani', description: 'Spicy and aromatic chicken biryani in wedding style', price: 199 },
      { name: 'Kalyana Beef Biryani', description: 'Special Malabar-style beef biryani', price: 199 },
      { name: 'Kalyana Mutton Biryani', description: 'Royal wedding-style biryani with tender mutton', price: 299 }
    ],
    'Indian Rice': [
      { name: 'Veg Meals', description: 'Traditional Kerala veg thali with sambar, rasam & sides', price: 120 },
      { name: 'Fish Curry Meals', description: 'Rice served with Kerala fish curry & accompaniments', price: 180 },
      { name: 'Chicken Curry Meals', description: 'Rice served with chicken curry & Kerala sides', price: 180 },
      { name: 'Beef Curry Meals', description: 'Steamed rice with spicy beef curry & side dishes', price: 180 }
    ],
    'Oriental Rice & Noodles': [
      { name: 'Veg Fried Rice', description: 'Chinese-style stir-fried rice with vegetables', price: 159 },
      { name: 'Egg Fried Rice', description: 'Rice tossed with egg & mild sauces', price: 179 },
      { name: 'Chicken Fried Rice', description: 'Classic fried rice with chicken chunks', price: 199 },
      { name: 'Beef Fried Rice', description: 'Fried rice with spicy beef cubes', price: 209 },
      { name: 'Veg Noodles', description: 'Soft noodles tossed with vegetables & soy sauce', price: 159 },
      { name: 'Egg Noodles', description: 'Noodles stir-fried with scrambled eggs', price: 179 },
      { name: 'Chicken Noodles', description: 'Noodles with chicken and sauces', price: 199 },
      { name: 'Beef Noodles', description: 'Noodles with spicy beef', price: 209 }
    ],
    'Grills & Barbecues': [
      { name: 'Chicken Tikka', description: 'Chargrilled chicken marinated in yogurt and spices', price: 269 },
      { name: 'Tandoori Chicken', description: 'Classic tandoori chicken with authentic spices', price: 289 },
      { name: 'Paneer Tikka', description: 'Grilled cottage cheese with bell peppers', price: 249 }
    ],
    'Indian Breads': [
      { name: 'Cutralam Parotta', description: 'Flaky layered parotta – street food classic', price: 15 },
      { name: 'Malabar Parotta', description: 'Soft Kerala-style flatbread', price: 29 },
      { name: 'Chapathi', description: 'Whole wheat flatbread', price: 29 },
      { name: 'Appam', description: 'Kerala-style rice pancake, soft & spongy', price: 29 },
      { name: 'Idiyappam', description: 'String hoppers made from rice flour', price: 20 },
      { name: 'Puttu', description: 'Steamed rice flour cylinders layered with coconut', price: 60 },
      { name: 'Nool Parotta', description: 'Thin-string parotta layered beautifully', price: 39 },
      { name: 'Veechu Parotta', description: 'Hand-tossed thin parotta, crispy edges', price: 50 },
      { name: 'Egg Veechu Parotta', description: 'Veechu parotta stuffed with egg masala', price: 70 },
      { name: 'Kuttu Porotta', description: 'Parotta tossed with meat masala, onions & chilies', price: 199 },
      { name: 'Stuffed Parotta', description: 'Parotta filled with chicken, beef or egg masala', price: 199 },
      { name: 'Dum Parotta', description: 'Layered parotta with chicken/beef masala cooked on dum', price: 199 }
    ],
    'Indian (Non-Veg)': [
      { name: 'Chicken Chukka', description: 'Dry roasted chicken in Kerala spices', price: 269 },
      { name: 'Butter Chicken Masala', description: 'Creamy tomato-based chicken curry', price: 289 },
      { name: 'Chicken Roast', description: 'Spicy semi-gravy roasted chicken', price: 289 },
      { name: 'Chicken Tikka Masala', description: 'Chargrilled chicken in a rich gravy', price: 309 },
      { name: 'Ustad Chicken Masala', description: 'Signature chicken curry with house-special spices', price: 319 },
      { name: 'Beef Coconut Fry', description: 'Roasted beef tossed with coconut bits', price: 269 },
      { name: 'Beef Chukka', description: 'Peppery dry-fried beef chunks', price: 269 },
      { name: 'Nadan Beef Curry', description: 'Traditional Kerala beef curry', price: 229 },
      { name: 'Beef Roast (Semi-Gravy)', description: 'Slow-cooked beef in onion-tomato masala', price: 289 },
      { name: 'Ustad Beef Masala', description: 'House-special spicy beef curry', price: 309 },
      { name: 'Fish Curry', description: 'Kerala-style tangy fish curry with coconut', price: 289 },
      { name: 'Fish Fry', description: 'Crispy fried fish marinated in spices', price: 299 },
      { name: 'Fish Pollichathu', description: 'Fish wrapped in banana leaf & slow roasted', price: 339 },
      { name: 'Prawn Masala', description: 'Juicy prawns in spicy onion-tomato gravy', price: 339 },
      { name: 'Prawn Roast', description: 'Semi-dry prawn masala with curry leaves', price: 339 }
    ],
    'Dessert': [
      { name: 'Gulab Jamun', description: 'Soft fried milk dumplings in sugar syrup', price: 59 },
      { name: 'Carrot Halwa', description: 'Sweet carrot dessert cooked in milk & ghee', price: 69 },
      { name: 'Ice Cream (Single Scoop)', description: 'Vanilla, chocolate, or strawberry', price: 49 },
      { name: 'Falooda', description: 'Layered dessert drink with ice cream, vermicelli & syrup', price: 129 }
    ],
    'Drinks & Beverages': [
      { name: 'Fresh Lime Juice', description: 'Refreshing lemon drink', price: 49 },
      { name: 'Watermelon Juice', description: 'Chilled fresh watermelon blend', price: 59 },
      { name: 'Pineapple Juice', description: 'Sweet & tangy pineapple juice', price: 69 },
      { name: 'Orange Juice', description: 'Freshly squeezed oranges', price: 79 },
      { name: 'Milkshake (Chocolate/Vanilla/Strawberry)', description: 'Thick & creamy milkshake flavors', price: 99 },
      { name: 'Cutting Chai', description: 'Small, strong tea', price: 8 },
      { name: 'Tea', description: 'Classic Indian milk tea', price: 20 },
      { name: 'Coffee', description: 'South Indian filter coffee', price: 30 },
      { name: 'Masala Tea', description: 'Tea brewed with spices', price: 30 },
      { name: 'Ginger Tea', description: 'Tea infused with fresh ginger', price: 30 },
      { name: 'Black Coffee', description: 'Strong coffee without milk', price: 30 },
      { name: 'Boost/Horlicks', description: 'Popular malt-based hot drinks', price: 50 }
    ]
  }
};
