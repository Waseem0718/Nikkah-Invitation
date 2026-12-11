import { Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface OpeningGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function OpeningGate({ isOpen, onOpen }: OpeningGateProps) {
  return (
    <div
      className={`opening-gate ${isOpen ? 'is-open' : ''}`}
      aria-hidden={isOpen}
    >
      <div className="gate-door left" />
      <div className="gate-door right" />

      <div className="gate-card">
        <div className="gate-monogram animate-seal-pulse" aria-hidden="true">
          {weddingData.monogram}
        </div>

        <p className="gate-bismillah">{weddingData.bismillahArabic}</p>
        <p className="gate-eyebrow">The Nikkah Of</p>

        <h1 className="gate-names">
          {weddingData.groom.name}
          <span>&amp;</span>
          {weddingData.bride.name}
        </h1>

        <p className="gate-date">
          {weddingData.displayDate} &bull; {weddingData.displayDay}
        </p>

        <button
          type="button"
          className="btn-primary"
          onClick={onOpen}
          aria-label="Tap to Open Wedding Invitation"
        >
          <Sparkles size={18} aria-hidden="true" />
          <span>Tap to Open Invitation</span>
        </button>

        <p className="gate-hint">Soft background melody begins on tap &bull; Mute anytime</p>
      </div>
    </div>
  );
}
