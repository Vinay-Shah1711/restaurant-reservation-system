// src/components/ReviewsSection.jsx

const REVIEWS = [
  { name: "Priya M.", rating: 5, text: "Best thali in Surat! Unlimited servings and amazing taste." },
  { name: "Amit K.", rating: 4, text: "Great ambience and quick service. Undhiyu was authentic." },
  { name: "Sneha P.", rating: 5, text: "Booked a table online, was seated instantly. Loved it!" },
];

export default function ReviewsSection() {
  return (
    <div className="card-3d reviews-section">
      <h3>⭐ Customer Reviews</h3>
      <div className="rating-summary">
        <span className="big-rating">4.3</span>
        <div>
          <div className="stars">★★★★☆</div>
          <span className="review-count">Based on 210+ reviews</span>
        </div>
      </div>
      {REVIEWS.map((r, i) => (
        <div key={i} className="review-item">
          <div className="review-top">
            <strong>{r.name}</strong>
            <span className="stars-small">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
          </div>
          <p>{r.text}</p>
        </div>
      ))}
    </div>
  );
}