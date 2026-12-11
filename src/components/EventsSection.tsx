import { Calendar, CalendarPlus, Clock, Download, MoonStar, Utensils } from 'lucide-react';
import { FloralCornerSvg } from '../assets/illustrations/FloralCornerSvg';
import { weddingData } from '../data/weddingData';
import { downloadWeddingIcs, getGoogleCalendarUrl } from '../utils/calendar';

export function EventsSection() {
  const googleCalendarUrl = getGoogleCalendarUrl();

  return (
    <section id="events" className="section-container reveal" aria-label="Wedding Events">
      <span className="eyebrow">Auspicious Celebrations</span>
      <h2 className="section-title">Wedding Events</h2>
      <p className="section-subtitle">
        Two joyous gatherings on {weddingData.displayDay}, {weddingData.displayDate}
      </p>
      <div className="ornament-divider" aria-hidden="true">
        <span className="monogram-pill">{weddingData.monogram}</span>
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
                <Calendar size={16} color="var(--gold)" aria-hidden="true" />
                <span>
                  {event.date} ({event.day})
                </span>
              </div>
              <div className="event-meta-row event-meta-time">
                <Clock size={16} color="var(--gold)" aria-hidden="true" />
                <span>{event.time}</span>
              </div>
            </div>

            <p className="event-description">{event.description}</p>
          </article>
        ))}
      </div>

      {/* Interactive Wedding Day Timeline */}
      <div className="luxury-card timeline-card" aria-label="Wedding Day Timeline">
        <span className="eyebrow">Thursday &bull; 14 January 2027</span>
        <h3 className="timeline-heading">Wedding Day Timeline</h3>

        <ol className="wedding-timeline">
          {weddingData.timeline.map((step) => (
            <li key={`${step.time}-${step.title}`} className="timeline-step">
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-body">
                <span className="timeline-time">{step.time}</span>
                <strong className="timeline-title">{step.title}</strong>
                <span className="timeline-detail">{step.detail}</span>
              </div>
            </li>
          ))}
        </ol>

        {/* Add to Calendar Actions */}
        <div className="calendar-actions">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-calendar"
          >
            <CalendarPlus size={18} aria-hidden="true" />
            <span>Add to Google Calendar</span>
          </a>
          <button
            type="button"
            className="btn-secondary btn-calendar"
            onClick={downloadWeddingIcs}
          >
            <Download size={17} aria-hidden="true" />
            <span>Save to Calendar (.ics)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
