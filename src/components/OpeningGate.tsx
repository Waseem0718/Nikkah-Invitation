import { Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface OpeningGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

const REVEAL_SPARKLES = [
  { top: '18%', left: '16%', delay: '0.55s' },
  { top: '26%', right: '15%', delay: '0.8s' },
  { top: '68%', left: '20%', delay: '1.05s' },
  { top: '72%', right: '18%', delay: '0.7s' },
  { top: '44%', left: '10%', delay: '1.2s' },
  { top: '48%', right: '10%', delay: '0.95s' },
];

export function OpeningGate({ isOpen, onOpen }: OpeningGateProps) {
  return (
    <div
      className={`opening-gate ${isOpen ? 'is-open' : ''}`}
      aria-hidden={isOpen}
    >
      {/* Shimmering couple name reveal backdrop behind the parting curtains */}
      <div className="curtain-reveal-stage" aria-hidden="true">
        {REVEAL_SPARKLES.map((spark, idx) => (
          <span
            key={idx}
            className="reveal-sparkle"
            style={{
              top: spark.top,
              left: spark.left,
              right: spark.right,
              animationDelay: spark.delay,
            }}
          />
        ))}

        <div className="curtain-reveal-content">
          <p className="curtain-reveal-bismillah">{weddingData.bismillahArabic}</p>
          <span className="curtain-reveal-eyebrow">With the Blessings of Almighty Allah</span>
          <p className="curtain-reveal-names">
            <span className="couple-name-shimmer">{weddingData.groom.name}</span>
            <span className="curtain-reveal-amp">&amp;</span>
            <span className="couple-name-shimmer">{weddingData.bride.name}</span>
          </p>
          <p className="curtain-reveal-date">
            {weddingData.displayDay} &bull; {weddingData.displayDate}
          </p>
        </div>
      </div>

      {/* Sculpted top velvet pelmet / valance with gold scalloped trim */}
      <div className="curtain-valance" aria-hidden="true">
        <svg viewBox="0 0 1200 72" preserveAspectRatio="none" width="100%" height="100%">
          <defs>
            <linearGradient id="valanceVelvet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#351C5B" />
              <stop offset="65%" stopColor="#5C3B8F" />
              <stop offset="100%" stopColor="#462875" />
            </linearGradient>
            <linearGradient id="valanceGold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C9972E" />
              <stop offset="50%" stopColor="#F5DEA0" />
              <stop offset="100%" stopColor="#C9972E" />
            </linearGradient>
          </defs>
          <path
            d="M0 0 H1200 V34 Q1050 68 900 34 Q750 68 600 34 Q450 68 300 34 Q150 68 0 34 Z"
            fill="url(#valanceVelvet)"
          />
          <path
            d="M0 34 Q150 68 300 34 Q450 68 600 34 Q750 68 900 34 Q1050 68 1200 34"
            fill="none"
            stroke="url(#valanceGold)"
            strokeWidth="3.2"
          />
        </svg>
      </div>

      {/* Left & Right luxurious velvet wedding curtains */}
      <div className="curtain-panel left" aria-hidden="true">
        <div className="curtain-sheen" />
        <div className="curtain-gold-trim" />
      </div>
      <div className="curtain-panel right" aria-hidden="true">
        <div className="curtain-sheen" />
        <div className="curtain-gold-trim" />
      </div>

      {/* Center invitation prompt card */}
      <div className="gate-card">
        <div className="gate-monogram animate-seal-pulse" aria-hidden="true">
          {weddingData.monogram}
        </div>

        <p className="gate-bismillah">{weddingData.bismillahArabic}</p>
        <p className="gate-eyebrow">A Special Invitation Awaits You</p>

        <h1 className="gate-names">
          <span className="couple-name-shimmer">{weddingData.groom.name}</span>
          <span className="gate-amp">&amp;</span>
          <span className="couple-name-shimmer">{weddingData.bride.name}</span>
        </h1>

        <p className="gate-date">
          {weddingData.displayDay} &bull; {weddingData.displayDate}
        </p>

        <button
          type="button"
          className="btn-primary btn-open-curtain"
          onClick={onOpen}
          aria-label="Open Wedding Invitation"
        >
          <Sparkles size={18} aria-hidden="true" />
          <span>Open Invitation</span>
        </button>

        <p className="gate-hint">Calm ambient music begins on tap &bull; Mute anytime</p>
      </div>
    </div>
  );
}
