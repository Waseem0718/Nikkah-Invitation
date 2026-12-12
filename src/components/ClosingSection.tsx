import { FloralCornerSvg } from '../assets/illustrations/FloralCornerSvg';
import { MosqueSkylineSvg } from '../assets/illustrations/MosqueSkylineSvg';
import { weddingData } from '../data/weddingData';

export function ClosingSection() {
  return (
    <footer className="closing-section reveal" aria-label="Closing Blessing">
      <FloralCornerSvg position="bl" />
      <FloralCornerSvg position="br" />

      <div className="closing-inner">
        <div className="closing-crescent-wrap animate-float" aria-hidden="true">
          <svg viewBox="0 0 80 56" width="64" height="44">
            <path
              d="M38 8a18 18 0 1 0 14 29.4A15 15 0 1 1 38 8z"
              fill="var(--gold)"
            />
            <polygon
              points="56,14 57.6,18 62,18.4 58.6,21.2 59.6,25.5 56,23.2 52.4,25.5 53.4,21.2 50,18.4 54.4,18"
              fill="var(--gold)"
            />
            <circle cx="22" cy="18" r="2" fill="var(--lavender-mid)" />
          </svg>
        </div>

        <span className="eyebrow">Duas &amp; Gratitude</span>
        <p className="closing-headline">{weddingData.closing.headline}</p>

        <div className="closing-monogram-badge" aria-hidden="true">
          {weddingData.monogram}
        </div>

        <h2 className="closing-couple-names">
          <span className="couple-name-shimmer">{weddingData.groom.name}</span>{' '}
          <span className="closing-amp">&amp;</span>{' '}
          <span className="couple-name-shimmer">{weddingData.bride.name}</span>
        </h2>

        <div className="ornament-divider" aria-hidden="true">
          <span className="ornament-diamond" />
        </div>

        <p className="closing-dua-ar arabic-text">{weddingData.closing.duaArabic}</p>
        <p className="closing-dua-en">&ldquo;{weddingData.closing.duaEnglish}&rdquo;</p>

        <p className="closing-families-label">{weddingData.closing.hostedBy}</p>
        <p className="closing-families-names">{weddingData.closing.familiesLine}</p>

        <div className="hero-mosque-wrap" style={{ marginTop: 28, opacity: 0.55 }}>
          <MosqueSkylineSvg />
        </div>
      </div>
    </footer>
  );
}
