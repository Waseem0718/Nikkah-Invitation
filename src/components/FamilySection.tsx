import { weddingData } from '../data/weddingData';

export function FamilySection() {
  const families = [
    {
      key: 'groom',
      title: weddingData.groom.familyTitle,
      person: weddingData.groom.name,
      members: weddingData.groom.members,
    },
    {
      key: 'bride',
      title: weddingData.bride.familyTitle,
      person: weddingData.bride.name,
      members: weddingData.bride.members,
    },
  ];

  return (
    <section id="families" className="section-container reveal" aria-label="Family Invitation">
      <span className="eyebrow">With Love &amp; Blessings</span>
      <h2 className="section-title">Our Families</h2>
      <p className="section-subtitle">
        Cordially welcoming you to share in the happiness of both families
      </p>
      <div className="ornament-divider" aria-hidden="true">
        <span className="ornament-diamond" />
      </div>

      <div className="family-grid">
        {families.map((family) => (
          <div key={family.key} className="luxury-card family-card">
            <p className="family-heading">{family.title}</p>
            <h3 className="family-person-name">
              <span className="couple-name-shimmer">{family.person}</span>
            </h3>

            <ul className="family-list">
              {family.members.map((member) => (
                <li key={`${family.key}-${member.relation}`} className="family-list-item">
                  <span className="family-relation">{member.relation}</span>
                  <span
                    className={`family-member-name ${
                      member.isLate ? 'family-member-late' : ''
                    }`}
                  >
                    {member.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
