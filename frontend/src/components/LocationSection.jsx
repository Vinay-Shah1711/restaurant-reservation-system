// src/components/LocationSection.jsx

export default function LocationSection() {
  const address = "Shop No. 12, Someshwar Complex, Ring Road, Surat, Gujarat - 395002";
  const mapsQuery = encodeURIComponent(address);

  return (
    <div className="card-3d location-section">
      <h3>📍 Location & Contact</h3>
      <p className="address-text">{address}</p>
      <p className="contact-line">📞 +91-98765-43210</p>
      <p className="contact-line">🕐 11:00 AM - 3:30 PM, 7:00 PM - 11:00 PM</p>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
        target="_blank"
        rel="noopener noreferrer"
        className="map-link"
      >
        Open in Google Maps →
      </a>
    </div>
  );
}