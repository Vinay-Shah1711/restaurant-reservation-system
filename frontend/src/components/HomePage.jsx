// src/components/HomePage.jsx
// Left side: menu, reviews, location — Right side: sticky booking panel

import MenuSection from "./MenuSection";
import ReviewsSection from "./ReviewsSection";
import LocationSection from "./LocationSection";
import BookingForm from "./BookingForm";

export default function HomePage() {
  return (
    <div className="homepage-layout">
      <div className="homepage-left">
        <MenuSection />
        <ReviewsSection />
        <LocationSection />
      </div>
      <div className="homepage-right">
        <div className="sticky-booking">
          <BookingForm />
        </div>
      </div>
    </div>
  );
}