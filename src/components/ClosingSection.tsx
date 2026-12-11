import { FloralCornerSvg } from '../assets/illustrations/FloralCornerSvg';
import { MosqueSkylineSvg } from '../assets/illustrations/MosqueSkylineSvg';
import { weddingData } from '../data/weddingData';

export function ClosingSection() {
  return (
    <footer className="closing-section reveal" aria-label="Closing Blessing">
      <FloralCornerSvg position="bl" />
      <FloralCornerSvg position="br" />

      <div className="closing-inner">
        <span className="eyebrow">Duas &amp; Gratitude</span>
        <p className="closing-dua-ar arabic-text">{weddingData.closing.duaArabic}</p>
        <p className="closing-dua-en">&ldquo;{weddingData.closing.duaEnglish}&rdquo;</p>

        <div className="ornament-divider" aria-hidden="true">
          <span className="ornament-diamond" />
        </div>

        <p className="closing-thankyou">{weddingData.closing.thankYou}</p>

        <p className="closing-families-label">{weddingData.closing.hostedBy}</p>
        <p className="closing-families-names">{weddingData.closing.familiesLine}</p>

        <div className="hero-mosque-wrap" style={{ marginTop: 32, opacity: 0.5 }}>
          <MosqueSkylineSvg />
        </div>
      </div>
    </footer>
  );
}
