import { MapPin, Navigation } from 'lucide-react';
import { FloralCornerSvg } from '../assets/illustrations/FloralCornerSvg';
import { weddingData } from '../data/weddingData';

export function VenueSection() {
  return (
    <section id="venue" className="section-container reveal" aria-label="Wedding Venue">
      <span className="eyebrow">Celebration Venue</span>
      <h2 className="section-title">Wedding Venue</h2>
      <div className="ornament-divider" aria-hidden="true">
        <span className="ornament-diamond" />
      </div>

      <div className="luxury-card venue-card">
        <FloralCornerSvg position="bl" />
        <FloralCornerSvg position="br" />

        <div className="venue-pin-wrap" aria-hidden="true">
          <MapPin size={26} />
        </div>

        <h3 className="venue-name">{weddingData.venue.name}</h3>
        <p className="venue-address">{weddingData.venue.location}</p>

        <a
          href={weddingData.venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <Navigation size={18} aria-hidden="true" />
          <span>Get Directions</span>
        </a>
      </div>
    </section>
  );
}
