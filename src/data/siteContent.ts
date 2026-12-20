export type SpecialDish = {
  name: string;
  description: string;
  price: string;
  image: string;
  alt: string;
};

export const specialDishes: SpecialDish[] = [
  {
    name: 'Thangidi chicken',
    description: 'Grilled to perfection. Tangdi kabab, 2 pcs',
    price: '₹299',
    image: '/images/thangidi-chicken.jpg',
    alt: 'Thangidi chicken, grilled drumsticks with onion and lemon',
  },
  {
    name: 'Rayalaseema kodi vepudu',
    description: 'Fiery chicken fry with Rayalaseema spice.',
    price: '₹349',
    image: '/images/rayalaseema-kodi-vepudu.jpg',
    alt: 'Rayalaseema kodi vepudu, spicy chicken fry',
  },
  {
    name: 'Crispy chicken',
    description: 'Juicy inside, crispy outside.',
    price: '₹339',
    image: '/images/crispy-chicken.jpg',
    alt: 'Crispy chicken with curry leaves and chillies',
  },
  {
    name: 'Sangam special biryani',
    description: 'Aromatic basmati, tender and juicy.',
    price: '₹485',
    image: '/images/sangam-special-biryani.jpg',
    alt: 'Sangam special biryani in a copper bowl',
  },
];

export const restaurantReasons = [
  { title: 'Authentic taste', description: 'Recipes rooted in Andhra and Telangana kitchens.' },
  { title: 'Fresh ingredients', description: 'Cooked fresh for every order.' },
  { title: 'Family ambience', description: 'A comfortable place to sit together.' },
  { title: 'Friendly service', description: 'Guests mention our quick, helpful waiters.' },
];

export const guestReviews = [
  'Delicious food, excellent service, cozy atmosphere, and an unforgettable dining experience.',
  'Very tasty food, and the waiters are friendly and quick to respond.',
  'Tasty food and good quality. Among the best in Bhupalpally at a moderate price. Keep it up.',
];

export const familyPacks = [
  { price: '₹899', name: 'Chicken biryani' },
  { price: '₹1,019', name: 'Mutton biryani' },
  { price: '₹1,089', name: 'Fish biryani' },
  { price: '₹1,199', name: 'Prawns biryani' },
  { price: '₹1,499', name: 'Sangam special biryani' },
];

export const restaurant = {
  phone: '+919966325324',
  displayPhone: '+91 9966325324',
  name: 'Sangam Multi Cuisine Family Restaurant',
  address: ['Manjoor Nagar, Bhupalpally', 'Telangana 506170'],
  directions:
    'https://www.google.com/maps/search/?api=1&query=Sangam+Multi+Cuisine+Family+Restaurant+Manjoor+Nagar+Bhupalpally+Telangana+506170',
};
