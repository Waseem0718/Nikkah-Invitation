import { MessageCircle, Phone } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export function ContactSection() {
  return (
    <section id="contacts" className="section-container reveal" aria-label="Family Contacts">
      <span className="eyebrow">For Assistance &amp; Enquiries</span>
      <h2 className="section-title">Contact Us</h2>
      <p className="section-subtitle">
        Please feel free to reach out to either family for directions or assistance
      </p>
      <div className="ornament-divider" aria-hidden="true">
        <span className="ornament-diamond" />
      </div>

      <div className="contact-grid">
        {weddingData.contactGroups.map((group) => (
          <div key={group.id} className="luxury-card contact-card">
            <p className="family-heading">{group.familyName}</p>

            <ul className="contact-list">
              {group.contacts.map((contact) => (
                <li key={contact.phone} className="contact-item">
                  <div className="contact-info">
                    <span className="contact-label">{contact.label}</span>
                    <span className="contact-number">
                      <Phone size={15} color="#B89B6A" aria-hidden="true" />
                      <span>{contact.phone}</span>
                    </span>
                  </div>

                  <div className="contact-actions">
                    <a
                      href={contact.telHref}
                      className="btn-contact btn-call"
                      aria-label={`Call ${group.familyName} ${contact.label} at ${contact.phone}`}
                    >
                      <Phone size={15} aria-hidden="true" />
                      <span>Call</span>
                    </a>
                    <a
                      href={contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-contact btn-whatsapp"
                      aria-label={`WhatsApp ${group.familyName} ${contact.label} at ${contact.phone}`}
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
