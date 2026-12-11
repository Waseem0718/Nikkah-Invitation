import { Calendar, Clock, MoonStar, Utensils } from 'lucide-react';
import { FloralCornerSvg } from '../assets/illustrations/FloralCornerSvg';
import { weddingData } from '../data/weddingData';

export function EventsSection() {
  return (
    <section id="events" className="section-container reveal" aria-label="Wedding Events">
      <span className="eyebrow">Auspicious Celebrations</span>
      <h2 className="section-title">Wedding Events</h2>
      <p className="section-subtitle">
        Two joyous gatherings on {weddingData.displayDay}, {weddingData.displayDate}
      </p>
      <div className="ornament-divider" aria-hidden="true">
        <span className="ornament-diamond" />
      </div>

      <div className="events-grid">
        {weddingData.events.map((event) => (
          <article key={event.id} className="luxury-card event-card">
            <FloralCornerSvg position="tr" />

            <div className="event-icon-badge" aria-hidden="true">
              {event.icon === 'nikkah' ? <MoonStar size={28} /> : <Utensils size={26} />}
            </div>

            <h3 className="event-name">{event.name}</h3>
            <p className="event-subtitle">{event.subtitle}</p>

            <div className="event-meta">
              <div className="event-meta-row">
                <Calendar size={16} color="#B89B6A" aria-hidden="true" />
                <span>
                  {event.date} ({event.day})
                </span>
              </div>
              <div className="event-meta-row event-meta-time">
                <Clock size={16} color="#B89B6A" aria-hidden="true" />
                <span>{event.time}</span>
              </div>
            </div>

            <p className="event-description">{event.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
