// src/components/MenuSection.jsx
// Restaurant ka menu dikhata hai — Thali items highlight kiye hain kyunki unhe pre-select
// karne se kitchen ko advance mein pata chal jata hai aur fast service mil sakti hai

const MENU_CATEGORIES = [
  {
    category: "Gujarati Thali",
    highlight: true,
    items: [
      { name: "Regular Thali (Unlimited)", price: 220 },
      { name: "Special Kathiyawadi Thali", price: 280 },
      { name: "Kids Thali", price: 150 },
    ],
  },
  {
    category: "Starters",
    items: [
      { name: "Khaman Dhokla", price: 80 },
      { name: "Khandvi (6 pcs)", price: 90 },
      { name: "Dahi Puri", price: 90 },
    ],
  },
  {
    category: "Main Course",
    items: [
      { name: "Undhiyu (Seasonal)", price: 180 },
      { name: "Dal Dhokli", price: 160 },
      { name: "Veg Biryani", price: 180 },
    ],
  },
  {
    category: "Sweets",
    items: [
      { name: "Gulab Jamun (2 pcs)", price: 60 },
      { name: "Basundi", price: 90 },
    ],
  },
];

export default function MenuSection() {
  return (
    <div className="card-3d menu-section">
      <h3>📋 Our Menu</h3>
      {MENU_CATEGORIES.map((cat) => (
        <div key={cat.category} className={`menu-category ${cat.highlight ? "highlight-category" : ""}`}>
          <h4>
            {cat.category}
            {cat.highlight && <span className="thali-tag">Pre-order for faster service</span>}
          </h4>
          <ul>
            {cat.items.map((item) => (
              <li key={item.name}>
                <span>{item.name}</span>
                <span className="price">₹{item.price}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}