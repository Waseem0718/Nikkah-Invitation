import { ChevronDown } from 'lucide-react';
import { BrideGroomSvg } from '../assets/illustrations/BrideGroomSvg';
import { FloralCornerSvg } from '../assets/illustrations/FloralCornerSvg';
import { IslamicArchSvg } from '../assets/illustrations/IslamicArchSvg';
import { MosqueSkylineSvg } from '../assets/illustrations/MosqueSkylineSvg';
import { weddingData } from '../data/weddingData';

export function HeroInvitation() {
  return (
    <section id="invitation" className="hero-section" aria-label="Main Wedding Invitation">
      <div className="hero-frame">
        <IslamicArchSvg />
        <FloralCornerSvg position="bl" />
        <FloralCornerSvg position="br" />

        <div className="hero-content">
          <p className="hero-bismillah-ar arabic-text">{weddingData.bismillahArabic}</p>
          <p className="hero-bismillah-en">{weddingData.bismillahEnglish}</p>

          <span className="eyebrow">The Wedding Of</span>

          <h1 className="hero-couple-names">
            <span className="couple-name-shimmer">{weddingData.groom.name}</span>
            <span className="hero-ampersand">&amp;</span>
            <span className="couple-name-shimmer">{weddingData.bride.name}</span>
          </h1>

          <div className="hero-date-pill">
            <span>{weddingData.displayDay}</span>
            <span aria-hidden="true">&bull;</span>
            <span>{weddingData.displayDate}</span>
          </div>

          <div className="hero-illustration-wrap">
            <BrideGroomSvg />
          </div>

          <div className="ornament-divider" aria-hidden="true">
            <span className="monogram-pill">{weddingData.monogram}</span>
          </div>

          <div className="hero-message-group">
            {weddingData.invitationMessage.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="hero-message">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="hero-mosque-wrap">
          <MosqueSkylineSvg />
        </div>
      </div>

      <a href="#countdown" className="scroll-cue">
        <span>Scroll for Details</span>
        <ChevronDown size={18} className="animate-bob" aria-hidden="true" />
      </a>
    </section>
  );
}
