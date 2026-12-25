// The menu. Change a name, price or description here and every page follows.
// The photo for each dish is images/menu/<id>.webp
const PHONE = '918908568578';
const MENU = [
  {id: 'paneer',   name: 'Paneer Butter Masala', price: 140, group: 'Main course',       text: 'Soft cottage cheese in rich, creamy tomato gravy with butter.'},
  {id: 'biryani',  name: 'Veg Dum Biryani',      price: 110, group: 'Main course',       text: 'Fragrant basmati rice cooked with mixed vegetables and aromatic spices.'},
  {id: 'dal',      name: 'Dal Makhani',          price: 90,  group: 'Main course',       text: 'Slow-cooked black lentils with cream and traditional tempering.'},
  {id: 'tikka',    name: 'Paneer Tikka',         price: 130, group: 'Main course',       text: 'Grilled cottage cheese cubes marinated in spiced yogurt and herbs.'},
  {id: 'paratha',  name: 'Aloo Paratha',         price: 50,  group: 'Main course',       text: 'Stuffed potato flatbread served with butter and pickle.'},
  {id: 'mixveg',   name: 'Mix Vegetable',        price: 80,  group: 'Main course',       text: 'Seasonal mixed vegetables cooked in onion-tomato gravy.'},
  {id: 'thali',    name: 'Special Veg Thali',    price: 99,  group: 'Thali and combos',  text: 'Dal, sabzi, rice, 3 roti, salad, pickle and sweet. Unlimited roti refill.'},
  {id: 'rajthali', name: 'Rajasthani Thali',     price: 149, group: 'Thali and combos',  text: 'Dal baati churma, gatte ki sabzi, ker sangri, bajra roti and sweet.'},
  {id: 'student',  name: 'Student Combo',        price: 60,  group: 'Thali and combos',  text: 'Rice, dal, sabzi and 2 roti. Budget-friendly meal for students.'},
  {id: 'chole',    name: 'Chole Bhature',        price: 70,  group: 'Snacks',            text: 'Spicy chickpea curry with fluffy deep-fried bread.'},
  {id: 'samosa',   name: 'Samosa (2 pcs)',       price: 20,  group: 'Snacks',            text: 'Crispy potato-filled pastries served with tamarind chutney.'},
  {id: 'pakora',   name: 'Onion Pakora',         price: 40,  group: 'Snacks',            text: 'Crispy onion fritters with gram flour, best with tea.'},
  {id: 'jamun',    name: 'Gulab Jamun (2 pcs)',  price: 30,  group: 'Sweets and drinks', text: 'Soft milk-solid dumplings soaked in sugar syrup.'},
  {id: 'chai',     name: 'Masala Chai',          price: 10,  group: 'Sweets and drinks', text: 'Hot spiced Indian tea served in a traditional kulhad.'},
  {id: 'lassi',    name: 'Sweet Lassi',          price: 25,  group: 'Sweets and drinks', text: 'Chilled yogurt drink, sweetened and topped with malai.'},
];
